const mongoose = require("mongoose");
const RequestSchema = new mongoose.Schema({
  residentEmail: String,
  providerEmail: String,
  serviceId: String,
  serviceName: String,
  status: { type: String, default: "pending" },
}, { timestamps: true });
module.exports = mongoose.model("Request", RequestSchema);