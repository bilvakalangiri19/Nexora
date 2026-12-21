
import React, { useEffect, useMemo, useState } from "react";

import {
    Box,
    Container,
    Typography,
    TextField,
    Button,
    Card,
    CardMedia,
    CardContent,
    Fab,
    InputAdornment,
} from "@mui/material";

import SearchIcon from "@mui/icons-material/Search";
import AddShoppingCartIcon from "@mui/icons-material/AddShoppingCart";

import Footer from "../Components/Footer";

// ======================================
// 1. LOAD PRODUCT IMAGES
// ======================================

const productImages = require.context(
    "../Assets/Images/Products",
    false,
    /\.(png|jpe?g|webp)$/i
);

const getProductImage = (imageName) => {
    try {
        return productImages(`./${imageName}`);
    } catch (error) {
        console.error("Product image not found:", imageName);
        return "";
    }
};

// ======================================
// 2. PRODUCT DATA
// ======================================

const categories = [
    {
        id: "smartphones",
        title: "Smartphones",
        products: [
            ["Samsung Galaxy S26 Ultra", "A sleek flagship smartphone featuring a brilliant Dynamic AMOLED 2X display, pro-grade triple cameras, and seamless Galaxy AI performance for everyday power users.", 119900, "Screenshot 2026-12-15 092626.png"],
            ["Nothing(4a)pro", "Transparent design, Glyph LEDs, and pro cameras.", 49999, "Screenshot 2026-12-15 093233.png"],
            ["Nothing(4a)", "Transparent design, Glyph LEDs, and pro cameras.", 49999, "Screenshot 2026-12-15 093300.png"],
            ["Nothing Phone 1", "Transparent design, Glyph LEDs, and pro cameras.", 35999, "Screenshot 2026-12-15 093325.png"],
            ["Iphone 14 Pro Max", "Iconic design, pro cameras, and all-day power.", 79999, "Screenshot 2026-12-15 094314.png"],
            ["Motorola Razr 50", "Iconic flip design with a huge cover screen.", 80999, "Screenshot 2026-12-15 094652.png"],
            ["Realme 16pro", "200MP camera, 144Hz screen, and 7000mAh power.", 49999, "Screenshot 2026-12-15 093455.png"],
            ["Iphone 15", "A16 Bionic speed, 48MP photos, and USB-C.", 79999, "Screenshot 2026-12-15 094249.png"],
            ["Realme 16", "7000mAh power, 120Hz AMOLED, and 50MP cameras.", 43999, "Screenshot 2026-12-15 093536.png"],
            ["Samsung Z foald 8 Ultra", "Capture amazing photos with intelligent AI features.", 199999, "Screenshot 2026-12-15 093753.png"],
            ["Realme 17 Ultra", "Built-in cooling fan and 200MP gaming power.", 89999, "Screenshot 2026-12-15 093554.png"],
            ["Realme 11 pro plus", "200MP OIS camera, 120Hz curved AMOLED, 100W charge.", 31999, "Screenshot 2026-12-15 093652.png"],
            ["Iphone 18 Pro", "A20 Pro speed, variable aperture camera, Burgundy.", 164900, "Screenshot 2026-12-15 094111.png"],
            ["Samsung Galaxy Z Flip 8", "Ultra-thin flip design with Galaxy AI FlexCam.", 106700, "Screenshot 2026-12-15 093813.png"],
            ["Google Pixel 10 Pro Fold", "8-inch foldable display with Tensor G5 and AI.", 139999, "Screenshot 2026-12-15 100056.png"],
            ["Samsung Galaxy Z Fold 8 (Lavander)", "Ultra-light 201g foldable with Galaxy AI.", 179999, "Screenshot 2026-12-15 093952.png"],
            ["iphone Duo", "7.6-inch foldable screen, titanium, A20 Pro.", 299900, "Screenshot 2026-12-15 094223.png"],
        ],
    },

    {
        id: "headphones",
        title: "Headphones",
        products: [
            ["Bose QuietComfort 35 II", "World-class ANC, plush comfort, 20-hour battery.", 29363, "Screenshot 2026-12-15 094814.png"],
            ["Bose QuietComfort Ultra Headphones", "Spatial audio, flagship ANC, and 24-hour play.", 24500, "Screenshot 2026-12-15 094826.png"],
            ["Bose QuietComfort Ultra Earbuds (2nd Gen)", "Bold red finish with iconic Bose ANC comfort.", 24900, "Screenshot 2026-12-15 094841.png"],
            ["Noise Master Buds Open", "Open-ear clip design with Sound by Bose.", 9999, "Screenshot 2026-12-15 094852.png"],
            ["Bose QuietComfort Ultra Headphones (2nd Gen) in Desert Gold", "Spatial audio, ActiveSense ANC, 30-hour battery.", 37900, "Screenshot 2026-12-15 094906.png"],
            ["Bose QuietComfort Ultra Earbuds (2nd Gen) in Black", "CustomTune spatial audio and world-class ANC.", 24900, "Screenshot 2026-12-15 094924.png"],
            ["Apple AirPods Max", "High-fidelity audio, pro ANC, spatial sound.", 50999, "Screenshot 2026-12-15 094958.png"],
            ["Apple AirPods Pro (2nd generation)", "Enjoy clear audio with a comfortable wireless design.", 17999, "Screenshot 2026-12-15 095013.png"],
            ["Apple AirPods Max (Space gray)", "Premium over-ear headphones with noise canceling.", 52999, "Screenshot 2026-12-15 095053.png"],
            ["Apple Airpods", "Experience seamless wireless connectivity and crisp, balanced sound in a sleek, lightweight design with Apple AirPods.", 12990, "Screenshot 2026-12-15 095106.png"],
            ["TWS wireless earbuds", "Crisp wireless sound with an LED display case.", 3499, "Screenshot 2026-12-15 095126.png"],
            ["CMF by Nothing Buds Pro (Dark Grey)", "Deep bass and 45dB ANC in a sleek round case.", 2799, "Screenshot 2026-12-15 095154.png"],
            ["CMF by Nothing Buds (Light Grey)", "Punchy bass and 42dB ANC in a stylish case.", 2299, "Screenshot 2026-12-15 095207.png"],
            ["CMF by Nothing Buds Neo (Black)", "Dual-tone design with 35dB ANC and 52h battery.", 1899, "Screenshot 2026-12-15 095224.png"],
            ["CMF by Nothing Buds Neo (White)", "Dual-tone white buds with 35dB ANC and 52h play.", 1899, "Screenshot 2026-12-15 095334.png"],
            ["Nothing Ear (White)", "Hi-Res audio and 45dB ANC in a clear case.", 9999, "Screenshot 2026-12-15 095409.png"],
            ["Nothing Ear (2) (White)", "Dual-chamber Hi-Res sound with 40dB smart ANC.", 7999, "Screenshot 2026-12-15 095420.png"],
            ["Nothing Ear (3) (Black)", "Super Mic case with 45dB ANC and Hi-Res audio.", 11999, "Screenshot 2026-12-15 095434.png"],
            ["Nothing Ear (open) (White)", "Ultra-light open-ear hooks with 30h battery.", 9999, "Screenshot 2026-12-15 095502.png"],
            ["Nothing Headphone (1)", "KEF-tuned over-ear audio with 42dB adaptive ANC.", 19999, "Screenshot 2026-12-15 095529.png"],
            ["Nothing Headphone (a) (Pink)", "Hi-Res audio with 40dB ANC and 135h battery life.", 15499, "Screenshot 2026-12-15 095604.png"],
            ["CMF by Nothing Headphone Pro (Light Green)", "Hi-Res LDAC audio with 40dB ANC and 100h play.", 6999, "Screenshot 2026-12-15 095619.png"],
            ["Samsung Galaxy Buds", "Enjoy clear audio with a comfortable wireless design.", 17999, "Screenshot 2026-12-15 095635.png"],
        ],
    },

    {
        id: "laptops",
        title: "Laptops",
        products: [
            ["Galaxy Book 6", "Slim AI laptop with Intel Core Ultra and 24h play.", 112900, "Screenshot 2026-12-15 100126.png"],
            ["Galaxy Book 4 Edge", "Snapdragon X AI laptop with 28h battery life.", 68990, "Screenshot 2026-12-15 100136.png"],
            ["Galaxy book 6 Pro", "Ultra-slim Core Ultra laptop with AMOLED display.", 192990, "Screenshot 2026-12-15 100146.png"],
            ["Samsung Notebook 9 Pro", "2-in-1 touchscreen laptop with stylus support.", 79990, "Screenshot 2026-12-15 100209.png"],
            ["Samsung Galaxy Book5 360 (Gray)", "2-in-1 AMOLED AI laptop with S Pen and 31h play.", 128990, "Screenshot 2026-12-15 100249.png"],
            ["Apple MacBook Neo", "Vibrant 13-inch MacBook with A18 Pro and 16h play.", 79900, "Screenshot 2026-12-15 100332.png"],
            ["Apple MacBook Air", "Ultra-thin M4 laptop with 18-hour battery life.", 97900, "Screenshot 2026-12-15 100403.png"],
            ["Apple MacBook Air (M1)", "Sleek M1 Retina laptop with 18-hour battery.", 74900, "Screenshot 2026-12-15 100422.png"],
            ["Dell 14S", "Slim all-metal 14-inch laptop with Core 7 chip.", 79990, "Screenshot 2026-12-15 101111.png"],
            ["Dell Latitude 5400", "Reliable 15.6-inch FHD laptop for daily work.", 49990, "Screenshot 2026-12-15 101148.png"],
        ],
    },

    {
        id: "tablets",
        title: "Tablets",
        products: [
            ["One Plus Pad 4", "13.2-inch 3.4K tablet with Snapdragon 8 Elite.", 62999, "Screenshot 2026-12-15 101306.png"],
            ["OnePlus Pad Lite", "11-inch FHD display tablet with quad speakers.", 17999, "Screenshot 2026-12-15 101324.png"],
            ["Xiaomi Redmi Pad 2", "Crisp 11-inch 2.5K display with 9000mAh battery.", 19999, "Screenshot 2026-12-15 101418.png"],
            ["Xiaomi Pad 8", "11.2-inch 3.2K 144Hz display, Snapdragon 8s Gen 4.", 39999, "Screenshot 2026-12-15 101426.png"],
            ["Xiaomi Pad 6", "11-inch 2.8K 144Hz display, Snapdragon 870 chip.", 26999, "Screenshot 2026-12-15 101438.png"],
            ["Redmi Pad 2 pro", "12.1-inch 2.5K 120Hz display, 12,000mAh battery.", 29999, "Screenshot 2026-12-15 101457.png"],
            ["POCO Pad", "Smooth visuals for work and play.", 23999, "Screenshot 2026-12-15 101508.png"],
            ["Samsung Galaxy Tab S8+", "Enjoy a vivid display and powerful performance.", 74999, "Screenshot 2026-12-15 101551.png"],
            ["Samsung Galaxy Tab S10 Ultra", "A premium tablet for work and creativity.", 108999, "Screenshot 2026-12-15 101607.png"],
            ["Samsung Galaxy Tab S9 FE", "Create, learn and explore with ease.", 36999, "Screenshot 2026-12-15 101621.png"],
            ["Samsung Galaxy Tab S9", "Powerful performance in a sleek design.", 72999, "Screenshot 2026-12-15 101640.png"],
            ["Tablet with Keyboard", "Enjoy productivity wherever you go.", 39999, "Screenshot 2026-12-15 101653.png"],
            ["Samsung Galaxy Tab S10 FE+", "A spacious display for everyday tasks.", 64999, "Screenshot 2026-12-15 101715.png"],
            ["Apple iPad mini", "Compact design with powerful performance.", 82909, "Screenshot 2026-12-15 101746.png"],
            ["Apple iPad mini", "Compact design with powerful performance.", 59900, "Screenshot 2026-12-15 101803.png"],
            ["Apple iPad (A16)", "Your everyday companion for work and fun.", 49900, "Screenshot 2026-12-15 101819.png"],
            ["Apple iPad Pro 11-inch", "Experience powerful performance and precision.", 99999, "Screenshot 2026-12-15 101843.png"],
        ],
    },

    {
        id: "smart-watches",
        title: "Smart Watches",
        products: [
            ["Noise Vortex Plus", "Sleek AMOLED smartwatch with Bluetooth calling.", 2499, "Screenshot 2026-12-17 113225.png"],
            ["Google Fitbit Edge", "Slim AMOLED fitness tracker with GPS and ECG.", 23999, "Screenshot 2026-12-17 113310.png"],
            ["Titan Smart 4.0", "Sleek 1.93-inch AMOLED watch with Bluetooth calling.", 5999, "Screenshot 2026-12-17 113331.png"],
            ["Apple Watch SE 3", "Sleek Apple Watch with GPS and health tracking.", 28900, "Screenshot 2026-12-17 113343.png"],
            ["Pebble Endure 2 (Blue)", "Rugged 1.43-inch AMOLED watch with Bluetooth calling.", 3299, "Screenshot 2026-12-17 113406.png"],
            ["Fastrack MYND", "Sleek 1.93-inch AMOLED watch with AI and BT calling.", 3999, "Screenshot 2026-12-17 113426.png"],
            ["boAt Storm Call", "Sleek 1.69-inch HD smartwatch with Bluetooth calling.", 1499, "Screenshot 2026-12-17 113522.png"],
            ["Xiaomi Watch S5", "Slim 41mm AMOLED watch with 14-day battery life.", 18599, "Screenshot 2026-12-17 113546.png"],
            ["Liufiueq Smartwatch", "Rose gold Bluetooth calling watch with 3 straps.", 4999, "Screenshot 2026-12-17 113622.png"],
            ["Samsung Galaxy Watch 7", "Sleek Galaxy AI watch with dual-frequency GPS.", 29999, "Screenshot 2026-12-17 113817.png"],
            ["Samsung Galaxy Watch 8", "Slim cushion-design Galaxy AI smartwatch with GPS.", 18819, "Screenshot 2026-12-17 113841.png"],
            ["Samsung Galaxy Watch 7", "Sleek 40mm Galaxy AI watch with dual-band GPS.", 25999, "Screenshot 2026-12-17 113924.png"],
        ],
    },
];

