import * as React from 'react';
import Navbar from '../components/Navbar';
import { Box, Typography } from '@mui/material';

import { useState, useEffect } from 'react';
import Paper from '@mui/material/Paper';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import { useNavigate } from 'react-router-dom';

const public_pro = [
  { 'name': 'Student Project Management and Grading System', 'createdby': 'Venugopal gundimeda', 'modified': '2021-10-01' },
  { 'name': 'Project 2', 'createdby': 'user2', 'modified': '2021-10-02' },
  { 'name': 'Project 3', 'createdby': 'user3', 'modified': '2021-10-03' }
]

const headers = ['S.no', 'Project Name', 'Created By', 'Last Modified']

const Explore = () => {
  const [projects_public, setProjects_public] = useState(public_pro);
  

  const nav = useNavigate();

  useEffect(() => {
    // fetch public projects
    // setProjects_public(projects_public);
  }, [])

  return (
    <>
      <Navbar />
      <Box
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          alignItems: 'center',
          marginTop: '2rem'
        }}
      >
        <Typography
          variant="h5"
          fontFamily="Montserrat"
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            alignItems: 'center',
            marginTop: '1rem',
            marginBottom: '1rem'
          }}
        >
          Explore
        </Typography>
      </Box>

      <TableContainer component={Paper} 
        sx={{ 
          width: '70%', 
          padding: '0.25rem 2.5rem', 
          m: 'auto', 
          mt: '3rem',
        }} >
        <Table sx={{ minWidth: 60 }}>
          <TableHead>
            <TableRow>
              {headers.map((header, index) => {
                return index <= 1 ?
                  <TableCell align="left">{header}</TableCell>
                  :
                  <TableCell align="right">{header}</TableCell>
              })}
            </TableRow>
          </TableHead>
          <TableBody>
            {projects_public.map((project, index) => (
              <TableRow
                key={project.name}
                sx={{ '&:last-child td, &:last-child th': { border: 0 }, cursor: 'pointer'}}
                onClick={(e) => { nav('/project/'+project.name) }}
              >
                <TableCell align="left" scope="row" >
                  {index + 1}
                </TableCell>
                <TableCell component="th" scope="row" >
                  {project.name}
                </TableCell>
                <TableCell align="right" >{project.createdby}</TableCell>
                <TableCell align="right" >{project.modified}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </>
  );
}

export default Explore;