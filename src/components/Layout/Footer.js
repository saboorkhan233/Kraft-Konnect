import React from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  Link,
  IconButton,
  Stack,
  TextField,
  Button,
} from '@mui/material';
import { Facebook, Instagram, Twitter, Youtube, Send } from 'lucide-react';

const Footer = () => {
  return (
    <Box
      component="footer"
      sx={{
        bgcolor: '#000000ff', // Lighter, clean background like the WhyShop section
        color: '#ffffffff',
        pt: { xs: 8, md: 10 },
        pb: 6,
        borderTop: '1px solid #E5E7EB', // Subtle separator
      }}
    >
      <Container maxWidth="xl">
        <Grid container spacing={{ xs: 4, md: 8 }}>
          {/* Brand Column */}
          <Grid item xs={12} md={3}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 3 }}>
              <Box sx={{ width: 10, height: 10, borderRadius: '50%', bgcolor: '#D4A373' }} />
              <Typography
                variant="h5"
                sx={{
                  fontWeight: 800,
                  fontFamily: '"Playfair Display", serif',
                  color: '#ffffffff'
                }}
              >
                KraftKonnect.
              </Typography>
            </Box>
            <Typography
              variant="body2"
              sx={{
                color: '#a8a5a5ff',
                mb: 4,
                lineHeight: 1.8,
                maxWidth: 280
              }}
            >
              Building a bridge between conscious consumers and talented local makers. Commerce with a conscience.
            </Typography>
            <Stack direction="row" spacing={1.5}>
              {[Instagram, Facebook, Twitter, Youtube].map((Icon, idx) => (
                <IconButton
                  key={idx}
                  sx={{
                    color: '#666',
                    bgcolor: 'white',
                    border: '1px solid #E5E7EB',
                    '&:hover': { bgcolor: '#d49d65ff', color: 'white', borderColor: '#D4A373' }
                  }}
                  size="small"
                >
                  <Icon size={16} />
                </IconButton>
              ))}
            </Stack>
          </Grid>

          {/* Shop Column */}
          <Grid item xs={6} sm={4} md={2}>
            <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 3, color: '#ffffffff', letterSpacing: '0.05em' }}>
              RESOURCES
            </Typography>
            <Stack spacing={1.5}>
              {['Marketplace', 'Artists', 'Collections', 'Our Story'].map((item) => (
                <Link
                  key={item}
                  href="#"
                  sx={{
                    color: '#a8a5a5ff',
                    textDecoration: 'none',
                    fontSize: '0.95rem',
                    '&:hover': { color: '#D4A373' }
                  }}
                >
                  {item}
                </Link>
              ))}
            </Stack>
          </Grid>

          {/* Support Column */}
          <Grid item xs={6} sm={4} md={2}>
            <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 3, color: '#ffffffff', letterSpacing: '0.05em' }}>
              SUPPORT
            </Typography>
            <Stack spacing={1.5}>
              {['Contact Us', 'Shipping Policy', 'Returns', 'Privacy'].map((item) => (
                <Link
                  key={item}
                  href="#"
                  sx={{
                    color: '#a8a5a5ff',
                    textDecoration: 'none',
                    fontSize: '0.95rem',
                    '&:hover': { color: '#D4A373' }
                  }}
                >
                  {item}
                </Link>
              ))}
            </Stack>
          </Grid>

          {/* Subscribe Column */}
          <Grid item xs={12} sm={4} md={5}>
            <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 3, color: '#ffffffff', letterSpacing: '0.05em' }}>
              SUBSCRIBE
            </Typography>
            <Typography
              variant="body2"
              sx={{
                color: '#a8a5a5ff',
                mb: 3,
                maxWidth: 400,
                lineHeight: 1.6
              }}
            >
              Get updates on new collections and artisan stories. No spam, just craft.
            </Typography>
            <Box sx={{ display: 'flex', gap: 1, maxWidth: 450 }}>
              <TextField
                placeholder="Email Address"
                variant="outlined"
                size="small"
                fullWidth
                sx={{
                  '& .MuiOutlinedInput-root': {
                    bgcolor: 'white',
                    borderRadius: '8px',
                    '& fieldset': { borderColor: '#E5E7EB' },
                    '&:hover fieldset': { borderColor: '#D4A373' },
                  }
                }}
              />
              <Button
                variant="contained"
                disableElevation
                sx={{
                  bgcolor: '#d2975bff',
                  '&:hover': { bgcolor: '#bc8351ff' },
                  borderRadius: '8px',
                  px: 3,
                  whiteSpace: 'nowrap'
                }}
              >
                Subscribe
              </Button>
            </Box>
            <Typography variant="caption" sx={{ color: '#a8a5a5ff', mt: 2, display: 'block' }}>
              By subscribing, you agree to our Privacy Policy.
            </Typography>
          </Grid>
        </Grid>

        <Box
          sx={{
            mt: 8,
            pt: 4,
            borderTop: '1px solid #E5E7EB',
            display: 'flex',
            flexDirection: { xs: 'column', md: 'row' },
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 2
          }}
        >
          <Typography variant="body2" sx={{ color: '#a8a5a5ff' }}>
            © 2026 KraftKonnect. All rights reserved.
          </Typography>
          <Typography variant="body2" sx={{ color: '#a8a5a5ff', display: 'flex', alignItems: 'center', gap: 1 }}>
            Made with ❤️ for Artisans
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default Footer;
