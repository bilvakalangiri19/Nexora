
import React from "react";
import {
    Box,
    Container,
    Typography,
    Paper
} from "@mui/material";

import { Link as RouterLink } from "react-router-dom";
import Footer from "../Components/Footer";

function PrivacyPage() {

    const privacySections = [
        {
            title: "1. Introduction",
            description:
                "Welcome to NEXORA. This Privacy Policy explains how information may be collected, used, and protected when you visit or use our website."
        },
        {
            title: "2. Information We Collect",
            description:
                "We may collect information such as your name, email address, contact details, and information provided when creating an account or placing an order."
        },
        {
            title: "3. How We Use Your Information",
            description:
                "Information may be used to improve your shopping experience, process orders, respond to enquiries, and provide customer support."
        },
        {
            title: "4. Data Protection",
            description:
                "We aim to protect user information through appropriate security practices and measures designed to prevent unauthorized access."
        },
        {
            title: "5. Cookies",
            description:
                "Cookies may be used to improve website functionality, remember user preferences, and understand how visitors interact with the website."
        },
        {
            title: "6. Third-Party Services",
            description:
                "Certain website features may use third-party services. Their privacy practices are governed by their respective privacy policies."
        },
        {
            title: "7. Your Privacy Rights",
            description:
                "Users may contact our support team to request information about their personal data or raise privacy-related concerns."
        },
        {
            title: "8. Contact Us",
            description:
                "If you have questions about this Privacy Policy, please contact our support team through the Contact Us page.",
            linkText: "Contact Us",
            linkPath: "/contact"
        }
    ];

    return (
        <>
            <Box
                component="main"
                sx={{
                    backgroundColor: "#FAF7F2",
                    py: { xs: 4, md: 7 },
                    px: { xs: "5%", md: "7%" }
                }}
            >
                <Container maxWidth="lg">

                    {/* PRIVACY HEADING */}
                    <Box
                        sx={{
                            textAlign: "center",
                            mb: 5,
                            animation: "headingReveal 0.9s ease both",
                            "@keyframes headingReveal": {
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
                                fontSize: {
                                    xs: 25,
                                    sm: 28,
                                    md: 36
                                },
                                fontWeight: 700,
                                mb: 1.5
                            }}
                        >
                            Privacy Policy
                        </Typography>

                        <Typography
                            sx={{
                                color: "#6B6175",
                                fontSize: {
                                    xs: 13,
                                    md: 15
                                }
                            }}
                        >
                            Your privacy matters to us.
                        </Typography>
                    </Box>

                    {/* PRIVACY CONTENT */}
                    <Box
                        sx={{
                            maxWidth: 1000,
                            mx: "auto"
                        }}
                    >
                        {privacySections.map((section, index) => (
                            <Paper
                                key={index}
                                elevation={0}
                                sx={{
                                    backgroundColor: "#FFFFFF",
                                    p: {
                                        xs: 2.5,
                                        md: 3
                                    },
                                    mb: 2.5,
                                    borderRadius: "10px",
                                    borderLeft: "5px solid #D8B4FE",
                                    boxShadow:
                                        "0 3px 12px rgba(36,27,47,0.06)",
                                    transition: "all 0.35s ease",

                                    "&:hover": {
                                        transform: "translateY(-7px)",
                                        backgroundColor: "#FBF7FF",
                                        borderLeftColor: "#A66BE0",
                                        boxShadow:
                                            "0 12px 28px rgba(166,107,224,0.16), 0 0 15px rgba(216,180,254,0.25)",

                                        "& .privacy-title": {
                                            color: "#8650B5",
                                            transform: "translateX(5px)"
                                        },

                                        "& .privacy-description": {
                                            color: "#49365D"
                                        }
                                    }
                                }}
                            >
                                <Typography
                                    className="privacy-title"
                                    variant="h6"
                                    sx={{
                                        color: "#241B2F",
                                        fontSize: {
                                            xs: 16,
                                            md: 18
                                        },
                                        fontWeight: 600,
                                        mb: 1.5,
                                        transition: "all 0.3s ease"
                                    }}
                                >
                                    {section.title}
                                </Typography>

                                <Typography
                                    className="privacy-description"
                                    sx={{
                                        color: "#6B6175",
                                        fontSize: {
                                            xs: 13,
                                            md: 14
                                        },
                                        lineHeight: 1.8,
                                        transition: "color 0.3s ease"
                                    }}
                                >
                                    {section.description}
                                </Typography>

                                {section.linkText && (
                                    <Typography
                                        component={RouterLink}
                                        to={section.linkPath}
                                        sx={{
                                            display: "inline-block",
                                            mt: 1.5,
                                            color: "#8650B5",
                                            fontSize: 14,
                                            fontWeight: 600,
                                            textDecoration: "none",
                                            transition: "color 0.3s ease",

                                            "&:hover": {
                                                color: "#241B2F",
                                                textDecoration: "underline"
                                            }
                                        }}
                                    >
                                        {section.linkText}
                                    </Typography>
                                )}
                            </Paper>
                        ))}
                    </Box>

                </Container>
            </Box>

            <Footer />
        </>
    );
}

export default PrivacyPage;
