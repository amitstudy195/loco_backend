const { spawn } = require("child_process");

let ffmpegProcess = null;

// Start FFmpeg
const startFFmpeg = (streamKey) => {

    if (ffmpegProcess) {

        console.log("⚠ FFmpeg Already Running");

        return ffmpegProcess;

    }

    // Final RTMP Destination
    const outputUrl =
`rtmps://a005fc16e50c.global-contribute.live-video.net:443/app/${streamKey}`;

    ffmpegProcess = spawn("ffmpeg", [

        "-re",

        "-f",
        "webm",

        "-i",
        "pipe:0",

        "-c:v",
        "libx264",

        "-preset",
        "veryfast",

        "-pix_fmt",
        "yuv420p",

        "-c:a",
        "aac",

        "-b:a",
        "128k",

        "-ar",
        "44100",

        "-f",
        "flv",

        outputUrl

    ]);

    // FFmpeg Logs
    ffmpegProcess.stderr.on("data", (data) => {

        console.log(data.toString());

    });

    // stdin Error
    ffmpegProcess.stdin.on("error", (err) => {

        if (err.code !== "EOF" && err.code !== "EPIPE") {

            console.log("FFmpeg stdin Error:", err.message);

        }

    });

    // Process Closed
    ffmpegProcess.on("close", () => {

        console.log("🛑 FFmpeg Closed");

        ffmpegProcess = null;

    });

    // Start Error
    ffmpegProcess.on("error", (err) => {

        console.log("❌ FFmpeg Start Error:", err.message);

        ffmpegProcess = null;

    });

    return ffmpegProcess;

};

// Send Video Chunk
const writeChunk = (chunk) => {

    if (
        ffmpegProcess &&
        ffmpegProcess.stdin &&
        ffmpegProcess.stdin.writable
    ) {

        try {

            ffmpegProcess.stdin.write(chunk);

        } catch (err) {

            console.log("Chunk Write Error:", err.message);

        }

    }

};

// Stop FFmpeg
const stopFFmpeg = () => {

    if (ffmpegProcess) {

        ffmpegProcess.kill("SIGINT");

        ffmpegProcess = null;

    }

};

module.exports = {

    startFFmpeg,

    writeChunk,

    stopFFmpeg

};