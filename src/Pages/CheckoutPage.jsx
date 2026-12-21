
import React, { useEffect, useState } from "react";

import {
  Box,
  Container,
  Typography,
  Paper,
  TextField,
  Button,
  Radio,
  RadioGroup,
  FormControlLabel,
  FormControl,
  Checkbox,
  Divider
} from "@mui/material";

import { Link as RouterLink, useNavigate } from "react-router-dom";

import Footer from "../Components/Footer";

function CheckoutPage() {

  const navigate = useNavigate();

  // Get cart products
  const [cart] = useState(() => {
    return JSON.parse(localStorage.getItem("nexoraCart")) || [];
  });

  // Customer details
  const [formData, setFormData] = useState({
    fullname: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
    payment: "",
    agreement: false
  });

  // Redirect if cart is empty
  useEffect(() => {
    if (cart.length === 0) {
      alert("Your cart is empty! Please add products before checkout.");
      navigate("/cart", { replace: true });
    }
  }, [cart, navigate]);


  // Calculate order amounts
  const subtotal = cart.reduce((total, item) => {
    return total + Number(item.price) * Number(item.quantity);
  }, 0);

  const delivery = cart.length > 0 ? 100 : 0;
  const discount = 0;
  const total = subtotal + delivery - discount;


  // Format prices
  const formatPrice = (price) => {
    return "₹" + Number(price).toLocaleString("en-IN");
  };


  // Handle input changes
  const handleChange = (event) => {

    const { name, value, checked, type } = event.target;

    let updatedValue = type === "checkbox" ? checked : value;

    // Allow only 10 digits in phone number
    if (name === "phone") {
      updatedValue = value.replace(/\D/g, "").slice(0, 10);
    }

    // Allow only 6 digits in PIN code
    if (name === "pincode") {
      updatedValue = value.replace(/\D/g, "").slice(0, 6);
    }

    setFormData((previousData) => ({
      ...previousData,
      [name]: updatedValue
    }));
  };


  // Handle form submission
  const handleSubmit = (event) => {

    event.preventDefault();

    // Validate required fields
    const requiredFields = [
      "fullname",
      "email",
      "phone",
      "address",
      "city",
      "state",
      "pincode",
      "payment"
    ];

    for (const field of requiredFields) {
      if (!String(formData[field]).trim()) {
        alert("Please fill in all required fields.");
        return;
      }
    }

    // Validate email
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    if (!emailPattern.test(formData.email.trim())) {
      alert("Please enter a valid email address.");
      return;
    }

    // Validate phone number
    const phonePattern = /^[6-9]\d{9}$/;

    if (!phonePattern.test(formData.phone)) {
      alert("Please enter a valid 10-digit Indian mobile number.");
      return;
    }

    // Validate PIN code
    const pincodePattern = /^[1-9][0-9]{5}$/;

    if (!pincodePattern.test(formData.pincode)) {
      alert("Please enter a valid 6-digit PIN code.");
      return;
    }

    // Validate agreement
    if (!formData.agreement) {
      alert("Please agree to the Terms & Conditions and Privacy Policy.");
      return;
    }

    // Order confirmation
    alert(
      "Thank you, " + formData.fullname.trim() +
      "!\n\nYour order has been placed successfully." +
      "\nPayment Method: " + formData.payment.toUpperCase() +
      "\nTotal Amount: " + formatPrice(total)
    );

    // Clear cart after successful order
    localStorage.removeItem("nexoraCart");

    // Update Navbar cart count
    window.dispatchEvent(new Event("cartUpdated"));

    // Redirect to homepage
    navigate("/");
  };


  return (
    <>

      <Box
        sx={{
          backgroundColor: "#FAF7F2",
          minHeight: "700px",
          py: { xs: 4, md: 7 },
          px: { xs: 2, md: 5 }
        }}
      >

        <Container maxWidth="xl">

          {/* PAGE HEADING */}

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
              Checkout
            </Typography>

            <Typography
              sx={{
                color: "#6B6175",
                fontSize: "15px"
              }}
            >
              Complete your details to place your order.
            </Typography>

          </Box>


          {/* CHECKOUT LAYOUT */}

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                lg: "2fr 1fr"
              },
              gap: 4,
              maxWidth: "1200px",
              mx: "auto",
              alignItems: "start"
            }}
          >

            {/* CUSTOMER DETAILS */}

            <Paper
              elevation={0}
              sx={{
                p: {
                  xs: 2.5,
                  md: 4
                },
                borderRadius: 3,
                backgroundColor: "#FFFFFF",
                boxShadow: "0 3px 12px rgba(36,27,47,0.06)"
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
                Delivery Information
              </Typography>


              {/* CHECKOUT FORM */}

              <Box
                component="form"
                onSubmit={handleSubmit}
              >

                {/* FULL NAME */}

                <TextField
                  fullWidth
                  label="Full Name"
                  name="fullname"
                  value={formData.fullname}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  required
                  margin="normal"
                  sx={fieldStyle}
                />


                {/* EMAIL */}

                <TextField
                  fullWidth
                  label="Email Address"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email address"
                  required
                  margin="normal"
                  sx={fieldStyle}
                />


                {/* PHONE */}

                <TextField
                  fullWidth
                  label="Phone Number"
                  name="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Enter your phone number"
                  required
                  margin="normal"
                  inputProps={{ maxLength: 10 }}
                  sx={fieldStyle}
                />


                {/* DELIVERY ADDRESS */}

                <TextField
                  fullWidth
                  label="Delivery Address"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  placeholder="Enter your complete address"
                  required
                  multiline
                  rows={4}
                  margin="normal"
                  sx={fieldStyle}
                />


                {/* CITY AND STATE */}

                <Box
                  sx={{
                    display: "grid",
                    gridTemplateColumns: {
                      xs: "1fr",
                      sm: "1fr 1fr"
                    },
                    gap: 2,
                    mt: 1
                  }}
                >

                  <TextField
                    fullWidth
                    label="City"
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    placeholder="Enter city"
                    required
                    sx={fieldStyle}
                  />

                  <TextField
                    fullWidth
                    label="State"
                    name="state"
                    value={formData.state}
                    onChange={handleChange}
                    placeholder="Enter state"
                    required
                    sx={fieldStyle}
                  />

                </Box>


                {/* PIN CODE */}

                <TextField
                  fullWidth
                  label="PIN Code"
                  name="pincode"
                  value={formData.pincode}
                  onChange={handleChange}
                  placeholder="Enter PIN code"
                  required
                  margin="normal"
                  inputProps={{ maxLength: 6 }}
                  sx={fieldStyle}
                />


                {/* PAYMENT METHOD */}

                <Typography
                  variant="h5"
                  sx={{
                    color: "#241B2F",
                    fontWeight: 600,
                    mt: 4,
                    mb: 2
                  }}
                >
                  Payment Method
                </Typography>


                <FormControl fullWidth>

                  <RadioGroup
                    name="payment"
                    value={formData.payment}
                    onChange={handleChange}
                  >

                    {[
                      { value: "upi", label: "UPI Payment" },
                      { value: "card", label: "Credit / Debit Card" },
                      { value: "cod", label: "Cash on Delivery" }
                    ].map((option) => (

                      <Paper
                        key={option.value}
                        elevation={0}
                        sx={{
                          mb: 1.5,
                          border: "1px solid #E8E1EC",
                          borderRadius: 2,
                          backgroundColor:
                            formData.payment === option.value
                              ? "#F5ECFF"
                              : "#FAF7F2",
                          transition: "0.3s",

                          "&:hover": {
                            borderColor: "#A66BE0",
                            transform: "translateX(4px)"
                          }
                        }}
                      >

                        <FormControlLabel
                          value={option.value}
                          control={
                            <Radio
                              sx={{
                                color: "#8650B5",
                                "&.Mui-checked": {
                                  color: "#8650B5"
                                }
                              }}
                            />
                          }
                          label={option.label}
                          sx={{
                            width: "100%",
                            m: 0,
                            px: 1,
                            py: 0.5,
                            color: "#6B6175",
                            fontSize: 14
                          }}
                        />

                      </Paper>

                    ))}

                  </RadioGroup>

                </FormControl>


                {/* TERMS AND CONDITIONS */}

                <Box
                  display="flex"
                  alignItems="flex-start"
                  gap={1}
                  mt={3}
                  mb={3}
                >

                  <Checkbox
                    name="agreement"
                    checked={formData.agreement}
                    onChange={handleChange}
                    sx={{
                      p: 0,
                      mt: 0.3,
                      color: "#8650B5",
                      "&.Mui-checked": {
                        color: "#8650B5"
                      }
                    }}
                  />

                  <Typography
                    sx={{
                      color: "#6B6175",
                      fontSize: 12,
                      lineHeight: 1.8
                    }}
                  >
                    I agree to the{" "}

                    <RouterLink
                      to="/terms"
                      style={{
                        color: "#8650B5",
                        fontWeight: 600
                      }}
                    >
                      Terms & Conditions
                    </RouterLink>

                    {" "}and{" "}

                    <RouterLink
                      to="/privacy"
                      style={{
                        color: "#8650B5",
                        fontWeight: 600
                      }}
                    >
                      Privacy Policy
                    </RouterLink>.

                  </Typography>

                </Box>


                {/* PLACE ORDER BUTTON */}

                <Button
                  type="submit"
                  fullWidth
                  variant="contained"
                  sx={{
                    backgroundColor: "#241B2F",
                    color: "#FFFFFF",
                    py: 1.8,
                    borderRadius: 1.5,
                    fontSize: 15,
                    fontWeight: 600,
                    textTransform: "none",
                    transition: "0.3s",

                    "&:hover": {
                      backgroundColor: "#A66BE0",
                      transform: "translateY(-3px)",
                      boxShadow: "0 9px 22px rgba(166,107,224,0.25)"
                    }
                  }}
                >
                  Place Order
                </Button>

              </Box>

            </Paper>


            {/* ORDER SUMMARY */}

            <Paper
              elevation={0}
              sx={{
                p: {
                  xs: 2.5,
                  md: 4
                },
                borderRadius: 3,
                backgroundColor: "#FFFFFF",
                height: "fit-content",
                boxShadow: "0 3px 12px rgba(36,27,47,0.06)"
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


              {/* PRODUCT SUBTOTAL */}

              <Box
                display="flex"
                justifyContent="space-between"
                alignItems="center"
                mb={2.5}
              >

                <Typography
                  sx={{
                    color: "#6B6175",
                    fontSize: 13
                  }}
                >
                  Product Subtotal
                </Typography>

                <Typography
                  sx={{
                    color: "#241B2F",
                    fontSize: 14,
                    fontWeight: 500
                  }}
                >
                  {formatPrice(subtotal)}
                </Typography>

              </Box>


              {/* DELIVERY CHARGES */}

              <Box
                display="flex"
                justifyContent="space-between"
                alignItems="center"
                mb={2.5}
              >

                <Typography
                  sx={{
                    color: "#6B6175",
                    fontSize: 13
                  }}
                >
                  Delivery Charges
                </Typography>

                <Typography
                  sx={{
                    color: "#241B2F",
                    fontSize: 14,
                    fontWeight: 500
                  }}
                >
                  {formatPrice(delivery)}
                </Typography>

              </Box>


              {/* DISCOUNT */}

              <Box
                display="flex"
                justifyContent="space-between"
                alignItems="center"
                mb={2.5}
              >

                <Typography
                  sx={{
                    color: "#6B6175",
                    fontSize: 13
                  }}
                >
                  Discount
                </Typography>

                <Typography
                  sx={{
                    color: "#241B2F",
                    fontSize: 14,
                    fontWeight: 500
                  }}
                >
                  {formatPrice(discount)}
                </Typography>

              </Box>


              <Divider
                sx={{
                  borderColor: "#D8B4FE",
                  borderWidth: 1,
                  mt: 2,
                  mb: 2.5
                }}
              />


              {/* TOTAL AMOUNT */}

              <Box
                display="flex"
                justifyContent="space-between"
                alignItems="center"
                gap={1}
              >

                <Typography
                  sx={{
                    color: "#241B2F",
                    fontSize: 16,
                    fontWeight: 700
                  }}
                >
                  Total Amount
                </Typography>

                <Typography
                  sx={{
                    color: "#241B2F",
                    fontSize: 18,
                    fontWeight: 700
                  }}
                >
                  {formatPrice(total)}
                </Typography>

              </Box>


              {/* SUMMARY NOTE */}

              <Typography
                sx={{
                  color: "#6B6175",
                  fontSize: 12,
                  lineHeight: 1.8,
                  mt: 3
                }}
              >
                Your order details and final amount will be confirmed before payment.
              </Typography>


              {/* BACK TO CART */}

              <Button
                component={RouterLink}
                to="/cart"
                fullWidth
                sx={{
                  mt: 3,
                  backgroundColor: "#D8B4FE",
                  color: "#241B2F",
                  py: 1.5,
                  borderRadius: 1,
                  fontSize: 14,
                  fontWeight: 600,
                  textTransform: "none",

                  "&:hover": {
                    backgroundColor: "#241B2F",
                    color: "#FFFFFF",
                    transform: "translateY(-3px)"
                  }
                }}
              >
                Back to Cart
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


// Common TextField styling

const fieldStyle = {
  "& .MuiInputLabel-root": {
    color: "#241B2F",
    fontFamily: "Poppins, sans-serif"
  },

  "& .MuiOutlinedInput-root": {
    backgroundColor: "#FAF7F2",
    borderRadius: "7px",
    fontFamily: "Poppins, sans-serif",
    fontSize: "13px",

    "& fieldset": {
      borderColor: "#D9D2DF"
    },

    "&:hover fieldset": {
      borderColor: "#A66BE0"
    },

    "&.Mui-focused fieldset": {
      borderColor: "#A66BE0"
    }
  }
};

export default CheckoutPage;
