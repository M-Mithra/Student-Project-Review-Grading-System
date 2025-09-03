const express = require("express");

const router = express.Router();

const { createOTP, checkOTP } = require("../controllers/otp_controller");

router.post("/create", createOTP);

router.post("/check", checkOTP);

module.exports = router;