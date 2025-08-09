const express = require('express');
const router = express.Router();
const Message = require('../models/Message');

// GET chats grouped by wa_id (last message)
router.get('/chats', async (req, res) => {
  try {
    const agg = await Message.aggregate([
      { $sort: { timestamp: -1 } },
      { $group: { _id: "$wa_id", lastMessage: { $first: "$$ROOT" }, count: { $sum: 1 } } },
      { $sort: { "lastMessage.timestamp": -1 } }
    ]);
    res.json(agg);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET messages for a chat
router.get('/chats/:wa_id/messages', async (req, res) => {
  try {
    const messages = await Message.find({ wa_id: req.params.wa_id }).sort({ timestamp: 1 });
    res.json(messages);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST send/save a message
router.post('/chats/:wa_id/messages', async (req, res) => {
  try {
    const { text, from_me } = req.body;
    const timestamp = new Date();
    const message_id = `local_${Date.now()}_${Math.floor(Math.random()*10000)}`;
    const msg = new Message({
      message_id,
      wa_id: req.params.wa_id,
      from_me: !!from_me,
      text,
      timestamp,
      status: 'sent',
      raw: { demo: true }
    });
    await msg.save();

    if (req.app.get('io')) {
      req.app.get('io').to(req.params.wa_id).emit('new_message', msg);
    }

    res.status(201).json(msg);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
