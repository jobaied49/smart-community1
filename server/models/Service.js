const mongoose = require("mongoose");
const ServiceSchema = new mongoose.Schema({
  providerEmail: String,
  serviceName: String,
  category: String,
  price: Number,
  description: String,
}, { timestamps: true });
module.exports = mongoose.model("Service", ServiceSchema);