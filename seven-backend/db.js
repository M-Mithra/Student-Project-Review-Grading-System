const mysql = require('mysql2');

const { Sequelize } = require('sequelize');
require("dotenv").config();

const sequelize = new Sequelize('dfs', 'admin', 'MyNewPass@123', {
    host: 'mysql_c1',
    port: '3306',
    protocol: 'tcp',
    dialect: 'mysql',
    retry: {
        max: 5 // retry 5 times
      }
});

const db = {};

db.Sequelize = Sequelize;
db.sequelize = sequelize;

module.exports = db;