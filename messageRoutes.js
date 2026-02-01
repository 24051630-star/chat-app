
const express = require("express");
const Message = require("../models/Message");
const router = express.Router();

router.get("/:room", async (req, res) => {
  const messages = await Message.find({ room: req.params.room });
  res.json(messages);
});

module.exports = router;
