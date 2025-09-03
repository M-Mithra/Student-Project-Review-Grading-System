import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { TextField, Button, Typography, Modal, Box, Container } from '@mui/material';
import { useAuthContext } from '../hooks/useAuthcontext';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faPlus } from '@fortawesome/free-solid-svg-icons'

const AddTeam = () => {
  
  const { user } = useAuthContext();
  const { projectName } = useParams();

  const [teamName, setTeamName] = useState('');
  const [teamMembers, setTeamMembers] = useState(['']);
  const [openModal, setOpenModal] = useState(false);

  const handleTeamNameChange = (event) => {
    setTeamName(event.target.value);
  }

  const handleTeamMemberChange = (index, event) => {
    const newMembers = [...teamMembers];
    newMembers[index] = event.target.value;
    setTeamMembers(newMembers);
  }

  const handleAddMember = () => {
    setTeamMembers(prevMembers => [...prevMembers, '']);
  }

  const handleRemoveMember = (index) => {
    const newMembers = [...teamMembers];
    newMembers.splice(index, 1);
    setTeamMembers(newMembers);
  }

  const handleOpenModal = () => {
    setOpenModal(true);
  }

  const handleCloseModal = () => {
    setOpenModal(false);
  }

  const handleSubmit = async () => {
    const response = await fetch('http://localhost:8080/api/projects/addTeam', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${user.token}`
      },
      body: JSON.stringify({projectName: projectName, teamName: teamName, teamMembers: teamMembers})
    })

    const data = await response.json();
    if (response.ok) {
      console.log(data);
      handleCloseModal();
      window.location.reload();
    } else {
      alert(data.message);
      setTeamMembers([]);
      setTeamName('');
    }
  }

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
          display={'flex'}
          flexDirection={'column'}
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
            Team Details
          </Typography>
          <TextField
            fullWidth
            label="Team Name"
            variant="outlined"
            margin="normal"
            value={teamName}
            onChange={handleTeamNameChange}
          />
          <Button variant="text" color="primary" onClick={handleAddMember}
            sx={{
              width: 'fit-content',
              marginRight: 'auto',
            }}
          >
            Add Member
          </Button>
          {teamMembers.map((member, index) => (
            <div key={index}>
              <TextField
                fullWidth
                label={`Team Member ${index + 1}`}
                variant="outlined"
                margin="normal"
                value={member}
                onChange={(event) => handleTeamMemberChange(index, event)}
              />
              <Button variant="text" color="error" onClick={() => handleRemoveMember(index)}
                sx={{
                  width: 'fit-content',
                  marginLeft: 'auto'
                }}
              >
                Remove
              </Button>
            </div>
          ))}
          <Button variant="contained" color="primary" onClick={handleSubmit} style={{ marginTop: '20px', width: 'fit-content', margin: 'auto' }}>
            Create Team
          </Button>
        </Box>
      </Modal>
    </Container>
  );
};

export default AddTeam;