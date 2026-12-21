
import React, { useState } from "react";
import {
  Box,
  Container,
  Paper,
  Typography,
  TextField,
  Button,
  Checkbox,
  FormControlLabel
} from "@mui/material";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import Footer from "../Components/Footer";

function SignupPage() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: ""
  });

  const [termsAccepted, setTermsAccepted] = useState(false);
  const [errors, setErrors] = useState({});
  const [passwordStrength, setPasswordStrength] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;

    if (name === "phone") {
      setFormData((prev) => ({
        ...prev,
        phone: value.replace(/\D/g, "").slice(0, 10)
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: value
      }));
    }

    setErrors((prev) => ({
      ...prev,
      [name]: ""
    }));

    if (name === "password") {
      checkPasswordStrength(value);
    }
  };

  const checkPasswordStrength = (password) => {
    if (!password) {
      setPasswordStrength("");
    } else if (password.length < 8) {
      setPasswordStrength("Weak password - minimum 8 characters required.");
    } else if (
      /[A-Z]/.test(password) &&
      /[a-z]/.test(password) &&
      /[0-9]/.test(password) &&
      /[^A-Za-z0-9]/.test(password)
    ) {
      setPasswordStrength("Strong password!");
    } else {
      setPasswordStrength(
        "Add uppercase, lowercase, numbers and symbols."
      );
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const newErrors = {};

    const name = formData.name.trim();
    const email = formData.email.trim().toLowerCase();
    const phone = formData.phone.trim();
    const password = formData.password;
    const confirmPassword = formData.confirmPassword;

    // 1. Full name validation
    if (!name) {
      newErrors.name = "Please enter your full name.";
    } else if (!/^[A-Za-z][A-Za-z\s.'-]{1,49}$/.test(name)) {
      newErrors.name = "Please enter a valid full name.";
    }

    // 2. Email validation
    if (!email) {
      newErrors.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      newErrors.email = "Please enter a valid email address.";
    }

    // 3. Phone validation
    if (!phone) {
      newErrors.phone = "Please enter your phone number.";
    } else if (!/^[6-9]\d{9}$/.test(phone)) {
      newErrors.phone =
        "Enter a valid 10-digit Indian mobile number.";
    }

    // 4. Password validation
    if (!password) {
      newErrors.password = "Please create a password.";
    } else if (password.length < 8) {
      newErrors.password =
        "Password must contain at least 8 characters.";
    }

    // 5. Confirm password validation
    if (!confirmPassword) {
      newErrors.confirmPassword = "Please confirm your password.";
    } else if (password !== confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match.";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      return;
    }

    // 6. Terms validation
    if (!termsAccepted) {
      alert("Please accept the Terms and Conditions.");
      return;
    }

    // 7. Get all registered users
    let users = [];

    try {
      users = JSON.parse(localStorage.getItem("nexoraUsers")) || [];

      if (!Array.isArray(users)) {
        users = [];
      }
    } catch (error) {
      alert("Unable to read existing accounts. Please check your browser data.");
      return;
    }

    // 8. Check whether this email is already registered
    const existingUser = users.find(
      (user) => user.email?.toLowerCase() === email
    );

    if (existingUser) {
      alert("This email is already registered. Please log in instead.");
      return;
    }

    // 9. Create new user
    const newUser = {
      id: Date.now(),
      name,
      email,
      phone,
      password
    };

    // 10. Add new user to the registered users array
    const updatedUsers = [...users, newUser];

    try {
      localStorage.setItem(
        "nexoraUsers",
        JSON.stringify(updatedUsers)
      );
    } catch (error) {
      alert("Unable to save your account. Please try again.");
      return;
    }

    // 11. Registration successful
    alert("Registration successful! Welcome to NEXORA.");

    navigate("/login");
  };

  return (
    <>
      <Box
        sx={{
          backgroundColor: "#FAF7F2",
          minHeight: "750px",
          py: { xs: 4, md: 7 },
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
              p: { xs: 2.5, sm: 5 },
              borderRadius: 3,
              transition: "0.4s",
              "&:hover": {
                boxShadow: "0 14px 35px rgba(36,27,47,0.13)"
              }
            }}
          >
            <Typography
              variant="h4"
              textAlign="center"
              fontWeight={700}
              sx={{
                color: "#241B2F",
                fontSize: { xs: 24, sm: 28 },
                mb: 1
              }}
            >
              Create Your Account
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
              Join NEXORA and discover a smarter shopping experience.
            </Typography>

            <Box component="form" onSubmit={handleSubmit} noValidate>
              <TextField
                fullWidth
                label="Full Name"
                name="name"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={handleChange}
                error={Boolean(errors.name)}
                helperText={errors.name}
                margin="normal"
              />

              <TextField
                fullWidth
                label="Email Address"
                name="email"
                type="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                error={Boolean(errors.email)}
                helperText={errors.email}
                margin="normal"
              />

              <TextField
                fullWidth
                label="Phone Number"
                name="phone"
                placeholder="Enter your phone number"
                value={formData.phone}
                onChange={handleChange}
                error={Boolean(errors.phone)}
                helperText={errors.phone}
                inputProps={{
                  maxLength: 10,
                  inputMode: "numeric"
                }}
                margin="normal"
              />

              <TextField
                fullWidth
                label="Password"
                name="password"
                type="password"
                placeholder="Create a password"
                value={formData.password}
                onChange={handleChange}
                error={Boolean(errors.password)}
                helperText={errors.password || passwordStrength}
                margin="normal"
              />

              <TextField
                fullWidth
                label="Confirm Password"
                name="confirmPassword"
                type="password"
                placeholder="Confirm your password"
                value={formData.confirmPassword}
                onChange={handleChange}
                error={Boolean(errors.confirmPassword)}
                helperText={errors.confirmPassword}
                margin="normal"
              />

              <FormControlLabel
                sx={{
                  alignItems: "flex-start",
                  mt: 2,
                  mb: 2,
                  "& .MuiFormControlLabel-label": {
                    fontSize: 12,
                    color: "#6B6175",
                    lineHeight: 1.8
                  }
                }}
                control={
                  <Checkbox
                    checked={termsAccepted}
                    onChange={(event) =>
                      setTermsAccepted(event.target.checked)
                    }
                    sx={{
                      color: "#241B2F",
                      "&.Mui-checked": {
                        color: "#241B2F"
                      }
                    }}
                  />
                }
                label={
                  <>
                    I agree to the{" "}
                    <RouterLink
                      to="/terms"
                      style={{ color: "#241B2F", fontWeight: 600 }}
                    >
                      Terms & Conditions
                    </RouterLink>{" "}
                    and{" "}
                    <RouterLink
                      to="/privacy"
                      style={{ color: "#241B2F", fontWeight: 600 }}
                    >
                      Privacy Policy
                    </RouterLink>.
                  </>
                }
              />

              <Button
                type="submit"
                fullWidth
                variant="contained"
                sx={{
                  py: 1.5,
                  backgroundColor: "#241B2F",
                  fontWeight: 600,
                  textTransform: "none",
                  "&:hover": {
                    backgroundColor: "#49365C",
                    transform: "translateY(-2px)",
                    boxShadow: "0 7px 16px rgba(36,27,47,0.2)"
                  }
                }}
              >
                Create Account
              </Button>
            </Box>

            <Typography
              textAlign="center"
              sx={{
                color: "#6B6175",
                fontSize: 13,
                mt: 3
              }}
            >
              Already have an account?{" "}
              <RouterLink
                to="/login"
                style={{
                  color: "#241B2F",
                  fontWeight: 600,
                  textDecoration: "none"
                }}
              >
                Login
              </RouterLink>
            </Typography>
          </Paper>
        </Container>
      </Box>

      <Footer />
    </>
  );
}

export default SignupPage;
