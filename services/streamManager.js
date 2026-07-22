const {
    startFFmpeg,
    stopFFmpeg,
    writeChunk
} = require("./ffmpegService.js");

let isStreaming = false;
let currentStreamKey = null;

// Start Stream
const startStream = (streamKey) => {

    if (isStreaming) {

        console.log("⚠ Stream Already Running");

        return;

    }

    currentStreamKey = streamKey;

    startFFmpeg(streamKey);

    isStreaming = true;

    console.log("✅ Twitch Live Started");

};

// Receive Video Chunk
const receiveChunk = (chunk) => {

    if (!isStreaming) {

        return;

    }

    writeChunk(chunk);

};

// Stop Stream
const stopStream = () => {

    if (!isStreaming) {

        return;

    }

    stopFFmpeg();

    isStreaming = false;

    currentStreamKey = null;

    console.log("🛑 Twitch Live Stopped");

};

module.exports = {

    startStream,
    receiveChunk,
    stopStream

};