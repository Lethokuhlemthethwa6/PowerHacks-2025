const mongoose = require('mongoose');

const ModerationLogSchema = new mongoose.Schema({
  text: String,
  score: Number,
  provider: String,
  raw: Object,
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('ModerationLog', ModerationLogSchema);
