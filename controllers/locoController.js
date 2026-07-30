const Loco = require("../models/Loco.js");

// Save Stream Key
const connectLoco = async (req, res) => {

    try {

        const { streamKey } = req.body;

        if (!streamKey) {
            return res.status(400).json({
                success: false,
                message: "Stream Key Required"
            });
        }

        const loco = await Loco.create({
            streamKey
        });

        res.status(201).json({
            success: true,
            message: "Loco Connected",
            data: loco
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

// Get All Stream Keys
const getLoco = async (req, res) => {

    try {

        const data = await Loco.find();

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
const deleteLoco = async (req, res) => {

    try {

        await Loco.findByIdAndDelete(req.params.id);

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
    connectLoco,
    getLoco,
    deleteLoco
};