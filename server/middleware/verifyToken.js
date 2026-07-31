const admin = require("../firebaseAdmin");
const User = require("../models/User");

const verifyToken = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ error: "Unauthorized - No Token" });
    }

    const token = authHeader.split(" ")[1];

    const decoded = await admin.auth().verifyIdToken(token);

    req.decoded = decoded;

    next();
  } catch (err) {
    return res.status(401).json({ error: "Invalid Token" });
  }
};

const verifyAdmin = async (req, res, next) => {
  try {
    const email = req.decoded.email;

    const user = await User.findOne({ email });

    if (!user || user.role !== "admin") {
      return res.status(403).json({ error: "Forbidden - Admin Only" });
    }

    next();
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};

module.exports = {
  verifyToken,
  verifyAdmin,
};