const Twitch = require("../models/Twitch.js");

// Save Stream Key
const connectTwitch = async (req, res) => {

    try {

        const { streamKey } = req.body;

        if (!streamKey) {
            return res.status(400).json({
                success: false,
                message: "Stream Key Required"
            });
        }

        const twitch = await Twitch.create({
            streamKey
        });

        res.status(201).json({
            success: true,
            message: "Twitch Connected",
            data: twitch
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

// Get All Stream Keys
const getTwitch = async (req, res) => {

    try {

        const data = await Twitch.find();

        res.json({
            success: true,
            data
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

// Delete Stream Key
const deleteTwitch = async (req, res) => {

    try {

        await Twitch.findByIdAndDelete(req.params.id);

        res.json({
            success: true,
            message: "Deleted Successfully"
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

module.exports = {
    connectTwitch,
    getTwitch,
    deleteTwitch
};