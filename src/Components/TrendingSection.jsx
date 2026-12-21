
import React from "react";

import {
    Box,
    Container,
    Typography,
    Button
} from "@mui/material";

import headphoneImage from "../Assets/Images/Homepage/Screenshot 2026-12-12 144811.png";
import watchImage from "../Assets/Images/Homepage/Screenshot 2026-12-12 144824.png";
import iphoneImage from "../Assets/Images/Homepage/pexels-tessacharles-13886741.jpg";
import laptopImage from "../Assets/Images/Homepage/Screenshot 2026-12-12 150355.png";

function TrendingSection() {

    const products = [
        {
            name: "Boat Headphones",
            price: 2499,
            rating: "4.5/5",
            image: headphoneImage
        },
        {
            name: "Fastrsck Smart Watch",
            price: 3499,
            rating: "4.5/5",
            image: watchImage
        },
        {
            name: "iPhone 16",
            price: 117000,
            rating: "4.9/5",
            image: iphoneImage
        },
        {
            name: "HP Pavlion Laptop",
            price: 49999,
            rating: "4.5/5",
            image: laptopImage
        }
    ];

    function addToCart(product) {

        let cart = JSON.parse(localStorage.getItem("nexoraCart")) || [];

        const existingProduct = cart.find(function (item) {
            return item.image === product.image;
        });

        if (existingProduct) {
            existingProduct.quantity++;
        } else {
            cart.push({
                id: "trending-" + product.image,
                name: product.name,
                price: product.price,
                image: product.image,
                quantity: 1
            });
        }

        localStorage.setItem("nexoraCart", JSON.stringify(cart));

        window.dispatchEvent(new Event("cartUpdated"));

        alert(product.name + " added to your cart!");
    }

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
                    Trending Gadgets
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

                    {products.map((product) => (

                        <Box
                            key={product.name}
                            sx={{
                                backgroundColor: "#FFFFFF",
                                padding: "18px",
                                borderRadius: "12px",
                                boxShadow: "0 4px 12px rgba(36, 27, 47, 0.10)",
                                transition: "0.3s ease",

                                "&:hover": {
                                    transform: "translateY(-6px)"
                                }
                            }}
                        >

                            <Box
                                component="img"
                                src={product.image}
                                alt={product.name}
                                sx={{
                                    width: "100%",
                                    height: "200px",
                                    objectFit: "contain",
                                    borderRadius: "8px"
                                }}
                            />

                            <Typography
                                sx={{
                                    color: "#241B2F",
                                    fontSize: "18px",
                                    fontWeight: 600,
                                    marginTop: 2,
                                    marginBottom: 1,
                                    fontFamily: "Poppins, sans-serif"
                                }}
                            >
                                {product.name}
                            </Typography>

                            <Typography
                                sx={{
                                    color: "#241B2F",
                                    fontSize: "20px",
                                    fontWeight: 700,
                                    marginBottom: 1
                                }}
                            >
                                ₹{product.price.toLocaleString("en-IN")}
                            </Typography>

                            <Typography
                                sx={{
                                    color: "#6B6175",
                                    fontSize: "14px",
                                    marginBottom: 2
                                }}
                            >
                                Rating: {product.rating}
                            </Typography>

                            <Button
                                variant="contained"
                                onClick={() => addToCart(product)}
                                sx={{
                                    backgroundColor: "#241B2F",
                                    color: "#FFFFFF",
                                    padding: "10px 20px",
                                    textTransform: "none",
                                    borderRadius: "6px",

                                    "&:hover": {
                                        backgroundColor: "#51347F"
                                    }
                                }}
                            >
                                Add to Cart
                            </Button>

                        </Box>

                    ))}

                </Box>

            </Container>

        </Box>

    );

}

export default TrendingSection;
