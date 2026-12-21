
import React from "react";

import {
    Box,
    Container,
    Typography,
    Accordion,
    AccordionSummary,
    AccordionDetails
} from "@mui/material";

import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { Link as RouterLink } from "react-router-dom";

import Footer from "../Components/Footer";

function FAQPage() {

    const questions = [
        {
            question: "1. What is NEXORA?",
            answer:
                "NEXORA is an online shopping platform offering a range of modern electronic gadgets."
        },
        {
            question: "2. How can I place an order?",
            answer:
                "Browse our products, add your selected items to the cart, and proceed to checkout."
        },
        {
            question: "3. What payment methods are accepted?",
            answer:
                "Available payment options will be displayed during checkout."
        },
        {
            question: "4. Can I cancel my order?",
            answer:
                "Order cancellation depends on the order status and applicable policies."
        },
        {
            question: "5. How can I contact customer support?",
            answer:
                "You can reach our team through the Contact Us page."
        },
        {
            question: "6. Is shopping on NEXORA secure?",
            answer:
                "NEXORA is designed with a focus on a safe and convenient shopping experience."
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

                    {/* FAQ HEADING */}
                    <Box
                        sx={{
                            textAlign: "center",
                            mb: 5,
                            animation: "headingEntrance 1s ease both",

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
                                    xs: 25,
                                    sm: 28,
                                    md: 36
                                },
                                mb: 1.5
                            }}
                        >
                            Frequently Asked Questions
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
                            Find answers to common questions about NEXORA.
                        </Typography>
                    </Box>

                    {/* FAQ ACCORDION */}
                    <Box
                        sx={{
                            maxWidth: 950,
                            mx: "auto"
                        }}
                    >
                        {questions.map((item, index) => (
                            <Accordion
                                key={index}
                                defaultExpanded={index === 0}
                                disableGutters
                                elevation={0}
                                sx={{
                                    backgroundColor: "#FFFFFF",
                                    border: "none",
                                    borderLeft: "5px solid #D8B4FE",
                                    borderRadius: "10px !important",
                                    mb: 2.2,
                                    overflow: "hidden",
                                    boxShadow:
                                        "0 3px 12px rgba(36,27,47,0.06)",
                                    transition: "all 0.35s ease",

                                    "&::before": {
                                        display: "none"
                                    },

                                    "&:hover": {
                                        transform: "translateY(-5px)",
                                        backgroundColor: "#F8F0FF",
                                        borderLeftColor: "#A66BE0",
                                        boxShadow:
                                            "0 10px 25px rgba(166,107,224,0.20), 0 0 18px rgba(216,180,254,0.35)"
                                    },

                                    "&.Mui-expanded": {
                                        backgroundColor: "#F8F0FF"
                                    }
                                }}
                            >
                                <AccordionSummary
                                    expandIcon={
                                        <ExpandMoreIcon
                                            sx={{
                                                color: "#8650B5"
                                            }}
                                        />
                                    }
                                    sx={{
                                        px: {
                                            xs: 2,
                                            md: 3
                                        },
                                        py: 1.2,
                                        minHeight: 65,

                                        "& .MuiAccordionSummary-content": {
                                            my: 1.5
                                        },

                                        "& .MuiAccordionSummary-content.Mui-expanded": {
                                            my: 1.5
                                        }
                                    }}
                                >
                                    <Typography
                                        sx={{
                                            color: "#241B2F",
                                            fontSize: {
                                                xs: 14,
                                                md: 16
                                            },
                                            fontWeight: 600,
                                            transition: "color 0.3s ease",

                                            "&:hover": {
                                                color: "#8650B5"
                                            }
                                        }}
                                    >
                                        {item.question}
                                    </Typography>
                                </AccordionSummary>

                                <AccordionDetails
                                    sx={{
                                        backgroundColor: "#F8F0FF",
                                        px: {
                                            xs: 2,
                                            md: 3
                                        },
                                        pt: 0,
                                        pb: 2.5
                                    }}
                                >
                                    <Typography
                                        sx={{
                                            color: "#6B6175",
                                            fontSize: {
                                                xs: 13,
                                                md: 14
                                            },
                                            lineHeight: 1.8
                                        }}
                                    >
                                        {index === 4 ? (
                                            <>
                                                You can reach our team through the{" "}
                                                <Box
                                                    component={RouterLink}
                                                    to="/contact"
                                                    sx={{
                                                        color: "#8650B5",
                                                        fontWeight: 600,
                                                        textDecoration: "none",
                                                        "&:hover": {
                                                            color: "#241B2F",
                                                            textDecoration: "underline"
                                                        }
                                                    }}
                                                >
                                                    Contact Us
                                                </Box>{" "}
                                                page.
                                            </>
                                        ) : (
                                            item.answer
                                        )}
                                    </Typography>
                                </AccordionDetails>
                            </Accordion>
                        ))}
                    </Box>

                </Container>
            </Box>

            <Footer />
        </>
    );
}

export default FAQPage;
