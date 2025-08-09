module.exports.verifyAdmin=(req, res, next) =>{
  if (req.session.admin) {
    next();
  } else {
    res.redirect('/admin');
  }
}
module.exports.loginverifyAdmin=(req, res, next) =>{
  if (req.session.admin) {
    res.redirect('/admin/admin-page')
  } 
  next()
}