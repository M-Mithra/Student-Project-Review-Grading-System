import * as React from "react";
import { Button, Box, Typography, Checkbox, Paper } from "@mui/material";
import { useState } from "react";
import { Modal, TextField } from "@mui/material";
import { useAuthContext } from "../hooks/useAuthcontext";
import { useEffect } from "react";
import { useLogin } from "../hooks/useLogin";
import githubLogo from "../assets/github.svg";
import './CreateProject.css'

const CreateProject = () => {
  const { user } = useAuthContext();
  const { oAuth } = useLogin();

  const [open, setOpen] = useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const [formData, setFormData] = useState({
    projectName: '',
    projectDescription: '',
    isGitRequired: false,
    team_ind: false,
    isPublic: false // Changed isPrivate to isPublic
  });

  const style = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: 400,
    border: '1px solid #000',
    boxShadow: 24,
    bgcolor: 'background.paper',
    p: 4,
    borderRadius: '0.5rem'
  };

  const [githubError, setGithubError] = useState(false);

  const handleGithubErrorOpen = () => setGithubError(true);
  const handleGithubErrorClose = () => setGithubError(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleRadioChange = (e) => {
    const { name, checked } = e.target;
    console.log(checked, name);
    setFormData({
      ...formData,
      [name]: checked
    });
  };

  const CreateProjectHandler = async (event) => {
    event.preventDefault();
    if (formData.isPublic && formData.team_ind) {
      alert("Public projects cannot be teams");
      return;
    }
    if (formData.projectName === '') {
      alert("Project name cannot be empty");
      return;
    }
    const response = await fetch("http://localhost:8080/api/projects/createproject", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        'Authorization': `Bearer ${user.token}`
      },
      body: JSON.stringify({
        title: formData.projectName,
        description: formData.projectDescription,
        requires_git: formData.isGitRequired,
        team_ind: formData.team_ind,
        isPrivate: !(formData.isPublic)
      }),
    });

    handleClose();
    const data = await response.json();
    console.log(data);
    if (response.ok) {
      window.location.reload();
    }
    else if (data.error === 'github') {
      setGithubError(true);
    }
    else {
      alert("Error in creating project");
    }
    setFormData({
      projectName: '',
      projectDescription: '',
      isGitRequired: false,
      team_ind: false,
      isPublic: false
    });
  }

  const { REACT_APP_GITHUB_CLIENT_ID } = process.env;

  const handleGithubLogin = () => {
    window.location.assign("https://github.com/login/oauth/authorize?client_id=" + REACT_APP_GITHUB_CLIENT_ID + "&scope=user%20repo");
  }

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const code = urlParams.get('code');
    // alert(code);
    async function getUserDetails() {
      const response = await fetch("http://localhost:8080/api/github/getUserDetails", {
        method: "GET",
        headers: {
          "Authorization": "Bearer " + localStorage.getItem('Github_access_Token')
        }
      })
      if (response.status == 200) {
        const data = await response.json();
        // alert(data);
        oAuth(data.login, data.email, data.avatar_url, localStorage.getItem('Github_access_Token'));
        localStorage.removeItem('Github_access_Token');
        console.log(data);
      }
    }
    async function getAccessToken() {
      const response = await fetch("http://localhost:8080/api/github/getAccessToken?code=" + code, {
        method: "POST",
        headers: {
          "Accept": "application/json",
        }
      })
      const data = await response.json();
      // alert(data.access_token);
      if (data.access_token) {
        localStorage.setItem('Github_access_Token', data.access_token);
        getUserDetails();
      }
      console.log(data);
    }
    if (code) {

      getAccessToken();
    }
  }, []);


  return (
    <>
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          ml: '50rem',
        }}
      >
        <Button
          id="create-project-button"
          onClick={handleOpen}
        >
          Create Project
        </Button>
      </Box >
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}
          textAlign="center"
        >
          <Typography
            id="modal-modal-title"
            variant="p"
            component="h3"
            sx={{ m: '1rem 0' }}
          >
            CREATE NEW PROJECT
          </Typography>

          <form>
            <div>
              <TextField
                id="projectName"
                name="projectName"
                label="Name of the Project"
                variant="outlined"
                fullWidth
                sx={{ mt: '1rem' }}
                onChange={handleInputChange}
                value={formData.projectName}
              />
            </div>
            <div style={{ marginTop: 16 }}>
              <TextField
                id="projectDescription"
                name="projectDescription"
                label="Description of the Project"
                variant="outlined"
                fullWidth
                multiline
                rows={4}
                onChange={handleInputChange}
                value={formData.projectDescription}
              />
            </div>
            <div style={{ marginTop: 16, textAlign: 'left' }}>
              <Checkbox
                checked={formData.isGitRequired}
                onChange={handleRadioChange}
                name="isGitRequired"
              />
              <Typography
                variant="p"
                sx={{ display: 'inline' }}
              >
                Requires GitHub
              </Typography>
            </div>
            <div style={{ marginTop: 16, textAlign: 'left' }}>
              <Checkbox
                checked={formData.team_ind}
                onChange={(e) => setFormData({ ...formData, team_ind: e.target.checked })}
                name="is Team"
              />
              <Typography
                variant="p"
                sx={{ display: 'inline' }}
              >
                Team
              </Typography>
            </div>
            <div style={{ marginTop: 16, textAlign: 'left' }}>
              <Checkbox
                checked={formData.isPublic} // Changed isPrivate to isPublic
                onChange={(e) => setFormData({ ...formData, isPublic: e.target.checked })} // Changed isPrivate to isPublic
                name="isPublic" // Changed isPrivate to isPublic
              />
              <Typography
                variant="p"
                sx={{ display: 'inline' }}
              >
                Public
              </Typography>
            </div>
            <Button
              type="submit"
              variant="contained"
              sx={{
                m: 'auto',
                mt: '3rem',
              }}
              onClick={CreateProjectHandler}
            >
              Create Project
            </Button>
          </form>
        </Box>
      </Modal >
      <Modal
        open={githubError}
        onClose={handleGithubErrorClose}
      >
        <Box
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            alignItems: "center",
            width: "100%",
            height: "100vh",
          }}
        >
          <Paper
            elevation={3}
            style={{
              width: "20rem",
              height: "15rem",
              borderRadius: "0.5rem",
            }}
          >
            <Box
              style={{
                display: "flex",
                flexWrap: "wrap",
                justifyContent: "center",
                alignItems: "center",
                width: "100%",
              }}
            >
              <Typography
                style={{
                  fontSize: "1.5rem",
                  textTransform: "None",
                  fontWeight: "500",
                  color: "#000",
                  marginTop: "1rem",
                  textAlign: "center",
                }}
              >
                Github Error
              </Typography>
              <Typography
                style={{
                  fontSize: "1rem",
                  textTransform: "None",
                  fontWeight: "400",
                  color: "#000",
                  marginTop: "1rem",
                  textAlign: "center",
                  padding: "0 1rem",
                }}
              >
                Please Login with Github to create a project with Github
              </Typography>
              <Button
                variant="contained"
                style={{
                  width: "16rem",
                  backgroundColor: "#000",
                  border: "1px solid #53b3e2",
                  height: "2.5rem",
                  marginTop: "1.2rem",
                }}
                onClick={handleGithubLogin}
              >
                <Box
                  style={{
                    display: "inline-flex",
                    justifyContent: "center",
                    alignItems: "center",
                    width: "100%",
                  }}
                >
                  <img
                    src={githubLogo}
                    alt="github"
                    style={{ width: "1.3rem" }}
                  />
                  <Typography
                    style={{
                      fontSize: "0.87rem",
                      marginLeft: "0.5rem",
                      textTransform: "None",
                      fontWeight: "400",
                      color: "#fff",
                    }}
                  >Log In with GitHub
                  </Typography>
                </Box>
              </Button>
            </Box>
          </Paper>
        </Box>
      </Modal>
    </>
  );
}

export default CreateProject;