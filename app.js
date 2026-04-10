// =============================================
//  Real-Time Chat App - Frontend (app.js)
//  Connects to Socket.io server and handles UI
// =============================================

// Connect to the Socket.io server
const socket = io();

// --- Get DOM Elements ---
const joinScreen     = document.getElementById("joinScreen");
const chatScreen     = document.getElementById("chatScreen");
const usernameInput  = document.getElementById("usernameInput");
const joinBtn        = document.getElementById("joinBtn");
const leaveBtn       = document.getElementById("leaveBtn");
const messageInput   = document.getElementById("messageInput");
const sendBtn        = document.getElementById("sendBtn");
const messagesBox    = document.getElementById("messagesBox");
const userList       = document.getElementById("userList");
const onlineCount    = document.getElementById("onlineCount");
const typingIndicator = document.getElementById("typingIndicator");
const typingText     = document.getElementById("typingText");

// Store the current user's name
let myUsername = "";
let typingTimeout;

// =============================================
//  JOIN CHAT
// =============================================
function joinChat() {
  const username = usernameInput.value.trim();
  if (!username) {
    alert("Please enter your name!");
    return;
  }

  myUsername = username;

  // Switch screens
  joinScreen.classList.add("hidden");
  chatScreen.classList.remove("hidden");

  // Tell the server we joined
  socket.emit("join", myUsername);

  // Focus the message input
  messageInput.focus();
}

// Click the join button
joinBtn.addEventListener("click", joinChat);

// Press Enter to join
usernameInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") joinChat();
});

// =============================================
//  LEAVE CHAT
// =============================================
leaveBtn.addEventListener("click", () => {
  // Reload the page to reset everything
  window.location.reload();
});

// =============================================
//  SEND A MESSAGE
// =============================================
function sendMessage() {
  const message = messageInput.value.trim();
  if (!message) return;

  // Send message to the server
  socket.emit("send_message", { message });

  // Clear the input
  messageInput.value = "";

  // Stop the typing indicator
  socket.emit("stop_typing");
}

// Click the send button
sendBtn.addEventListener("click", sendMessage);

// Press Enter to send
messageInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") sendMessage();
});

// =============================================
//  TYPING INDICATOR
// =============================================
messageInput.addEventListener("input", () => {
  // Tell the server that we are typing
  socket.emit("typing");

  // Stop typing after 1.5 seconds of no input
  clearTimeout(typingTimeout);
  typingTimeout = setTimeout(() => {
    socket.emit("stop_typing");
  }, 1500);
});

// =============================================
//  SOCKET.IO EVENT LISTENERS (from server)
// =============================================

// Someone sent a message
socket.on("receive_message", (data) => {
  const isMe = data.username === myUsername;
  addMessage(data.username, data.message, data.time, isMe);
});

// A user joined the chat
socket.on("user_joined", (data) => {
  addSystemMessage(data.message);
  updateOnlineCount(data.userCount);
});

// A user left the chat
socket.on("user_left", (data) => {
  addSystemMessage(data.message);
  updateOnlineCount(data.userCount);
});

// Updated user list
socket.on("update_users", (users) => {
  userList.innerHTML = "";
  users.forEach((user) => {
    const li = document.createElement("li");
    li.textContent = user;
    if (user === myUsername) {
      li.classList.add("is-me");
      li.textContent += " (you)";
    }
    userList.appendChild(li);
  });
});

// Someone is typing
socket.on("user_typing", (username) => {
  typingIndicator.classList.remove("hidden");
  typingText.textContent = `${username} is typing...`;
});

// Someone stopped typing
socket.on("user_stop_typing", () => {
  typingIndicator.classList.add("hidden");
});

// =============================================
//  HELPER FUNCTIONS
// =============================================

// Add a chat message bubble to the UI
function addMessage(username, message, time, isMe) {
  // Remove the welcome message if it's still showing
  const welcome = messagesBox.querySelector(".welcome-msg");
  if (welcome) welcome.remove();

  const div = document.createElement("div");
  div.classList.add("message", isMe ? "mine" : "other");

  div.innerHTML = `
    <div class="msg-meta">
      <span class="username">${isMe ? "You" : username}</span>
      <span class="time">${time}</span>
    </div>
    <div class="msg-bubble">${escapeHTML(message)}</div>
  `;

  messagesBox.appendChild(div);
  scrollToBottom();
}

// Add a system notification (user joined/left)
function addSystemMessage(message) {
  const div = document.createElement("div");
  div.classList.add("system-msg");
  div.textContent = message;
  messagesBox.appendChild(div);
  scrollToBottom();
}

// Update the online user count in the header
function updateOnlineCount(count) {
  onlineCount.textContent = `${count} online`;
}

// Auto scroll to the latest message
function scrollToBottom() {
  messagesBox.scrollTop = messagesBox.scrollHeight;
}

// Prevent XSS - escape special HTML characters
function escapeHTML(text) {
  const div = document.createElement("div");
  div.appendChild(document.createTextNode(text));
  return div.innerHTML;
}
