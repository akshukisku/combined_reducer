import React from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  Menu,
  MenuItem,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
} from "@mui/material";
import { ChevronDown, Menu as MenuIcon } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();

  const navItems = [
    { id: 1, path: "/login", label: "Login" },
    { id: 2, path: "/register", label: "Register" },
  ];

  const [anchorEl, setAnchorEl] = React.useState(null);
  const [mobileOpen, setMobileOpen] = React.useState(false);

  const handleOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  return (
    <>
      <AppBar
        position="static"
        sx={{
          boxShadow: "none",
          px: 2,
        }}
      >
        <Toolbar sx={{ display: "flex", alignItems: "center" }}>
          
          {/* LEFT - Logo */}
          <Box sx={{ flex: 1 }}>
            <Typography variant="h6" sx={{ fontWeight: "bold",cursor:"pointer" }}
            onClick={() => navigate("/")}>
              V7
            </Typography>
          </Box>

          {/* CENTER - Menu */}
          <Box
            sx={{
              flex: 2,
              display: { xs: "none", md: "flex" },
              justifyContent: "center",
              gap: 3,
            }}
          >
            <Button
              onClick={handleOpen}
              sx={{ color: "#fff", textTransform: "none" }}
              endIcon={<ChevronDown size={16} />}
            >
              Product
            </Button>

            <Menu
              anchorEl={anchorEl}
              open={Boolean(anchorEl)}
              onClose={handleClose}
            >
              <MenuItem onClick={handleClose}>Feature 1</MenuItem>
              <MenuItem onClick={handleClose}>Feature 2</MenuItem>
            </Menu>

            <Button sx={{ color: "#fff", textTransform: "none" }}>
              Solutions
            </Button>

            <Button sx={{ color: "#fff", textTransform: "none" }}>
              Resources
            </Button>

            <Button sx={{ color: "#fff", textTransform: "none" }}>
              Company
            </Button>
          </Box>

          {/* RIGHT - Auth Buttons / Mobile */}
          <Box
            sx={{
              flex: 1,
              display: "flex",
              justifyContent: "flex-end",
              alignItems: "center",
              gap: 2,
            }}
          >
            {/* Desktop Auth */}
            <Box sx={{ display: { xs: "none", md: "flex" }, gap: 2 }}>
              {navItems.map((item) => (
                <Button
                  key={item.id}
                  sx={{ color: "#fff", textTransform: "none" }}
                  onClick={() => navigate(item.path)}
                >
                  {item.label}
                </Button>
              ))}
            </Box>

            {/* Mobile Menu Icon */}
            <IconButton
              sx={{ display: { xs: "block", md: "none" }, color: "#fff" }}
              onClick={handleDrawerToggle}
            >
              <MenuIcon />
            </IconButton>
          </Box>
        </Toolbar>
      </AppBar>

      {/* MOBILE DRAWER */}
      <Drawer anchor="right" open={mobileOpen} onClose={handleDrawerToggle}>
        <Box sx={{ width: 250 }}>
          <List>
            
            {/* Product */}
            <ListItem disablePadding>
              <ListItemButton onClick={handleOpen}>
                <ListItemText primary="Product" />
              </ListItemButton>
            </ListItem>

            <ListItem disablePadding>
              <ListItemButton>
                <ListItemText primary="Solutions" />
              </ListItemButton>
            </ListItem>

            <ListItem disablePadding>
              <ListItemButton>
                <ListItemText primary="Resources" />
              </ListItemButton>
            </ListItem>

            <ListItem disablePadding>
              <ListItemButton>
                <ListItemText primary="Company" />
              </ListItemButton>
            </ListItem>

            {navItems.map((item) => (
              <ListItem disablePadding key={item.id}>
                <ListItemButton onClick={() => navigate(item.path)}>
                  <ListItemText primary={item.label} />
                </ListItemButton>
              </ListItem>
            ))}
          </List>
        </Box>
      </Drawer>
    </>
  );
};

export default Navbar;