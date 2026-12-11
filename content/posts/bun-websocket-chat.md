At Ecloto I built direct and group chat for [Orgface](/work/ecloto), a professional networking app on web, Android and iOS, on a TypeScript backend running on Bun. Bun ships a WebSocket server with publish/subscribe built in, which removes a lot of the plumbing a chat feature usually needs. This post covers the shape of a chat server on it and the parts that matter once real people use it.

## Topics are conversations

Bun's WebSocket server lets a connection subscribe to named topics and lets the server publish a message to everyone subscribed. That maps directly onto chat: every conversation, direct or group, is a topic. A direct chat is simply a conversation with two members.

When a user connects, subscribe their socket to every conversation they belong to. When a message arrives, save it and publish it to that conversation's topic.

## The server

Authentication happens before the upgrade. Browsers cannot set custom headers on a WebSocket connection, so the client sends its token in a cookie or a query parameter, and the server checks it in `fetch` before calling `server.upgrade`.

```ts
import type { ServerWebSocket } from 'bun'

interface SocketData {
  userId: string
}

const topic = (conversationId: string) => `conversation:${conversationId}`

const server = Bun.serve({
  port: 3000,

  async fetch(req, server) {
    const userId = await authenticate(req) // your session or token check
    if (!userId) return new Response('Unauthorized', { status: 401 })

    if (server.upgrade(req, { data: { userId } })) return
    return new Response('Expected a WebSocket', { status: 400 })
  },

  websocket: {
    async open(ws: ServerWebSocket<SocketData>) {
      for (const id of await conversationIdsFor(ws.data.userId)) {
        ws.subscribe(topic(id))
      }
    },

    async message(ws: ServerWebSocket<SocketData>, raw) {
      const incoming = parseMessage(raw) // validate: conversationId, clientId, body
      if (!incoming) return

      if (!(await isMember(ws.data.userId, incoming.conversationId))) return

      const saved = await saveMessage({ ...incoming, senderId: ws.data.userId })
      server.publish(topic(saved.conversationId), JSON.stringify(saved))
      await notifyOfflineMembers(saved)
    },
  },
})
```

Two details in there are deliberate. The membership check runs on every message, not just on connect, because people leave groups while connected. And `server.publish` sends to every subscriber including the sender, so the sender's other devices and the sending screen all receive the saved message with its server id and timestamp.

## Save first, then broadcast

Write the message to the database before publishing it. If the publish happens first and the write fails, people see a message that does not exist when they reload. The database is the source of truth; the socket is only the fastest way to tell people it changed.

## Make the client resilient

Mobile connections drop constantly: lifts, tunnels, a phone switching from Wi-Fi to mobile data. A chat client has to assume the socket will close.

- **Reconnect with backoff.** Retry after 1 second, then 2, 4, up to a cap, with a little random jitter so thousands of clients do not reconnect at the same instant after a deploy.
- **Catch up after reconnecting.** On reconnect, fetch messages newer than the last one the client has over a normal HTTP request. The socket delivers live messages; the API fills the gap.
- **Send a client id with every message.** The client generates an id before sending and shows the message as pending. When the saved message comes back with the same id, the pending one is replaced instead of duplicated, and a retry after a dropped connection cannot create a second copy.

## Push notifications for everyone else

A WebSocket only reaches people with the app open. For everyone else, send a push notification after the message is saved: through Firebase Cloud Messaging for Android and the web, and APNs for iOS, or a service such as Expo's push API for a React Native app. Group notifications per conversation, and do not notify the sender's own devices.

## When one server is not enough

Bun's topics live in a single process. Run two instances behind a load balancer and a message published on one never reaches sockets connected to the other. The usual fix is to relay publishes through a shared broker such as Redis pub/sub: each instance publishes to Redis, subscribes to it, and forwards what it receives to its local topics. Build the first version on one instance, but keep publishing behind a single function so that change touches one place.

## The takeaway

Real-time chat is mostly ordinary backend work: authentication, membership checks, saving data, and handling failure. Bun's built-in pub/sub takes care of the fan-out, which leaves the time for the parts users actually notice: messages that never go missing and never arrive twice.
