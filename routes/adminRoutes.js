const express = require('express');
const router = express.Router();
const {ensureAuth,isAdmin} = require('../middlewares/authMiddleware');
const {getAllKyc, approveKyc, rejectKyc} = require('../controllers/adminController');

router.get('/dashboard', ensureAuth, isAdmin, getAllKyc);
router.get('/kyc', ensureAuth, isAdmin, getAllKyc);
router.post('/kyc/:id/approve', ensureAuth, isAdmin, approveKyc);
router.post('/kyc/:id/reject', ensureAuth, isAdmin, rejectKyc);

module.exports = router;
