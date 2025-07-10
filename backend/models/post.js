const mongoose = require('mongoose');

const postSchema = new mongoose.Schema({
  title: String,
  content: String,
  image: String, // This will store the image URL
}, { timestamps: true });

module.exports = mongoose.model('Post', postSchema);