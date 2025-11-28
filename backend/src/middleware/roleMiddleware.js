module.exports = function(roles = []){
  // roles can be a single role string or array of roles
  if(typeof roles === 'string') roles = [roles];
  return function roleMiddleware(req,res,next){
    const user = req.user;
    if(!user) return res.status(401).json({error:'authentication required'});
    if(roles.length && !roles.includes(user.role)) return res.status(403).json({error:'forbidden'});
    next();
  }
}
