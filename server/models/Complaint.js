const mongoose = require("mongoose");
const ComplaintSchema = new mongoose.Schema({
  residentEmail: String,
  description: String,
  status: { type: String, enum: ["pending","resolved"], default: "pending" },
}, { timestamps: true });
module.exports = mongoose.model("Complaint", ComplaintSchema);