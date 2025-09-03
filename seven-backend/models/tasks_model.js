const db = require("../db");

const Task = db.sequelize.define("Task", {
    name: {
        type: db.Sequelize.STRING,
        allowNull: false,
    },
    description: {
        type: db.Sequelize.STRING,
        allowNull: false,
    },
    deadline: {
        type: db.Sequelize.DATE,
        allowNull: false,
    },
    belongs_to: {
        type: db.Sequelize.STRING,
        allowNull: false,
    }
}, {
    primaryKey: ['name', 'belongs_to']
}
);

db.sequelize
    .sync()
    .then(() => {
        console.log("Task table created successfully");
    })
    .catch((error) => {
        console.error("Error creating Task table:", error);
    });

module.exports = Task;
