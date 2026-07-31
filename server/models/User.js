const mongoose = require("mongoose");
const UserSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  photoURL: String,
  role: { type: String, enum: ["resident","provider","admin"], default: "resident" },
  status: { type: String, default: "active" },
}, { timestamps: true });
module.exports = mongoose.model("User", UserSchema);