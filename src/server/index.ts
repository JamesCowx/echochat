import express from "express";
import { createServer } from "http";
import { Server } from "socket.io";
const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer, { cors: { origin: "*" } });
const messages: any[] = [];
io.on("connection", (socket) => {
  console.log("User connected:", socket.id);
  socket.emit("messages:init", messages);
  socket.on("message:send", (data) => { const msg = { id: Date.now().toString(), userId: socket.id, username: data.username, text: data.text, timestamp: new Date().toISOString(), type: "text" }; messages.push(msg); io.emit("message:new", msg); });
  socket.on("typing:start", (data) => { socket.broadcast.emit("typing:update", { userId: socket.id, username: data.username, typing: true }); });
  socket.on("typing:stop", () => { socket.broadcast.emit("typing:update", { userId: socket.id, typing: false }); });
  socket.on("disconnect", () => console.log("User disconnected:", socket.id));
});
httpServer.listen(3001, () => console.log("EchoChat running on port 3001"));
