const router = require("express").Router();
const Service = require("../models/Service");
const Request = require("../models/Request");

router.get("/", async (req, res) => {
  try {
    const filter = {};
    if (req.query.provider) filter.providerEmail = req.query.provider;
    const services = await Service.find(filter);
    const servicesWithStatus = await Promise.all(
      services.map(async (s) => {
        const activeRequest = await Request.findOne({
          serviceId: s._id.toString(),
          status: "accepted",
        });
        return { ...s.toObject(), isBooked: !!activeRequest };
      })
    );
    res.json(servicesWithStatus);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.get("/:id", async (req, res) => {
  try {
    const service = await Service.findById(req.params.id);
    if (!service) return res.status(404).json({ error: "Not found" });
    const activeRequest = await Request.findOne({
      serviceId: req.params.id,
      status: "accepted",
    });
    res.json({ ...service.toObject(), isBooked: !!activeRequest });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.post("/", async (req, res) => {
  try {
    const service = await Service.create(req.body);
    res.status(201).json(service);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.put("/:id", async (req, res) => {
  try {
    const service = await Service.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(service);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.delete("/:id", async (req, res) => {
  try {
    await Service.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted" });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

module.exports = router;