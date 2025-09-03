const db = require("../db");

const Submissions = db.sequelize.define("Submissions", {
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
    Submission: {
        type: db.Sequelize.STRING,
        allowNull: false,
    },
    Grade: {
        type: db.Sequelize.FLOAT,
        allowNull: true,
    },
    Comment: {
        type: db.Sequelize.STRING,
        allowNull: true,
    }
}, {
    primaryKey: ['Task', 'Project', 'Team']
}
);

db.sequelize
    .sync()
    .then(() => {
        console.log("Submissions table created successfully");
    })
    .catch((error) => {
        console.error("Error creating Submissions table:", error);
    });

module.exports = Submissions;