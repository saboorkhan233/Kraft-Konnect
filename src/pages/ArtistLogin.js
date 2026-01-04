import React, { useState } from "react";
import {
  Container,
  Box,
  TextField,
  Button,
  Typography,
  Snackbar,
  Alert as MuiAlert,
  InputAdornment,
  IconButton,
} from "@mui/material";

import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

import {
  Login as LoginIcon,
  Visibility,
  VisibilityOff,
} from "@mui/icons-material";

import { auth, db } from "../config/firebase"; // v8 compat
import firebase from "firebase/compat/app";     // for serverTimestamp()

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const HERO_IMAGE = "https://images.pexels.com/photos/22823/pexels-photo.jpg";

const ArtistLogin = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [role, setRole] = useState("artist"); // 'artist' or 'user'
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    confirmPassword: "",
    name: "",
    phone: "",
    workshopName: "",
  });

  const [errors, setErrors] = useState({});
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState({
    open: false,
    severity: "success",
    message: "",
  });

  const { login } = useAuth();
  const navigate = useNavigate();

  // -----------------------------
  // Input Change Handler
  // -----------------------------
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrors((prev) => ({ ...prev, [e.target.name]: "" }));
    setError("");
  };

  // -----------------------------
  // Validation
  // -----------------------------
  const validateForm = () => {
    const e = {};

    if (!emailRegex.test(formData.email))
      e.email = "Enter a valid email address.";

    if (!formData.password) e.password = "Password is required.";

    if (!isLogin) {
      if (!formData.name.trim()) e.name = "Full name is required.";

      if (formData.confirmPassword !== formData.password)
        e.confirmPassword = "Passwords do not match.";

      if (formData.phone && !/^[0-9+\-\s]{7,15}$/.test(formData.phone))
        e.phone = "Enter a valid phone number.";

      if (role === 'artist' && !formData.workshopName.trim()) {
        e.workshopName = "Workshop name is required for artists.";
      }
    }

    setErrors(e);
    return Object.keys(e).length === 0;
  };

  // -----------------------------
  // Submit (Login/Register)
  // -----------------------------
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    try {
      setLoading(true);

      let firebaseUser;
      let userData;

      // -----------------------------
      // LOGIN
      // -----------------------------
      if (isLogin) {
        const loginRes = await auth.signInWithEmailAndPassword(
          formData.email,
          formData.password
        );

        firebaseUser = loginRes.user;

        // Try to fetch as Artist first
        const artistDoc = await db.collection("artists").doc(firebaseUser.uid).get();

        if (artistDoc.exists) {
          userData = { ...artistDoc.data(), role: 'artist' };
        } else {
          // Try fetch as User
          const userDoc = await db.collection("users").doc(firebaseUser.uid).get();
          if (userDoc.exists) {
            userData = { ...userDoc.data(), role: 'user' };
          } else {
            // Fallback / legacy support
            userData = {
              name: "User",
              role: "user"
            };
          }
        }

        login({ uid: firebaseUser.uid, ...userData });

        setToast({
          open: true,
          severity: "success",
          message: `Welcome back, ${userData.name}.`,
        });

      }

      // -----------------------------
      // REGISTER
      // -----------------------------
      else {
        const signupRes = await auth.createUserWithEmailAndPassword(
          formData.email,
          formData.password
        );

        firebaseUser = signupRes.user;

        const collectionName = role === 'artist' ? 'artists' : 'users';

        userData = {
          uid: firebaseUser.uid,
          email: formData.email,
          name: formData.name,
          phone: formData.phone || "N/A",
          role: role,
          createdAt: firebase.firestore.FieldValue.serverTimestamp(),
        };

        if (role === 'artist') {
          userData.workshopName = formData.workshopName || "My Workshop";
        }

        await db.collection(collectionName).doc(firebaseUser.uid).set(userData);

        // Call Backend to register user with role
        try {
          const token = await firebaseUser.getIdToken(true);
          await api.post('/api/auth/register', {
            role: role,
            name: formData.name,
            phone: formData.phone,
            workshopName: role === 'artist' ? formData.workshopName : undefined
          }, {
            headers: { Authorization: `Bearer ${token}` }
          });
        } catch (backendErr) {
          console.error("Backend registration failed:", backendErr);
        }

        login(userData);

        setToast({
          open: true,
          severity: "success",
          message: `Account created successfully. Welcome, ${userData.name}.`,
        });
      }

      // Redirect after toast
      setTimeout(() => navigate("/"), 1200);

    } catch (err) {
      console.error(err);
      setError(err.message || "Authentication failed.");
    } finally {
      setLoading(false);
    }
  };

  // -----------------------------
  // Render
  // -----------------------------
  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundImage: `linear-gradient(rgba(10,15,25,0.75), rgba(10,15,25,0.85)), url("${HERO_IMAGE}")`,
        backgroundSize: "cover",
      }}
    >
      <Container maxWidth="sm">
        <Box sx={{ p: 5, background: "rgba(0,0,0,0.5)", borderRadius: 3 }}>
          <Typography variant="h4" color="white" textAlign="center">
            Kraft Konnect
          </Typography>

          <Typography color="white" textAlign="center" sx={{ mb: 3 }}>
            {isLogin ? "Sign In" : "Create Account"} <LoginIcon />
          </Typography>

          {/* Switch Login/Register */}
          <Box sx={{ display: "flex", justifyContent: "center", mb: 3, gap: 2 }}>
            <Button
              variant={isLogin ? "contained" : "outlined"}
              onClick={() => setIsLogin(true)}
              sx={{ borderColor: 'white', color: isLogin ? 'black' : 'white', bgcolor: isLogin ? 'white' : 'transparent', '&:hover': { bgcolor: isLogin ? '#f0f0f0' : 'rgba(255,255,255,0.1)' } }}
            >
              Login
            </Button>
            <Button
              variant={!isLogin ? "contained" : "outlined"}
              onClick={() => setIsLogin(false)}
              sx={{ borderColor: 'white', color: !isLogin ? 'black' : 'white', bgcolor: !isLogin ? 'white' : 'transparent', '&:hover': { bgcolor: !isLogin ? '#f0f0f0' : 'rgba(255,255,255,0.1)' } }}
            >
              Register
            </Button>
          </Box>

          {/* Role Selection (Only for Register) */}
          {!isLogin && (
            <Box sx={{ display: "flex", justifyContent: "center", mb: 3, gap: 2 }}>
              <Button
                onClick={() => setRole('artist')}
                variant={role === 'artist' ? "contained" : "outlined"}
                color="secondary"
                sx={{ width: '120px' }}
              >
                Artist
              </Button>
              <Button
                onClick={() => setRole('user')}
                variant={role === 'user' ? "contained" : "outlined"}
                color="secondary"
                sx={{ width: '120px' }}
              >
                Customer
              </Button>
            </Box>
          )}

          <Box component="form" onSubmit={handleSubmit}>
            {/* Register Fields */}
            {!isLogin && (
              <>
                <TextField
                  fullWidth
                  label="Full Name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  error={!!errors.name}
                  helperText={errors.name}
                  sx={{ mb: 2, bgcolor: 'rgba(255,255,255,0.9)', borderRadius: 1 }}
                  variant="filled"
                />

                {role === 'artist' && (
                  <TextField
                    fullWidth
                    label="Workshop Name"
                    name="workshopName"
                    value={formData.workshopName}
                    onChange={handleChange}
                    error={!!errors.workshopName}
                    helperText={errors.workshopName}
                    sx={{ mb: 2, bgcolor: 'rgba(255,255,255,0.9)', borderRadius: 1 }}
                    variant="filled"
                  />
                )}

                <TextField
                  fullWidth
                  label="Phone Number"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  error={!!errors.phone}
                  helperText={errors.phone}
                  sx={{ mb: 2, bgcolor: 'rgba(255,255,255,0.9)', borderRadius: 1 }}
                  variant="filled"
                />
              </>
            )}

            {/* Email */}
            <TextField
              fullWidth
              label="Email Address"
              name="email"
              value={formData.email}
              onChange={handleChange}
              error={!!errors.email}
              helperText={errors.email}
              sx={{ mb: 2, bgcolor: 'rgba(255,255,255,0.9)', borderRadius: 1 }}
              variant="filled"
            />

            {/* Password */}
            <TextField
              fullWidth
              type={showPassword ? "text" : "password"}
              label="Password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              error={!!errors.password}
              helperText={errors.password}
              sx={{ mb: 2, bgcolor: 'rgba(255,255,255,0.9)', borderRadius: 1 }}
              variant="filled"
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      onClick={() => setShowPassword(!showPassword)}
                      edge="end"
                    >
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />

            {/* Confirm Password */}
            {!isLogin && (
              <TextField
                fullWidth
                type="password"
                label="Confirm Password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                error={!!errors.confirmPassword}
                helperText={errors.confirmPassword}
                sx={{ mb: 2, bgcolor: 'rgba(255,255,255,0.9)', borderRadius: 1 }}
                variant="filled"
              />
            )}

            {/* Error */}
            {error && (
              <MuiAlert severity="error" sx={{ mb: 2 }}>
                {error}
              </MuiAlert>
            )}

            {/* Submit Button */}
            <Button fullWidth type="submit" variant="contained" disabled={loading} size="large">
              {isLogin ? "Login" : "Register"}
            </Button>
          </Box>
        </Box>
      </Container>

      {/* Toast */}
      <Snackbar
        open={toast.open}
        autoHideDuration={3500}
        onClose={() => setToast({ ...toast, open: false })}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
      >
        <MuiAlert
          elevation={6}
          variant="filled"
          severity={toast.severity}
          sx={{ fontSize: "1rem", px: 3 }}
        >
          {toast.message}
        </MuiAlert>
      </Snackbar>
    </Box>
  );
};


export default ArtistLogin;
