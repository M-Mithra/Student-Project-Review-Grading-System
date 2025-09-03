const db = require("../db");

const AssignedTo = db.sequelize.define("AssignedTo", {
    Task: {
        type: db.Sequelize.STRING,
        allowNull: false,
    },
    Project: {
        type: db.Sequelize.STRING,
        allowNull: false,
    },
    Team: {
        type: db.Sequelize.STRING,
        allowNull: false,
    },
    user_email: {
        type: db.Sequelize.STRING,
        allowNull: false,
    },
}, {
    primaryKey: ['Task', 'Project', 'Team']
}
);

db.sequelize
    .sync()
    .then(() => {
        console.log("AssignedTo table created successfully");
    })
    .catch((error) => {
        console.error("Error creating AssignedTo table:", error);
    });

module.exports = AssignedTo;