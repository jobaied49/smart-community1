const router = require("express").Router();
const Complaint = require("../models/Complaint");

router.get("/", async (req, res) => {
  try {
    const filter = {};
    if (req.query.email) filter.residentEmail = req.query.email;
    const complaints = await Complaint.find(filter).sort({ createdAt: -1 });
    res.json(complaints);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.post("/", async (req, res) => {
  try {
    const complaint = await Complaint.create(req.body);
    res.status(201).json(complaint);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.patch("/:id", async (req, res) => {
  try {
    const complaint = await Complaint.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );
    res.json(complaint);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

module.exports = router;