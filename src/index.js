import express from "express";
import WebSocket, { WebSocketServer } from "ws";
import matchRouter from "./modules/matches/match.route.js";

const app = express();
const PORT = 7000;

app.use(express.json());
app.use("/matches", matchRouter);

app.get("/", (req, res) => {
  res.send("Express server is running.");
});

app.listen(PORT, () => {
  console.log(`Express server is running on http://localhost:${PORT}`);
});

// const wss = new WebSocketServer({ port: 8080 });

// wss.on("connection", function connection(ws, request) {
//   const ipAdress = request.socket.remoteAddress;
//   console.log(`New connection from ${ipAdress}`);
//   console.log("A new client connected!");

//   ws.on("message", (rowdata) => {
//     console.log("received: %s", rowdata);

//     wss.clients.forEach((client) => {
//       if (client.readyState === WebSocket.OPEN) {
//         client.send(`rowdata from ${ipAdress}: ${rowdata}`);
//       }
//     });
//   });
//   ws.on("error", (error) => {
//     console.error(`WebSocket error from ${ipAdress}:`, error);
//   });
//   ws.on("close", () => {
//     console.log(`Connection closed from ${ipAdress}`);
//   });
//   ws.send("Welcome to the WebSocket server!");
// });

// console.log("WebSocket server is running on ws://localhost:8080");
