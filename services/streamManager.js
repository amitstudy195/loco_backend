const {
    startFFmpeg,
    stopFFmpeg,
    writeChunk
} = require("./ffmpegService.js");

let isStreaming = false;

let currentStreamKey = null;

let currentRtmpUrl = null;

// Start Stream
const startStream = (streamKey) => {

    if (isStreaming) {

        console.log("⚠ Stream Already Running");

        return;

    }

    currentRtmpUrl = rtmpUrl;

    currentStreamKey = streamKey;

    startFFmpeg(rtmpUrl, streamKey);

    isStreaming = true;

    console.log("✅ Loco Live Started");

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

    currentRtmpUrl = null;

    console.log("🛑 Loco Live Stopped");

};

module.exports = {

    startStream,
    receiveChunk,
    stopStream

};