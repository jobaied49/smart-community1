const router = require("express").Router();
const Review = require("../models/Review");

router.get("/:serviceId", async (req, res) => {
  try {
    const reviews = await Review.find({ serviceId: req.params.serviceId }).sort({ createdAt: -1 });
    res.json(reviews);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.post("/", async (req, res) => {
  try {
    const review = await Review.create(req.body);
    res.status(201).json(review);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

module.exports = router;