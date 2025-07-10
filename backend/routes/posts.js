const express = require('express');
const router = express.Router();
const multer = require('multer');
const Post = require('../models/post');

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/');
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + '-' + file.originalname);
  }
});
const upload = multer({ storage: storage });

// Get all posts
router.get('/', async (req, res) => {
  const posts = await Post.find().sort({ createdAt: -1 });
  res.json(posts);
});

// Create a new post with image upload
router.post('/', upload.single('image'), async (req, res) => {
  const { title, content } = req.body;
  let imageUrl = '';
  if (req.file) {
    imageUrl = `/uploads/${req.file.filename}`;
  }
  const post = new Post({ title, content, image: imageUrl });
  await post.save();
  res.status(201).json(post);
});

module.exports = router;