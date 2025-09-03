const express = require("express");
const requireAuth = require("../middleware/requireAuth");

const router = express.Router();

const {
    getTeams
} = require("../controllers/teams_controller");

router.use(requireAuth);

router.post("/getTeams", getTeams);

module.exports = router;