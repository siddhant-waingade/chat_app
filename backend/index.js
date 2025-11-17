import { WebSocketServer } from "ws";

const wss = new WebSocketServer({ port: 8080 });

wss.on("connection", (ws) => {
  console.log("A user connected");
  ws.on("message", (msg) => {
    wss.clients.forEach((client) => {
      if (client.readyState === 1) {
        client.send(msg.toString());
      }
    });
  });
  ws.on("close", () => {
    console.log("User disconnected");
  });
});

console.log("WebSocket server running on ws://localhost:8080");