// ======================================
// 3. FORMAT PRICE
// ======================================

const formatPrice = (price) =>
    `₹${Number(price).toLocaleString("en-IN")}`;

// ======================================
// 4. PRODUCTS PAGE COMPONENT
// ======================================

function ProductsPage() {
    const [searchText, setSearchText] = useState("");

    // Search products
    const filteredCategories = useMemo(() => {
        const search = searchText.toLowerCase().trim();

        return categories.map((category) => ({
            ...category,
            products: category.products.filter((product) => {
                const searchableText =
                    `${product[0]} ${product[1]} ${product[2]}`.toLowerCase();

                return searchableText.includes(search);
            }),
        }));
    }, [searchText]);

    // Navigate to selected category
    useEffect(() => {
        if (window.location.hash) {
            const categoryId = window.location.hash.substring(1);

            setTimeout(() => {
                document.getElementById(categoryId)?.scrollIntoView({
                    behavior: "smooth",
                    block: "start",
                });
            }, 400);
        }
    }, []);

    // ======================================
    // 5. ADD TO CART
    // ======================================

    const handleAddToCart = (category, product) => {

        // Correct product data positions:
        // name, description, price, imageName

        const [name, , price, imageName] = product;

        const imagePath = getProductImage(imageName);

        if (!imagePath) {
            alert("Product image could not be found.");
            return;
        }

        const cart =
            JSON.parse(localStorage.getItem("nexoraCart")) || [];

        const cartProduct = {
            id: `${category.id}-${imageName}`,
            name: name,
            price: price,
            image: imagePath,
            quantity: 1,
        };

        const existingProduct = cart.find(
            (item) => item.id === cartProduct.id
        );

        if (existingProduct) {
            existingProduct.quantity =
                Number(existingProduct.quantity || 0) + 1;
        } else {
            cart.push(cartProduct);
        }

        localStorage.setItem(
            "nexoraCart",
            JSON.stringify(cart)
        );

        window.dispatchEvent(new Event("cartUpdated"));

        alert(`${name} added to your cart!`);
    };

    // ======================================
    // 6. SCROLL TO SEARCH
    // ======================================

    const scrollToSearch = () => {
        document.getElementById("product-search")?.scrollIntoView({
            behavior: "smooth",
            block: "center",
        });

        document.getElementById("product-search-input")?.focus({
            preventScroll: true,
        });
    };

    // ======================================
    // 7. PAGE UI
    // ======================================

    return (
        <>
            <Box
                sx={{
                    backgroundColor: "#FAF7F2",
                    minHeight: "100vh",
                    py: 5,
                    fontFamily: "Poppins, sans-serif",
                }}
            >
                <Container maxWidth="xl">

                    {/* PAGE INTRODUCTION */}

                    <Box sx={{ textAlign: "center", mb: 5 }}>
                        <Typography
                            variant="h3"
                            sx={{
                                fontWeight: 700,
                                color: "#241B2F",
                                mb: 2,
                            }}
                        >
                            Our Products
                        </Typography>

                        <Typography
                            sx={{
                                color: "#6B6175",
                                fontSize: "18px",
                            }}
                        >
                            Discover the latest technology and upgrade your everyday
                            experience with NEXORA.
                        </Typography>
                    </Box>

                    {/* SEARCH SECTION */}

                    <Box
                        id="product-search"
                        sx={{
                            display: "flex",
                            justifyContent: "center",
                            gap: 1.5,
                            mb: 7,
                            scrollMarginTop: "100px",
                            flexWrap: "wrap",
                        }}
                    >
                        <TextField
                            id="product-search-input"
                            fullWidth
                            value={searchText}
                            onChange={(event) =>
                                setSearchText(event.target.value)
                            }
                            placeholder="Search for smartphones, laptops, headphones..."
                            sx={{
                                maxWidth: "920px",
                                backgroundColor: "#FFFFFF",
                                borderRadius: 2,

                                "& .MuiOutlinedInput-root": {
                                    borderRadius: 2,
                                    fontFamily: "Poppins, sans-serif",
                                    height: 70,
                                },
                            }}
                            InputProps={{
                                endAdornment: (
                                    <InputAdornment position="end">
                                        <SearchIcon sx={{ color: "#6B6175" }} />
                                    </InputAdornment>
                                ),
                            }}
                        />

                        <Button
                            variant="contained"
                            onClick={() => {
                                document
                                    .getElementById("product-search-input")
                                    ?.blur();
                            }}
                            sx={{
                                backgroundColor: "#241B2F",
                                color: "#FFFFFF",
                                px: 4,
                                minWidth: 130,
                                borderRadius: 2,
                                fontWeight: 600,
                                textTransform: "none",
                                fontSize: "16px",

                                "&:hover": {
                                    backgroundColor: "#51347F",
                                },
                            }}
                        >
                            Search
                        </Button>
                    </Box>

                    {/* PRODUCT CATEGORIES */}

                    {filteredCategories.map((category) =>
                        category.products.length > 0 ? (
                            <Box
                                key={category.id}
                                id={category.id}
                                sx={{
                                    mb: 8,
                                    scrollMarginTop: "110px",
                                }}
                            >
                                <Typography
                                    variant="h4"
                                    sx={{
                                        textAlign: "center",
                                        fontWeight: 700,
                                        color: "#241B2F",
                                        mb: 4,
                                    }}
                                >
                                    {category.title}
                                </Typography>

                                {/* PRODUCT GRID */}

                                <Box
                                    sx={{
                                        display: "grid",
                                        gridTemplateColumns: {
                                            xs: "1fr",
                                            sm: "repeat(2, minmax(0, 1fr))",
                                            md: "repeat(3, minmax(0, 1fr))",
                                            lg: "repeat(4, minmax(0, 1fr))",
                                        },
                                        gap: 3,
                                        alignItems: "stretch",
                                    }}
                                >
                                    {category.products.map((product, index) => {

                                        const [
                                            name,
                                            description,
                                            price,
                                            imageName,
                                        ] = product;

                                        const image = getProductImage(imageName);

                                        return (
                                            <Card
                                                key={`${category.id}-${imageName}-${index}`}
                                                sx={{
                                                    width: "100%",
                                                    minWidth: 0,
                                                    minHeight: 480,
                                                    display: "flex",
                                                    flexDirection: "column",
                                                    borderRadius: 3,
                                                    backgroundColor: "#FFFFFF",
                                                    boxShadow:
                                                        "0 4px 18px rgba(36, 27, 47, 0.10)",
                                                    transition:
                                                        "transform 0.3s ease, box-shadow 0.3s ease",

                                                    "&:hover": {
                                                        transform: "translateY(-7px)",
                                                        boxShadow:
                                                            "0 9px 25px rgba(36, 27, 47, 0.18)",
                                                    },
                                                }}
                                            >
                                                {/* PRODUCT IMAGE */}

                                                <CardMedia
                                                    component="img"
                                                    image={image}
                                                    alt={name}
                                                    sx={{
                                                        width: "100%",
                                                        height: 220,
                                                        objectFit: "contain",
                                                        p: 2,
                                                        backgroundColor: "#FFFFFF",
                                                    }}
                                                />

                                                {/* PRODUCT DETAILS */}

                                                <CardContent
                                                    sx={{
                                                        display: "flex",
                                                        flexDirection: "column",
                                                        flexGrow: 1,
                                                        textAlign: "center",
                                                        px: 2.5,
                                                    }}
                                                >
                                                    <Typography
                                                        variant="h6"
                                                        sx={{
                                                            color: "#241B2F",
                                                            fontWeight: 700,
                                                            fontSize: "17px",
                                                            mb: 1.5,
                                                        }}
                                                    >
                                                        {name}
                                                    </Typography>

                                                    <Typography
                                                        sx={{
                                                            color: "#6B6175",
                                                            fontSize: "13px",
                                                            lineHeight: 1.7,
                                                            mb: 2,
                                                        }}
                                                    >
                                                        {description}
                                                    </Typography>

                                                    <Box sx={{ flexGrow: 1 }} />

                                                    <Typography
                                                        sx={{
                                                            color: "#51347F",
                                                            fontWeight: 700,
                                                            fontSize: "19px",
                                                            my: 2,
                                                        }}
                                                    >
                                                        {formatPrice(price)}
                                                    </Typography>

                                                    {/* ADD TO CART BUTTON */}

                                                    <Button
                                                        variant="contained"
                                                        fullWidth
                                                        startIcon={<AddShoppingCartIcon />}
                                                        onClick={() =>
                                                            handleAddToCart(category, product)
                                                        }
                                                        sx={{
                                                            backgroundColor: "#241B2F",
                                                            color: "#FFFFFF",
                                                            py: 1.3,
                                                            borderRadius: 2,
                                                            fontWeight: 600,
                                                            textTransform: "none",

                                                            "&:hover": {
                                                                backgroundColor: "#51347F",
                                                            },
                                                        }}
                                                    >
                                                        Add to Cart
                                                    </Button>
                                                </CardContent>
                                            </Card>
                                        );
                                    })}
                                </Box>
                            </Box>
                        ) : null
                    )}

                    {/* NO SEARCH RESULTS */}

                    {filteredCategories.every(
                        (category) => category.products.length === 0
                    ) && (
                        <Box sx={{ textAlign: "center", py: 8 }}>
                            <Typography
                                variant="h5"
                                sx={{
                                    color: "#241B2F",
                                    fontWeight: 600,
                                }}
                            >
                                No products found!
                            </Typography>

                            <Typography sx={{ color: "#6B6175", mt: 1 }}>
                                Try searching with a different product name.
                            </Typography>
                        </Box>
                    )}

                </Container>

                {/* FLOATING SEARCH BUTTON */}

                <Fab
                    onClick={scrollToSearch}
                    aria-label="Scroll to search"
                    sx={{
                        position: "fixed",
                        right: 25,
                        bottom: 25,
                        backgroundColor: "#241B2F",
                        color: "#FFFFFF",

                        "&:hover": {
                            backgroundColor: "#51347F",
                        },
                    }}
                >
                    <SearchIcon />
                </Fab>
            </Box>

            <Footer />
        </>
    );
}

export default ProductsPage;
