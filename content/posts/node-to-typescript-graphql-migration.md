At [Deelo](/work/deelo) I migrated a legacy Node.js backend to TypeScript services with a GraphQL API over MongoDB, redesigning the data models and moving the existing records across. A migration like that has two ways to fail: stopping feature work for months, or shipping a rewrite that quietly breaks the apps people use every day. This is the approach I recommend, step by step.

## 1. Learn what the data really looks like

A JavaScript backend on MongoDB rarely has one shape per collection. Fields get added, renamed and abandoned over the years, and the code tolerates all of it. Before writing a single type, find out what is actually stored.

Sample documents from each collection and count how often every field appears and with which types:

```ts
const shapes = await db.collection('bookings').aggregate([
  { $sample: { size: 5000 } },
  { $project: { fields: { $objectToArray: '$$ROOT' } } },
  { $unwind: '$fields' },
  { $group: {
      _id: { field: '$fields.k', type: { $type: '$fields.v' } },
      count: { $sum: 1 },
  } },
  { $sort: { '_id.field': 1 } },
]).toArray()
```

The output is the real schema, including the uncomfortable parts. Typical finds are a `price` stored as a string in older records, a `status` field with several spellings of the same value, or an `address` that is sometimes an object and sometimes a line of text. Each of these becomes a decision in the new model.

## 2. Design the new model, then write the types once

With the real shapes in front of you, design the collections the product needs now rather than the ones it accumulated. Then define the types in one place. In a TypeScript and GraphQL backend that place is the GraphQL schema: write it first, and generate the TypeScript types for resolvers and clients from it with a tool such as GraphQL Code Generator. The schema becomes the contract between the backend, the website and the mobile app, and a mismatch becomes a compile error instead of a production bug.

## 3. Move the data with scripts you can run twice

The record migration is where data gets lost, so treat it as code:

- **Idempotent.** Running the script again must not duplicate or corrupt anything. Upsert by a stable key, and record which documents are done.
- **Batched.** Process records in pages with a cursor so a large collection does not exhaust memory or hammer the database.
- **Logged.** Every record that cannot be converted goes to a report with the reason, not to `/dev/null`.
- **Rehearsed.** Run it against a recent copy of production first, and compare counts and spot-check records before you touch the real thing.

Write a small verification step for each collection: counts match, required fields are present, and a sample of migrated records round-trips through the new API with the values you expect.

## 4. Replace the old backend one slice at a time

Rewriting everything and switching over in one night is the riskiest option available. Instead, put the new service next to the old one and move one area of the domain at a time: in a marketplace, say, bookings first, then providers, then payments. Each slice is migrated, verified, and switched over while everything else keeps running on the old code. When the last slice moves, the old backend has nothing left to do and can be retired.

This keeps the blast radius of every mistake small, and it means feature work never fully stops: new features are simply built on the new side.

## 5. Watch the problems GraphQL introduces

GraphQL makes clients flexible, and that flexibility has costs to handle early:

- **N+1 queries.** A list of 50 bookings that each resolve their provider becomes 51 database calls. Batch per-request lookups with a DataLoader so that becomes 2.
- **Unbounded queries.** Cap page sizes and query depth so one client request cannot ask for the whole database.
- **Errors.** Decide how errors reach the apps (typed error results, or GraphQL errors with codes) and stick to it everywhere.

## Why this approach works

None of this is exotic. It works because every step can be checked: the real data is measured before the model is designed, the types come from one schema, the scripts can be rerun, and the switch happens one slice at a time. A migration should be boring to watch. That is the goal.
