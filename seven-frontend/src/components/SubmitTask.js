import React, { useEffect, useState } from 'react';
import {
  TextField,
  Button,
  Container,
  Typography,
  Box,
} from '@mui/material';
import FileInput from './FileInput';
import { useAuthContext } from '../hooks/useAuthcontext';

const SubmissionTask = ({ title, name, teamName }) => {
  const { user } = useAuthContext();
  const [file, setFile] = useState(null);
  const [project, setProject] = useState({});
  const [text, setText] = useState('');
  const [githubFile, setGithubFile] = useState({ commitID: '', filePath: '/' });
  const [selectedOption, setSelectedOption] = useState('file');

  const handleTextChange = (event) => {
    setText(event.target.value);
  };

  const handleCommitIDChange = (event) => {
    setGithubFile({ ...githubFile, commitID: event.target.value });
  };

  const handleFilePathChange = (event) => {
    setGithubFile({ ...githubFile, filePath: event.target.value });
  }

  const handleOptionChange = (option) => {
    setSelectedOption(option);
  };

  const handleSubmit = async () => {
    if (selectedOption === 'file' && file) {
      const reqbody = new FormData();
      reqbody.append('file', file);
      reqbody.append('title', title);
      reqbody.append('name', name);
      reqbody.append('teamName', teamName);

      const requestOptions = {
        method: 'POST',
        body: reqbody,
        headers: {
          'Authorization': `Bearer ${user.token}`
        }
      };

      const response = await fetch('http://localhost:8080/api/submissions/submitTask/fileUpload', requestOptions);
      console.log(response);

      if (response.ok) {
        console.log('File submitted:', file.name);
        window.location.reload();
      }
      else {
        alert('File not submitted.');
      }

      console.log('File submitted:', file);
    } else if (selectedOption === 'text' && text) {

      const requestOptions = {
        method: 'POST',
        body: JSON.stringify({ text, title, name, teamName }),
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${user.token}`
        },
      };

      console.log(requestOptions.body);

      const response = await fetch('http://localhost:8080/api/submissions/submitTask/textUpload', requestOptions);
      console.log(response);

      if (response.ok) {
        console.log('Text submitted:', text);
        window.location.reload();
      }
      else {
        alert('Text not submitted.');
      }

      console.log('Text submitted:', text);
    }
    else if (selectedOption === 'commitID' && githubFile.commitID) {
      const requestOptions = {
        method: 'POST',
        body: JSON.stringify({ user:user.user,  commitID: githubFile.commitID, filePath: githubFile.filePath, title, name, teamName }),
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${user.token}`
        },
      };

      const response = await fetch('http://localhost:8080/api/submissions/submitTask/githubUpload', requestOptions);

      if (response.ok) {
        console.log('CommitID submitted:', githubFile.commitID);
        console.log('File Path submitted:', githubFile.filePath)
        window.location.reload();
      }
      else {
        // alert('CommitID or filePath is wrong.');
        console.log(response)
        const data = await response.json();
        alert(data.message);
      }

      console.log('CommitID submitted:', githubFile.commitID);
      console.log('File Path submitted:', githubFile.filePath)
    }
    else {
      console.log('Invalid submission. Please fill out the form correctly.');
    }

    setFile(null);
    setText('');
  };

  useEffect(() => {
    const fetchData = async () => {
      const project_reponse = await fetch(`http://localhost:8080/api/projects/getProjectDetails`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${user.token}`
        },
        body: JSON.stringify({ projectName: title }),
      });
      if (project_reponse.ok) {
        const project = await project_reponse.json();
        setProject(project);
      }
      else {
        console.error('Failed to fetch project details');
      }
    }
    fetchData();
  }, []);

  return (
    <Container maxWidth="sm"
      sx={{
        marginLeft: '1rem',
      }}
    >
      <Box mt={3}>
        <Typography variant="h6" gutterBottom>Submission Portal</Typography>
        <div>
          <Button
            variant={selectedOption === 'file' ? 'contained' : 'outlined'}
            color="primary"
            onClick={() => handleOptionChange('file')}
          >
            File
          </Button>
          <Button
            variant={selectedOption === 'text' ? 'contained' : 'outlined'}
            color="primary"
            onClick={() => handleOptionChange('text')}
          >
            Text
          </Button>
          <Button
            variant={selectedOption === 'commitID' ? 'contained' : 'outlined'}
            color="primary"
            onClick={() => handleOptionChange('commitID')}
          >
            Commit ID
          </Button>
        </div>
        <div style={{ marginTop: '15px' }}>
          {selectedOption === 'file' && (
            <FileInput file={file} setFile={setFile} />
          )}
          {selectedOption === 'text' && (
            <TextField
              fullWidth
              label="Text"
              multiline
              rows={4}
              value={text}
              onChange={handleTextChange}
              variant="outlined"
              sx={{ margin: '0px normal' }}
            />
          )}
          {selectedOption === 'commitID' && (
            <>
              <Box
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                }}
              >
                <TextField
                  fullWidth
                  label="Commit ID"
                  rows={1}
                  value={githubFile.commitID}
                  onChange={handleCommitIDChange}
                  variant="outlined"
                  style={{ width: '60%' }}
                />
                <TextField
                  fullWidth
                  label="File Path"
                  rows={1}
                  value={githubFile.filePath}
                  onChange={handleFilePathChange}
                  variant="outlined"
                  style={{ width: '60%', marginTop: '1rem' }}
                />
              </Box>
            </>
          )}
        </div>
        <Button variant="contained" color="primary" onClick={handleSubmit} style={{ marginTop: '20px' }}>
          Submit
        </Button>
      </Box>
    </Container>
  );
};

export default SubmissionTask;