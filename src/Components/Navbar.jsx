
import * as React from "react";

import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import Menu from "@mui/material/Menu";
import MenuIcon from "@mui/icons-material/Menu";
import Container from "@mui/material/Container";
import Button from "@mui/material/Button";
import MenuItem from "@mui/material/MenuItem";
import Badge from "@mui/material/Badge";

import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";

const pages = [
  { name: "HOME", path: "/" },
  { name: "PRODUCTS", path: "/products" },
  { name: "ABOUT US", path: "/about" },
  { name: "CONTACT", path: "/contact" },
];

function Navbar() {
  const [anchorElNav, setAnchorElNav] = React.useState(null);
  const [cartCount, setCartCount] = React.useState(0);

  // LOGIN STATUS
  const [isLoggedIn, setIsLoggedIn] = React.useState(
    sessionStorage.getItem("nexoraLoggedIn") === "true"
  );

  // GET CART COUNT
  const updateCartCount = () => {
    const cart =
      JSON.parse(localStorage.getItem("nexoraCart")) || [];

    const totalItems = cart.reduce((total, item) => {
      return total + Number(item.quantity || 0);
    }, 0);

    setCartCount(totalItems);
  };

  // UPDATE CART AND LOGIN STATUS
  React.useEffect(() => {
    updateCartCount();

    const updateLoginStatus = () => {
      setIsLoggedIn(
        sessionStorage.getItem("nexoraLoggedIn") === "true"
      );
    };

    window.addEventListener("cartUpdated", updateCartCount);
    window.addEventListener("storage", updateCartCount);
    window.addEventListener("authUpdated", updateLoginStatus);

    return () => {
      window.removeEventListener("cartUpdated", updateCartCount);
      window.removeEventListener("storage", updateCartCount);
      window.removeEventListener("authUpdated", updateLoginStatus);
    };
  }, []);

  const handleOpenNavMenu = (event) => {
    setAnchorElNav(event.currentTarget);
  };

  const handleCloseNavMenu = () => {
    setAnchorElNav(null);
  };

  // LOGOUT FUNCTION
  const handleLogout = () => {
    sessionStorage.removeItem("nexoraLoggedIn");
    sessionStorage.removeItem("nexoraUserName");

    localStorage.removeItem("nexoraLoggedInUser");

    setIsLoggedIn(false);
    handleCloseNavMenu();

    window.dispatchEvent(new Event("authUpdated"));

    alert("You have successfully logged out!");

    window.location.href = "/";
  };

  return (
    <AppBar
      position="static"
      sx={{
        backgroundColor: "#241B2F",
        boxShadow: "none",
        padding: "5px 0",
      }}
    >
      <Container maxWidth="xl">
        <Toolbar disableGutters>

          {/* LOGO */}

          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              flexGrow: 1,
              gap: 1,
            }}
          >
            <Box
              sx={{
                backgroundColor: "#D8B4FE",
                color: "#241B2F",
                width: 40,
                height: 40,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: "5px",
                fontSize: "25px",
                fontWeight: 700,
              }}
            >
              N
            </Box>

            <Typography
              variant="h5"
              sx={{
                color: "#FFFFFF",
                fontWeight: 600,
                fontFamily: "Poppins, sans-serif",
              }}
            >
              NEXORA
            </Typography>
          </Box>

          {/* MOBILE MENU */}

          <Box
            sx={{
              display: { xs: "flex", md: "none" },
            }}
          >
            <IconButton
              size="large"
              color="inherit"
              onClick={handleOpenNavMenu}
            >
              <MenuIcon />
            </IconButton>

            <Menu
              anchorEl={anchorElNav}
              open={Boolean(anchorElNav)}
              onClose={handleCloseNavMenu}
              anchorOrigin={{
                vertical: "bottom",
                horizontal: "right",
              }}
              transformOrigin={{
                vertical: "top",
                horizontal: "right",
              }}
            >
              {pages.map((page) => (
                <MenuItem
                  key={page.name}
                  component="a"
                  href={page.path}
                  onClick={handleCloseNavMenu}
                >
                  {page.name}
                </MenuItem>
              ))}

              {/* LOGIN / LOGOUT */}

              {!isLoggedIn ? (
                <MenuItem
                  component="a"
                  href="/login"
                  onClick={handleCloseNavMenu}
                >
                  LOGIN
                </MenuItem>
              ) : (
                <MenuItem onClick={handleLogout}>
                  LOGOUT
                </MenuItem>
              )}

              {/* CART */}

              <MenuItem
                component="a"
                href="/cart"
                onClick={handleCloseNavMenu}
              >
                <Badge badgeContent={cartCount} sx={badgeStyle}>
                  <ShoppingCartOutlinedIcon />
                </Badge>

                <Box sx={{ ml: 2 }}>CART</Box>
              </MenuItem>
            </Menu>
          </Box>

          {/* DESKTOP NAVIGATION */}

          <Box
            sx={{
              display: { xs: "none", md: "flex" },
              alignItems: "center",
              gap: 3,
            }}
          >
            {pages.map((page) => (
              <Button
                key={page.name}
                component="a"
                href={page.path}
                sx={navButtonStyle}
              >
                {page.name}
              </Button>
            ))}

            {/* LOGIN / LOGOUT */}

            {!isLoggedIn ? (
              <Button
                component="a"
                href="/login"
                sx={navButtonStyle}
              >
                LOGIN
              </Button>
            ) : (
              <Button
                onClick={handleLogout}
                sx={navButtonStyle}
              >
                LOGOUT
              </Button>
            )}

            {/* CART */}

            <Button
              component="a"
              href="/cart"
              startIcon={
                <Badge badgeContent={cartCount} sx={badgeStyle}>
                  <ShoppingCartOutlinedIcon />
                </Badge>
              }
              sx={navButtonStyle}
            >
              CART
            </Button>
          </Box>

        </Toolbar>
      </Container>
    </AppBar>
  );
}

// COMMON STYLES

const badgeStyle = {
  "& .MuiBadge-badge": {
    backgroundColor: "#D8B4FE",
    color: "#241B2F",
    fontWeight: 600,
  },
};

const navButtonStyle = {
  color: "#FFFFFF",
  fontSize: "12px",
  fontWeight: 600,
  fontFamily: "Poppins, sans-serif",

  "&:hover": {
    color: "#D8B4FE",
  },
};

export default Navbar;



