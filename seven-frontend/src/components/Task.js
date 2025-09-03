import React from 'react';
import { useParams } from 'react-router-dom';
import { Card, CardContent, Typography, Grid } from '@mui/material';

const Task = ({ task, redirect }) => {
  const { projectName, teamName } = useParams();
  return (
    <Grid container spacing={2}
      sx = {{
        margin: '1rem 1rem'
      }}
    >
      <Grid item xs={6} sm={6} md={6} key={task.id}>
        <Card variant="contained">
          <CardContent
            onClick={() => {
              if (redirect)
                window.location.href = `/project/${projectName}/team/${teamName}/task/${task.name}`;
            }}
            sx = {{
              cursor: redirect && 'pointer'
            }}
          >
            <Typography variant="h6">
              {task.name}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {task.description}
            </Typography>
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );
};

export default Task;