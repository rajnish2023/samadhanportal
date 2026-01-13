const jwt = require('jsonwebtoken');

exports.ensureAuth = (req, res, next) => {
  const token = req.cookies.token;

  if (!token) {
    return res.redirect('/auth/login');
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    res.clearCookie('token');
    return res.redirect('/auth/login');
  }
};

exports.ensureGuest = (req, res, next) => {
  const token = req.cookies.token;
  if (!token) return next();
  return res.redirect('/user/dashboard');
};

exports.isAdmin = (req, res, next) => {
  const token = req.cookies.token;
  if (!token) return res.redirect('/auth/login');

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    if (decoded.role !== 'admin') return res.send('Access Denied');
    req.user = decoded;
    next();
  } catch {
    res.redirect('/auth/login');
  }
};
