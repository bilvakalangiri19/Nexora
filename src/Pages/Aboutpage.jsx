
import React from "react";
import {
    Box,
    Container,
    Typography,
    Paper,
    List,
    ListItem
} from "@mui/material";

import Footer from "../Components/Footer";
import aboutImage from "../Assets/Images/About/Lavender Tech Orbit Showcase.png";

function AboutPage() {

    const reasons = [
        "Quality Products",
        "Easy Shopping Experience",
        "Secure Payments",
        "Customer Support",
        "Reliable Shopping Experience"
    ];

    return (
        <>
            <Box
                component="main"
                sx={{
                    backgroundColor: "#FAF7F2",
                    px: { xs: "4%", md: "5%" },
                    py: { xs: 3, md: 5 }
                }}
            >

                {/* ABOUT HERO SECTION */}
                <Box
                    sx={{
                        backgroundColor: "#241B2F",
                        borderRadius: "12px",
                        px: { xs: 2.5, md: 4 },
                        py: { xs: 5, md: 8 },
                        animation: "heroEntrance 1s ease both",
                        "@keyframes heroEntrance": {
                            from: {
                                opacity: 0,
                                transform: "scale(0.94) translateY(25px)"
                            },
                            to: {
                                opacity: 1,
                                transform: "scale(1) translateY(0)"
                            }
                        }
                    }}
                >
                    <Box
                        sx={{
                            display: "flex",
                            flexDirection: { xs: "column", md: "row" },
                            alignItems: "center",
                            gap: 4
                        }}
                    >

                        {/* HERO TEXT */}
                        <Box sx={{ flex: 1 }}>
                            <Typography
                                variant="h3"
                                sx={{
                                    color: "#D8B4FE",
                                    fontWeight: 700,
                                    mb: 2,
                                    fontSize: { xs: 28, md: 40 }
                                }}
                            >
                                About NEXORA
                            </Typography>

                            <Typography
                                sx={{
                                    color: "#D8B4FE",
                                    fontSize: { xs: 18, md: 21 },
                                    fontWeight: 700,
                                    mb: 2
                                }}
                            >
                                Your Destination for Smarter Technology.
                            </Typography>

                            <Typography
                                sx={{
                                    color: "#FFFFFF",
                                    fontSize: { xs: 15, md: 17 },
                                    lineHeight: 1.8
                                }}
                            >
                                NEXORA is a modern e-commerce platform focused
                                on delivering a seamless, intuitive, and
                                visually engaging online shopping experience.
                            </Typography>
                        </Box>

                        {/* HERO IMAGE */}
                        <Box
                            sx={{
                                flex: 1,
                                width: "100%",
                                overflow: "hidden",
                                borderRadius: "15px",
                                backgroundColor: "#F0E6F8"
                            }}
                        >
                            <Box
                                component="img"
                                src={aboutImage}
                                alt="NEXORA technology gadgets"
                                sx={{
                                    display: "block",
                                    width: "100%",
                                    maxHeight: 400,
                                    objectFit: "contain"
                                }}
                            />
                        </Box>

                    </Box>
                </Box>

                {/* WHO WE ARE */}
                <Paper
                    elevation={0}
                    sx={{
                        textAlign: "center",
                        p: { xs: 3, md: 5 },
                        mt: 4,
                        borderRadius: "12px"
                    }}
                >
                    <Typography
                        variant="h4"
                        sx={{
                            color: "#241B2F",
                            fontWeight: 700,
                            mb: 2,
                            fontSize: { xs: 24, md: 28 }
                        }}
                    >
                        Who We Are
                    </Typography>

                    <Typography
                        sx={{
                            color: "#6B6175",
                            fontSize: { xs: 14, md: 17 },
                            lineHeight: 1.8,
                            maxWidth: 750,
                            mx: "auto"
                        }}
                    >
                        We bring together innovative gadgets and everyday
                        technology to make shopping simple, convenient,
                        and enjoyable.
                    </Typography>
                </Paper>

                {/* OUR MISSION */}
                <Paper
                    elevation={0}
                    sx={{
                        textAlign: "center",
                        p: { xs: 3, md: 5 },
                        mt: 4,
                        borderRadius: "12px",
                        backgroundColor: "#F0E6F8"
                    }}
                >
                    <Typography
                        variant="h4"
                        sx={{
                            color: "#241B2F",
                            fontWeight: 700,
                            mb: 2,
                            fontSize: { xs: 24, md: 28 }
                        }}
                    >
                        Our Mission
                    </Typography>

                    <Typography
                        sx={{
                            color: "#6B6175",
                            fontSize: { xs: 14, md: 17 },
                            lineHeight: 1.8,
                            maxWidth: 750,
                            mx: "auto"
                        }}
                    >
                        To make quality technology accessible through a
                        convenient and customer-focused shopping experience.
                    </Typography>
                </Paper>

                {/* WHY CHOOSE NEXORA */}
                <Paper
                    elevation={0}
                    sx={{
                        textAlign: "center",
                        p: { xs: 3, md: 5 },
                        mt: 4,
                        borderRadius: "12px"
                    }}
                >
                    <Typography
                        variant="h4"
                        sx={{
                            color: "#241B2F",
                            fontWeight: 700,
                            mb: 3,
                            fontSize: { xs: 24, md: 28 }
                        }}
                    >
                        Why Choose NEXORA?
                    </Typography>

                    <List
                        sx={{
                            maxWidth: 600,
                            mx: "auto",
                            p: 0
                        }}
                    >
                        {reasons.map((reason, index) => (
                            <ListItem
                                key={index}
                                sx={{
                                    justifyContent: "center",
                                    backgroundColor: "#FAF7F2",
                                    color: "#241B2F",
                                    p: 2,
                                    mb: 1.5,
                                    borderRadius: "8px",
                                    fontSize: { xs: 14, md: 16 },
                                    fontWeight: 700,
                                    transition: "0.3s",
                                    "&:hover": {
                                        backgroundColor: "#D8B4FE",
                                        transform: "translateX(8px)",
                                        boxShadow:
                                            "0 5px 15px rgba(36,27,47,0.12)"
                                    }
                                }}
                            >
                                {reason}
                            </ListItem>
                        ))}
                    </List>
                </Paper>

            </Box>

            <Footer />
        </>
    );
}

export default AboutPage;

