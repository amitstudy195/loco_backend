const WebSocket = require("ws");

const {
    startStream,
    receiveChunk,
    stopStream
} = require("../services/streamManager.js");

let wss;

const initSocketServer = (server) => {

    // WebSocket Server Create
    wss = new WebSocket.Server({ server });

    // Browser Connect
    wss.on("connection", (ws) => {

        console.log("✅ Browser Connected");

        // Browser se Data Receive
        ws.on("message", (data, isBinary) => {

            // Video Chunk
            if (isBinary) {

                receiveChunk(data);

                console.log("📹 Video Chunk Size:", data.length);

                return;
            }

            // JSON Data
            try {

                const message = JSON.parse(data.toString());

                switch (message.type) {

                    case "START":

                        console.log("🚀 Start Streaming");

                        startStream(message.streamKey);

                        break;

                    case "STOP":

                        console.log("🛑 Stop Streaming");

                        stopStream();

                        break;

                    default:

                        console.log("⚠ Unknown Message");

                }

            } catch (error) {

                console.log("❌ Invalid JSON:", error.message);

            }

        });

        // Browser Disconnect
        ws.on("close", () => {

            console.log("❌ Browser Disconnected");

            stopStream();

        });

        // Socket Error
        ws.on("error", (error) => {

            console.log("❌ Socket Error:", error.message);

        });

    });

};

module.exports = {
    initSocketServer
};