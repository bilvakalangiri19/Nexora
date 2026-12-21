
import React from "react";

import {
    Box,
    Container,
    Typography,
    Link
} from "@mui/material";

import { Link as RouterLink } from "react-router-dom";

function Footer() {

    return (

        <Box
            component="footer"
            sx={{
                backgroundColor: "#241B2F",
                color: "#FFFFFF",
                padding: "45px 0 20px",
                textAlign: "left"
            }}
        >

            <Container maxWidth={false} sx={{ px: { xs: 3, md: 5 } }}>

                {/* FOOTER COLUMNS */}

                <Box
                    sx={{
                        display: "grid",
                        gridTemplateColumns: {
                            xs: "1fr",
                            sm: "1fr 1fr",
                            md: "2fr 1fr 1fr"
                        },
                        columnGap: { xs: 3, md: 6 },
                        rowGap: 4,
                        marginBottom: 4
                    }}
                >

                    {/* ABOUT NEXORA */}

                    <Box>

                        <Typography
                            variant="h5"
                            sx={{
                                color: "#D8B4FE",
                                fontWeight: 600,
                                marginBottom: 1.5,
                                fontFamily: "Poppins, sans-serif"
                            }}
                        >
                            NEXORA
                        </Typography>

                        <Typography
                            sx={{
                                color: "#FFFFFF",
                                fontSize: "14px",
                                fontFamily: "Poppins, sans-serif"
                            }}
                        >
                            Your destination for everyday technology.
                        </Typography>

                    </Box>


                    {/* QUICK LINKS */}

                    <Box>

                        <Typography
                            variant="h6"
                            sx={headingStyle}
                        >
                            Quick Links
                        </Typography>

                        <Box sx={linksContainerStyle}>

                            <Link component={RouterLink} to="/" underline="none" sx={footerLinkStyle}>
                                Home
                            </Link>

                            <Link component={RouterLink} to="/products" underline="none" sx={footerLinkStyle}>
                                Products
                            </Link>

                            <Link component={RouterLink} to="/about" underline="none" sx={footerLinkStyle}>
                                About Us
                            </Link>

                            <Link component={RouterLink} to="/contact" underline="none" sx={footerLinkStyle}>
                                Contact Us
                            </Link>

                        </Box>

                    </Box>


                    {/* CUSTOMER SUPPORT */}

                    <Box>

                        <Typography
                            variant="h6"
                            sx={headingStyle}
                        >
                            Customer Support
                        </Typography>

                        <Box sx={linksContainerStyle}>

                            <Link component={RouterLink} to="/faq" underline="none" sx={footerLinkStyle}>
                                FAQs
                            </Link>

                            <Link component={RouterLink} to="/privacy" underline="none" sx={footerLinkStyle}>
                                Privacy Policy
                            </Link>

                            <Link component={RouterLink} to="/terms" underline="none" sx={footerLinkStyle}>
                                Terms & Conditions
                            </Link>

                        </Box>

                    </Box>

                </Box>


                {/* COPYRIGHT */}

                <Box
                    sx={{
                        borderTop: "1px solid #6B6175",
                        paddingTop: 2,
                        textAlign: "center"
                    }}
                >

                    <Typography
                        sx={{
                            color: "#FFFFFF",
                            fontSize: "12px",
                            fontFamily: "Poppins, sans-serif"
                        }}
                    >
                        © 2026 NEXORA. All Rights Reserved.
                    </Typography>

                </Box>

            </Container>

        </Box>

    );

}


// COMMON STYLES

const headingStyle = {
    color: "#D8B4FE",
    fontSize: "18px",
    fontWeight: 600,
    marginBottom: 2,
    fontFamily: "Poppins, sans-serif"
};

const linksContainerStyle = {
    display: "flex",
    flexDirection: "column",
    gap: 1
};

const footerLinkStyle = {
    color: "#FFFFFF",
    fontSize: "14px",
    fontFamily: "Poppins, sans-serif",
    "&:hover": {
        color: "#D8B4FE"
    }
};

export default Footer;

