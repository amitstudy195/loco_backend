const mongoose = require("mongoose");

const twitchSchema = new mongoose.Schema(
    {
        streamKey: {
            type: String,
            required: true
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("Twitch", twitchSchema);