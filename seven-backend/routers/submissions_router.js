const express = require("express");
const multer = require('multer');
const requireAuth = require("../middleware/requireAuth");

const router = express.Router();

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        const uploadPath = __dirname + `/../uploads`;
        console.log('UploadPath:', uploadPath);
        cb(null, uploadPath);
    },
    filename: function (req, file, cb) {
        cb(null, `${Date.now()}_${file.originalname}`);
    }
});

const upload = multer({ storage: storage });

const {
    submitTaskFileUpload,
    submitTaskTextUpload,
    submitTaskGithubUpload,
    getSubmission,
    downloadSubmission,
    gradeSubmission
} = require('../controllers/submissions_controller')

router.use(requireAuth);

router.post("/submitTask/fileUpload", upload.single('file'), submitTaskFileUpload);

router.post("/submitTask/textUpload", submitTaskTextUpload);

router.post("/submitTask/githubUpload", submitTaskGithubUpload);

router.post("/getSubmission", getSubmission);

router.post('/downloadSubmission', downloadSubmission);

router.post('/gradeSubmission', gradeSubmission);

module.exports = router;