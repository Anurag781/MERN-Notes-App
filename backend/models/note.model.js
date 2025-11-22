const mongoose = require('mongoose');

const Schema = mongoose.Schema;

const noteSchema = new mongoose.Schema({
  title: { type: String, required: true },
  content: { type: String, required: true },
  tags: { type: [String], default: [] },
  isPinned: { type: Boolean, default: false },
  userId: { type: Schema.Types.ObjectId, required: true, ref: 'User' },  // <-- Fix here
  createdOn: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Note', noteSchema);
