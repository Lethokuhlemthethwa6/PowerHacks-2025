const jwt = require('jsonwebtoken');
const User = require('../models/User');

module.exports = async function authMiddleware(req, res, next) {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;
  if(!token) {
    req.user = null;
    return next();
  }
  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET || 'devsecret');
    const user = await User.findById(payload.id).select('-passwordHash');
    if(!user) return res.status(401).json({error:'invalid token'});
    req.user = user;
    next();
  }catch(err){
    console.error('auth err', err);
    return res.status(401).json({error:'invalid token'});
  }
}
