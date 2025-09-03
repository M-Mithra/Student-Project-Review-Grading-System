const db = require("../db");

const Project = db.sequelize.define("Project", {
    title : {
        type: db.Sequelize.STRING,
        allowNull: false,
        unique: true,
    },
    description: {
        type: db.Sequelize.STRING,
        allowNull: false,
    },
    admins: {
        type: db.Sequelize.JSON,
        allowNull: true,
    },
    TAs: {
        type: db.Sequelize.JSON,
        allowNull: true,
    },
    requires_git: {
        type: db.Sequelize.BOOLEAN,
        allowNull: false,
        defaultValue: false,
    },
    Team_or_Individual: {   // team or individual
        type: db.Sequelize.BOOLEAN,
        allowNull: false,
    },
    Teams: {
        type: db.Sequelize.JSON,
        allowNull: true,
    },
    isPrivate: {
        type: db.Sequelize.BOOLEAN,
        allowNull: false,
        defaultValue: false,
    },
}, {
    primaryKey: ['title', 'createdAt']
});

db.sequelize
    .sync()
    .then(() => {
        console.log("Project table created successfully");
    })
    .catch((error) => {
        console.error("Error creating Project table:", error);
    });

module.exports = Project;