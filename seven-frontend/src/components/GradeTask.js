import React, { useState, useEffect } from 'react';
import { TextField, Button, Typography, Container, Box } from '@mui/material';
import { useAuthContext } from '../hooks/useAuthcontext';

const GradeTask = ({ title, name, teamName }) => {
  const { user } = useAuthContext();
  const [grade, setGrade] = useState();
  const [comment, setComment] = useState('');
  const [sub, setSub] = useState(false);

  const handleGradeChange = (event) => {
    setGrade(event.target.value);
  };

  const handleCommentChange = (event) => {
    setComment(event.target.value);
  };

  const fetchSubmission = async () => {
    try {
      const response = await fetch(`http://localhost:8080/api/submissions/getSubmission`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${user.token}`
        },
        body: JSON.stringify({ name, title, teamName }),
      });

      if (response.ok) {
        setSub(true);
      } else {
        console.error('Failed to fetch submission details');
        setSub(false);
      }
    } catch (error) {
      console.error('Error fetching submission details:', error);
    }
  };

  useEffect(() => {
    fetchSubmission();
  }, []);

  const handleSubmit = async () => {
    const requestOptions = {
      method: 'POST',
      body: JSON.stringify({ grade, title, teamName, name, comment }),
      headers: { 
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${user.token}`
      },
    };

    const response = await fetch('http://localhost:8080/api/submissions/gradeSubmission', requestOptions);

    if (response.ok) {
      console.log('Task graded:', title);
      window.location.reload();
    } else {
      alert('Task not graded.');
    }

    setGrade('');
    setComment('');
    window.location.reload();
  };

  return (
    sub &&
    <Container sx={{ width: '25%', marginLeft: '1rem', marginTop: '2.5rem' }}>
      <Box mt={3}
      >
        <Typography variant="h6">Grade Task</Typography>
        <TextField
          fullWidth
          label="Grade"
          type="number"
          variant="outlined"
          margin="normal"
          value={grade}
          onChange={handleGradeChange}
          InputLabelProps={{
          style: {
            fontSize: 15,
          }}}
        />
        <TextField
          fullWidth
          label="Comment"
          type="text"
          variant="filled"
          margin="normal"
          value={comment}
          onChange={handleCommentChange}
          multiline
          rows={4}
          InputLabelProps={{
          style: {
            fontSize: 15,
          }}}
        />
        <Button variant="contained" color="primary" onClick={handleSubmit} style={{ marginTop: '20px' }}>
          Submit
        </Button>
      </Box>
    </Container>
  );
};

export default GradeTask;