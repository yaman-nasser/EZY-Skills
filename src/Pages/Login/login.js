import React, { useState } from "react";
import {
  Box,
  Container,
  Typography,
  TextField,
  Button,
  Checkbox,
  FormControlLabel,
  Divider,
  Card,
  CardContent,
  Grid,
} from "@mui/material";
import Header from "../../Components/Header/header";
import { Link, useLocation } from "react-router-dom";
import LoginBanner from "../../assets/img/loginBanner.png";
import GoogleIcon from "../../assets/img/Google.png";
import FaceBookIcon from "../../assets/img/FaceBook.png";
import AppleIcon from "../../assets/img/Apple.png";
import Footer from "../../Components/Footer/footer";
import LoginDialog from "../../Components/Dialogs/LoginDialog";
import { useNavigate } from "react-router-dom";
function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isLoginDialogOpen, setLoginDialogOpen] = useState(false);

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      setError("Please fill all fields");
      return;
    }
    if (!/\S+@\S+\.\S+/.test(email)) {
      setError("Invalid email format");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    setError("");
    setSuccess("");

    try {
      const res = await fetch("http://127.0.0.1:8000/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Login failed ❌");
        return;
      }

      setSuccess("✅ Login successful!");
      localStorage.setItem("user", JSON.stringify(data.user));
      navigate("/");
    } catch (err) {
      setError("Server error ❌");
    }
  };

  return (
    <>
      <Header />
      <Container sx={{ mt: 6, mb: 4 }}>
        <Grid container spacing={4} justifyContent="center" alignItems="center">
          {/* الفورم */}
          <Grid item xs={12} md={6} data-aos="fade-up" data-aos-delay="100">
            <Card
              sx={{
                maxWidth: 500,
                width: "100%",
                borderRadius: "43px",
                boxShadow: 5,
                mx: "auto",
              }}
            >
              <CardContent sx={{ p: 4 }}>
                {/* العنوان */}
                <Typography
                  variant="h4"
                  align="center"
                  sx={{ fontWeight: "bold", mb: 3 }}
                >
                  <Box component="span" sx={{ color: "#0d3b66" }}>
                    Log
                  </Box>
                  <Box component="span" sx={{ color: "#f97316" }}>
                    In
                  </Box>
                </Typography>

                {error && (
                  <Typography color="error" align="center" sx={{ mb: 2 }}>
                    {error}
                  </Typography>
                )}
                {success && (
                  <Typography
                    color="success.main"
                    align="center"
                    sx={{ mb: 2 }}
                  >
                    {success}
                  </Typography>
                )}

                {/* الفورم */}
                <Box component="form" onSubmit={handleLogin}>
                  <TextField
                    fullWidth
                    label="Email Address"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    sx={{ mb: 2 }}
                  />
                  <TextField
                    fullWidth
                    label="Password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    sx={{ mb: 2 }}
                  />

                  <FormControlLabel
                    control={<Checkbox color="primary" />}
                    label="Remember Me"
                    sx={{ mb: 2 }}
                  />

                  <Button
                    type="submit"
                    fullWidth
                    variant="contained"
                    sx={{
                      backgroundColor: "#0d3b66",
                      "&:hover": { backgroundColor: "#083b6e" },
                      borderRadius: 2,
                      py: 1.2,
                      fontWeight: "bold",
                      textTransform: "none",
                    }}
                  >
                    Log In
                  </Button>
                </Box>

                {/* رابط التسجيل */}
                <Typography align="center" sx={{ mt: 2, fontSize: "0.9rem" }}>
                  Don’t have an account?{" "}
                  <Box
                    component="a"
                    href="#"
                    sx={{ color: "#f97316", fontWeight: 500 }}
                    component={Link}
                    to={"/singup"}
                  >
                    Create one
                  </Box>
                </Typography>

                {/* or */}
                <Divider sx={{ my: 3 }}>or</Divider>

                {/* أزرار السوشال */}
                <Box
                  sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}
                >
                  <Button
                    variant="outlined"
                    fullWidth
                    startIcon={
                      <img
                        src={GoogleIcon}
                        alt="Google"
                        style={{ width: 20, height: 20 }}
                      />
                    }
                    sx={{
                      backgroundColor: "white",
                      borderRadius: 2,
                      py: 1,
                      textTransform: "none",
                    }}
                  >
                    Google
                  </Button>

                  <Button
                    fullWidth
                    startIcon={
                      <img
                        src={FaceBookIcon}
                        alt="Facebook"
                        style={{ width: 20, height: 20 }}
                      />
                    }
                    sx={{
                      backgroundColor: "#1877f2",
                      color: "white",
                      borderRadius: 2,
                      py: 1,
                      textTransform: "none",
                      "&:hover": { backgroundColor: "#145db2" },
                    }}
                  >
                    Facebook
                  </Button>

                  <Button
                    fullWidth
                    startIcon={
                      <img
                        src={AppleIcon}
                        alt="Apple"
                        style={{ width: 20, height: 20 }}
                      />
                    }
                    sx={{
                      backgroundColor: "black",
                      color: "white",
                      borderRadius: 2,
                      py: 1,
                      textTransform: "none",
                      "&:hover": { backgroundColor: "#333" },
                    }}
                  >
                    Apple
                  </Button>
                </Box>

                {/* Terms */}
                <Typography
                  align="center"
                  sx={{ mt: 3, fontSize: "0.75rem", color: "#666" }}
                >
                  By continuing, you agree to the{" "}
                  <Box component="a" href="#" sx={{ color: "#f97316" }}>
                    Terms of Service
                  </Box>{" "}
                  and{" "}
                  <Box component="a" href="#" sx={{ color: "#f97316" }}>
                    Privacy Policy
                  </Box>
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          {/* صورة البانر */}
          <Grid
            item
            xs={12}
            md={6}
            sx={{ textAlign: "center" }}
            data-aos="fade-up"
            data-aos-delay="100"
          >
            <Box
              component="img"
              src={LoginBanner}
              alt="Login Banner"
              sx={{ width: "100%", maxWidth: 600 }}
            />
          </Grid>
        </Grid>
      </Container>

      <Footer />
      {isLoginDialogOpen && (
        <LoginDialog
          open={isLoginDialogOpen}
          setOpen={() => setLoginDialogOpen(false)}
        />
      )}
    </>
  );
}

export default Login;
