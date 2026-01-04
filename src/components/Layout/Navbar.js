import React, { useState } from 'react'; // Added useState
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Container,
  Box,
  IconButton,
  Avatar,
} from '@mui/material';
import { Link, useNavigate } from 'react-router-dom';
import { Menu as MenuIcon, User as UserIcon, LogOut } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import ContactDialog from '../ContactDialog'; // Import new component

const Navbar = () => {
  const { isAuthenticated, logout, currentUser } = useAuth();
  const navigate = useNavigate();
  const [contactOpen, setContactOpen] = useState(false); // State for contact dialog

  return (
    <AppBar
      position="sticky"
      sx={{
        bgcolor: 'white',
        color: 'text.primary',
        boxShadow: 'none',
        borderBottom: '1px solid #F3F4F6',
        py: 0.5
      }}
    >
      <Container maxWidth="xl">
        <Toolbar disableGutters sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, alignItems: 'center' }}>

          {/* Logo Section - Left */}
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              textDecoration: 'none',
              mb: { xs: 4, md: 0 },
              mr: { md: 'auto' },
              gap: 1
            }}
            component={Link}
            to="/"
          >
            <Box sx={{ width: 12, height: 12, borderRadius: '50%', bgcolor: '#D4A373' }} />
            <Typography
              variant="h5"
              sx={{
                fontWeight: 800,
                fontFamily: '"Playfair Display", serif',
                fontSize: { xs: '1.2rem', md: '1.4rem' },
                color: '#1A1A1A'
              }}
            >
              KraftKonnect.
            </Typography>
          </Box>

          {/* Navigation Links - Center */}
          <Box
            component="nav"
            sx={{
              display: { xs: 'none', md: 'flex' },
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'center',
              mx: 'auto'
            }}
          >
            <Button
              component={Link}
              to="/marketplace"
              sx={{
                mx: 2.5,
                color: '#4B5563',
                fontWeight: 500,
                '&:hover': { color: '#1A1A1A' }
              }}
            >
              Marketplace
            </Button>
            <Button
              component={Link}
              to="/artists"
              sx={{
                mx: 2.5,
                color: '#4B5563',
                fontWeight: 500,
                '&:hover': { color: '#1A1A1A' }
              }}
            >
              Artists
            </Button>
            <Button
              component={Link}
              to="/products"
              sx={{
                mx: 2.5,
                color: '#4B5563',
                fontWeight: 500,
                '&:hover': { color: '#1A1A1A' }
              }}
            >
              Collections
            </Button>
            <Button
              onClick={() => setContactOpen(true)}
              sx={{
                mx: 2.5,
                color: '#4B5563',
                fontWeight: 500,
                '&:hover': { color: '#1A1A1A' }
              }}
            >
              Contact With US
            </Button>
            <ContactDialog open={contactOpen} onClose={() => setContactOpen(false)} />
          </Box>

          {/* Action Button - Right */}
          <Box sx={{ ml: { md: 'auto' }, mt: { xs: 4, md: 0 }, display: 'flex', alignItems: 'center', gap: 2 }}>
            {isAuthenticated ? (
              <>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                  <Avatar
                    sx={{
                      width: 32,
                      height: 32,
                      bgcolor: '#D4A373',
                      fontSize: '0.9rem',
                      fontWeight: 700
                    }}
                  >
                    {currentUser?.name?.charAt(0).toUpperCase() || <UserIcon size={18} />}
                  </Avatar>
                  <Typography
                    sx={{
                      fontWeight: 600,
                      color: '#1A1A1A',
                      display: { xs: 'none', sm: 'block' }
                    }}
                  >
                    {currentUser?.name || 'User'}
                  </Typography>
                </Box>
                <Button
                  onClick={() => logout()}
                  sx={{
                    bgcolor: 'rgba(239, 68, 68, 0.08)',
                    color: '#EF4444',
                    '&:hover': {
                      bgcolor: 'rgba(239, 68, 68, 0.15)',
                      color: '#DC2626'
                    },
                    borderRadius: '6px',
                    px: 3,
                    py: 1,
                    display: 'inline-flex',
                    alignItems: 'center',
                    fontWeight: 600,
                    border: '1px solid rgba(239, 68, 68, 0.2)'
                  }}
                >
                  Logout
                  <LogOut size={16} style={{ marginLeft: 8 }} />
                </Button>
              </>
            ) : (
              <Button
                component={Link}
                to="/artist/login"
                sx={{
                  bgcolor: '#F3F4F6',
                  color: '#374151',
                  '&:hover': { bgcolor: '#E5E7EB' },
                  borderRadius: '6px',
                  px: 3,
                  py: 1,
                  display: 'inline-flex',
                  alignItems: 'center',
                  fontWeight: 600
                }}
              >
                Sign In
                <svg
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                  style={{ width: 16, height: 16, marginLeft: 8 }}
                >
                  <path d="M5 12h14M12 5l7 7-7 7"></path>
                </svg>
              </Button>
            )}
          </Box>

          {/* Mobile Menu Icon */}
          <IconButton sx={{ display: { xs: 'flex', md: 'none' }, ml: 'auto' }}>
            <MenuIcon size={24} />
          </IconButton>
        </Toolbar>
      </Container>
    </AppBar>
  );
};

export default Navbar;