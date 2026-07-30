const express = require("express");

const router = express.Router();

const {
    connectLoco,
    getLoco,
    deleteLoco
} = require("../controllers/locoController.js");

// Connect Loco Channel
router.post("/connect", connectLoco);

// Get All Loco Channels
router.get("/", getLoco);

// Delete Loco Channel
router.delete("/:id", deleteLoco);

module.exports = router;