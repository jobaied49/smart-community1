const mongoose = require("mongoose");
const ReviewSchema = new mongoose.Schema({
  serviceId: String,
  residentEmail: String,
  rating: { type: Number, min: 1, max: 5 },
  comment: String,
}, { timestamps: true });
module.exports = mongoose.model("Review", ReviewSchema);