const express = require("express");

const router = express.Router();

const {
    connectTwitch,
    getTwitch,
    deleteTwitch
} = require("../controllers/twitchController.js");

router.post("/connect", connectTwitch);

router.get("/", getTwitch);

router.delete("/:id", deleteTwitch);

module.exports = router;