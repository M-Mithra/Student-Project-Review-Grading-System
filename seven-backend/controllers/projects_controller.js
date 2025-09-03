const Project = require("../models/projects_model");
const User = require("../models/user_model");
const Team = require("../models/team_model")
const { Op, BelongsTo } = require("sequelize");
const db = require("../db");

const fetch = (...args) =>
    import('node-fetch').then(({ default: fetch }) => fetch(...args));

// creates a project that the user is admin of
const createProject = async (req, res) => {
    try {
        const { title, description, requires_git, team_ind, isPrivate } = req.body;

        const user = req.user;

        const existingProject = await Project.findOne({ where: { title } });
        if (existingProject) {
            return res.status(400).json({ message: "Project with same title already exists" });
        }

        // check if the project requires git and the admin doesnt have github access token
        if (requires_git) {
            const hasGithubToken = user.accessToken;
            if (!hasGithubToken) {
                return res.status(400).json({ message: "User does not have github access token", error: "github" });
            }
        }

        const project = await Project.create({
            title,
            description,
            requires_git,
            admins: [user.username],
            Team_or_Individual: team_ind,
            isPrivate: isPrivate
        });

        res.status(201).json({ project });
    }
    catch (err) {
        res.status(400).json({ message: err.message });
    }
}

const getProjectDetails = async (req, res) => {
    try {
        const { projectName } = req.body;

        const project = await Project.findOne({ where: { title: projectName } });
        if (!project) {
            return res.status(400).json({ message: "Project not found" });
        }

        // check if user is admin or member of project
        const user = req.user;
        console.log(project.members)
        const isAdmin = project.admins && project.admins.includes(user.username);
        const isMember = user.projects && user.projects.includes(projectName);
        if (!isAdmin && !isMember) {
            return res.status(400).json({ message: "User is not admin or member of project" });
        }

        res.status(200).json(project);
    }
    catch (err) {
        res.status(400).json({ message: err.message });
    }

}

// get all projects the user is an admin of
const getAdminProjects = async (req, res) => {
    try {
        const user = req.user;
        const projects = await db.sequelize.query('SELECT * FROM Projects WHERE JSON_CONTAINS(admins, :username)', {
            replacements: { username: JSON.stringify(user.username) },
            type: db.Sequelize.QueryTypes.SELECT,
        });
        res.status(200).json(projects);
    }
    catch (err) {
        res.status(400).json({ message: err.message });
    }
}

// get all projects the user is a member of
const getMemberProjects = async (req, res) => {
    try {
        const { username } = req.user;

        // user.projects has all projects the user is a member of
        const user = await User.findOne({ where: { username } });
        const pro_names = user.projects;
        const projects = await Project.findAll({ where: { title: pro_names } });

        res.status(200).json(projects);
    }
    catch (err) {
        res.status(400).json({ message: err.message });
    }
}

const getPublicProjects = async (req, res) => {
    try {
        const projects = await Project.findAll({ where: { isPrivate: false } });
        res.status(200).json(projects);
    }
    catch (err) {
        res.status(400).json({ message: err.message });
    }
}

