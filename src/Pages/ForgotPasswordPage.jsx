

import React, { useState } from "react";

import {
  Box,
  Container,
  Paper,
  Typography,
  TextField,
  Button,
  InputAdornment,
  IconButton
} from "@mui/material";

import {
  Visibility,
  VisibilityOff,
  Help
} from "@mui/icons-material";

import {
  Link as RouterLink,
  useNavigate
} from "react-router-dom";

import Footer from "../Components/Footer";

function ForgotPasswordPage() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [emailVerified, setEmailVerified] = useState(false);

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [errors, setErrors] = useState({});

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);


  // ===================================
  // HANDLE EMAIL CHANGE
  // ===================================

  const handleEmailChange = (event) => {

    setEmail(event.target.value);

    setErrors({});
    setEmailVerified(false);

  };


  // ===================================
  // VERIFY REGISTERED EMAIL
  // ===================================

  const handleEmailSubmit = (event) => {

    event.preventDefault();

    const newErrors = {};

    const enteredEmail = email.trim().toLowerCase();


    // Email empty validation

    if (!enteredEmail) {

      newErrors.email = "Please enter your email address.";

    }

    // Email format validation

    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(enteredEmail)) {

      newErrors.email = "Please enter a valid email address.";

    }


    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      return;
    }


    // Get all registered users

    let users = [];

    try {

      users = JSON.parse(
        localStorage.getItem("nexoraUsers")
      ) || [];

      if (!Array.isArray(users)) {
        users = [];
      }

    } catch (error) {

      alert("Unable to access account details. Please check your browser data.");
      return;

    }


    // Find registered user

    const existingUser = users.find(
      (user) =>
        user.email?.trim().toLowerCase() === enteredEmail
    );


    if (!existingUser) {

      alert("This email address is not registered with NEXORA. Please sign up first.");
      return;

    }


    // Email verified

    setEmail(enteredEmail);
    setEmailVerified(true);

    alert("Registered email verified! You can now reset your password.");

  };


  // ===================================
  // HANDLE PASSWORD CHANGE
  // ===================================

  const handlePasswordChange = (event) => {

    setPassword(event.target.value);

    setErrors((prev) => ({
      ...prev,
      password: "",
      confirmPassword: ""
    }));

  };


  // ===================================
  // HANDLE CONFIRM PASSWORD CHANGE
  // ===================================

  const handleConfirmPasswordChange = (event) => {

    setConfirmPassword(event.target.value);

    setErrors((prev) => ({
      ...prev,
      confirmPassword: ""
    }));

  };


  // ===================================
  // RESET PASSWORD
  // ===================================

  const handleResetPassword = (event) => {

    event.preventDefault();

    const newErrors = {};


    // Password validation

    if (!password) {

      newErrors.password = "Please enter your new password.";

    } else if (password.length < 8) {

      newErrors.password = "Password must contain at least 8 characters.";

    }


    // Confirm password validation

    if (!confirmPassword) {

      newErrors.confirmPassword = "Please confirm your new password.";

    } else if (password !== confirmPassword) {

      newErrors.confirmPassword = "Passwords do not match.";

    }


    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      return;
    }


    // Get registered users

    let users = [];

    try {

      users = JSON.parse(
        localStorage.getItem("nexoraUsers")
      ) || [];

      if (!Array.isArray(users)) {
        users = [];
      }

    } catch (error) {

      alert("Unable to access account details.");
      return;

    }


    // Find the user whose password needs updating

    const userIndex = users.findIndex(
      (user) =>
        user.email?.trim().toLowerCase() === email
    );


    if (userIndex === -1) {

      alert("Account not found. Please verify your email again.");
      return;

    }


    // Update only the selected user's password

    users[userIndex] = {
      ...users[userIndex],
      password: password
    };


    // Save updated users

    try {

      localStorage.setItem(
        "nexoraUsers",
        JSON.stringify(users)
      );

    } catch (error) {

      alert("Unable to update your password. Please try again.");
      return;

    }


    // Clear password fields

    setPassword("");
    setConfirmPassword("");

    alert(
      "Your password has been reset successfully! Please log in with your new password."
    );


    // Redirect to Login

    navigate("/login");

  };


  return (

    <>

      {/* FORGOT PASSWORD MAIN SECTION */}

      <Box
        sx={{
          backgroundColor: "#FAF7F2",
          minHeight: "550px",
          py: { xs: 5, md: 8 },
          px: 2,
          display: "flex",
          justifyContent: "center",
          alignItems: "center"
        }}
      >

        <Container maxWidth="sm">

          <Paper
            elevation={2}
            sx={{
              p: { xs: 3, sm: 5 },
              borderRadius: 3,
              transition: "0.4s",
              "&:hover": {
                boxShadow: "0 14px 35px rgba(36,27,47,0.13)"
              }
            }}
          >

            {/* FORGOT PASSWORD ICON */}

            <Box
              sx={{
                display: "flex",
                justifyContent: "center",
                mb: 2
              }}
            >

              <Box
                sx={{
                  width: 55,
                  height: 55,
                  borderRadius: "50%",
                  backgroundColor: "#D8B4FE",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center"
                }}
              >

                <Help
                  sx={{
                    fontSize: 32,
                    color: "#241B2F"
                  }}
                />

              </Box>

            </Box>


            {/* HEADING */}

            <Typography
              variant="h4"
              textAlign="center"
              fontWeight={700}
              sx={{
                color: "#241B2F",
                fontSize: { xs: 23, sm: 28 },
                mb: 2
              }}
            >
              Forgot Your Password?
            </Typography>


            <Typography
              textAlign="center"
              sx={{
                color: "#6B6175",
                fontSize: 14,
                lineHeight: 1.8,
                mb: 3
              }}
            >
              Don't worry! Enter your registered email address
              to reset your password.
            </Typography>


            {/* EMAIL VERIFICATION FORM */}

            <Box
              component="form"
              onSubmit={handleEmailSubmit}
              noValidate
            >

              <TextField
                fullWidth
                label="Email Address"
                type="email"
                placeholder="Enter registered email"
                value={email}
                onChange={handleEmailChange}
                error={Boolean(errors.email)}
                helperText={errors.email}
                disabled={emailVerified}
                margin="normal"
              />


              {!emailVerified && (

                <Button
                  type="submit"
                  fullWidth
                  variant="contained"
                  sx={{
                    mt: 2,
                    py: 1.5,
                    backgroundColor: "#241B2F",
                    fontWeight: 600,
                    fontSize: 14,
                    textTransform: "none",
                    "&:hover": {
                      backgroundColor: "#49365C",
                      transform: "translateY(-3px)",
                      boxShadow: "0 7px 16px rgba(36,27,47,0.2)"
                    }
                  }}
                >
                  Verify Email
                </Button>

              )}

            </Box>


            {/* PASSWORD RESET FORM */}

            {emailVerified && (

              <Box
                component="form"
                onSubmit={handleResetPassword}
                noValidate
                sx={{ mt: 2 }}
              >

                <Typography
                  sx={{
                    color: "#241B2F",
                    fontWeight: 600,
                    fontSize: 14,
                    mb: 1
                  }}
                >
                  Create Your New Password
                </Typography>


                {/* NEW PASSWORD */}

                <TextField
                  fullWidth
                  label="New Password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter new password"
                  value={password}
                  onChange={handlePasswordChange}
                  error={Boolean(errors.password)}
                  helperText={errors.password}
                  margin="normal"
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position="end">

                        <IconButton
                          onClick={() =>
                            setShowPassword(!showPassword)
                          }
                          edge="end"
                        >

                          {showPassword
                            ? <VisibilityOff />
                            : <Visibility />
                          }

                        </IconButton>

                      </InputAdornment>
                    )
                  }}
                />


                {/* CONFIRM PASSWORD */}

                <TextField
                  fullWidth
                  label="Confirm New Password"
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Confirm new password"
                  value={confirmPassword}
                  onChange={handleConfirmPasswordChange}
                  error={Boolean(errors.confirmPassword)}
                  helperText={errors.confirmPassword}
                  margin="normal"
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position="end">

                        <IconButton
                          onClick={() =>
                            setShowConfirmPassword(!showConfirmPassword)
                          }
                          edge="end"
                        >

                          {showConfirmPassword
                            ? <VisibilityOff />
                            : <Visibility />
                          }

                        </IconButton>

                      </InputAdornment>
                    )
                  }}
                />


                {/* RESET BUTTON */}

                <Button
                  type="submit"
                  fullWidth
                  variant="contained"
                  sx={{
                    mt: 2,
                    py: 1.5,
                    backgroundColor: "#241B2F",
                    fontWeight: 600,
                    fontSize: 14,
                    textTransform: "none",
                    "&:hover": {
                      backgroundColor: "#49365C",
                      transform: "translateY(-3px)",
                      boxShadow: "0 7px 16px rgba(36,27,47,0.2)"
                    }
                  }}
                >
                  Reset Password
                </Button>

              </Box>

            )}


            {/* BACK TO LOGIN */}

            <Typography
              textAlign="center"
              sx={{
                color: "#6B6175",
                fontSize: 13,
                mt: 3
              }}
            >
              Remember your password?{" "}

              <RouterLink
                to="/login"
                style={{
                  color: "#241B2F",
                  fontWeight: 600,
                  textDecoration: "none"
                }}
              >
                Back to Login
              </RouterLink>

            </Typography>

          </Paper>

        </Container>

      </Box>


      {/* FOOTER */}

      <Footer />

    </>

  );

}

export default ForgotPasswordPage;
