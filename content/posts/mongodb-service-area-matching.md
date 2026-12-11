A services marketplace lives or dies on one question: *who can actually come to this address?* The first answer most teams reach for is a radius: find every provider within 10 km of the customer. It is easy to build, and it is wrong in ways customers notice.

A plumber based 8 km away across a river may never take jobs on your side of it. An electrician 15 km out may happily cover your whole city. Radius search answers "who is near?" when the real question is "whose service area contains this point?" This post walks through how I model that in MongoDB, the queries that answer it, and the mistakes worth avoiding. It comes out of building location-based matching for [Deelo](/work/deelo), a services marketplace.

## Model the service area, not the provider's address

Give each provider a service boundary stored as GeoJSON. A single area is a `Polygon`; a provider who covers two separate towns gets a `MultiPolygon`. Keep the provider's base location as a separate `Point`, because you will still want it for sorting by distance.

```ts
interface Provider {
  _id: ObjectId
  name: string
  category: string
  active: boolean
  // Where the provider is based: used to sort by distance.
  base: { type: 'Point', coordinates: [number, number] }
  // Where the provider will work: used to decide who matches.
  serviceArea:
    | { type: 'Polygon', coordinates: number[][][] }
    | { type: 'MultiPolygon', coordinates: number[][][][] }
}
```

Both fields need a `2dsphere` index, which understands coordinates on a sphere rather than a flat plane:

```ts
await providers.createIndex({ serviceArea: '2dsphere' })
await providers.createIndex({ base: '2dsphere' })
```

## Find the providers whose area covers the customer

With the boundary stored, matching is a single `$geoIntersects` query: return every provider whose service area intersects the customer's point.

```ts
const customer = { type: 'Point', coordinates: [76.2673, 9.9312] } // [lng, lat]

const matches = await providers
  .find({
    active: true,
    category: 'plumbing',
    serviceArea: { $geoIntersects: { $geometry: customer } },
  })
  .toArray()
```

That is the whole matching rule, and it is the right one: a provider appears only if they said they cover that spot.

## Sort the matches by distance

`$geoIntersects` answers yes or no; it does not order anything. To show the closest providers first, use the `$geoNear` aggregation stage on the base location, and put the service-area check in its `query` option. Because the collection has two `2dsphere` indexes, `$geoNear` needs to be told which one to use with `key`.

```ts
const ranked = await providers
  .aggregate([
    {
      $geoNear: {
        near: customer,
        key: 'base',
        distanceField: 'distanceMeters',
        spherical: true,
        query: {
          active: true,
          category: 'plumbing',
          serviceArea: { $geoIntersects: { $geometry: customer } },
        },
      },
    },
    { $limit: 20 },
    { $project: { name: 1, distanceMeters: 1 } },
  ])
  .toArray()
```

`$geoNear` has to be the first stage of the pipeline, and it returns the computed distance in metres, which is handy for showing "2.4 km away" in the app.

## The mistakes that cost the most time

**Longitude comes first.** GeoJSON coordinates are `[longitude, latitude]`, the opposite of how most maps and humans write them. Swap them and Kochi ends up somewhere in the ocean off Somalia. Put the order in your types and name the variables `lng` and `lat` everywhere.

**Polygons must be closed and valid.** The first and last coordinate of a ring must be identical, and edges must not cross. MongoDB rejects an invalid polygon when it tries to index it, so the write fails with a "Can't extract geo keys" error. Validate boundaries when providers draw or upload them, and return a useful error instead of a 500.

**Edges are where the bugs hide.** A customer standing exactly on a boundary, or a boundary that follows a road, will produce surprising results. Write tests with points just inside, just outside, and on the edge of a known polygon.

**Keep boundaries simple.** A boundary traced from a map can have thousands of points. Simplify it before saving: matching gets faster, and nobody needs centimetre accuracy for "do you cover this neighbourhood?"

**Store what you matched against.** When a booking is created, save the provider's boundary version or an id for it. When a provider later shrinks their area, you can still explain why an old booking matched.

## Why this is worth the extra modelling

A radius is a guess about where a provider will work; a service area is their answer. Modelling the boundary moves that decision to the person who knows it, and the query that checks it is no harder to write. The result is fewer declined jobs, fewer frustrated customers, and a matching rule you can explain in one sentence.