// modify above addTeam so that it checks if the proejct requires github or not and then adds the team accordingly
const addTeam = async (req, res) => {
    // check if project requires github
    // if yes, then add members only if they have github access token in user model
    // if no, then add members without checking for github access token

    try {
        const { projectName, teamName, teamMembers } = req.body;

        if (!projectName || !teamName) {
            return res.status(400).json({ message: "Project name or team name is not provided" });
        }

        // if (!teamMembers) {
        //     return res.status(400).json({ message: "Team members not provided" });
        // }

        const project = await Project.findOne({ where: { title: projectName } });
        if (!project) {
            return res.status(400).json({ message: "Project not found" });
        }

        // check if user is admin of project
        const user = req.user;
        const isAdmin = project.admins && project.admins.includes(user.username) && !(project.TAs && project.TAs.includes(user.username));
        if (!isAdmin && project.isPrivate) {
            return res.status(400).json({ message: "User is not admin of project" });
        }

        // check if the users in teamMembers are valid and not admin of the given project
        if (teamMembers) {
            for (const member of teamMembers) {
                const user = await User.findOne({ where: { username: member } });
                if (!user) {
                    return res.status(400).json({ message: `${member} is not a valid user` });
                }
                const isAdmin = project.admins && project.admins.includes(member);
                if (isAdmin) {
                    return res.status(400).json({ message: `${member} is already admin of project` });
                }
            }
        }

        const isExists = project.Teams && project.Teams.includes(teamName);
        if (isExists) {
            return res.status(400).json({ message: "Team Name already exists!" });
        }


        // // check if he is member of the project before adding into teams
        // if (teamMembers) {
        //     for (const member of teamMembers) {
        //         const user = await User.findOne({ where: { username: member } });
        //         if (!user) {
        //             return res.status(400).json({ message: `${member} is not a valid user` });
        //         }
        //         const isMember = user.projects && user.projects.includes(projectName);
        //         if (!isMember) {
        //             return res.status(400).json({ message: `${member} is not a member of project` });
        //         }
        //     }
        // }

        // check if he is already in a team in the given project
        if (teamMembers) {
            for (const member of teamMembers) {
                const user = await User.findOne({ where: { username: member } });
                const teams = await Team.findAll({ where: { belongs_to: projectName } });
                for (const team of teams) {
                    if (team.members.includes(member)) {
                        return res.status(400).json({ message: `${member} is already in a team in the given project` });
                    }
                }
            }
        }

        // check if he is already admin of the project
        if (teamMembers) {
            for (const member of teamMembers) {
                const isAdmin = project.admins && project.admins.includes(member);
                if (isAdmin) {
                    return res.status(400).json({ message: `${member} is already admin of project` });
                }
            }
        }

        // see if the user already is in a team in the given project and throw error if he is using hte teams table
        if (teamMembers) {
            for (const member of teamMembers) {
                const user = await User.findOne({ where: { username: member } });
                const teams = await Team.findAll({ where: { belongs_to: projectName } });
                for (const team of teams) {
                    if (team.members.includes(member)) {
                        return res.status(400).json({ message: `${member} is already in a team in the given project` });
                    }
                }
            }
        }

        if (teamMembers) {
            for (const member of teamMembers) {
                const user = await User.findOne({ where: { username: member } });
                if (user.projects) {
                    user.projects = [...user.projects, projectName];
                }
                else {
                    user.projects = [projectName];
                }
                await user.save();
            }
        }

        // check if project requires github
        const requires_git = project.requires_git;
        if (requires_git) {
            // check if all members have github access token
            for (const member of teamMembers) {
                const user = await User.findOne({ where: { username: member } });
                const hasGithubToken = user.accessToken;
                if (!hasGithubToken) {
                    return res.status(400).json({ message: `${member} does not have github access token` });
                }
            }
            const org = process.env.GITHUB_ORG;
            const team_repo = await fetch(`https://api.github.com/orgs/${org}/repos`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${user.accessToken}`
                },
                body: JSON.stringify({ name: projectName + "_" + teamName, private: true }),
            })

            const repo_response = await team_repo.json();
            if (team_repo.status !== 201) {
                return res.status(400).json({ message: repo_response.message });
            }

            const owner = process.env.GITHUB_ORG;
            // replace spaces with - in projectname and teamname
            const repo = projectName.replace(/\s+/g, '-') + '_' + teamName.replace(/\s+/g, '-');
            for (const username of teamMembers) {
                const team_members = await fetch(`https://api.github.com/repos/${owner}/${repo}/collaborators/${username}`, {
                    method: 'PUT',
                    headers: {
                        'Authorization': `Bearer ${user.accessToken}`
                    },
                    body: JSON.stringify({ permission: 'maintain' }),
                })
                const team_members_response = await team_members.json();
                if (team_members.status !== 201) {
                    // delete the repo
                    const delete_repo = await fetch(`https://api.github.com/repos/${owner}/${repo}`, {
                        method: 'DELETE',
                        headers: {
                            'Content-Type': 'application/json',
                            'Authorization': `Bearer ${user.accessToken}`
                        },
                    })
                    const delete_repo_response = await delete_repo.json();
                    if (delete_repo.status !== 204) {
                        return res.status(400).json({ message: delete_repo_response.message });
                    }
                    return res.status(400).json({ message: team_members_response.message });
                }

                const team = await Team.create({
                    name: teamName,
                    members: teamMembers,
                    belongs_to: projectName,
                    github_repo: repo_response.html_url
                })
                await team.save();
            }
        }
        else {
            const team = await Team.create({
                name: teamName,
                members: teamMembers,
                belongs_to: projectName,
            })
            await team.save();
        }

        // add team to project. Write without using push method. that is by elaborating the contents in the object
        if (project.Teams) {
            project.Teams = [...project.Teams, teamName];
        } else {
            project.Teams = [teamName];
        }

        try {
            await project.save();
        } catch (error) {
            return res.status(500).json({ message: 'Error saving project', error: error });
        }

        return res.status(200).json({ message: "Team added succesfully!" });

    }
    catch (err) {
        console.log(err);
        res.status(400).json({ message: err.message });
    }
}

