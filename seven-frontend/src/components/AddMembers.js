import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { TextField, Button, Typography, Modal, Box, Container } from '@mui/material';
import { useAuthContext } from '../hooks/useAuthcontext';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faPlus } from '@fortawesome/free-solid-svg-icons'
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import InputLabel from '@mui/material/InputLabel';
import FormControl from '@mui/material/FormControl';

const AddMember = () => {

    const { user } = useAuthContext();
    const { projectName } = useParams();

    const [roleName, setRoleName] = useState('');
    const [User, setUser] = useState('');
    const [openModal, setOpenModal] = useState(false);

    const handleRoleNameChange = (event) => {
        setRoleName(event.target.value);
    }

    const handleUserChange = (event) => {
        setUser(event.target.value);
    }

    const handleOpenModal = () => {
        setOpenModal(true);
    }

    const handleCloseModal = () => {
        setOpenModal(false);
    }

    const handleSubmit = async () => {
        const response = await fetch('http://localhost:8080/api/projects/addMember', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${user.token}`
            },
            body: JSON.stringify({ 'projectName': projectName, 'roleName': roleName, 'username': User })
        })

        const data = await response.json();
        if (response.ok) {
            console.log(data);
            handleCloseModal();
            window.location.reload();
        } else {
            alert(data.message);
            setUser('');
            setRoleName('');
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
                        User Details
                    </Typography>
                    <FormControl>
                        <InputLabel id="demo-simple-select-label">Role</InputLabel>
                        <Select
                            labelId='demo-simple-select-label'
                            fullWidth
                            label="Role"
                            variant="outlined"
                            margin="normal"
                            value={roleName}
                            onChange={handleRoleNameChange}
                        >
                            <MenuItem value={'Professor'}>Professor</MenuItem>
                            <MenuItem value={'TA'}>TA</MenuItem>
                            <MenuItem value={'Student'}>Student</MenuItem>
                        </Select>
                        <TextField
                            fullWidth
                            label="Username"
                            variant="outlined"
                            margin="normal"
                            value={User}
                            onChange={handleUserChange}
                        />
                    </FormControl>
                    <Box sx={{
                        display: 'flex',
                        flexDirection: 'row',
                        justifyContent: 'left',
                        marginTop: '1rem'
                    }}>
                        <Button variant="contained" color="primary" onClick={handleSubmit}
                            sx={{
                                width: 'fit-content',
                                marginRight: 'auto',
                            }}
                        >
                            Add User
                        </Button>
                        <Button variant="contained" color="primary" onClick={handleCloseModal}
                            sx={{
                                width: 'fit-content',
                                marginLeft: 'auto',
                            }}
                        >
                            cancel
                        </Button>
                    </Box>
                </Box>
            </Modal>
        </Container>
    );
};

export default AddMember;