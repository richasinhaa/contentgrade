require('dotenv').config();
const OpenAI = require('openai');
const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

async function scoreCaption(text) {
  const prompt = `
You are ViralityGPT. Given an Instagram post caption or short description, score its VIRALITY 0-100 on:
- Hook strength
- Emotion / relatability
- Shareability
- Novelty

Return JSON ONLY:
{"virality": <number 0-100>, "feedback":"short improvement suggestions", "suggested_hook":"<=12 words"}
Caption: """${text}"""
`;
  const resp = await client.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [{ role: "user", content: prompt }],
    max_tokens: 220,
    temperature: 0.6,
  });
  const txt = resp.choices[0].message.content;
  try {
    return JSON.parse(txt);
  } catch (e) {
    const m = txt.match(/\{[\s\S]*\}/);
    if (m) return JSON.parse(m[0]);
    return { virality: 40, feedback: "Model returned unexpected format.", suggested_hook: "" };
  }
}

async function generate30DayPlan(niche, context) {
  const prompt = `
You are GrowthPlanner. Generate a 30-day Instagram content plan for a ${niche} account. 
For each day output JSON with:
- media_type (reel/carousel/image)
- hook (<=12 words)
- caption (<=220 chars)
- cta (short)
- hashtags (array of 8 relevant hashtags)
- virality (0-100 predicted)

Context: ${context}

Return JSON ONLY: {"plan":[...]}
`;
  const resp = await client.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [{ role: "user", content: prompt }],
    max_tokens: 2200,
    temperature: 0.8,
  });
  const txt = resp.choices[0].message.content;
  try {
    const parsed = JSON.parse(txt);
    // normalize items
    parsed.plan = parsed.plan.map(p => ({
      media_type: p.media_type || "image",
      hook: p.hook || "",
      caption: p.caption || "",
      cta: p.cta || "Save this",
      hashtags: Array.isArray(p.hashtags) ? p.hashtags.slice(0,8) : [],
      virality: Math.round(p.virality || 50)
    }));
    return parsed.plan;
  } catch (e) {
    const m = txt.match(/\{[\s\S]*\}/);
    if (m) return JSON.parse(m[0]).plan;
    throw new Error("Could not parse planner output");
  }
}

module.exports = { scoreCaption, generate30DayPlan };
