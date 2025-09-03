import React from 'react';
import { useParams } from 'react-router-dom';
import { Card, CardContent, Typography, Grid } from '@mui/material';

const Student = ({ team }) => {
  const { projectName } = useParams();
  return (
    <Grid container spacing={2}
      sx = {{
        margin: '1rem 1rem'
      }}
    >
      <Grid item xs={6} sm={6} md={6} key={team.id}>
        <Card 
        variant="contained" 
        sx={{
            // backgroundColor: '#F5F5F5',
            boxShadow: 'none',
            border: '1px solid #E0E0E0',
            borderRadius: '1rem',
            padding: '0.5rem 0.75rem',
            height: '100%',
            width: '40%'
        }}>
          <CardContent
            onClick={() => {
              window.location.href = `/project/${projectName}/team/${team.name}`;
            }}
            sx = {{
              cursor: 'pointer'
            }}
          >
            <Typography variant="h6" mb={1}>
              {team.name}
            </Typography>
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );
};

export default Student;