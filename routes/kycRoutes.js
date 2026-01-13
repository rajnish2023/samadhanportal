const express = require('express');
const router = express.Router();

const { ensureAuth } = require('../middlewares/authMiddleware');
const { submitKyc } = require('../controllers/kycController');
const { profileUpload } = require('../middlewares/multer');

const multerFields = [
  { name: 'profilePhoto', maxCount: 1 },
  { name: 'achievementPhotos', maxCount: 10 }
];

router.get('/form', ensureAuth, (req, res) => {
  res.render('kyc/form', { user: req.user });  
});

router.post(
  '/submit',
  ensureAuth,
  profileUpload.fields(multerFields),
  submitKyc
);

module.exports = router;
