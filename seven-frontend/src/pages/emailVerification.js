import * as React from "react";
import { useState } from "react";
import {
  Box,
  Button,
  CssBaseline,
  Grid,
  Paper,
  Typography,
  Snackbar,
} from "@mui/material";

import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import { MuiOtpInput } from 'mui-one-time-password-input'
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function EmailVerification() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("abcd@mail.com");
  const [iferror, setError] = useState(false);
  const [error, seterror] = useState("")
  useEffect(() => {
    setEmail(localStorage.getItem("email"));
  }, []);

  const OTPLength = 6;

  const [otp, setOtp] = useState('')

  const handleChange = (newValue) => {
    setOtp(newValue)
  }

  function matchIsString(text) {
    return typeof text === 'string' || text instanceof String
  }

  function matchIsNumeric(text) {
    const isNumber = typeof text === 'number'
    const isString = matchIsString(text)
    return (isNumber || (isString && text !== '')) && !isNaN(Number(text))
  }

  const validateChar = (value, index) => {
    return matchIsNumeric(value)
  }

  const checkOTP = async (otp) => {
    const response = await fetch("http://localhost:8080/api/otp/check", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email: email, otp: otp }),
    });

    const data = await response.json();
    if (!response.ok) {
      console.log(data.message);
      seterror(data.message);
      setError(true);
      return false;
    }
    if (response.ok) {
      console.log(data.message);
      localStorage.removeItem("email");
      seterror("Email verified successfully")
      navigate("/login");
      return true;
    }
  }



  const clearOtp = () => {
    setOtp('');
  }
  const handleSubmit = (event) => {
    if (otp.length !== OTPLength) {
      event.preventDefault();
      alert("OTP must be of length " + OTPLength);
      clearOtp();
    }
    else {
      event.preventDefault();
      checkOTP(otp);
      clearOtp();
    }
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
            width: "35rem",
            height: "30rem",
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
            }}
          >
            <AccountCircleIcon // need not be changed after dp is added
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
          <Typography
            variant="h5"
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "center",
              alignItems: "center",
              marginTop: "1rem",
              marginBottom: "1rem",
            }}
          >
            Verify your Email Address
          </Typography>
          <Typography
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "center",
              alignItems: "center",
              marginTop: "1rem",
              marginBottom: "1rem",
            }}
          >
            Enter the OTP sent to&nbsp;<strong> {email}</strong>.
          </Typography>
          <form onSubmit={handleSubmit}>
            <Box
              style={{
                display: "flex",
                flexWrap: "wrap",
                justifyContent: "center",
                alignItems: "center",
                marginTop: "2rem",
                marginBottom: "1rem",

              }}
            >
              <MuiOtpInput
                value={otp}
                onChange={handleChange}
                style={{ width: "22rem" }}
                length={OTPLength}
                autoFocus
                validateChar={validateChar}
              />
            </Box>
            <Box
              style={{
                display: "flex",
                flexWrap: "wrap",
                justifyContent: "center",
                alignItems: "center",
              }}>
              <Button
                variant="contained"
                type="submit"
                style={{
                  marginTop: "1rem",
                  marginBottom: "1rem",
                  backgroundColor: "#53B3E2",
                  color: "white",
                  width: "80%",
                }}
              >
                Verify
              </Button>
              <Snackbar
                open={iferror}
                autoHideDuration={6000}
                onClose={() => setError(false)}
                message={error}
              />
            </Box>
          </form>
        </Paper>
      </Box >
    </Grid >
  );
}