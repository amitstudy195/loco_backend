const mongoose = require("mongoose");

const locoSchema = new mongoose.Schema(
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

module.exports = mongoose.model("Loco", locoSchema);