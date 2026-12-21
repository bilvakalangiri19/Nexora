
import React, { useState } from "react";

import {
    Box,
    Container,
    Typography,
    TextField,
    Button,
    Paper,
    Alert
} from "@mui/material";

import Footer from "../Components/Footer";

function ContactPage() {

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        subject: "",
        message: ""
    });

    const [errors, setErrors] = useState({});
    const [success, setSuccess] = useState(false);

    // Handle input changes
    const handleChange = (event) => {
        const { name, value } = event.target;

        setFormData({
            ...formData,
            [name]: value
        });

        setErrors({
            ...errors,
            [name]: ""
        });

        setSuccess(false);
    };

    // Validate form fields
    const validateForm = () => {

        let newErrors = {};

        const nameRegex = /^[A-Za-z ]{2,50}$/;
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
        const subjectRegex = /^\S(?:[\s\S]*\S)?$/;
        const messageRegex = /^\S(?:[\s\S]*\S)?$/;

        // Name validation
        if (!nameRegex.test(formData.name.trim())) {
            newErrors.name =
                "Name must contain 2–50 letters and spaces only.";
        }

        // Email validation
        if (!emailRegex.test(formData.email.trim())) {
            newErrors.email =
                "Please enter a valid email address.";
        }

        // Subject validation
        const subject = formData.subject.trim();

        if (
            subject.length < 3 ||
            subject.length > 100 ||
            !subjectRegex.test(subject)
        ) {
            newErrors.subject =
                "Subject must contain 3–100 non-blank characters.";
        }

        // Message validation
        const message = formData.message.trim();

        if (
            message.length < 10 ||
            message.length > 1000 ||
            !messageRegex.test(message)
        ) {
            newErrors.message =
                "Message must contain 10–1000 non-blank characters.";
        }

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;
    };

    // Handle form submission
    const handleSubmit = (event) => {
        event.preventDefault();

        if (validateForm()) {

            setSuccess(true);

            setFormData({
                name: "",
                email: "",
                subject: "",
                message: ""
            });

            setErrors({});
        }
    };

    return (
        <>
            <Box
                component="main"
                sx={{
                    backgroundColor: "#FAF7F2",
                    px: { xs: "4%", md: "7%" },
                    py: { xs: 4, md: 6 }
                }}
            >
                <Container maxWidth="xl">

                    {/* CONTACT HEADING */}
                    <Box
                        sx={{
                            textAlign: "center",
                            mb: 5,
                            animation: "headingEntrance 0.9s ease both",

                            "@keyframes headingEntrance": {
                                from: {
                                    opacity: 0,
                                    transform: "translateY(30px)"
                                },
                                to: {
                                    opacity: 1,
                                    transform: "translateY(0)"
                                }
                            }
                        }}
                    >
                        <Typography
                            variant="h3"
                            sx={{
                                color: "#241B2F",
                                fontWeight: 700,
                                fontSize: {
                                    xs: 26,
                                    sm: 30,
                                    md: 36
                                },
                                mb: 1
                            }}
                        >
                            Contact Us
                        </Typography>

                        <Typography
                            sx={{
                                color: "#6B6175",
                                fontSize: {
                                    xs: 13,
                                    md: 15
                                },
                                lineHeight: 1.7
                            }}
                        >
                            We are here to help. Get in touch with our team.
                        </Typography>
                    </Box>

                    {/* CONTACT CONTAINER */}
                    <Box
                        sx={{
                            maxWidth: 1150,
                            mx: "auto",
                            display: "flex",
                            flexDirection: {
                                xs: "column",
                                lg: "row"
                            },
                            alignItems: "flex-start",
                            gap: 4
                        }}
                    >

                        {/* CONTACT FORM */}
                        <Paper
                            elevation={0}
                            sx={{
                                flex: 2,
                                width: "100%",
                                p: {
                                    xs: 2.5,
                                    sm: 3.5
                                },
                                borderRadius: "12px",
                                backgroundColor: "#FFFFFF",
                                boxShadow:
                                    "0 8px 25px rgba(36,27,47,0.06)",
                                transition: "all 0.4s ease",
                                animation: "formEntrance 1s ease both",

                                "@keyframes formEntrance": {
                                    from: {
                                        opacity: 0,
                                        transform: "translateX(-45px)"
                                    },
                                    to: {
                                        opacity: 1,
                                        transform: "translateX(0)"
                                    }
                                },

                                "&:hover": {
                                    transform: "translateY(-5px)",
                                    boxShadow:
                                        "0 15px 35px rgba(36,27,47,0.12)"
                                }
                            }}
                        >
                            <Typography
                                variant="h5"
                                sx={{
                                    color: "#241B2F",
                                    fontWeight: 600,
                                    fontSize: {
                                        xs: 20,
                                        md: 23
                                    },
                                    mb: 3
                                }}
                            >
                                Send Us a Message
                            </Typography>

                            <Box
                                component="form"
                                onSubmit={handleSubmit}
                                noValidate
                            >

                                {/* FULL NAME */}
                                <Typography
                                    sx={{
                                        color: "#241B2F",
                                        fontWeight: 600,
                                        fontSize: 14,
                                        mb: 1
                                    }}
                                >
                                    Full Name
                                </Typography>

                                <TextField
                                    fullWidth
                                    name="name"
                                    placeholder="Enter your name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    error={Boolean(errors.name)}
                                    helperText={errors.name}
                                    sx={{ mb: 2.5 }}
                                />

                                {/* EMAIL */}
                                <Typography
                                    sx={{
                                        color: "#241B2F",
                                        fontWeight: 600,
                                        fontSize: 14,
                                        mb: 1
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
                                    sx={{ mb: 2.5 }}
                                />

                                {/* SUBJECT */}
                                <Typography
                                    sx={{
                                        color: "#241B2F",
                                        fontWeight: 600,
                                        fontSize: 14,
                                        mb: 1
                                    }}
                                >
                                    Subject
                                </Typography>

                                <TextField
                                    fullWidth
                                    name="subject"
                                    placeholder="Enter subject"
                                    value={formData.subject}
                                    onChange={handleChange}
                                    error={Boolean(errors.subject)}
                                    helperText={errors.subject}
                                    sx={{ mb: 2.5 }}
                                />

                                {/* MESSAGE */}
                                <Typography
                                    sx={{
                                        color: "#241B2F",
                                        fontWeight: 600,
                                        fontSize: 14,
                                        mb: 1
                                    }}
                                >
                                    Your Message
                                </Typography>

                                <TextField
                                    fullWidth
                                    multiline
                                    rows={5}
                                    name="message"
                                    placeholder="Write your message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    error={Boolean(errors.message)}
                                    helperText={errors.message}
                                    sx={{ mb: 3 }}
                                />

                                {/* SUCCESS MESSAGE */}
                                {success && (
                                    <Alert
                                        severity="success"
                                        sx={{ mb: 2 }}
                                    >
                                        Your message has passed validation!
                                        Note: This demo form does not send emails.
                                    </Alert>
                                )}

                                {/* SUBMIT BUTTON */}
                                <Button
                                    type="submit"
                                    variant="contained"
                                    sx={{
                                        backgroundColor: "#241B2F",
                                        color: "#FFFFFF",
                                        px: 4,
                                        py: 1.5,
                                        borderRadius: "6px",
                                        fontWeight: 600,
                                        textTransform: "none",
                                        fontSize: 15,
                                        transition: "all 0.3s ease",

                                        "&:hover": {
                                            backgroundColor: "#D8B4FE",
                                            color: "#241B2F",
                                            transform: "translateY(-4px)",
                                            boxShadow:
                                                "0 8px 18px rgba(36,27,47,0.18)"
                                        }
                                    }}
                                >
                                    Submit
                                </Button>

                            </Box>
                        </Paper>

                        {/* CUSTOMER SUPPORT */}
                        <Paper
                            elevation={0}
                            sx={{
                                flex: 1,
                                width: "100%",
                                p: {
                                    xs: 2.5,
                                    sm: 3.5
                                },
                                backgroundColor: "#D8B4FE",
                                borderRadius: "12px",
                                transition: "all 0.4s ease",
                                animation: "supportEntrance 1s ease both",

                                "@keyframes supportEntrance": {
                                    from: {
                                        opacity: 0,
                                        transform: "translateX(45px)"
                                    },
                                    to: {
                                        opacity: 1,
                                        transform: "translateX(0)"
                                    }
                                },

                                "&:hover": {
                                    transform: "translateY(-6px)",
                                    boxShadow:
                                        "0 15px 30px rgba(36,27,47,0.12)"
                                }
                            }}
                        >
                            <Typography
                                variant="h5"
                                sx={{
                                    color: "#241B2F",
                                    fontWeight: 600,
                                    fontSize: {
                                        xs: 20,
                                        md: 23
                                    },
                                    mb: 3
                                }}
                            >
                                Customer Support
                            </Typography>

                            <Box sx={{ mb: 3 }}>
                                <Typography
                                    sx={{
                                        color: "#241B2F",
                                        fontWeight: 600,
                                        fontSize: 16,
                                        mb: 1
                                    }}
                                >
                                    Email Support
                                </Typography>

                                <Typography
                                    component="a"
                                    href="mailto:support@nexora.com"
                                    sx={{
                                        color: "#49365D",
                                        fontWeight: 600,
                                        fontSize: 14,
                                        textDecoration: "none",
                                        "&:hover": {
                                            color: "#241B2F",
                                            textDecoration: "underline"
                                        }
                                    }}
                                >
                                    support@nexora.com
                                </Typography>
                            </Box>

                            <Box sx={{ mb: 3 }}>
                                <Typography
                                    sx={{
                                        color: "#241B2F",
                                        fontWeight: 600,
                                        fontSize: 16,
                                        mb: 1
                                    }}
                                >
                                    We're Here to Help
                                </Typography>

                                <Typography
                                    sx={{
                                        color: "#6B6175",
                                        fontSize: 14,
                                        lineHeight: 1.7
                                    }}
                                >
                                    Available for customer queries and assistance.
                                </Typography>
                            </Box>

                            <Box>
                                <Typography
                                    sx={{
                                        color: "#241B2F",
                                        fontWeight: 600,
                                        fontSize: 16,
                                        mb: 1
                                    }}
                                >
                                    Customer Assistance
                                </Typography>

                                <Typography
                                    sx={{
                                        color: "#6B6175",
                                        fontSize: 14,
                                        lineHeight: 1.7
                                    }}
                                >
                                    Have questions about products or orders?
                                    Send us a message and let us know how we can help.
                                </Typography>
                            </Box>

                        </Paper>

                    </Box>

                </Container>
            </Box>

            <Footer />
        </>
    );
}

export default ContactPage;

