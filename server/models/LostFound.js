const mongoose = require("mongoose");

const LostFoundSchema = new mongoose.Schema({
  email: String,
  name: String,
  title: String,
  description: String,
  type: { type: String, enum: ["lost", "found"] },
  status: { type: String, default: "open" },
  foundByEmail: String,
  foundByName: String,
}, { timestamps: true });

module.exports = mongoose.model("LostFound", LostFoundSchema);