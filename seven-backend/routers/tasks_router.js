const express = require("express");
const requireAuth = require("../middleware/requireAuth");

const router = express.Router();

const {
    createTask,
    getTasks,
    getTaskDetails
} = require("../controllers/tasks_controller");

router.use(requireAuth);

router.post("/createTask", createTask);

router.post("/gettasks", getTasks);

router.post("/gettaskdetails", getTaskDetails);

module.exports = router;