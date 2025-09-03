const Submissions = require("../models/submissions_model");
const Team = require("../models/team_model");
const fetch = (...args) =>
    import('node-fetch').then(({ default: fetch }) => fetch(...args));

const submitTaskFileUpload = async (req, res) => {
    try {
        const { file, body: { name, title, teamName } } = req;
        belongs_to = title;
        const sub = await Submissions.findOne({ where: { Team: teamName, Project: title, Task: name } });
        if (!sub) {
            Submissions.create({
                Team: teamName,
                Project: title,
                Task: name,
                Submission: file.path
            })
        } else {
            sub.Submission = file.path;
            await sub.save();
        }
        res.status(200).json({ message: "Task submitted successfully" });
    }
    catch (err) {
        res.status(400).json({ message: err.message });
    }
}

const submitTaskTextUpload = async (req, res) => {
    try {
        const { text, name, title, teamName } = req.body;
        const sub = await Submissions.findOne({ where: { Team: teamName, Project: title, Task: name } });
        if (!sub) {
            Submissions.create({
                Team: teamName,
                Project: title,
                Task: name,
                Submission: text
            })
        } else {
            sub.Submission = text;
            await sub.save();
        }
        res.status(200).json({ message: "Task submitted successfully" });
    }
    catch (err) {
        console.log(err.message);
        res.status(400).json({ message: err.message });
    }
}

const submitTaskGithubUpload = async (req, res) => {
    try {
        const { user, commitID, filePath, name, title, teamName } = req.body;
        const sub = await Submissions.findOne({ where: { Team: teamName, Project: title, Task: name } });
        const team = await Team.findOne({ where: { name: teamName } });
        // get github repo name from github_repo html url
        const repoLink = team.github_repo;
        const github_repo = repoLink.split('/').pop();
        const pathComponents = filePath.split('/');
        const folderPath = pathComponents.slice(0, -1).join('/');
        const fileName = pathComponents.slice(-1)[0];
        const owner = process.env.GITHUB_ORG;

        console.log('filePath:', filePath)
        console.log('owner:', owner);
        console.log('github_repo:', github_repo);
        console.log('folderPath:', folderPath);
        console.log('fileName:', fileName);
        console.log('commitID:', commitID);

        console.log(user.accessToken);
        const response = await fetch(`https://api.github.com/repos/${owner}/${github_repo}/contents${folderPath}?ref=${commitID}`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${user.accessToken}`
            },
        });
        if (!response.ok) {
            return res.status(400).json({ message: "Invalid commit ID" });
        }
        const data = await response.json();
        if (!sub) {
            Submissions.create({
                Team: teamName,
                Project: title,
                Task: name,
                Submission: filePath === "/" ? `https://github.com/${owner}/${github_repo}/tree/${commitID}/${folderPath}` : data.filter((file) => file.name === fileName)[0].html_url
            })

        } else {
            sub.Submission = filePath === "/" ? `https://github.com/${owner}/${github_repo}/tree/${commitID}/${folderPath}` : data.filter((file) => file.name === fileName)[0].html_url;
            await sub.save();
        }
        res.status(200).json({ message: "Task submitted successfully" });
    }
    catch (err) {
        console.log(err.message);
        res.status(400).json({ message: err.message });
    }
}

const path = require('path');
const fs = require('fs');

const getSubmission = async (req, res) => {
    try {
        const { name, title, teamName } = req.body;
        const sub = await Submissions.findOne({ where: { Team: teamName, Project: title, Task: name } });
        if (!sub) {
            return res.status(404).json({ message: "No submissions found" });
        }

        const filePath = sub.Submission;

        if (!fs.existsSync(filePath)) {
            console.log('File does not exist');
            return res.status(202).json({ submission: sub.Submission, grade: sub.Grade, comments: sub.Comment, isfile: false });
        }

        const filename = path.basename(filePath);
        res.status(200).json({ filename: filename, submission: sub.Submission, grade: sub.Grade, comments: sub.Comment, isfile: true })
    } catch (err) {
        console.log(err.message);
        res.status(400).json({ error: err.message });
    }
};

const downloadSubmission = async (req, res) => {
    try {
        const { filePath } = req.body;
        console.log('filePath:', filePath);
        if (!fs.existsSync(filePath)) {
            return res.status(404).json({ message: 'File not found' });
        }
        res.download(filePath);
    } catch (error) {
        console.log(error.message);
        res.status(500).json({ error: 'Internal server error' });
    }
};

const gradeSubmission = async (req, res) => {
    try {
        const { name, title, teamName, grade, comment } = req.body;
        const sub = await Submissions.findOne({ where: { Team: teamName, Project: title, Task: name } });
        if (!sub) {
            return res.status(404).json({ message: "No submissions found" });
        }
        sub.Grade = grade;
        sub.Comment = comment;

        await sub.save();
        res.status(200).json({ message: "Task graded successfully" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}

module.exports = {
    submitTaskFileUpload,
    submitTaskTextUpload,
    submitTaskGithubUpload,
    getSubmission,
    downloadSubmission,
    gradeSubmission
}