import * as React from "react";
import { useState, useEffect } from "react";
import { Box, Card, Typography, Button } from "@mui/material";
import { useAuthContext } from "../hooks/useAuthcontext";

const ShowSubmitTask = ({ title, name, teamName, requires_git }) => {
  const { user } = useAuthContext();
  const [sub, setSub] = useState();
  const [isfile, setIsfile] = useState(false);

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
        const data = await response.json();
        setSub(data);
        setIsfile(data.isfile);
      } else {
        console.error('Failed to fetch submission details');
      }
    } catch (error) {
      console.error('Error fetching submission details:', error);
    }
  };

  useEffect(() => {
    fetchSubmission();
  }, []);

  const handleDownload = async () => {
    try {
      console.log(sub);
      const downloadResponse = await fetch(`http://localhost:8080/api/submissions/downloadSubmission`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${user.token}`
        },
        body: JSON.stringify({ filePath: sub.submission, }),
      });

      if (downloadResponse.ok) {
        const blob = await downloadResponse.blob();
        const url = window.URL.createObjectURL(new Blob([blob]));
        const link = document.createElement('a');
        link.href = url;
        link.setAttribute('download', teamName + '_' + name + '_' + sub.filename);
        document.body.appendChild(link);
        link.click();
        link.parentNode.removeChild(link);
      } else {
        console.error('Failed to download file');
      }
    } catch (error) {
      console.error('Error downloading file:', error);
    }
  };

  return (
    sub === undefined ?
      <Typography variant="h6" sx={{ margin: '2.5rem' }}>No submission yet</Typography>
      :
      <Box
        display="block"
        textAlign={'left'}
        ml={'2.5rem'}
        mt={'2rem'}
      >
        <Typography
          variant="h6"
        >
          Submission
        </Typography>
        <Card
          style={{
            display: 'flex',
            flexDirection: 'column',
            marginTop: "1rem",
            marginBottom: "1rem",
            backgroundColor: "#d5eff7",
            width: '50%',
            padding: '1rem'
          }}
        >
          {isfile &&
            <>
              <Box sx={{ display: 'inline-block', marginBottom: '0.1rem' }}>
                <Typography variant="p" >Submission :</Typography>
                <Button onClick={handleDownload}>
                  {sub?.filename}
                </Button>
              </Box>
            </>
          }
          {requires_git &&
            <>
              < Box sx={{ display: 'inline-block', marginBottom: '0.5rem' }}>
                <Typography variant="p" >Submission :</Typography>
                <Typography variant="p" > <a href={sub?.submission} style={{textDecoration: 'none'}}>{name}</a></Typography>
              </Box>
            </>
          }
          {!isfile && !requires_git &&
            <>
              < Box sx={{ display: 'inline-block', marginBottom: '0.5rem' }}>
                <Typography variant="p" >Submission :</Typography>
                <Typography variant="p" > {sub?.submission}</Typography>
              </Box>
            </>
          }
          <Typography variant="p" sx={{ marginBottom: '0.5rem' }} >Grade : {sub?.grade}</Typography>
          <Typography variant="p">Comment : {sub?.comments}</Typography>
        </Card >
      </Box >
  );
};

export default ShowSubmitTask;