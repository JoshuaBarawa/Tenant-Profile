const router = require("express").Router();
const RentalHistory = require("../../models/RentalHistory");
const Tenant = require("../../models/Tenant");

router.get("/", async (req, res) => {
  const records = await RentalHistory.findAll({ include: Tenant });
  res.json(records);
});

router.get("/:id", async (req, res) => {
  const record = await RentalHistory.findByPk(req.params.id, { include: Tenant });
  if (!record) return res.status(404).json({ error: "Record not found" });
  res.json(record);
});

router.post("/", async (req, res) => {
  try {
    const record = await RentalHistory.create(req.body);
    res.status(201).json(record);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.patch("/:id/status", async (req, res) => {
  const record = await RentalHistory.findByPk(req.params.id);
  if (!record) return res.status(404).json({ error: "Record not found" });
  await record.update({ status: req.body.status, lease_end: req.body.lease_end });
  res.json(record);
});

module.exports = router;