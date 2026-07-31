const router = require("express").Router();
const User = require("../models/User");

// ✅ PATCH /profile
router.patch("/profile", async (req, res) => {
  try {
    let { email, name, photoURL } = req.body;

    if (!email) {
      return res.status(400).json({ error: "Email required" });
    }

    email = email.toLowerCase().trim();

    console.log("Profile update for:", email);

    const user = await User.findOneAndUpdate(
      { email },
      { name, photoURL },
      { new: true }
    );

    if (!user) {
      return res.status(404).json({ error: "User not found in DB" });
    }

    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ PATCH role
router.patch("/role/:email", async (req, res) => {
  try {
    const email = decodeURIComponent(req.params.email)
      .toLowerCase()
      .trim();

    const user = await User.findOneAndUpdate(
      { email },
      { role: req.body.role },
      { new: true }
    );

    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ PATCH status
router.patch("/status/:email", async (req, res) => {
  try {
    const email = decodeURIComponent(req.params.email)
      .toLowerCase()
      .trim();

    const user = await User.findOneAndUpdate(
      { email },
      { status: req.body.status },
      { new: true }
    );

    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ GET all users
router.get("/", async (req, res) => {
  try {
    const filter = {};

    if (req.query.role) {
      filter.role = req.query.role;
    }

    const users = await User.find(filter);

    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ GET user by email
router.get("/:email", async (req, res) => {
  try {
    const email = decodeURIComponent(req.params.email)
      .toLowerCase()
      .trim();

    const user = await User.findOne({ email });

    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ POST create user
router.post("/", async (req, res) => {
  try {
    let { email, name, photoURL, role } = req.body;

    email = email.toLowerCase().trim();

    const exists = await User.findOne({ email });

    if (exists) {
      return res.json(exists);
    }

    const user = await User.create({
      email,
      name,
      photoURL,
      role: role || "resident",
      status: role === "provider" ? "pending" : "active",
    });

    res.status(201).json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ DELETE user
router.delete("/:email", async (req, res) => {
  try {
    const email = decodeURIComponent(req.params.email)
      .toLowerCase()
      .trim();

    await User.findOneAndDelete({ email });

    res.json({ message: "Deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;