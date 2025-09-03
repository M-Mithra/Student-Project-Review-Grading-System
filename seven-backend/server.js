const express = require("express");
const db = require("./db");
const userRouter = require("./routers/user_router");
const otpRouter = require("./routers/otp_router");
const githubRouter = require("./routers/github_router");
const projectsRouter = require("./routers/projects_router");
const tasksRouter = require("./routers/tasks_router");
const submissionsRouter = require("./routers/submissions_router");
const cors = require("cors");
const bodyParser = require("body-parser");
const teamRouter = require("./routers/team_router");
const app = express();

app.use(express.json());
app.use(cors());
app.use(bodyParser.json());

app.use(cors());

app.use((req, res, next) => {
  console.log("Middleware");
  console.log(req.path, req.method);
  next();
});

db.sequelize
  .authenticate()
  .then(() => {
    app.listen(process.env.PORT, () => {
      console.log("Connected to Db and listening on port", process.env.PORT);
    });
  })
  .catch((err) => {
    console.error("Unable to connect to the database:", err);
  });

app.use("/api/users", userRouter);

app.use("/api/otp", otpRouter);

app.use("/api/projects", projectsRouter);

app.use("/api/tasks", tasksRouter);

app.use("/api/github", githubRouter);

app.use("/api/teams", teamRouter);

app.use("/api/submissions", submissionsRouter);

app.use("/api", (req, res) => {
  res.send("Hello World");
});
