import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { TextField, Button, Typography, Modal, Box, Container } from '@mui/material';
import { useAuthContext } from '../hooks/useAuthcontext';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faPlus } from '@fortawesome/free-solid-svg-icons'

const AddTask = () => {
  const { projectName } = useParams();
  const [taskName, setTaskName] = useState('');
  const [taskDescription, setTaskDescription] = useState('');
  const [deadline, setDeadline] = useState('');
  const [openModal, setOpenModal] = useState(false);
  const { user } = useAuthContext();

  const handleTaskNameChange = (event) => {
    setTaskName(event.target.value);
  };

  const handleTaskDescriptionChange = (event) => {
    setTaskDescription(event.target.value);
  };

  const handleOpenModal = () => {
    setOpenModal(true);
  };

  const handleCloseModal = () => {
    setOpenModal(false);
  };

  const handleSubmit = async () => {
    const requestOptions = {
      method: 'POST',
      body: JSON.stringify({ title: projectName, name: taskName, description: taskDescription, deadline }),
      headers: { 
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${user.token}`
      }
    };

    const response = await fetch('http://localhost:8080/api/tasks/createTask', requestOptions);
    console.log(response);
    const data = await response.json();
    if (response.ok) {
      console.log(data);
      handleCloseModal();
      window.location.reload();
    } else {
      alert(data.message);
      console.log(projectName, taskName, taskDescription, deadline);
    }
  };

  return (
    <Container>
      <Button
        variant="contained"
        sx={{
          border: '0px',
          minWidth: '0px',
          borderRadius: '1rem',
          padding: '0.5rem 0.75rem'
        }}
        onClick={handleOpenModal}
      >
        <FontAwesomeIcon icon={faPlus} />
      </Button>
      <Modal open={openModal} onClose={handleCloseModal}>
        <Box
          sx={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            bgcolor: 'background.paper',
            boxShadow: 24,
            p: 4,
          }}
        >
          <Typography variant="h6" gutterBottom>
            Task Details
          </Typography>
          <TextField
            fullWidth
            label="Task Name"
            variant="outlined"
            margin="normal"
            value={taskName}
            onChange={handleTaskNameChange}
          />
          <TextField
            fullWidth
            label="Task Description"
            multiline
            rows={4}
            variant="outlined"
            margin="normal"
            value={taskDescription}
            onChange={handleTaskDescriptionChange}
          />
          <TextField
            fullWidth
            label="Deadline"
            type="date"
            variant="outlined"
            margin="normal"
            InputLabelProps={{
              shrink: true,
            }}
            onChange={(e) => setDeadline(e.target.value)}
          />
          <Button variant="contained" color="primary" onClick={handleSubmit} style={{ marginTop: '20px' }}>
            Create Task
          </Button>
        </Box>
      </Modal>
    </Container>
  );
};

export default AddTask