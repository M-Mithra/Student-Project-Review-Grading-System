import * as React from "react";
import {
  Box,
  Button,
  CssBaseline,
  Grid,
  Link,
  Paper,
  Typography,
  Snackbar,
} from "@mui/material";
import CustomTextField from "../components/CustomTextField";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
export default function Register() {
  const navigate = useNavigate();
  const [iferror, setError] = useState(false);
  const [error, seterror] = useState("");
  const signup = async (Name, email, password) => {
    const response = await fetch("http://localhost:8080/api/users/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ username: Name, email: email, password: password }),
    });

    const data = await response.json();
    if (!response.ok) {
      seterror(data.message);
      setError(true);
      return;
    }
    if (response.ok) {
      console.log(data);
      // navigate to /register/emailverification
      localStorage.setItem("email", email)
      if (document.getElementById("name"))
        document.getElementById("name").value = "";
      if (document.getElementById("email"))
        document.getElementById("email").value = "";
      if (document.getElementById("password"))
        document.getElementById("password").value = "";
      if (document.getElementById("confirmPassword"))
        document.getElementById("confirmPassword").value = "";
      navigate("/register/emailverification");
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const password = event.target.password.value;
    const confirmPassword = event.target.confirmPassword.value;

    if (password !== confirmPassword) {
      setError(true);
      seterror("Password and Confirm Password do not match");
      return;
    }

    await signup(event.target.Name.value, event.target.email.value, password);
  };

  return (
    <Grid>
      <CssBaseline />
      <Box
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          alignItems: "center",
          height: "100vh",
        }}
      >
        <Paper
          rounded
          elevation={3}
          sx={{
            m: 1,
            width: "32rem",
            height: "37rem",
            borderRadius: "3rem",
            padding: "2rem",
          }}
        >
          <Box
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "center",
              alignItems: "center",
              padding: "1rem",
            }}
          >
            <form onSubmit={handleSubmit}>
              <Box
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <Typography style={{
                  fontSize: "1.5rem",
                  fontWeight: "bold",
                  color: "#53B3E2",
                  marginBottom: "1rem"
                }}>REGISTER
                </Typography>
                <CustomTextField
                  variant="standard"
                  id="name"
                  label={<Typography style={{ fontSize: "14px" }}>Name</Typography>}
                  name="Name"
                  color="primary" // Need to be changed after Validation
                  style={{ width: "85%" }}
                />
                <CustomTextField
                  variant="standard"
                  id="email"
                  label={<Typography style={{ fontSize: "14px" }}>Email ID</Typography>}
                  name="email"
                  type="email"
                  autoComplete="email"
                  color="primary" // Need to be changed after Validation
                  style={{ marginTop: "2rem", width: "85%" }}
                />
                <CustomTextField
                  variant="standard"
                  id="password"
                  label={<Typography style={{ fontSize: "14px" }}>Password</Typography>}
                  type="password"
                  name="password"
                  color="primary" // Need to be changed after Validation
                  style={{ marginTop: "2rem", width: "85%" }}
                />
                <CustomTextField
                  variant="standard"
                  id="confirmPassword"
                  label={<Typography style={{ fontSize: "14px" }}>Confirm Password</Typography>}
                  type="password"
                  name="confirmPassword"
                  color="primary" // Need to be changed after Validation
                  style={{ marginTop: "2rem", width: "85%" }}
                />
              </Box>
              <Box
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  flexgrow: "1",
                  justifyContent: "center",
                  alignItems: "center",
                  width: "100%",
                }}
              >
                <Button
                  className="button-hover"
                  style={{
                    backgroundColor: "#53B3E2",
                    letterSpacing: "0.2rem",
                    width: "18rem",
                    borderRadius: "1rem",
                    height: "3rem",
                    marginTop: "3rem",
                  }}
                  type="submit"
                  variant="contained"
                >
                  REGISTER
                </Button>
              </Box>
            </form>
            <Snackbar
              open={iferror}
              autoHideDuration={4000}
              onClose={() => setError(false)}
              message={error}
            />
            <Grid container m={"2.5rem 0 0 5.5rem"}>
              <Grid item>
                <Typography
                  style={{
                    display: "inline",
                    color: "#000000",
                    fontSize: "0.87rem",
                  }}
                >
                  Already have an account?
                </Typography>
                <Link
                  className="link-hover"
                  href="/login"
                  variant="body2"
                  ml={"0.4rem"}
                  style={{
                    textDecoration: "None",
                    color: "#53B3E2",
                  }}
                >
                  {"Sign In"}
                </Link>
              </Grid>
            </Grid>
          </Box>
        </Paper>
      </Box >
    </Grid >
  )
}