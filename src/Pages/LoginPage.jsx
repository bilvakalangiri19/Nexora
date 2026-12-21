
import React, { useState } from "react";

import {
  Box,
  Container,
  Typography,
  TextField,
  Button,
  Paper,
  InputAdornment,
  IconButton,
} from "@mui/material";

import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";

import { Link, useNavigate } from "react-router-dom";

import Footer from "../Components/Footer";

function LoginPage() {
  const navigate = useNavigate();

  // FORM DATA
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  // VALIDATION ERRORS
  const [errors, setErrors] = useState({
    email: "",
    password: "",
  });

  // PASSWORD VISIBILITY
  const [showPassword, setShowPassword] = useState(false);

  // HANDLE INPUT CHANGES
  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData({
      ...formData,
      [name]: value,
    });

    setErrors({
      ...errors,
      [name]: "",
    });
  };

  // LOGIN VALIDATION
  const validateForm = () => {
    let newErrors = {};

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = "Enter a valid email address";
    }

    if (!formData.password.trim()) {
      newErrors.password = "Password is required";
    } else if (
      formData.password.length < 8 ||
      formData.password.length > 64 ||
      !/[A-Za-z]/.test(formData.password) ||
      !/[0-9]/.test(formData.password) ||
      /\s/.test(formData.password)
    ) {
      newErrors.password =
        "Password must contain 8-64 characters, including a letter and a number, without spaces";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // HANDLE LOGIN
  const handleLogin = (event) => {
    event.preventDefault();

    if (!validateForm()) {
      return;
    }

    // GET REGISTERED USERS
    const registeredUsers =
      JSON.parse(localStorage.getItem("nexoraUsers")) || [];

    // FIND USER USING EMAIL AND PASSWORD
    const loggedInUser = registeredUsers.find(
      (user) =>
        user.email.toLowerCase() === formData.email.trim().toLowerCase() &&
        user.password === formData.password
    );

    // CHECK USER CREDENTIALS
    if (!loggedInUser) {
      alert("Invalid email or password. Please try again.");
      return;
    }

    // STORE LOGGED-IN USER DETAILS
    localStorage.setItem(
      "nexoraLoggedInUser",
      JSON.stringify({
        id: loggedInUser.id,
        name: loggedInUser.name,
        email: loggedInUser.email,
        phone: loggedInUser.phone,
      })
    );

    // STORE LOGIN SESSION
    sessionStorage.setItem("nexoraLoggedIn", "true");
    sessionStorage.setItem("nexoraUserName", loggedInUser.name);

    // NOTIFY NAVBAR ABOUT SUCCESSFUL LOGIN
    window.dispatchEvent(new Event("authUpdated"));

    alert("Login successful! Welcome to NEXORA.");

    navigate("/");
  };

  return (
    <>
      <Box
        sx={{
          backgroundColor: "#FAF7F2",
          minHeight: "80vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          py: 6,
        }}
      >
        <Container maxWidth="sm">
          <Paper
            elevation={4}
            sx={{
              p: { xs: 3, sm: 5 },
              borderRadius: 3,
              backgroundColor: "#FFFFFF",
            }}
          >
            {/* PAGE TITLE */}

            <Typography
              variant="h4"
              sx={{
                textAlign: "center",
                color: "#241B2F",
                fontWeight: 700,
                mb: 1,
                fontFamily: "Poppins, sans-serif",
              }}
            >
              Welcome Back!
            </Typography>

            <Typography
              sx={{
                textAlign: "center",
                color: "#6B6175",
                mb: 4,
                fontFamily: "Poppins, sans-serif",
              }}
            >
              Login to your NEXORA account
            </Typography>

            {/* LOGIN FORM */}

            <Box component="form" onSubmit={handleLogin}>

              {/* EMAIL */}

              <Typography
                sx={{
                  color: "#241B2F",
                  fontWeight: 600,
                  mb: 1,
                }}
              >
                Email Address
              </Typography>

              <TextField
                fullWidth
                name="email"
                type="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                error={Boolean(errors.email)}
                helperText={errors.email}
                sx={{ mb: 3 }}
              />

              {/* PASSWORD */}

              <Typography
                sx={{
                  color: "#241B2F",
                  fontWeight: 600,
                  mb: 1,
                }}
              >
                Password
              </Typography>

              <TextField
                fullWidth
                name="password"
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={formData.password}
                onChange={handleChange}
                error={Boolean(errors.password)}
                helperText={errors.password}
                sx={{ mb: 1 }}
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        onClick={() =>
                          setShowPassword(!showPassword)
                        }
                        edge="end"
                      >
                        {showPassword ? (
                          <VisibilityOff />
                        ) : (
                          <Visibility />
                        )}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
              />

              {/* FORGOT PASSWORD */}

              <Box
                sx={{
                  display: "flex",
                  justifyContent: "flex-end",
                  mb: 3,
                }}
              >
                <Link
                  to="/forgot-password"
                  style={{
                    color: "#51347F",
                    textDecoration: "none",
                    fontSize: "14px",
                    fontWeight: 600,
                  }}
                >
                  Forgot Password?
                </Link>
              </Box>

              {/* LOGIN BUTTON */}

              <Button
                type="submit"
                fullWidth
                variant="contained"
                sx={{
                  backgroundColor: "#241B2F",
                  color: "#FFFFFF",
                  py: 1.5,
                  borderRadius: 2,
                  fontWeight: 600,
                  fontSize: "16px",
                  textTransform: "none",

                  "&:hover": {
                    backgroundColor: "#51347F",
                  },
                }}
              >
                Login
              </Button>
            </Box>

            {/* SIGNUP LINK */}

            <Typography
              sx={{
                textAlign: "center",
                mt: 3,
                color: "#6B6175",
                fontSize: "14px",
              }}
            >
              Don't have an account?{" "}
              <Link
                to="/signup"
                style={{
                  color: "#51347F",
                  fontWeight: 700,
                  textDecoration: "none",
                }}
              >
                Create Account
              </Link>
            </Typography>
          </Paper>
        </Container>
      </Box>

      <Footer />
    </>
  );
}

export default LoginPage;

