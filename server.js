// =============================================
//  Real-Time Chat App - Backend (server.js)
//  Built with Node.js + Express + Socket.io
// =============================================

const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const path = require("path");

// --- App Setup ---
const app = express();
const server = http.createServer(app);
const io = new Server(server);

// Serve static files (HTML, CSS, JS) from the "public" folder
app.use(express.static(path.join(__dirname, "public")));

// Keep track of connected users
let users = {};

// --- Socket.io Events ---
io.on("connection", (socket) => {
  console.log("A user connected:", socket.id);

  // When a new user joins with a username
  socket.on("join", (username) => {
    users[socket.id] = username;
    console.log(`${username} joined the chat`);

    // Tell everyone that this user joined
    io.emit("user_joined", {
      message: `${username} joined the chat 👋`,
      userCount: Object.keys(users).length,
    });

    // Send updated user list to everyone
    io.emit("update_users", Object.values(users));
  });

  // When a user sends a message
  socket.on("send_message", (data) => {
    const username = users[socket.id] || "Anonymous";
    console.log(`Message from ${username}: ${data.message}`);

    // Broadcast the message to all connected users
    io.emit("receive_message", {
      username: username,
      message: data.message,
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    });
  });

  // When a user is typing
  socket.on("typing", () => {
    const username = users[socket.id];
    if (username) {
      socket.broadcast.emit("user_typing", username);
    }
  });

  // When a user stops typing
  socket.on("stop_typing", () => {
    socket.broadcast.emit("user_stop_typing");
  });

  // When a user disconnects
  socket.on("disconnect", () => {
    const username = users[socket.id];
    if (username) {
      console.log(`${username} left the chat`);
      delete users[socket.id];

      // Tell everyone that this user left
      io.emit("user_left", {
        message: `${username} left the chat 👋`,
        userCount: Object.keys(users).length,
      });

      // Send updated user list to everyone
      io.emit("update_users", Object.values(users));
    }
  });
});

// --- Start Server ---
const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`✅ Server is running on http://localhost:${PORT}`);
});
