const Team = require('../models/team_model');
const Project = require('../models/projects_model');
const User = require('../models/user_model');
const { Op } = require('sequelize');
const db = require('../db');

const getTeams = async (req, res) => {
  const user = req.user;
  const { title } = req.body;

  try {
    const project = await Project.findOne({ where: { title } });
    const user_model = await User.findOne({ where: { username: user.username } });
    const isAdmin = project.admins && project.admins.includes(user.username);
    const isMember = user_model.projects && user_model.projects.includes(title);

    if (!isAdmin && !isMember) {
      return res.status(400).json({ message: 'User is not admin or member of team' });
    }

    if (isAdmin) {
      const teams = await Team.findAll({ where: { belongs_to: title } });
      return res.status(200).json({ teams });
    }

    console.log(user.username, title);

    const sql_query = 'SELECT * FROM `Teams` AS `Team` WHERE `Team`.`belongs_to` = :title AND JSON_CONTAINS(`Team`.`members`, :username) LIMIT 1;';

    const teams = await db.sequelize.query(sql_query, {
      replacements: { username: JSON.stringify(user.username), title },
      type: db.sequelize.QueryTypes.SELECT,
    });

    return res.status(200).json({ teams });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

module.exports = {
  getTeams,
};