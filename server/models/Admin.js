const router = require("express").Router();
const User = require("../models/User");
const Request = require("../models/Request");
const Event = require("../models/Event");
const Complaint = require("../models/Complaint");
const Service = require("../models/Service");

router.get("/stats", async (req, res) => {
  const [users, providers, requests, events, complaints] = await Promise.all([
    User.countDocuments({ role: "resident" }),
    User.countDocuments({ role: "provider" }),
    Request.countDocuments(),
    Event.countDocuments(),
    Complaint.countDocuments(),
  ]);
  res.json({ users, providers, requests, events, complaints });
});

module.exports = router;