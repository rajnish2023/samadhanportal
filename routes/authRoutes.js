const router = require('express').Router();
const c = require('../controllers/authController');

router.get('/login',(r,s)=>s.render('auth/login'));
router.get('/register',(r,s)=>s.render('auth/register'));
router.get('/forgotpassword',(r,s)=>s.render('auth/forgotpassword'));
router.post('/login',c.login);
router.post('/register',c.register);
router.get('/logout',c.logout);

module.exports = router;
