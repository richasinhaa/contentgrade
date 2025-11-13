const express = require('express');
const router = express.Router();
const { generate30DayPlan } = require('../services/openaiService');
const db = require('../db/db');

router.post('/', async (req, res) => {
  try {
    const { niche = "small business", context = "" } = req.body || {};
    const plan = await generate30DayPlan(niche, context);

    // save plan to sqlite (optional)
    try {
      const id = db.savePlan(niche, JSON.stringify(plan));
      // return id if needed
      res.json({ plan, id });
    } catch (e) {
      console.warn("DB save failed:", e);
      res.json({ plan });
    }
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message || String(err) });
  }
});

module.exports = router;
