const express = require("express")
const requireAuth = require("../middleware/requireAuth")

const router = express.Router()

const {
    createProject,
    getProjectDetails,
    getAdminProjects,
    getMemberProjects,
    getPublicProjects,
    addTeam,
    addMember
} = require("../controllers/projects_controller")

router.use(requireAuth)

router.post("/createproject", createProject)

router.post("/getprojectdetails", getProjectDetails)

router.get("/getcreatedprojects", getAdminProjects)

router.get("/getenrolledprojects", getMemberProjects)

router.get("/getpublicprojects", getPublicProjects)

router.post("/addTeam", addTeam);

router.post("/addMember", addMember);

module.exports =  router