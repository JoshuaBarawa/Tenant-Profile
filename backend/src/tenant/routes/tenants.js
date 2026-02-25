
const router = require("express").Router();
const Tenant = require("../../models/Tenant");
const RentalHistory = require("../../models/RentalHistory");
const TenancyScore = require("../../models/TenancyScore");
const { Sequelize } = require("sequelize");

router.get("/", async (req, res) => {
  const tenants = await Tenant.findAll();
  res.json(tenants);
});

router.get("/:id", async (req, res) => {
  const tenant = await Tenant.findByPk(req.params.id, {
    include: [
      {
        model: RentalHistory,
        order: [["lease_start", "DESC"]],
      },
      {
        model: TenancyScore,
        order: [["review_date", "DESC"]],
      },
    ],
  });
  if (!tenant) return res.status(404).json({ error: "Tenant not found" });

  const scores = tenant.TenancyScores || [];
  const avg = scores.length
    ? (scores.reduce((s, r) => s + r.score, 0) / scores.length).toFixed(1)
    : null;

  res.json({ ...tenant.toJSON(), overall_tenancy_score: avg });
});

router.post("/", async (req, res) => {
  try {
    const tenant = await Tenant.create(req.body);
    res.status(201).json(tenant);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});


router.put("/:id", async (req, res) => {
  const tenant = await Tenant.findByPk(req.params.id);
  if (!tenant) return res.status(404).json({ error: "Tenant not found" });
  await tenant.update(req.body);
  res.json(tenant);
});

router.delete("/:id", async (req, res) => {
  const tenant = await Tenant.findByPk(req.params.id);
  if (!tenant) return res.status(404).json({ error: "Tenant not found" });
  await tenant.destroy();
  res.json({ message: "Tenant deleted" });
});

module.exports = router;