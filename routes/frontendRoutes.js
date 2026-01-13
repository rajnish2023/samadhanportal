const express = require("express");
const router = express.Router();
const apiKyc = require("../controllers/frontendController");

router.get("/kyc", apiKyc.getAllKyc);
router.get("/kyc/:id", apiKyc.getKycDetails);
router.patch("/kyc/:id/approve", apiKyc.approveKyc);
router.patch("/kyc/:id/reject", apiKyc.rejectKyc);

module.exports = router;
