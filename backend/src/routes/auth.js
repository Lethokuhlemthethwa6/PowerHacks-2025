const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

// signup
router.post('/signup', async (req,res) => {
  try{
    const {name,email,password} = req.body;
    if(!email || !password) return res.status(400).json({error:'email & password required'});
    const exists = await User.findOne({email});
    if(exists) return res.status(400).json({error:'user exists'});
    const hash = await bcrypt.hash(password, 10);
    const user = await User.create({name, email, passwordHash: hash});
    res.json({ok:true, userId: user._id});
  }catch(err){ console.error(err); res.status(500).json({error:'server'})}
});

// login
router.post('/login', async (req,res) => {
  try{
    const {email,password} = req.body;
    const user = await User.findOne({email});
    if(!user) return res.status(400).json({error:'invalid'});
    const match = await bcrypt.compare(password, user.passwordHash);
    if(!match) return res.status(400).json({error:'invalid'});
    const token = jwt.sign({id:user._id}, process.env.JWT_SECRET || 'devsecret', {expiresIn:'7d'});
    res.json({ok:true, token, user:{id:user._id, name:user.name, email:user.email}});
  }catch(err){ console.error(err); res.status(500).json({error:'server'})}
});

module.exports = router;
