
import React from "react";

import {
    Box,
    Container,
    Typography
} from "@mui/material";

import { Link as RouterLink } from "react-router-dom";

import smartphoneImage from "../Assets/Images/Homepage/pexels-michaelsolcapture-41075739.jpg";
import headphoneImage from "../Assets/Images/Homepage/pexels-anchukk-30428606.jpg";
import watchImage from "../Assets/Images/Homepage/pexels-anzor-dukaev-1624292017-30707908.jpg";
import laptopImage from "../Assets/Images/Homepage/pexels-szymon-shields-1503561-10948189.jpg";

function CategoriesSection() {

    const categories = [
        {
            name: "Smartphones",
            image: smartphoneImage,
            link: "/products#smartphones"
        },
        {
            name: "Headphones",
            image: headphoneImage,
            link: "/products#headphones"
        },
        {
            name: "Smart Watches",
            image: watchImage,
            link: "/products#smart-watches"
        },
        {
            name: "Laptops",
            image: laptopImage,
            link: "/products#laptops"
        }
    ];

    return (

        <Box
            sx={{
                backgroundColor: "#FAF7F2",
                padding: {
                    xs: "45px 0",
                    md: "60px 0"
                },
                textAlign: "center"
            }}
        >

            <Container maxWidth="xl">

                {/* SECTION HEADING */}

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
                    Explore Our Categories
                </Typography>


                {/* CATEGORY CARDS */}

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

                    {categories.map((category) => (

                        <Box
                            key={category.name}
                            component={RouterLink}
                            to={category.link}
                            sx={{
                                display: "block",
                                backgroundColor: "#FFFFFF",
                                padding: "15px",
                                borderRadius: "12px",
                                boxShadow: "0 4px 12px rgba(36, 27, 47, 0.10)",
                                textDecoration: "none",
                                color: "inherit",
                                transition: "0.3s ease",

                                "&:hover": {
                                    transform: "translateY(-6px)",
                                    boxShadow: "0 8px 20px rgba(36, 27, 47, 0.14)"
                                }
                            }}
                        >

                            <Box
                                component="img"
                                src={category.image}
                                alt={category.name}
                                sx={{
                                    width: "100%",
                                    height: "200px",
                                    objectFit: "contain",
                                    borderRadius: "8px",
                                    display: "block"
                                }}
                            />

                            <Typography
                                variant="h6"
                                sx={{
                                    color: "#241B2F",
                                    fontSize: "19px",
                                    fontWeight: 600,
                                    marginTop: 2,
                                    fontFamily: "Poppins, sans-serif"
                                }}
                            >
                                {category.name}
                            </Typography>

                        </Box>

                    ))}

                </Box>

            </Container>

        </Box>

    );

}

export default CategoriesSection;
