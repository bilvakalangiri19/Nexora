
import React from "react";

import {
    Box,
    Container,
    Typography
} from "@mui/material";

function WhyChooseSection() {

    const features = [
        {
            title: "Quality Products",
            description: "Explore reliable and quality gadgets."
        },
        {
            title: "Affordable Prices",
            description: "Enjoy technology at competitive prices."
        },
        {
            title: "Secure Shopping",
            description: "Enjoy a safe and secure shopping experience."
        },
        {
            title: "Customer Support",
            description: "We are here to help you."
        }
    ];

    return (

        <Box
            sx={{
                backgroundColor: "#FFFFFF",
                padding: {
                    xs: "45px 0",
                    md: "60px 0"
                },
                textAlign: "center"
            }}
        >

            <Container maxWidth="xl">

                <Typography
                    variant="h4"
                    sx={{
                        color: "#241B2F",
                        fontSize: {
                            xs: "25px",
                            md: "32px"
                        },
                        fontWeight: 600,
                        marginBottom: 4,
                        fontFamily: "Poppins, sans-serif"
                    }}
                >
                    Why Choose NEXORA?
                </Typography>

                <Box
                    sx={{
                        display: "grid",
                        gridTemplateColumns: {
                            xs: "1fr",
                            sm: "repeat(2, 1fr)",
                            lg: "repeat(4, 1fr)"
                        },
                        gap: 3
                    }}
                >

                    {features.map((feature) => (

                        <Box
                            key={feature.title}
                            sx={{
                                backgroundColor: "#FAF7F2",
                                padding: "30px 20px",
                                borderRadius: "12px",
                                boxShadow: "0 4px 12px rgba(36, 27, 47, 0.10)",
                                transition: "0.3s ease",

                                "&:hover": {
                                    transform: "translateY(-6px)"
                                }
                            }}
                        >

                            <Typography
                                sx={{
                                    color: "#241B2F",
                                    fontSize: "19px",
                                    fontWeight: 600,
                                    marginBottom: 1.5,
                                    fontFamily: "Poppins, sans-serif"
                                }}
                            >
                                {feature.title}
                            </Typography>

                            <Typography
                                sx={{
                                    color: "#6B6175",
                                    fontSize: "14px",
                                    lineHeight: 1.6,
                                    fontFamily: "Poppins, sans-serif"
                                }}
                            >
                                {feature.description}
                            </Typography>

                        </Box>

                    ))}

                </Box>

            </Container>

        </Box>

    );

}

export default WhyChooseSection;
