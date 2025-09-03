const db = require("../db");

const Team = db.sequelize.define("Team", {
    name: {
        type: db.Sequelize.STRING,
        allowNull: false,
        primaryKey: true,
    },
    members: {
        type: db.Sequelize.JSON,
        allowNull: false,
    },
    belongs_to: {
        type: db.Sequelize.STRING,
        allowNull: false,
        primaryKey: true,
    },
    github_repo: {
        type: db.Sequelize.STRING,
        allowNull: true,
    },
});

db.sequelize
    .sync()
    .then(() => {
        console.log("Team table created successfully");
    })
    .catch((error) => {
        console.error("Error creating Team table:", error);
    });

module.exports = Team;