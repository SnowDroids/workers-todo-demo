// ── EXERCISE 3: Uncomment the entire class below ───────────────────────────
//
// import { DurableObject } from "cloudflare:workers";
//
// export class TodoList extends DurableObject {
//   private connections: Set<WebSocket> = new Set();
//
//   async fetch(request: Request): Promise<Response> {
//     if (request.headers.get("Upgrade") === "websocket") {
//       const pair = new WebSocketPair();
//       this.ctx.acceptWebSocket(pair[1]);
//       this.connections.add(pair[1]);
//       return new Response(null, { status: 101, webSocket: pair[0] });
//     }
//     return new Response("Expected WebSocket", { status: 400 });
//   }
//
//   async webSocketMessage(ws: WebSocket, message: string) {
//     // A client reports a change — broadcast to all other connected clients
//     for (const conn of this.connections) {
//       if (conn !== ws && conn.readyState === WebSocket.OPEN) {
//         conn.send(message);
//       }
//     }
//   }
//
//   async webSocketClose(ws: WebSocket) {
//     this.connections.delete(ws);
//   }
// }
