const router = require("express").Router();

const User = require("../models/User");
const Request = require("../models/Request");
const Event = require("../models/Event");
const Complaint = require("../models/Complaint");


// Stats — no middleware needed
router.get("/stats", async (req, res) => {
  try {
    const [users, providers, requests, events, complaints] =
      await Promise.all([
        User.countDocuments({ role: "resident" }),
        User.countDocuments({ role: "provider" }),
        Request.countDocuments(),
        Event.countDocuments(),
        Complaint.countDocuments(),
      ]);

    res.json({
      users,
      providers,
      requests,
      events,
      complaints,
    });
  } catch (err) {
    res.status(500).json({
      error: err.message,
    });
  }
});


// Make admin
router.get("/make-admin/:email", async (req, res) => {
  try {
    const user = await User.findOneAndUpdate(
      { email: req.params.email },
      { role: "admin" },
      { new: true }
    );

    if (!user) {
      return res.status(404).json({
        error: "User not found!",
      });
    }

    res.json({
      message: `✅ ${user.email} is now Admin!`,
      role: user.role,
    });

  } catch (err) {
    res.status(500).json({
      error: err.message,
    });
  }
});


module.exports = router;