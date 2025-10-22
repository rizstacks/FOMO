const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const cors = require("cors");

const app = express();
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: "*" } });

app.use(cors());
app.use(express.json());

io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  // Store username for each connected socket
  socket.on("join", (username) => {
    socket.username = username; // attach username to socket
    io.emit("chatMessage", { username: "System", text: `${username} joined the chat` });
  });

  socket.on("chatMessage", (text) => {
    const username = socket.username || "Anonymous";
    io.emit("chatMessage", { username, text });
  });

  socket.on("disconnect", () => {
    if (socket.username) {
      io.emit("chatMessage", { username: "System", text: `${socket.username} left the chat` });
    }
    console.log("User disconnected:", socket.id);
  });
});


server.listen(5000, () => console.log("Server running on port 5000"));

