
import React from "react";

import {
    Box,
    Container,
    Typography,
    Button
} from "@mui/material";

import { Link as RouterLink } from "react-router-dom";

// Update this path if your actual image filename is different
import heroImage from "../Assets/Images/Homepage/brad-pouncey-LqRu6efHc44-unsplash.jpg";

function HeroSection() {

    return (

        <Box
            sx={{
                backgroundColor: "#FAF7F2",
                padding: {
                    xs: "45px 0",
                    md: "60px 0"
                }
            }}
        >

            <Container maxWidth="xl">

                <Box
                    sx={{
                        display: "grid",
                        gridTemplateColumns: {
                            xs: "1fr",
                            lg: "1fr 1fr"
                        },
                        alignItems: "center",
                        gap: 4
                    }}
                >

                    {/* HERO CONTENT */}

                    <Box
                        sx={{
                            textAlign: {
                                xs: "center",
                                lg: "left"
                            }
                        }}
                    >

                        <Typography
                            sx={{
                                fontSize: {
                                    xs: "32px",
                                    sm: "38px",
                                    md: "48px"
                                },
                                fontWeight: 700,
                                color: "#241B2F",
                                marginBottom: 2,
                                fontFamily: "Poppins, sans-serif"
                            }}
                        >
                            Upgrade Your Everyday.
                        </Typography>

                        <Typography
                            sx={{
                                fontSize: {
                                    xs: "15px",
                                    md: "18px"
                                },
                                color: "#6B6175",
                                lineHeight: 1.6,
                                marginBottom: 3,
                                fontFamily: "Poppins, sans-serif"
                            }}
                        >
                            Discover the latest gadgets and technology
                            designed to make your everyday life better.
                        </Typography>

                        <Button
                            component={RouterLink}
                            to="/products"
                            variant="contained"
                            sx={{
                                backgroundColor: "#241B2F",
                                color: "#FFFFFF",
                                padding: "12px 25px",
                                borderRadius: "6px",
                                fontSize: "15px",
                                fontWeight: 600,
                                textTransform: "none",

                                "&:hover": {
                                    backgroundColor: "#51347F",
                                    transform: "translateY(-3px)"
                                }
                            }}
                        >
                            Explore Products
                        </Button>

                    </Box>


                    {/* HERO IMAGE */}

                    <Box>

                        <Box
                            component="img"
                            src={heroImage}
                            alt="Latest Gadgets"
                            sx={{
                                width: "100%",
                                maxWidth: "550px",
                                height: {
                                    xs: "280px",
                                    sm: "350px",
                                    md: "420px"
                                },
                                objectFit: "cover",
                                borderRadius: "12px",
                                display: "block",
                                margin: "auto"
                            }}
                        />

                    </Box>

                </Box>

            </Container>

        </Box>

    );

}

export default HeroSection;
