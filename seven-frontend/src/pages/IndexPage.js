import * as React from "react"
import { useState, useEffect } from "react";
import Navbar from '../components/Navbar';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import { Box, Container } from "@mui/material";
import { useNavigate } from "react-router-dom";
import CreateProject from "../components/CreateProject";
import { useAuthContext } from "../hooks/useAuthcontext";
import CustomTabPanel from "../components/customTabPanel";
import Enrolled from "../tables/enrolledProjects";
import Created from "../tables/createdProjects";
import Public from "../tables/publicProjects";

const IndexPage = () => {
  const { user } = useAuthContext();
  const token = user.token;

  const [projects_enrolled, setProjects_enrolled] = useState([]);
  const [projects_created, setProjects_created] = useState([]);
  const [projects_public, setProjects_public] = useState([]);

  const [selected, setSelected] = useState('created');
  const [projects, setProjects] = useState(projects_created);

  useEffect(() => {
    const fetchData = async () => {
      const response = await fetch('http://localhost:8080/api/projects/getenrolledprojects', {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      })
      const data = await response.json();
      if (response.ok) {
        // const projects = await response.json();
        setProjects_enrolled(data);
        console.log(data)
        console.log(projects_enrolled)
      }

      else {
        alert(data.message);
      }

    }

    fetchData();
  }, [])

  useEffect(() => {
    const fetchData = async () => {
      const response1 = await fetch('http://localhost:8080/api/projects/getcreatedprojects', {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      })

      if (response1.ok) {
        const projects = await response1.json();
        // alert(projects)
        setProjects_created(projects);
        console.log(projects_created)
      }

      else {
        alert('Projects not found.');
      }
    }
    fetchData();
  }, [])

  useEffect(() => {
    const fetchData = async () => {
      const response1 = await fetch('http://localhost:8080/api/projects/getpublicprojects', {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      })

      if (response1.ok) {
        const projects = await response1.json();
        // alert(projects)
        setProjects_public(projects);
        console.log(projects_created)
      }

      else {
        alert('Projects not found.');
      }
    }
    fetchData();
  }, [])

  useEffect(() => {
    if (selected === 'created') {
      setProjects(projects_created);
    }
    else if (selected === 'enrolled') {
      setProjects(projects_enrolled);
      console.log("Hi from button")
      console.log(projects_enrolled)
      console.log(projects)
    }
    else {
      setProjects(projects_public);
    }
  }, [selected, projects_created, projects_enrolled, projects_public])

  const [value, setValue] = useState(0);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  return (
    <div style={{}}>
      <Navbar />
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          mt: '5vh',
        }}>
        <Box>
          <Box sx={{ borderBottom: 1, borderColor: 'divider', display: 'flex', flexWrap: 'nowrap' }}>
            <Tabs value={value} onChange={handleChange}>
              <Tab sx={{ color: '#53b3e2' }} label="Moderated" />
              <Tab sx={{ color: '#53b3e2' }} label="Enrolled" />
              <Tab sx={{ color: '#53b3e2' }} label="Public" />
            </Tabs>
            {value === 0 && <CreateProject />}
          </Box>
          <CustomTabPanel value={value} index={0}>
            <Container
              sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Created projects={projects_created} />
            </Container>
          </CustomTabPanel>
          <CustomTabPanel value={value} index={1}>
            <Container
              sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Enrolled projects={projects_enrolled} />
            </Container>
          </CustomTabPanel>
          <CustomTabPanel value={value} index={2}>
            <Container
              sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Public projects={projects_public} />
            </Container>
          </CustomTabPanel>
        </Box>
      </Box>
    </div>
  )
}

export default IndexPage;