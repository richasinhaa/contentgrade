const express = require('express');
const router = express.Router();
const { scoreCaption } = require('../services/openaiService');

function gradeFromScore(score) {
  if (score >= 85) return "A+";
  if (score >= 70) return "A";
  if (score >= 55) return "B";
  if (score >= 40) return "C";
  return "D";
}

router.post('/', async (req, res) => {
  try {
    const { captions, handle } = req.body || {};
    let texts = [];

    if (handle) {
      texts = [`Profile: ${handle}. Provide an overall content summary and a sample caption to analyze.`];
    } else if (Array.isArray(captions) && captions.length > 0) {
      texts = captions.slice(0,5);
    } else {
      return res.status(400).json({ error: "Provide captions or handle" });
    }

    const posts = [];
    let sum = 0;
    for (let t of texts) {
      const out = await scoreCaption(t);
      const v = out.virality ?? 40;
      posts.push({ text: t, virality: v, feedback: out.feedback ?? "", suggested_hook: out.suggested_hook ?? "" });
      sum += v;
    }
    const avg = posts.length ? sum / posts.length : 40;
    const grade = gradeFromScore(avg);

    res.json({
      grade,
      averageVirality: Math.round(avg),
      summary: `Average virality ${Math.round(avg)} — ${grade} grade.`,
      posts
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message || String(err) });
  }
});

module.exports = router;