const addMember = async (req, res) => {
    // note that i dont have members in proejct model directly
    // instead i have projects in user model
    // also check if the given project requires github or not and then add the member accordingly
    try {
        const { projectName, roleName, username } = req.body;
        console.log(projectName, roleName, username);
        if (!projectName || !username || !roleName) {
            return res.status(400).json({ message: "Project name or username or role not provided" });
        }

        const project = await Project.findOne({ where: { title: projectName } });
        if (!project) {
            return res.status(400).json({ message: "Project not found" });
        }

        // check if user is admin of project
        const user = req.user;
        const isAdmin = project.admins && project.admins.includes(user.username);
        if (!isAdmin) {
            return res.status(400).json({ message: "User is not admin of project" });
        }

        // check if user exists 
        const userToAdd = await User.findOne({ where: { username } });
        if (!userToAdd) {
            return res.status(400).json({ message: "User not found" });
        }


        // check if user is already member of project
        const isMember = userToAdd.projects && userToAdd.projects.includes(projectName);
        if (isMember) {
            return res.status(400).json({ message: "User is already member of project" });
        }

        // check if user is already admin of project
        const isAdminOfProject = ((project.admins && project.admins.includes(username)) && !(project.TAs && project.TAs.includes(username)));
        if (isAdminOfProject) {
            return res.status(400).json({ message: "User is already admin of project" });
        }

        // check if project requires github
        const requires_git = project.requires_git;
        // check if all members have github access token
        if (requires_git) {
            const hasGithubToken = userToAdd.accessToken;
            if (!hasGithubToken) {
                return res.status(400).json({ message: `${username} does not have github access token` });
            }
        }

        // if role is TA or professor, add to admins
        const isTA = roleName === "TA";
        const isProfessor = roleName === "Professor";
        if (isTA || isProfessor) {
            if (project.admins) {
                project.admins = [...project.admins, username];
            }
            else {
                project.admins = [username];
            }
            await project.save();
        }

        if (isTA) {
            if (project.TAs) {
                project.TAs = [...project.TAs, username];
            }
            else {
                project.TAs = [username];
            }
            await project.save();
        }

        res.status(200).json({ message: "User added to project" });
    }
    catch (err) {
        res.status(400).json({ message: err.message });
    }
}

module.exports = {
    createProject,
    getProjectDetails,
    getAdminProjects,
    getMemberProjects,
    getPublicProjects,
    addTeam,
    addMember,
}