import React, { useState , useEffect} from "react";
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
import ListItemText from "@mui/material/ListItemText";
import Divider from "@mui/material/Divider";
import { Container, Menu, MenuItem } from "@mui/material";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import Logo from "../../assets/img/Logo.png";
import TranslateOutlinedIcon from "@mui/icons-material/TranslateOutlined";
import { Link, useLocation } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import LoginDialog from "../Dialogs/LoginDialog";
const Header = () => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [isLoginDialogopen, setLoginDialogopen] = useState(false);
  const location = useLocation();

  const [user, setUser] = useState(null);
  const [anchorEl, setAnchorEl] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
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

  // const menuItems = ['Home', 'Course Selector', 'Courses', 'Pricing', 'FAQ ', 'Contact US'];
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
    <>
      <Container>
        <AppBar
          position="static"
          sx={{
            backgroundColor: "#fff",
            padding: "1rem 0rem",
            boxShadow: "none",
          }}
        >
          <Toolbar disableGutters={true} sx={{ padding: 0 }}>
            {/* Logo */}
            <Typography
              variant="body1"
              sx={{
                lineHeight: 0,
                flexGrow: {
                  xs: 1,
                  sm: 1,
                  md: 0,
                },
              }}
            >
              <img src={Logo} alt="Logo" height="60px" />
            </Typography>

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
                      location.pathname === item.path ? "#F98149" : "#8A948C",
                    margin: { md: "0", lg: "0 8px" },
                    textTransform: "capitalize",
                    fontWeight: 500,
                    fontSize: "14px",
                  }}
                >
                  {item.label}
                </Button>
              ))}

              {!user ? (
                <>
                  {/* Login */}
                  <Button
                    sx={{
                      color: "#F98149",
                      margin: { md: "0", lg: "0 16px" },
                      textTransform: "capitalize",
                      fontSize: "14px",
                      border: "2px solid #F98149",
                      borderRadius: "8px",
                      padding: { md: "4px 10px", lg: "8px 30px" },
                    }}
                    component={Link}
                    to={"/login"}
                  >
                    Login
                  </Button>

                  {/* Sign Up */}
                  <Button
                    variant="contained"
                    sx={{
                      backgroundColor: "#F98149",
                      color: "#fff",
                      display: { xs: "none", md: "block" },
                      marginLeft: { lg: 2, md: 1 },
                      padding: { md: "4px 10px", lg: "8px 30px" },
                      borderRadius: "8px",
                      fontWeight: 500,
                      fontSize: "14px",
                      textTransform: "capitalize",
                    }}
                    component={Link}
                    to={"/signup"}
                  >
                    Sign Up
                  </Button>
                </>
              ) : (
                <>
                  {/* User Dropdown */}
                  <Button
                    sx={{
                      color: "#F98149",
                      textTransform: "capitalize",
                      fontSize: "14px",
                      border: "2px solid #F98149",
                      borderRadius: "8px",
                      padding: { md: "4px 10px", lg: "8px 20px" },
                    }}
                    onClick={handleMenuOpen}
                  >
                    {user.name ? user.name : user.email}
                  </Button>

                  <Menu
                    anchorEl={anchorEl}
                    open={Boolean(anchorEl)}
                    onClose={handleMenuClose}
                  >
                    {/* <MenuItem onClick={handleMenuClose}>Profile</MenuItem>
                    <MenuItem onClick={handleMenuClose}>Settings</MenuItem> */}
                    <MenuItem onClick={handleLogout}>Logout</MenuItem>
                  </Menu>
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

            {/* Drawer for mobile */}
            <Drawer anchor="left" open={drawerOpen} onClose={toggleDrawer(false)}>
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

                  {!user ? (
                    <>
                      <ListItem>
                        <Button
                          sx={{
                            color: "#F98149",
                            textTransform: "capitalize",
                            fontSize: "14px",
                            border: "2px solid #F98149",
                            borderRadius: "8px",
                            padding: "8px 30px",
                          }}
                          component={Link}
                          to={"/login"}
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
                            display: { md: "block" },
                            padding: "8px 30px",
                            borderRadius: "8px",
                            fontWeight: 500,
                            fontSize: "14px",
                            textTransform: "capitalize",
                          }}
                          component={Link}
                          to={"/signup"}
                        >
                          Sign Up
                        </Button>
                      </ListItem>
                    </>
                  ) : (
                    <ListItem>
                      <Button
                        sx={{
                          color: "#F98149",
                          textTransform: "capitalize",
                          fontSize: "14px",
                          border: "2px solid #F98149",
                          borderRadius: "8px",
                          padding: "8px 30px",
                        }}
                        onClick={handleMenuOpen}
                      >
                        {user.name ? user.name : user.email}
                      </Button>
                      <Menu
                        anchorEl={anchorEl}
                        open={Boolean(anchorEl)}
                        onClose={handleMenuClose}
                      >
                        <MenuItem onClick={handleMenuClose}>Profile</MenuItem>
                        <MenuItem onClick={handleMenuClose}>Settings</MenuItem>
                        <MenuItem onClick={handleLogout}>Logout</MenuItem>
                      </Menu>
                    </ListItem>
                  )}
                </List>
              </Box>
            </Drawer>
          </Toolbar>
        </AppBar>
      </Container>
    </>
  );
};

export default Header;
