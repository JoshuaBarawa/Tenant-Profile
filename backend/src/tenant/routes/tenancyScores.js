
const router = require("express").Router();
const TenancyScore = require("../../models/TenancyScore");


router.get("/tenant/:tenantId", async (req, res) => {
  const scores = await TenancyScore.findAll({
    where: { tenant_id: req.params.tenantId },
    order: [["review_date", "DESC"]],
  });
  res.json(scores);
});

router.post("/", async (req, res) => {
  try {
    const score = await TenancyScore.create(req.body);
    res.status(201).json(score);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.delete("/:id", async (req, res) => {
  const score = await TenancyScore.findByPk(req.params.id);
  if (!score) return res.status(404).json({ error: "Score not found" });
  await score.destroy();
  res.json({ message: "Score deleted" });
});

module.exports = router;