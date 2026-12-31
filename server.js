
const express = require("express");
const cors = require("cors");
const path = require("path");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.get("/health", (req, res) => {
  res.json({
    status: "Rukiya is running",
    mode: "offline"
  });
});

function rukiyaReply(message) {
  const msg = message.toLowerCase().trim();

  if (/^(hi|hello|hey|namaste)\b/.test(msg)) {
    return "Hello! Main Rukiya hoon. Kaise ho?";
  }

  if (msg.includes("time") || msg.includes("samay")) {
    return "Abhi time hai " + new Date().toLocaleTimeString("en-IN");
  }

  if (msg.includes("date") || msg.includes("tarikh")) {
    return "Aaj ki date hai " + new Date().toLocaleDateString("en-IN");
  }

  if (msg.includes("your name") || msg.includes("naam")) {
    return "Mera naam Rukiya hai!";
  }

  if (msg.includes("how are you") || msg.includes("kaise ho")) {
    return "Main ready hoon! Tum kaise ho?";
  }

  if (msg.includes("bye")) {
    return "Bye! Phir baat karenge.";
  }

  return "Main Rukiya hoon. Abhi offline mode mein hoon.";
}

app.post("/chat", (req, res) => {
  const message = req.body.message || "";

  if (typeof message !== "string" || !message.trim()) {
    return res.status(400).json({
      reply: "Please enter a message."
    });
  }

  res.json({
    reply: rukiyaReply(message)
  });
});

const PORT = process.env.PORT || 10000;

app.listen(PORT, "0.0.0.0", () => {
  console.log("Rukiya offline server running on port " + PORT);
});
