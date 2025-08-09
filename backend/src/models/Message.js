const mongoose = require('mongoose');

const MessageSchema = new mongoose.Schema({
  message_id: { type: String, required: true, index: true, unique: true },
  wa_id: { type: String, required: true },
  from_me: { type: Boolean, default: false },
  text: { type: String, default: '' },
  timestamp: { type: Date, default: Date.now },
  status: { type: String, enum: ['sent','delivered','read','unknown'], default: 'sent' },
  meta_msg_id: { type: String },
  raw: { type: mongoose.Schema.Types.Mixed }
});

module.exports = mongoose.model('Message', MessageSchema);
