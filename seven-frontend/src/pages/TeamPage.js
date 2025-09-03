import * as React from "react";
import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import { Box, Typography } from "@mui/material";
import { useParams } from "react-router-dom";
import Task from "../components/Task";

import { useAuthContext } from "../hooks/useAuthcontext";

const TeamPage = () => {
  const params = useParams();
  const { user } = useAuthContext();

  const [project, setProject] = useState({});
  const [tasks, setTasks] = useState([]);
  
  const [isadmin, setIsadmin] = useState(false);

  useEffect(() =>{
  const fetchData =  async () => {
      const response = await fetch(`http://localhost:8080/api/tasks/gettasks`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${user.token}`
        },
        body: JSON.stringify({title: params.projectName})
      })

      const data = await response.json();
      if (response.ok) {
        setTasks(data);
      }
      else {
        alert(tasks.message);
      }

      const response1 = await fetch(`http://localhost:8080/api/projects/getprojectdetails`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${user.token}`
        },
        body: JSON.stringify({projectName: params.projectName})
      })

      const project = await response1.json();
      if (response1.ok) {
        setProject(project);
        console.log(user.user.username, project.admins)
        if ( project.admins.includes(user.user.username) ) {
          console.log("admin")
          setIsadmin(true);
        }
      }
      else {
        alert(project.message)
      }
    }
    fetchData();
  }
  , []);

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
        {params.projectName+ ' -> ' +params.teamName}
        </Typography>
      </Box>
      <Box
        style={{
          display: "flex",
          flexWrap: "wrap",
          flexDirection: "column",
          justifyContent: "left",
          alignItems: "left",
          marginLeft: '2.5rem',
        }}
      >
        <Typography
          variant="h6"
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "left",
            alignItems: "left",
            marginTop: "1rem",
            marginBottom: "1rem",
          }}
        >Project description</Typography>
        <Typography>{project.description}</Typography>
      </Box>
      <Typography
        variant="h6"
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "left",
          alignItems: "left",
          margin: '4rem 0 0 2.5rem'
        }}
      >Tasks</Typography>
      { tasks[0] ? tasks.map((task) => (
          <Task task={task} isadmin={isadmin} redirect={true} />
        )):
        <Typography sx={{ margin: '1rem 0 0 2.5rem' }} >No Tasks added</Typography> }
    </>
  );
};

export default TeamPage;