// src/pages/ArtistProfile.js
import React, { useState, useEffect } from 'react';
import {
  Container,
  Paper,
  Grid,
  TextField,
  Button,
  Typography,
  Box,
  Avatar,
  Card,
  CardContent,
  Divider,
  Alert,
  Snackbar,
  Chip,
  IconButton,
} from '@mui/material';
import { PhotoCamera, Save, Add, Facebook } from '@mui/icons-material';
import { useAuth } from '../context/AuthContext';
import { auth } from '../config/firebase';
import firebase from 'firebase/compat/app';

const ArtistProfile = () => {
  const { currentUser } = useAuth();
  const [profile, setProfile] = useState({
    name: '',
    email: '',
    phone: '',
    workshopName: '',
    bio: '',
    experience: '',
    specialization: [],
    address: {
      street: '',
      city: '',
      state: '',
      pincode: '',
      country: 'Pakistan',
    },
    socialMedia: {
      instagram: '',
      facebook: '',
      website: '',
    },
  });

  const [newSpecialization, setNewSpecialization] = useState('');
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [profileImage, setProfileImage] = useState(null);

  // Initialize profile with current user data
  useEffect(() => {
    if (currentUser) {
      setProfile(prev => ({
        ...prev,
        name: currentUser.name || '',
        email: currentUser.email || '',
        phone: currentUser.phone || '',
        workshopName: currentUser.workshopName || '',
        bio: currentUser.bio || '',
        experience: currentUser.experience || '',
        specialization: currentUser.specialization || [],
        address: currentUser.address || prev.address,
        socialMedia: currentUser.socialMedia || prev.socialMedia,
      }));
      setProfileImage(currentUser.profileImage || null);
    }
  }, [currentUser]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    if (name.includes('.')) {
      const [parent, child] = name.split('.');
      setProfile(prev => ({
        ...prev,
        [parent]: {
          ...prev[parent],
          [child]: value
        }
      }));
    } else {
      setProfile(prev => ({
        ...prev,
        [name]: value
      }));
    }
  };

  const handleAddSpecialization = () => {
    if (newSpecialization.trim() && !profile.specialization.includes(newSpecialization.trim())) {
      setProfile(prev => ({
        ...prev,
        specialization: [...prev.specialization, newSpecialization.trim()]
      }));
      setNewSpecialization('');
    }
  };

  const handleRemoveSpecialization = (index) => {
    setProfile(prev => ({
      ...prev,
      specialization: prev.specialization.filter((_, i) => i !== index)
    }));
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setProfileImage(e.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleFacebookImport = async () => {
    try {
      const provider = new firebase.auth.FacebookAuthProvider();

      // Request explicit permissions from Facebook
      provider.addScope("public_profile");
      provider.addScope("email");
      provider.addScope("user_birthday");
      provider.addScope("user_location");
      provider.addScope("user_gender");
      provider.addScope("user_link"); // profile link

      const result = await auth.signInWithPopup(provider);
      const fbUser = result.user;
      const credential = result.credential;

      // Access token to call Graph API
      const accessToken = credential.accessToken;

      // Fetch extended profile details
      const graphResponse = await fetch(
        `https://graph.facebook.com/me?fields=id,name,email,link,about,birthday,gender,location{location},picture.type(large)&access_token=${accessToken}`
      );
      const fbData = await graphResponse.json();

      // Autofill artist profile
      setProfile(prev => ({
        ...prev,
        name: fbData.name || fbUser.displayName || prev.name,
        email: fbData.email || fbUser.email || prev.email,
        bio: fbData.about || prev.bio,
        socialMedia: {
          ...prev.socialMedia,
          facebook: fbData.link || `https://facebook.com/${fbData.id}` || prev.socialMedia.facebook
        },
        address: {
          ...prev.address,
          city: fbData?.location?.location?.city || prev.address.city,
          country: fbData?.location?.location?.country || prev.address.country
        }
      }));

      if (fbData?.picture?.data?.url) {
        setProfileImage(fbData.picture.data.url);
      } else if (fbUser.photoURL) {
        setProfileImage(fbUser.photoURL);
      }

      setSnackbar({
        open: true,
        message: "Profile imported from Facebook successfully.",
        severity: "success"
      });

    } catch (error) {
      console.error("Facebook import error:", error);

      setSnackbar({
        open: true,
        message: `Import failed: ${error.message}`,
        severity: "error"
      });
    }
  };


  const handleSaveProfile = async (e) => {
    e.preventDefault();

    try {
      // Simulate API call to save profile
      const updatedProfile = {
        ...profile,
        profileImage,
        lastUpdated: new Date().toISOString(),
      };

      // Save to localStorage (replace with actual API call)
      localStorage.setItem(`kraftProfile_${currentUser.id}`, JSON.stringify(updatedProfile));

      setSnackbar({
        open: true,
        message: 'Profile updated successfully!',
        severity: 'success'
      });
    } catch (error) {
      setSnackbar({
        open: true,
        message: 'Error updating profile. Please try again.',
        severity: 'error'
      });
    }
  };

  const handleCloseSnackbar = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography variant="h4" component="h1" gutterBottom>
        Artist Profile
      </Typography>
      <Typography variant="subtitle1" color="text.secondary" sx={{ mb: 4 }}>
        Manage your profile information and showcase your craft
      </Typography>

      <form onSubmit={handleSaveProfile}>
        <Grid container spacing={4}>
          {/* Left Column - Profile Image and Basic Info */}
          <Grid item xs={12} md={4}>
            <Paper sx={{ p: 3, textAlign: 'center' }}>
              <Box sx={{ position: 'relative', display: 'inline-block' }}>
                <Avatar
                  src={profileImage}
                  sx={{
                    width: 150,
                    height: 150,
                    mx: 'auto',
                    mb: 2,
                    border: '4px solid',
                    borderColor: 'primary.main',
                  }}
                >
                  {profile.name ? profile.name.charAt(0).toUpperCase() : 'A'}
                </Avatar>
                <input
                  accept="image/*"
                  style={{ display: 'none' }}
                  id="profile-image-upload"
                  type="file"
                  onChange={handleImageUpload}
                />
                <label htmlFor="profile-image-upload">
                  <IconButton
                    color="primary"
                    aria-label="upload picture"
                    component="span"
                    sx={{
                      position: 'absolute',
                      bottom: 10,
                      right: 10,
                      bgcolor: 'background.paper',
                      '&:hover': {
                        bgcolor: 'background.default',
                      },
                    }}
                  >
                    <PhotoCamera />
                  </IconButton>
                </label>
              </Box>

              <Typography variant="h6" gutterBottom>
                {profile.name || 'Artist Name'}
              </Typography>
              <Typography variant="body2" color="text.secondary" gutterBottom>
                {profile.workshopName || 'Workshop Name'}
              </Typography>

              <Box sx={{ mt: 3, textAlign: 'left' }}>
                <Typography variant="subtitle2" color="text.secondary">
                  Member since: {currentUser?.joinDate ? new Date(currentUser.joinDate).toLocaleDateString() : 'Recently joined'}
                </Typography>
                <Typography variant="subtitle2" color="text.secondary">
                  Specializations: {profile.specialization.length}
                </Typography>
              </Box>
            </Paper>

            {/* Social Media Links */}
            <Paper sx={{ p: 3, mt: 3 }}>
              <Typography variant="h6" gutterBottom>
                Social Media & Links
              </Typography>

              <Button
                fullWidth
                variant="contained"
                startIcon={<Facebook />}
                onClick={handleFacebookImport}
                sx={{
                  mb: 3,
                  bgcolor: '#1877F2', // Facebook Blue
                  color: 'white',
                  fontWeight: 'bold',
                  textTransform: 'none',
                  boxShadow: '0 2px 4px rgba(0,0,0,0.2)',
                  '&:hover': {
                    bgcolor: '#166fe5',
                    boxShadow: '0 4px 8px rgba(0,0,0,0.3)',
                  },
                  transition: 'all 0.2s ease-in-out'
                }}
              >
                Import Details from Facebook
              </Button>

              <TextField
                fullWidth
                label="Instagram"
                name="socialMedia.instagram"
                value={profile.socialMedia.instagram}
                onChange={handleInputChange}
                margin="normal"
                placeholder="@username"
              />
              <TextField
                fullWidth
                label="Facebook"
                name="socialMedia.facebook"
                value={profile.socialMedia.facebook}
                onChange={handleInputChange}
                margin="normal"
                placeholder="Profile URL"
              />
              <TextField
                fullWidth
                label="Website"
                name="socialMedia.website"
                value={profile.socialMedia.website}
                onChange={handleInputChange}
                margin="normal"
                placeholder="https://yourwebsite.com"
              />
            </Paper>
          </Grid>

          {/* Right Column - Detailed Information */}
          <Grid item xs={12} md={8}>
            <Paper sx={{ p: 3 }}>
              <Typography variant="h6" gutterBottom>
                Basic Information
              </Typography>

              <Grid container spacing={2}>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Full Name"
                    name="name"
                    value={profile.name}
                    onChange={handleInputChange}
                    margin="normal"
                    required
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Workshop Name"
                    name="workshopName"
                    value={profile.workshopName}
                    onChange={handleInputChange}
                    margin="normal"
                  />
                </Grid>
              </Grid>

              <Grid container spacing={2}>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Email"
                    name="email"
                    type="email"
                    value={profile.email}
                    onChange={handleInputChange}
                    margin="normal"
                    required
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Phone Number"
                    name="phone"
                    value={profile.phone}
                    onChange={handleInputChange}
                    margin="normal"
                  />
                </Grid>
              </Grid>

              <TextField
                fullWidth
                label="Bio"
                name="bio"
                value={profile.bio}
                onChange={handleInputChange}
                margin="normal"
                multiline
                rows={3}
                placeholder="Tell us about your journey as an artist, your inspiration, and your craft..."
              />

              <TextField
                fullWidth
                label="Years of Experience"
                name="experience"
                type="number"
                value={profile.experience}
                onChange={handleInputChange}
                margin="normal"
                InputProps={{ inputProps: { min: 0, max: 100 } }}
              />

              <Divider sx={{ my: 3 }} />

              <Typography variant="h6" gutterBottom>
                Craft Specializations
              </Typography>

              <Box sx={{ mb: 2 }}>
                {profile.specialization.map((spec, index) => (
                  <Chip
                    key={index}
                    label={spec}
                    onDelete={() => handleRemoveSpecialization(index)}
                    color="primary"
                    variant="outlined"
                    sx={{ m: 0.5 }}
                  />
                ))}
              </Box>

              <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
                <TextField
                  label="Add Specialization"
                  value={newSpecialization}
                  onChange={(e) => setNewSpecialization(e.target.value)}
                  size="small"
                  onKeyPress={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleAddSpecialization();
                    }
                  }}
                />
                <Button
                  startIcon={<Add />}
                  onClick={handleAddSpecialization}
                  variant="outlined"
                  sx={{
                    borderColor: 'primary.main',
                    color: 'primary.main',
                    '&:hover': {
                      borderColor: 'primary.dark',
                      bgcolor: 'primary.light',
                    }
                  }}
                >
                  Add
                </Button>
              </Box>

              <Divider sx={{ my: 3 }} />

              <Typography variant="h6" gutterBottom>
                Workshop Address
              </Typography>

              <TextField
                fullWidth
                label="Street Address"
                name="address.street"
                value={profile.address.street}
                onChange={handleInputChange}
                margin="normal"
              />

              <Grid container spacing={2}>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="City"
                    name="address.city"
                    value={profile.address.city}
                    onChange={handleInputChange}
                    margin="normal"
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="State"
                    name="address.state"
                    value={profile.address.state}
                    onChange={handleInputChange}
                    margin="normal"
                  />
                </Grid>
              </Grid>

              <Grid container spacing={2}>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Pincode"
                    name="address.pincode"
                    value={profile.address.pincode}
                    onChange={handleInputChange}
                    margin="normal"
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Country"
                    name="address.country"
                    value={profile.address.country}
                    onChange={handleInputChange}
                    margin="normal"
                  />
                </Grid>
              </Grid>

              <Box sx={{ mt: 4, display: 'flex', gap: 2, justifyContent: 'flex-end' }}>
                <Button
                  type="submit"
                  variant="contained"
                  startIcon={<Save />}
                  sx={{
                    bgcolor: 'primary.main',
                    px: 4,
                    '&:hover': {
                      bgcolor: 'primary.dark',
                    }
                  }}
                >
                  Save Profile
                </Button>
              </Box>
            </Paper>

            {/* Profile Statistics Card */}
            <Grid container spacing={3} sx={{ mt: 2 }}>
              <Grid item xs={12} sm={6} md={3}>
                <Card sx={{ textAlign: 'center', p: 2 }}>
                  <CardContent>
                    <Typography variant="h4" color="primary.main" gutterBottom>
                      12
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Products Listed
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <Card sx={{ textAlign: 'center', p: 2 }}>
                  <CardContent>
                    <Typography variant="h4" color="secondary.main" gutterBottom>
                      45
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Total Sales
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <Card sx={{ textAlign: 'center', p: 2 }}>
                  <CardContent>
                    <Typography variant="h4" color="success.main" gutterBottom>
                      4.8
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Average Rating
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <Card sx={{ textAlign: 'center', p: 2 }}>
                  <CardContent>
                    <Typography variant="h4" color="info.main" gutterBottom>
                      89%
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Customer Satisfaction
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>
          </Grid>
        </Grid>
      </form>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={handleCloseSnackbar}
      >
        <Alert onClose={handleCloseSnackbar} severity={snackbar.severity}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Container>
  );
};

export default ArtistProfile;