const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

require("./firebaseAdmin"); // Firebase Admin

const errorHandler = require("./middleware/errorHandler");

const app = express();

app.use(cors());
app.use(express.json());

mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.error("❌ MongoDB Error:", err));

app.use("/users", require("./routes/users"));
app.use("/services", require("./routes/services"));
app.use("/requests", require("./routes/requests"));
app.use("/notices", require("./routes/notices"));
app.use("/events", require("./routes/events"));
app.use("/complaints", require("./routes/complaints"));
app.use("/reviews", require("./routes/reviews"));
app.use("/lostfound", require("./routes/lostfound"));
app.use("/admin", require("./routes/admin"));
app.use("/chatbot", require("./routes/chatbot"));

app.get("/", (req, res) => res.send("CiviNest API running ✅"));

// Global error handler
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});