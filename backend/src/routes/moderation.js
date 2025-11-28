const ModerationLog = require('../models/ModerationLog');
const express = require('express');
const router = express.Router();
const axios = require('axios');
const { moderationLimiter } = require('../middleware/rateLimiter');

// POST /api/moderation/score
// Body: { text: '...' }
// This endpoint supports two provider modes: 'openai' or 'perspective'
router.post('/score', moderationLimiter, async (req,res) => {
  try{
    const { text='' } = req.body;
    const provider = process.env.MODERATION_PROVIDER || 'openai'; // or 'perspective'
    if(provider === 'openai'){
      // OpenAI moderation API (example using REST)
      // Requires OPENAI_API_KEY in env
      const key = process.env.OPENAI_API_KEY;
      if(!key) return res.status(500).json({error:'OpenAI API key not configured'});
      // Call OpenAI Moderation endpoint
      const resp = await axios.post('https://api.openai.com/v1/moderations', { input: text }, {
        headers: { Authorization: `Bearer ${key}` }
      });
      // This returns categories and scores depending on model; we compute a simple risk score
      const results = resp.data;
      // naive scoring: if any category flagged, set score to 80, otherwise 0
      let score = 0;
      if(results && results.results && results.results[0]){
        const r = results.results[0];
        if(r.categories && Object.values(r.categories).some(v=>v===true)) score = 80;
        if(r.category_scores){
          // sum probabilities as heuristic
          score = Math.min(100, Math.round(Object.values(r.category_scores).reduce((a,b)=>a+b,0)*100));
        }
      }
      return res.json({ok:true, provider:'openai', score, raw: results});
    }else{
      // Perspective API (example)
      const key = process.env.PERSPECTIVE_API_KEY;
      if(!key) return res.status(500).json({error:'Perspective API key not configured'});
      const body = {
        comment: { text },
        languages: ['en'],
        requestedAttributes: { TOXICITY: {}, INSULT: {}, THREAT: {}, SEXUALLY_EXPLICIT: {} }
      };
      const resp = await axios.post(`https://commentanalyzer.googleapis.com/v1alpha1/comments:analyze?key=${key}`, body);
      const raw = resp.data;
      // derive score from highest attribute
      let score = 0;
      if(raw && raw.attributeScores){
        const vals = Object.values(raw.attributeScores).map(a=>a.summaryScore.value || 0);
        score = Math.round(Math.max(...vals)*100);
      }
      return res.json({ok:true, provider:'perspective', score, raw});
    }
  }catch(err){
    console.error('moderation err', err.response ? err.response.data : err.message);
    return res.status(500).json({error:'moderation failed', detail: err.message});
  }
});

module.exports = router;
