const router = require("express").Router();
const Request = require("../models/Request");
const Service = require("../models/Service");

router.get("/", async (req, res) => {
  try {
    const filter = {};
    if (req.query.email) filter.residentEmail = req.query.email;
    if (req.query.provider) filter.providerEmail = req.query.provider;
    if (req.query.status) filter.status = req.query.status;
    const requests = await Request.find(filter).sort({ createdAt: -1 });
    res.json(requests);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.post("/", async (req, res) => {
  try {
    const { residentEmail, serviceId } = req.body;
    const service = await Service.findById(serviceId);
    const request = await Request.create({
      residentEmail,
      serviceId,
      providerEmail: service?.providerEmail,
      serviceName: service?.serviceName,
      status: "pending",
    });
    res.status(201).json(request);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.patch("/:id", async (req, res) => {
  try {
    const request = await Request.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );
    res.json(request);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.delete("/:id", async (req, res) => {
  try {
    await Request.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted" });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

module.exports = router;