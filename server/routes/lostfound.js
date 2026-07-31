const router = require("express").Router();
const LostFound = require("../models/LostFound");

// Get all posts
router.get("/", async (req, res) => {
  try {
    const posts = await LostFound.find().sort({ createdAt: -1 });
    res.json(posts);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Create post
router.post("/", async (req, res) => {
  try {
    const post = await LostFound.create(req.body);
    res.status(201).json(post);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update post (resolve, foundBy etc)
router.patch("/:id", async (req, res) => {
  try {
    const post = await LostFound.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!post) return res.status(404).json({ error: "Post not found" });
    res.json(post);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Delete post
router.delete("/:id", async (req, res) => {
  try {
    const post = await LostFound.findByIdAndDelete(req.params.id);
    if (!post) return res.status(404).json({ error: "Post not found" });
    res.json({ message: "Deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;