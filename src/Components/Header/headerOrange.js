import React, { useState, useEffect } from "react";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import IconButton from "@mui/material/IconButton";
import Button from "@mui/material/Button";
import MenuIcon from "@mui/icons-material/Menu";
import Drawer from "@mui/material/Drawer";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import { Container, Menu, MenuItem } from "@mui/material";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import Logo from "../../assets/img/Logo.png";
import { Link, useLocation, useNavigate } from "react-router-dom";

const HeaderOrange = () => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);
  const [user, setUser] = useState(null);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    // جلب بيانات المستخدم من localStorage
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const handleMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
    handleMenuClose();
    navigate("/login");
  };

  const menuItems = [
    { label: "Home", path: "/" },
    { label: "Course Selector", path: "/courseselector" },
    { label: "Courses", path: "/courses" },
    { label: "About Us", path: "/about" },
    { label: "FAQ", path: "/faq" },
    { label: "Contact US", path: "/contactus" },
  ];

  const toggleDrawer = (open) => (event) => {
    if (
      event.type === "keydown" &&
      (event.key === "Tab" || event.key === "Shift")
    ) {
      return;
    }
    setDrawerOpen(open);
  };

  return (
    <Box sx={{ backgroundColor: "#F98149" }}>
      <Container>
        <AppBar
          position="static"
          sx={{
            padding: "1rem 0rem",
            backgroundColor: "#F98149",
            boxShadow: "none",
          }}
        >
          <Toolbar disableGutters={true} sx={{ padding: 0 }}>
            {/* Logo */}
            <Typography
              variant="body1"
              sx={{
                lineHeight: 0,
                flexGrow: { xs: 1, sm: 1, md: 0 },
              }}
            >
              <img src={Logo} alt="Logo" height="60px" />
            </Typography>

            {/* Desktop Menu */}
            <Box
              sx={{
                display: { xs: "none", md: "flex" },
                alignItems: "center",
                ml: "auto",
              }}
            >
              {menuItems.map((item, index) => (
                <Button
                  component={Link}
                  to={item.path}
                  key={index}
                  sx={{
                    color:
                      location.pathname === item.path ? "#003F7D" : "#FFFFFF",
                    margin: { md: "0", lg: "0 8px" },
                    textTransform: "capitalize",
                    fontWeight: 500,
                    fontSize: "14px",
                  }}
                >
                  {item.label}
                </Button>
              ))}

              {user ? (
                <>
                  <Button
                    onClick={handleMenuOpen}
                    sx={{
                      color: "#FFFFFF",
                      margin: { md: "0", lg: "0 16px" },
                      textTransform: "capitalize",
                      fontSize: "14px",
                      border: "2px solid #FFFFFF",
                      borderRadius: "8px",
                      padding: { md: "4px 10px", lg: "8px 30px" },
                    }}
                  >
                    {user.name ? user.name : user.email}
                    <ArrowDropDownIcon />
                  </Button>
                  <Menu
                    anchorEl={anchorEl}
                    open={Boolean(anchorEl)}
                    onClose={handleMenuClose}
                  >
                    {/* <MenuItem onClick={handleMenuClose}>Profile</MenuItem> */}
                    <MenuItem onClick={handleLogout}>Logout</MenuItem>
                  </Menu>
                </>
              ) : (
                <>
                  <Button
                    component={Link}
                    to="/login"
                    sx={{
                      color: "#FFFFFF",
                      margin: { md: "0", lg: "0 16px" },
                      textTransform: "capitalize",
                      fontSize: "14px",
                      border: "2px solid #FFFFFF",
                      borderRadius: "8px",
                      padding: { md: "4px 10px", lg: "8px 30px" },
                    }}
                  >
                    Login
                  </Button>
                  <Button
                    variant="contained"
                    sx={{
                      backgroundColor: "#FFFFFF",
                      color: "#2E343D",
                      display: { xs: "none", md: "block" },
                      marginLeft: { lg: 2, md: 1 },
                      padding: { md: "4px 10px", lg: "8px 30px" },
                      borderRadius: "8px",
                      fontWeight: 500,
                      fontSize: "14px",
                      textTransform: "capitalize",
                    }}
                    component={Link}
                    to="/signup"
                  >
                    Sign Up
                  </Button>
                </>
              )}
            </Box>

            {/* Hamburger Menu */}
            <IconButton
              edge="end"
              aria-label="menu"
              onClick={toggleDrawer(true)}
              sx={{ display: { xs: "flex", md: "none" }, marginLeft: "auto" }}
            >
              <MenuIcon />
            </IconButton>

            {/* Drawer */}
            <Drawer
              anchor="left"
              open={drawerOpen}
              onClose={toggleDrawer(false)}
            >
              <Box
                sx={{
                  width: 250,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  height: "100%",
                }}
                role="presentation"
                onClick={toggleDrawer(false)}
                onKeyDown={toggleDrawer(false)}
              >
                <List>
                  {menuItems.map((item, index) => (
                    <Button
                      component={Link}
                      to={item.path}
                      key={index}
                      sx={{
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "flex-start",
                        color:
                          location.pathname === item.path
                            ? "#F98149"
                            : "#8A948C",
                        margin: "8px 16px",
                        textTransform: "capitalize",
                        fontWeight: 500,
                        fontSize: "18px",
                      }}
                    >
                      {item.label}
                    </Button>
                  ))}

                  {user ? (
                    <>
                      <ListItem>
                        <Button sx={{ color: "#F98149" }}>
                          {user.name ? user.name : user.email}
                        </Button>
                      </ListItem>
                      <ListItem>
                        <Button onClick={handleLogout}>Logout</Button>
                      </ListItem>
                    </>
                  ) : (
                    <>
                      <ListItem>
                        <Button
                          component={Link}
                          to="/login"
                          sx={{
                            color: "#F98149",
                            border: "2px solid #F98149",
                            borderRadius: "8px",
                            padding: "8px 30px",
                          }}
                        >
                          Login
                        </Button>
                      </ListItem>
                      <ListItem>
                        <Button
                          variant="contained"
                          sx={{
                            backgroundColor: "#F98149",
                            color: "#fff",
                            padding: "8px 30px",
                            borderRadius: "8px",
                          }}
                          component={Link}
                          to="/signup"
                        >
                          Sign Up
                        </Button>
                      </ListItem>
                    </>
                  )}
                </List>
              </Box>
            </Drawer>
          </Toolbar>
        </AppBar>
      </Container>
    </Box>
  );
};

export default HeaderOrange;
