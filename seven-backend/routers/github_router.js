const express = require("express");
var router = express.Router();

const { getAccessToken, getUserDetails } = require("../controllers/github_controller");

router.post("/getAccessToken", getAccessToken);
router.get("/getUserDetails", getUserDetails);

module.exports = router;