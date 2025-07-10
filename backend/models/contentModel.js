const mongoose = require('mongoose');

const contentSchema = new mongoose.Schema({
  title: String,
  description: String,
  category: String,
  downloadLink: String,
  thumbnail: String
});

module.exports = mongoose.model('Content', contentSchema);

