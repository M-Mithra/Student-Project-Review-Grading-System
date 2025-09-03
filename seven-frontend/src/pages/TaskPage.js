import * as React from "react";
import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import { Box, Typography } from "@mui/material";
import { useParams } from "react-router-dom";
import SubmitTask from "../components/SubmitTask";
import { useAuthContext } from "../hooks/useAuthcontext";
import ShowSubmitTask from "../components/ShowSubmitTask";
import GradeTask from "../components/GradeTask";

const TaskPage = () => {
  const { user } = useAuthContext();
  const [task, setTask] = useState({});
  const [deadline, setDeadline] = useState(new Date(task.deadline));
  const params = useParams();
  const [isadmin, setIsadmin] = useState(false);
  const [requires_git, setRequires_git] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      const response = await fetch(`http://localhost:8080/api/tasks/gettaskdetails`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${user.token}`
        },
        body: JSON.stringify({ name: params.taskName, title: params.projectName })
      })

      const task = await response.json();
      if (response.ok) {
        console.log(task);
        setTask(task);
        setDeadline(new Date(task.deadline));
      }

      else {
        alert(task.message);
      }

      const response1 = await fetch(`http://localhost:8080/api/projects/getprojectdetails`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${user.token}`
        },
        body: JSON.stringify({ projectName: params.projectName })
      })

      const project = await response1.json();
      if (response1.ok) {
        console.log(project.admins.includes(user.user.username));
        setIsadmin(project.admins && project.admins.includes(user.user.username) ? true : false);
        setRequires_git(project.requires_git);
      }
      else {
        alert(project.message);
      }
    }
    fetchData();
  }, []);

  return (
    <>
      <Navbar />
      <Box
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          alignItems: "center",
          marginTop: "2rem",
        }}
      >
        <Typography
          variant="h6"
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            alignItems: "center",
            marginTop: "1rem",
            marginBottom: "1rem",
          }}
        >
          {params.taskName + ' <- ' + params.projectName}
        </Typography>
      </Box>
      <Box
        sx={{
          marginLeft: '2.5rem',
        }}
      >
        <Typography variant="h6">{task.name}</Typography>
        <Typography sx={{ marginTop: "0.2rem" }}>{task.description}</Typography>
      </Box>
      <Box
        sx={{
          marginLeft: '2.5rem',
          marginTop: '1rem',
        }}
      >
        <Typography variant="h6">Deadline: {deadline.toLocaleDateString('en-US', {
          year: 'numeric',
          month: '2-digit',
          day: '2-digit',
        })}</Typography>
      </Box>
      <ShowSubmitTask title={params.projectName} name={params.taskName} teamName={params.teamName} requires_git={requires_git} />
      {isadmin ?
        <GradeTask title={params.projectName} name={params.taskName} teamName={params.teamName} />
        :
        deadline.getTime() > Date.now() ?
          <SubmitTask title={params.projectName} name={params.taskName} teamName={params.teamName} />
          :
          <Typography variant="h6" sx={{ marginLeft: '2.5rem', marginTop: '2.5rem' }}>Deadline passed</Typography>
      }
    </>
  );
}

export default TaskPage;