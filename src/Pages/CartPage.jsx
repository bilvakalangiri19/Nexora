
import React, { useEffect, useState } from "react";

import {
  Box,
  Container,
  Typography,
  Paper,
  Button,
  IconButton,
  Divider
} from "@mui/material";

import {
  Add,
  Remove,
  Delete
} from "@mui/icons-material";

import { Link as RouterLink } from "react-router-dom";

import Footer from "../Components/Footer";

function CartPage() {

  // Get cart products from localStorage
  const [cart, setCart] = useState(() => {
    return JSON.parse(localStorage.getItem("nexoraCart")) || [];
  });

  // Save cart and update Navbar count
  useEffect(() => {
    localStorage.setItem("nexoraCart", JSON.stringify(cart));

    window.dispatchEvent(new Event("cartUpdated"));
  }, [cart]);


  // Increase product quantity
  const increaseQuantity = (index) => {

    const updatedCart = [...cart];

    updatedCart[index].quantity =
      Number(updatedCart[index].quantity) + 1;

    setCart(updatedCart);
  };


  // Decrease product quantity
  const decreaseQuantity = (index) => {

    const updatedCart = [...cart];

    if (Number(updatedCart[index].quantity) > 1) {

      updatedCart[index].quantity =
        Number(updatedCart[index].quantity) - 1;

      setCart(updatedCart);
    }
  };


  // Remove product from cart
  const removeProduct = (index) => {

    const updatedCart = cart.filter((_, i) => i !== index);

    setCart(updatedCart);
  };


  // Calculate subtotal
  const subtotal = cart.reduce((total, item) => {

    return total +
      Number(item.price) * Number(item.quantity);

  }, 0);


  // Calculate delivery charges
  const delivery = cart.length > 0 ? 100 : 0;


  // Calculate total
  const total = subtotal + delivery;


  // Format prices
  const formatPrice = (price) => {

    return "₹" + Number(price).toLocaleString("en-IN");

  };


  return (
    <>

      <Box
        sx={{
          backgroundColor: "#FAF7F2",
          minHeight: "70vh",
          py: { xs: 4, md: 6 },
          px: { xs: 2, md: 5 }
        }}
      >

        <Container maxWidth="xl">

          {/* CART HEADING */}

          <Box textAlign="center" mb={5}>

            <Typography
              variant="h3"
              sx={{
                color: "#241B2F",
                fontWeight: 700,
                fontSize: {
                  xs: "25px",
                  md: "36px"
                },
                mb: 1
              }}
            >
              Your Shopping Cart
            </Typography>

            <Typography
              sx={{
                color: "#6B6175",
                fontSize: "15px"
              }}
            >
              Review your selected products before checkout.
            </Typography>

          </Box>


          {/* CART LAYOUT */}

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                lg: "2fr 1fr"
              },
              gap: 4,
              maxWidth: "1200px",
              mx: "auto"
            }}
          >

            {/* CART ITEMS SECTION */}

            <Paper
              elevation={0}
              sx={{
                p: {
                  xs: 2,
                  md: 4
                },
                borderRadius: 3,
                backgroundColor: "#FFFFFF",
                boxShadow: "0 4px 15px rgba(36,27,47,0.05)"
              }}
            >

              <Typography
                variant="h5"
                sx={{
                  color: "#241B2F",
                  fontWeight: 600,
                  mb: 3
                }}
              >
                Cart Items
              </Typography>


              {/* EMPTY CART */}

              {cart.length === 0 ? (

                <Box
                  textAlign="center"
                  sx={{
                    backgroundColor: "#FAF7F2",
                    borderRadius: 2,
                    py: 7,
                    px: 2
                  }}
                >

                  <Typography
                    variant="h6"
                    sx={{
                      color: "#241B2F",
                      fontWeight: 600,
                      mb: 1
                    }}
                  >
                    Your cart is currently empty!
                  </Typography>

                  <Typography
                    sx={{
                      color: "#6B6175",
                      fontSize: 14,
                      mb: 3
                    }}
                  >
                    Looks like you haven't added any products yet.
                  </Typography>

                  <Button
                    component={RouterLink}
                    to="/products"
                    variant="contained"
                    sx={{
                      backgroundColor: "#D8B4FE",
                      color: "#241B2F",
                      fontWeight: 600,
                      px: 3,
                      py: 1.2,
                      textTransform: "none",

                      "&:hover": {
                        backgroundColor: "#241B2F",
                        color: "#FFFFFF"
                      }
                    }}
                  >
                    Continue Shopping
                  </Button>

                </Box>

              ) : (

                cart.map((item, index) => (

                  <Box key={item.id || index}>

                    <Box
                      sx={{
                        display: "flex",
                        alignItems: {
                          xs: "flex-start",
                          sm: "center"
                        },
                        flexDirection: {
                          xs: "column",
                          sm: "row"
                        },
                        gap: 3,
                        py: 3,

                        "&:hover": {
                          backgroundColor: "#FCF9FF"
                        }
                      }}
                    >

                      {/* PRODUCT IMAGE */}

                      <Box
                        component="img"
                        src={item.image || ""}
                        alt={item.name}
                        sx={{
                          width: {
                            xs: 110,
                            sm: 130
                          },
                          height: {
                            xs: 110,
                            sm: 130
                          },
                          objectFit: "contain",
                          p: 1,
                          backgroundColor: "#FAF7F2",
                          borderRadius: 2,
                          flexShrink: 0
                        }}
                      />


                      {/* PRODUCT INFORMATION */}

                      <Box
                        sx={{
                          flex: 1,
                          minWidth: 0
                        }}
                      >

                        <Typography
                          variant="h6"
                          sx={{
                            color: "#241B2F",
                            fontWeight: 600,
                            mb: 1
                          }}
                        >
                          {item.name}
                        </Typography>

                        <Typography
                          sx={{
                            color: "#6B6175",
                            fontSize: 14,
                            mb: 1
                          }}
                        >
                          Price: {formatPrice(item.price)}
                        </Typography>


                        {/* QUANTITY CONTROLS */}

                        <Box
                          display="flex"
                          alignItems="center"
                          gap={1.5}
                          my={2}
                        >

                          <IconButton
                            onClick={() => decreaseQuantity(index)}
                            disabled={
                              Number(item.quantity) <= 1
                            }
                            size="small"
                            sx={{
                              border: "1px solid #D8B4FE",
                              borderRadius: 1,
                              color: "#241B2F"
                            }}
                          >
                            <Remove />
                          </IconButton>

                          <Typography
                            sx={{
                              fontWeight: 600,
                              minWidth: 20,
                              textAlign: "center"
                            }}
                          >
                            {item.quantity}
                          </Typography>

                          <IconButton
                            onClick={() => increaseQuantity(index)}
                            size="small"
                            sx={{
                              border: "1px solid #D8B4FE",
                              borderRadius: 1,
                              color: "#241B2F"
                            }}
                          >
                            <Add />
                          </IconButton>

                        </Box>


                        {/* PRODUCT SUBTOTAL */}

                        <Typography
                          sx={{
                            color: "#6B6175",
                            fontSize: 14,
                            mb: 1.5
                          }}
                        >
                          Subtotal:{" "}
                          {formatPrice(
                            Number(item.price) *
                            Number(item.quantity)
                          )}
                        </Typography>


                        {/* REMOVE BUTTON */}

                        <Button
                          onClick={() => removeProduct(index)}
                          startIcon={<Delete />}
                          size="small"
                          sx={{
                            backgroundColor: "#241B2F",
                            color: "#FFFFFF",
                            textTransform: "none",
                            px: 2,

                            "&:hover": {
                              backgroundColor: "#D8B4FE",
                              color: "#241B2F"
                            }
                          }}
                        >
                          Remove
                        </Button>

                      </Box>

                    </Box>

                    {index !== cart.length - 1 && <Divider />}

                  </Box>

                ))

              )}

            </Paper>


            {/* ORDER SUMMARY SECTION */}

            <Paper
              elevation={0}
              sx={{
                p: {
                  xs: 2.5,
                  md: 4
                },
                borderRadius: 3,
                height: "fit-content",
                backgroundColor: "#FFFFFF",
                boxShadow: "0 4px 15px rgba(36,27,47,0.05)"
              }}
            >

              <Typography
                variant="h5"
                sx={{
                  color: "#241B2F",
                  fontWeight: 600,
                  mb: 3
                }}
              >
                Order Summary
              </Typography>


              {/* SUBTOTAL */}

              <Box
                display="flex"
                justifyContent="space-between"
                py={2}
                borderBottom="1px solid #E8E1EC"
              >

                <Typography color="#6B6175">
                  Subtotal
                </Typography>

                <Typography color="#6B6175">
                  {formatPrice(subtotal)}
                </Typography>

              </Box>


              {/* DELIVERY CHARGES */}

              <Box
                display="flex"
                justifyContent="space-between"
                py={2}
                borderBottom="1px solid #E8E1EC"
              >

                <Typography color="#6B6175">
                  Delivery Charges
                </Typography>

                <Typography color="#6B6175">
                  {formatPrice(delivery)}
                </Typography>

              </Box>


              {/* TOTAL */}

              <Box
                display="flex"
                justifyContent="space-between"
                alignItems="center"
                mt={3}
                mb={3}
              >

                <Typography
                  variant="h6"
                  sx={{
                    color: "#241B2F",
                    fontWeight: 700
                  }}
                >
                  Total
                </Typography>

                <Typography
                  variant="h6"
                  sx={{
                    color: "#241B2F",
                    fontWeight: 700
                  }}
                >
                  {formatPrice(total)}
                </Typography>

              </Box>


              {/* CHECKOUT BUTTON */}

              <Button
                component={RouterLink}
                to="/checkout"
                fullWidth
                variant="contained"
                disabled={cart.length === 0}
                sx={{
                  backgroundColor: "#241B2F",
                  color: "#FFFFFF",
                  py: 1.5,
                  fontWeight: 600,
                  textTransform: "none",

                  "&:hover": {
                    backgroundColor: "#D8B4FE",
                    color: "#241B2F"
                  },

                  "&.Mui-disabled": {
                    backgroundColor: "#BDB6C3",
                    color: "#FFFFFF"
                  }
                }}
              >
                Proceed to Checkout
              </Button>


              {/* CONTINUE SHOPPING BUTTON */}

              <Button
                component={RouterLink}
                to="/products"
                fullWidth
                sx={{
                  mt: 1.5,
                  backgroundColor: "#D8B4FE",
                  color: "#241B2F",
                  py: 1.5,
                  fontWeight: 600,
                  textTransform: "none",

                  "&:hover": {
                    backgroundColor: "#241B2F",
                    color: "#FFFFFF"
                  }
                }}
              >
                Continue Shopping
              </Button>

            </Paper>

          </Box>

        </Container>

      </Box>


      {/* FOOTER */}

      <Footer />

    </>
  );
}

export default CartPage;
