
import React from "react";
import {
    Box,
    Container,
    Typography,
    Paper
} from "@mui/material";

import { Link as RouterLink } from "react-router-dom";
import Footer from "../Components/Footer";

function TermsPage() {

    const terms = [
        {
            title: "1. Introduction",
            description:
                "Welcome to NEXORA. By accessing or using our website, you agree to follow the terms and conditions mentioned on this page."
        },
        {
            title: "2. User Accounts",
            description:
                "Users may need to create an account to access certain website features. You are responsible for maintaining the confidentiality of your login details and account information."
        },
        {
            title: "3. Products and Pricing",
            description:
                "NEXORA aims to provide accurate product descriptions, images, and pricing information. Product availability and prices may change without prior notice."
        },
        {
            title: "4. Orders and Payments",
            description:
                "Customers must provide accurate information when placing orders. Available payment options will be displayed during the checkout process."
        },
        {
            title: "5. Shipping and Delivery",
            description:
                "Delivery timelines may vary depending on location, product availability, and other circumstances."
        },
        {
            title: "6. Returns and Refunds",
            description:
                "Return and refund requests will be handled according to the applicable return and refund policies of NEXORA."
        },
        {
            title: "7. User Responsibilities",
            description:
                "Users agree not to misuse the website, provide false information, or engage in activities that may affect the security and proper functioning of the platform."
        },
        {
            title: "8. Privacy Policy",
            description:
                "Your use of NEXORA is also subject to our Privacy Policy, which explains how user information may be collected and handled.",
            linkText: "Read our Privacy Policy",
            linkPath: "/privacy"
        },
        {
            title: "9. Changes to Terms",
            description:
                "NEXORA reserves the right to update or modify these terms when necessary. Updated terms will be published on this page."
        },
        {
            title: "10. Contact Information",
            description:
                "If you have questions regarding these Terms & Conditions, please contact our customer support team.",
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

                    {/* TERMS HEADING */}
                    <Box
                        sx={{
                            textAlign: "center",
                            mb: { xs: 4, md: 5 }
                        }}
                    >
                        <Typography
                            variant="h3"
                            sx={{
                                color: "#241B2F",
                                fontSize: { xs: 27, sm: 32, md: 36 },
                                fontWeight: 700,
                                mb: 1.5
                            }}
                        >
                            Terms & Conditions
                        </Typography>

                        <Typography
                            sx={{
                                color: "#6B6175",
                                fontSize: { xs: 13, md: 15 }
                            }}
                        >
                            Please read these terms carefully before using NEXORA.
                        </Typography>
                    </Box>

                    {/* TERMS CONTAINER */}
                    <Box sx={{ maxWidth: 1000, mx: "auto" }}>

                        {terms.map((term, index) => (
                            <Paper
                                key={index}
                                elevation={0}
                                sx={{
                                    backgroundColor: "#FFFFFF",
                                    p: { xs: 2.5, md: 3 },
                                    mb: { xs: 2, md: 2.5 },
                                    borderRadius: "10px",
                                    borderLeft: "5px solid #D8B4FE",
                                    boxShadow:
                                        "0 3px 12px rgba(36,27,47,0.06)",
                                    transition:
                                        "transform 0.3s ease, box-shadow 0.3s ease",
                                    "&:hover": {
                                        transform: "translateY(-3px)",
                                        boxShadow:
                                            "0 6px 18px rgba(36,27,47,0.1)"
                                    }
                                }}
                            >
                                <Typography
                                    variant="h6"
                                    sx={{
                                        color: "#241B2F",
                                        fontSize: { xs: 16, md: 18 },
                                        fontWeight: 600,
                                        mb: 1.5
                                    }}
                                >
                                    {term.title}
                                </Typography>

                                <Typography
                                    sx={{
                                        color: "#6B6175",
                                        fontSize: { xs: 13, md: 14 },
                                        lineHeight: 1.8
                                    }}
                                >
                                    {term.description}
                                </Typography>

                                {term.linkText && (
                                    <Typography
                                        component={RouterLink}
                                        to={term.linkPath}
                                        sx={{
                                            display: "inline-block",
                                            mt: 1.5,
                                            color: "#241B2F",
                                            fontSize: 14,
                                            fontWeight: 600,
                                            textDecoration: "none",
                                            transition: "color 0.3s",
                                            "&:hover": {
                                                color: "#9B6BCB",
                                                textDecoration: "underline"
                                            }
                                        }}
                                    >
                                        {term.linkText}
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

export default TermsPage;
