const express = require("express");
const router = express.Router();
const Post = require("../models/Post");
const { cloudinary, upload } = require("../cloudinary");

// ─────────────────────────────────────────────
// POST /api/posts — Create a new post (with optional image)
// ─────────────────────────────────────────────
router.post("/", upload.single("image"), async (req, res) => {
  try {
    const { title, content } = req.body;

    if (!title || !content) {
      return res.status(400).json({ error: "Title and content are required." });
    }

    const postData = { title, content };

    // If an image was uploaded, save the Cloudinary URL
    if (req.file) {
      postData.imageUrl = req.file.path;
      postData.imagePublicId = req.file.filename;
    }

    const newPost = await Post.create(postData);
    res.status(201).json({ message: "Post created successfully!", post: newPost });
  } catch (error) {
    console.error("❌ FULL ERROR:", error);
    res.status(500).json({ error: error.message });
  }
});

// ─────────────────────────────────────────────
// GET /api/posts — Fetch all posts
// ─────────────────────────────────────────────
router.get("/", async (req, res) => {
  try {
    const posts = await Post.find().sort({ createdAt: -1 });
    res.status(200).json({ count: posts.length, posts });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ─────────────────────────────────────────────
// GET /api/posts/:id — Fetch single post
// ─────────────────────────────────────────────
router.get("/:id", async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ error: "Post not found." });
    res.status(200).json(post);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ─────────────────────────────────────────────
// DELETE /api/posts/:id — Delete post + its image from Cloudinary
// ─────────────────────────────────────────────
router.delete("/:id", async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ error: "Post not found." });

    // Delete image from Cloudinary if it exists
    if (post.imagePublicId) {
      await cloudinary.uploader.destroy(post.imagePublicId);
    }

    await Post.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: "Post deleted successfully!" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;