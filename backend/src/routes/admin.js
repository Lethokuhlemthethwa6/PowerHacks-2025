const express = require('express');
const Incident = require('../models/Incident');
const role = require('../middleware/roleMiddleware');
const auth = require('../middleware/authMiddleware');

const router = express.Router();

// Update incident status (admin only)
router.patch('/incidents/:id/status', auth, role('admin'), async (req,res)=>{
  try{
    const {status} = req.body;
    const inc = await Incident.findByIdAndUpdate(
      req.params.id,
      {status},
      {new:true}
    );
    if(!inc) return res.status(404).json({error:'Incident not found'});
    res.json(inc);
  }catch(e){
    res.status(500).json({error:e.message});
  }
});

module.exports = router;
