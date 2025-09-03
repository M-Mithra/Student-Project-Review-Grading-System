const Task = require('../models/tasks_model');
const Project = require('../models/projects_model');

const createTask = async (req, res) => {
    try {
        const { name, description, deadline, title } = req.body;
        // get the project by the title and createdAt
        const project = await Project.findOne({ where: { title } });
        if (!project) {
            return res.status(400).json({ message: "Project does not exist" });
        }

        // check if the user is an admin of the project
        const user = req.user;
        if (!project.admins.includes(user.username)) {
            return res.status(401).json({ message: "User not authorized" });
        }

        belongs_to = title;

        // check if task with same name already exists
        const existingTask = await Task.findOne({ where: { name, belongs_to } });
        if (existingTask) {
            return res.status(400).json({ message: "Task with same name already exists" });
        }

        const task = await Task.create({
            name,
            description,
            deadline,
            belongs_to,
        });
        res.status(201).json({ task });
    }
    catch (err) {
        res.status(400).json({ message: err.message });
    }
}

const getTasks = async (req, res) => {
    try {
        const { title } = req.body;
        belongs_to = title;
        const tasks = await Task.findAll({ where: { belongs_to } });
        res.status(200).json(tasks);
    }
    catch (err) {
        res.status(400).json({ message: err.message });
    }
}

const getTaskDetails = async (req, res) => {
    try {
        const { name, title } = req.body;
        belongs_to = title;
        const task = await Task.findOne({ where: { name, belongs_to } });
        if (!task) {
            return res.status(400).json({ message: "Task does not exist" });
        }
        res.status(200).json(task);
    }
    catch (err) {
        res.status(400).json({ message: err.message });
    }
}

module.exports = {
    createTask,
    getTasks,
    getTaskDetails
}