import * as React from "react";
import logo from "../assets/logo.png"
import githubLogo from "../assets/github.svg"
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
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import { useLogin } from "../hooks/useLogin";
import { useState } from "react";
import { useEffect } from "react";
import { GoogleOAuthProvider, GoogleLogin } from '@react-oauth/google';
import jwt_decode from "jwt-decode";

export default function Login() {

  const { login, oAuth, error, loading } = useLogin();
  const [isloading, setIsloading] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [iferror, setError] = useState(false);

  const { REACT_APP_GITHUB_CLIENT_ID, REACT_APP_GOOGLE_CLIENT_ID } = process.env;

  useEffect(() => {
    if (error) {
      setError(true);
    }
  }, [error]);

  const handleSubmit = (event) => {
    event.preventDefault();
    setEmail(event.target.email.value);
    setPassword(event.target.password.value);
    login(event.target.email.value, event.target.password.value);
    document.getElementById("email").value = "";
    document.getElementById("password").value = "";
  };

  const handleGithubLogin = () => {
    window.location.assign("https://github.com/login/oauth/authorize?client_id=" + REACT_APP_GITHUB_CLIENT_ID + "&scope=user%20repo");
  }

  useEffect(() => {
    setIsloading(true);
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
    setIsloading(false);
  }, []);

  const onSuccess = Response => {
    const decode = jwt_decode(Response.credential);
    // should get email, username, profile picture
    console.log("Hi from onSuccess")
    console.log(decode);
    oAuth(decode.name, decode.email, decode.picture);
  };

  const onFailure = () => {
    console.log("Login failed!");
  };

  return (
    isloading ? <div>Loading...</div> :
      (<Grid>
        <CssBaseline />
        <Box
          style={{
            display: "flex",
            flexWrap: "inline-flex",
            justifyContent: "center",
            alignItems: "center",
          }}>

          <img src={logo} alt="logo" style={{
            width: "40rem",
          }} />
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
                width: "28rem",
                height: "42rem",
                borderRadius: "2rem",
                padding: "2rem",
                marginLeft: "8rem",
              }}
            >
              <Box
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <AccountCircleIcon // need to be changed after dp is added
                  style={{
                    borderRadius: "50%",
                    display: "flex",
                    flexWrap: "wrap",
                    justifyContent: "center",
                    alignItems: "center",
                    fontSize: "8rem",
                    color: "#53B3E2",
                  }}
                />
              </Box>
              <form onSubmit={handleSubmit}>
                <Box
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    justifyContent: "center",
                    alignItems: "center",
                    padding: "1rem",
                  }}
                >
                  <CustomTextField
                    id="email"
                    label={<Typography style={{ fontSize: "0.87rem" }}>Email ID</Typography>}
                    type="email"
                    name="email"
                    autoComplete="email"
                    color="primary" // Need to be changed after Validation
                    style={{ width: "90%" }}
                  />
                  <CustomTextField
                    id="password"
                    label={<Typography style={{ fontSize: "0.87rem" }}>Password</Typography>}
                    type="password"
                    name="password"
                    autoComplete="current-password"
                    color="primary" // Need to be changed after Validation
                    style={{ marginTop: "2rem", width: "90%" }}
                  />
                  <Button
                    style={{ backgroundColor: "#53B3E2", letterSpacing: "0.25rem" }}
                    type="submit"
                    variant="contained"
                    className="button-hover"
                    sx={{
                      mt: 3,
                      width: "14.63rem",
                      borderRadius: "10rem",
                      height: "2.5rem",
                      fontSize: "1rem",
                    }}
                  // href="/projects"
                  >
                    LOGIN
                  </Button>
                  <Snackbar
                    open={iferror}
                    autoHideDuration={6000}
                    onClose={() => setError(false)}
                    message={error}
                  />
                </Box>
              </form>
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
                <Typography
                  style={{
                    fontSize: "1rem",
                    color: "#53B3E2",
                  }}>OR</Typography>
              </Box>
              <Box
                style={{
                  marginTop: "1rem",
                  display: "flex",
                  flexWrap: "wrap",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <GoogleOAuthProvider clientId={REACT_APP_GOOGLE_CLIENT_ID}>
                  <GoogleLogin
                    width={240}
                    text="continue_with"
                    theme="outline"
                    shape="pill"
                    size="large"
                    logo_alignment="center"
                    onSuccess={onSuccess}
                    onFailure={onFailure}
                  />
                </GoogleOAuthProvider>
                <Box
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    justifyContent: "center",
                    alignItems: "center",
                    width: "100%",
                  }}
                >
                  <Button
                    variant="contained"
                    style={{
                      width: "15rem",
                      borderRadius: "10rem",
                      backgroundColor: "#000",
                      border: "1px solid #53b3e2",
                      marginLeft: "0.25rem",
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
                      >Continue with Github
                      </Typography>
                    </Box>
                  </Button>
                </Box>
              </Box>
              <Grid container m={"1.5rem 0 0 5rem"}>
                <Grid item>
                  <Typography
                    style={{
                      display: "inline",
                      color: "#000000",
                      fontSize: "0.87rem",
                    }}
                  >
                    Don't have an account?
                  </Typography>
                  <Link
                    className="link-hover"
                    href="/register"
                    variant="body2"
                    ml={"0.4rem"}
                    style={{
                      textDecoration: "None",
                      color: "#53B3E2",
                    }}
                  >
                    {"Sign Up"}
                  </Link>
                </Grid>
              </Grid>
            </Paper>
          </Box>
        </Box >
      </Grid >)
  );
}