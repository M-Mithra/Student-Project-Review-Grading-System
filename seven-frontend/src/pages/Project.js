import * as React from "react";
import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import { Box, Typography, Paper, Container } from "@mui/material";
import { useParams } from "react-router-dom";
import Task from "../components/Task";
import Team from "../components/Team";
import AddTask from "../components/AddTask";
import AddTeam from "../components/AddTeam";
import { useAuthContext } from "../hooks/useAuthcontext";
import AddMember from "../components/AddMembers";
import MembersTable from "../tables/members";
import AddStudent from "../components/AddStudent";
import Student from "../components/Student";

const Project = () => {
  const params = useParams();
  const { user } = useAuthContext();
  const [project, setProject] = useState({});
  const [tasks, setTasks] = useState([]);
  const [teams, setTeams] = useState([]);

  const [isadmin, setIsadmin] = useState(false);
  const [isTA, setIsTA] = useState(false);
  const [isTeam_Individual, setIsTeam_Individual] = useState(false);

  const [members, setMembers] = useState([]);

  useEffect(() => {
    // setIsLoading(true);
    const fetchData = async () => {
      const response = await fetch(`http://localhost:8080/api/tasks/gettasks`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${user.token}`
        },
        body: JSON.stringify({ title: params.projectName })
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
        body: JSON.stringify({ projectName: params.projectName })
      })

      const project = await response1.json();
      if (response1.ok) {
        setProject(project);
        console.log(user.user.username, project.admins)
        if (project.admins.includes(user.user.username)) {
          if (!(project.TAs && project.TAs.includes(user.user.username))) {
            console.log("admin")
            setIsadmin(true);
          }
        }
        if (project.TAs && project.TAs.includes(user.user.username)) {
          console.log("ta")
          setIsTA(true);
        }

        let mem = []

        project.TAs && project.TAs.forEach((ta) => {
          mem.push({ title: ta, role: 'TA' })
        })

        project.admins && project.admins.forEach((admin) => {
          if (!(project.TAs && project.TAs.includes(admin)))
            mem.push({ title: admin, role: 'Admin' })
        })
        setMembers(mem);

        if (project.Team_or_Individual === true) {
          console.log("team")
          setIsTeam_Individual(true);
        }
      }
      else {
        alert(project.message)
      }

      const response2 = await fetch(`http://localhost:8080/api/teams/getTeams`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${user.token}`
        },
        body: JSON.stringify({ title: params.projectName })
      })

      const teams = await response2.json();
      if (response2.ok) {
        setTeams(teams.teams);
        console.log('teams');
        console.log(teams.teams);
      }
      else {
        alert(teams.message);
        console.log('teams_not_ok');
        console.log(teams.message);
      }

      // const response3 = await fetch(`http://localhost:8080/api/projects/getMembers`, {

      //   method: 'POST',
      //   headers: {
      //     'Content-Type': 'application/json',
      //     'Authorization': `Bearer ${user.token}`
      //   },
      //   body: JSON.stringify({ projectName: params.projectName })
      // })

      // const members = await response3.json();
      // if (response3.ok) {
      //   console.log('members');
      //   console.log(members);
      // }
      // else {
      //   alert(members.message);
      //   console.log('members_not_ok');
      //   console.log(members.message);
      // }
    }
    fetchData();
    // setIsLoading(false);
  }, []);

  useEffect(() => {
    console.log('members:', members);
  }, [members]);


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
            {params.projectName}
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
          >Project Description</Typography>
          <Typography>{project.description}</Typography>
        </Box>
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'row',
            justifyContent: 'left',
            marginLeft: '2.5rem',
            marginTop: '3rem'
          }}
        >
          <Typography
            variant="h6"
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "left",
              alignItems: "left"
            }}
          >Tasks</Typography>
          {(isadmin || isTA) && <AddTask title={params.projectName} />}
        </Box>
        {tasks[0] ? tasks.map((task) => (
          <Task task={task} isadmin={isadmin} redirect={false} />
        )) :
          <Typography sx={{ margin: '1rem 0 0 2.5rem' }} >No Tasks added</Typography>}
        {isTeam_Individual && (
          <>
            <Box
              sx={{
                display: 'flex',
                flexDirection: 'row',
                justifyContent: 'left',
                marginLeft: '2.5rem',
                marginTop: '3rem'
              }}
            >
              <Typography
                variant="h6"
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  justifyContent: "left",
                  alignItems: "left"
                }}
              >
                Teams
              </Typography>
              {(isadmin || isTA) && <AddTeam title={params.projectName} />}
            </Box>

            {teams[0] ? (
              teams.map((team) => <Team key={team.id} team={team} isadmin={isadmin} />)
            ) : (
              <Typography sx={{ margin: '1rem 0 0 2.5rem' }}>No Teams added</Typography>
            )}
          </>
        )}

        {!isTeam_Individual && (
          <>
            <Box
              sx={{
                display: 'flex',
                flexDirection: 'row',
                justifyContent: 'left',
                marginLeft: '2.5rem',
                marginTop: '3rem'
              }}
            >
              <Typography
                variant="h6"
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  justifyContent: "left",
                  alignItems: "left"
                }}
              >
                Students
              </Typography>
              {(isadmin || isTA) && <AddStudent />}
            </Box>

            {teams[0] ? (
              teams.map((team) => <Student key={team.id} team={team} isadmin={isadmin} />)
            ) : (
              <Typography sx={{ margin: '1rem 0 0 2.5rem' }}>No Teams added</Typography>
            )}
          </>
        )}

        {(true) &&
          <>
            <Box
              sx={{
                display: 'flex',
                flexDirection: 'row',
                justifyContent: 'left',
                marginLeft: '2.5rem',
                marginTop: '3rem'
              }}
            >
              <Typography
                variant="h6"
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  justifyContent: "left",
                  alignItems: "left"
                }}
              >Members</Typography>
              {isadmin && <AddMember title={params.projectName} />}
            </Box>
            <Container
              sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '2rem',
                marginTop: '1rem'
              }}
            >
              <MembersTable members={members} />
            </Container>
          </>
        }
      </>)
};

export default Project;