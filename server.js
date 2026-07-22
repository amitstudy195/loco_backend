const http = require("http");
require("dotenv").config();

const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db.js");
const { initSocketServer } = require("./websocket/socketServer.js");

const app = express();

// Database Connection
connectDB();

// Middlewares
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/twitch", require("./routes/twitchRoutes.js"));

// Home Route
app.get("/", (req, res) => {
    res.send("Twitch Live Streaming API Running...");
});

// Create HTTP Server
const server = http.createServer(app);

// Initialize WebSocket
initSocketServer(server);

// Port
const PORT = process.env.PORT || 5000;

// Start Server
server.listen(PORT, () => {
    console.log(`🚀 Server Running On Port ${PORT}`);
});