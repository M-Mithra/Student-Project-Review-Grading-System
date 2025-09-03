import React from 'react';
import { useParams } from 'react-router-dom';
import { Card, CardContent, Typography, Grid } from '@mui/material';

const Team = ({ team }) => {
  const { projectName } = useParams();
  return (
    <Grid container spacing={2}
      sx = {{
        margin: '1rem 1rem'
      }}
    >
      <Grid item xs={6} sm={6} md={6} key={team.id}>
        <Card variant="contained">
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
            {team.members && team.members.map((member) => (
              <Typography
                variant='body2'
                color='text.secondary'
                ml = {1}
              >
                • {member}
              </Typography>
            ))}
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );
};

export default Team;