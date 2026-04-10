# 💬 Real-Time Chat Application

A simple real-time chat application built using **Node.js**, **Express**, and **Socket.io**.  
Users can join a shared chat room, send messages, and see who else is online — all in real time.

---

## 🖥️ Output / Screenshots

### Join Screen
![Join Screen](screenshots/join-screen.png)

### Chat Screen
![Chat Screen](screenshots/chat-screen.png)

---

## ✨ Features

- 🔴 Real-time messaging using **Socket.io (WebSockets)**
- 👤 Enter a username to join the chat
- 🟢 See who is currently online (sidebar)
- ✍️ Typing indicator — see when someone is typing
- 📢 Join/leave notifications for all users
- 📱 Responsive design (works on mobile too)

---

## 🛠️ Tech Stack

| Layer    | Technology           |
|----------|----------------------|
| Backend  | Node.js + Express    |
| Sockets  | Socket.io            |
| Frontend | HTML, CSS, JavaScript|

---

## 📁 Project Structure

```
chat-app/
│
├── server.js          ← Backend server (Node.js + Socket.io)
├── package.json       ← Project dependencies
│
└── public/            ← Frontend files (served statically)
    ├── index.html     ← Main HTML page
    ├── style.css      ← Styling
    └── app.js         ← Frontend Socket.io logic
```

---

## 🚀 How to Run Locally

### Step 1 — Clone the Repository
```bash
git clone https://github.com/YOUR_USERNAME/chat-app.git
cd chat-app
```

### Step 2 — Install Dependencies
```bash
npm install
```

### Step 3 — Start the Server
```bash
npm start
```

### Step 4 — Open in Browser
Go to: [http://localhost:3000](http://localhost:3000)

> 💡 Open in **two different browser tabs** to test the real-time messaging!

---

## ⚙️ How It Works

### Backend (`server.js`)
1. Express serves the frontend HTML/CSS/JS files.
2. Socket.io listens for WebSocket connections.
3. When a user joins → server broadcasts a "user joined" message to everyone.
4. When a user sends a message → server broadcasts it to all connected users.
5. When a user disconnects → server broadcasts a "user left" message.

### Frontend (`public/app.js`)
1. The browser connects to the server using Socket.io.
2. On joining, emits a `join` event with the username.
3. Sends messages using the `send_message` event.
4. Listens for `receive_message` to display incoming messages.
5. Shows typing indicators using `typing` / `stop_typing` events.

---

## 📡 Socket.io Events

| Event            | Direction            | Description                         |
|------------------|----------------------|-------------------------------------|
| `join`           | Client → Server      | User joins with their username      |
| `send_message`   | Client → Server      | User sends a chat message           |
| `typing`         | Client → Server      | User started typing                 |
| `stop_typing`    | Client → Server      | User stopped typing                 |
| `receive_message`| Server → All Clients | Broadcast a new message             |
| `user_joined`    | Server → All Clients | Notify everyone a user joined       |
| `user_left`      | Server → All Clients | Notify everyone a user left         |
| `update_users`   | Server → All Clients | Updated list of online users        |
| `user_typing`    | Server → Other Clients | Show typing indicator             |
| `user_stop_typing`| Server → Other Clients | Hide typing indicator            |

---

## 👨‍💻 Author

Made by [Your Name]  
GitHub: [@your_username](https://github.com/your_username)

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
