import React from 'react';
import {
    Container,
    Typography,
    Button,
    Box,
    Stack,
    alpha,
} from '@mui/material';
import { Link } from 'react-router-dom';
import heroBg from '../../assets/hero_bg.png';

const HeroSection = () => {
    return (
        <Box
            sx={{
                position: 'relative',
                minHeight: { xs: '80vh', md: '85vh' },
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                py: { xs: 8, md: 12 },
            }}
        >
            {/* Background Layer - Using a more robust implementation */}
            <Box
                sx={{
                    position: 'absolute',
                    top: { xs: 0, md: 20 },
                    left: { xs: 0, md: 20 },
                    right: { xs: 0, md: 20 },
                    bottom: { xs: 0, md: 20 },
                    borderRadius: { xs: 0, md: '48px' },
                    overflow: 'hidden',
                    zIndex: 0, // Changed from -1 to 0 to ensure visibility
                    boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
                    bgcolor: '#1A1A1A', // Fallback color
                }}
            >
                <Box
                    component="img"
                    src={heroBg?.default || heroBg}
                    alt="Hero Background"
                    sx={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        display: 'block',
                        opacity: 0.8, // Slight transparency to show fallback color if loading
                    }}
                    onLoad={() => console.log('Hero image loaded successfully')}
                    onError={(e) => {
                        console.error('Hero image failed to load', e);
                        // Fallback to a reliable public URL if local load fails
                        e.target.src = 'https://images.unsplash.com/photo-1459749411177-042180ce673c?auto=format&fit=crop&q=80&w=2000';
                    }}
                />
                {/* Overlay for text readability */}
                <Box
                    sx={{
                        position: 'absolute',
                        top: 0, left: 0, right: 0, bottom: 0,
                        background: 'linear-gradient(to right, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.3) 100%)',
                        zIndex: 1
                    }}
                />
            </Box>

            <Container maxWidth="xl" sx={{ position: 'relative', zIndex: 2 }}>
                <Box sx={{ maxWidth: '800px', mx: 'auto', textAlign: 'left', color: 'white', px: { xs: 2, md: 8 } }}>
                    {/* Badge */}
                    <Box
                        sx={{
                            display: 'inline-block',
                            px: 2.5,
                            py: 0.8,
                            borderRadius: '100px',
                            bgcolor: 'rgba(26, 26, 26, 0.6)',
                            backdropFilter: 'blur(10px)',
                            border: '1px solid rgba(255, 255, 255, 0.1)',
                            mb: 4
                        }}
                    >
                        <Typography
                            variant="overline"
                            sx={{
                                letterSpacing: '0.15em',
                                fontWeight: 600,
                                color: '#D4A373',
                                fontSize: '0.75rem',
                                display: 'block',
                                lineHeight: 1
                            }}
                        >
                            CURATED MARKETPLACE
                        </Typography>
                    </Box>

                    {/* Main Title */}
                    <Typography
                        variant="h1"
                        sx={{
                            fontSize: { xs: '3.5rem', sm: '4.5rem', md: '5.5rem' },
                            fontWeight: 400,
                            lineHeight: 1.1,
                            mb: 3,
                            fontFamily: '"Playfair Display", serif',
                            color: 'white'
                        }}
                    >
                        Authentic. <br />
                        Handcrafted. <br />
                        <Box component="span" sx={{ color: '#D4A373', fontStyle: 'italic' }}>Yours.</Box>
                    </Typography>

                    {/* Subtext */}
                    <Typography
                        variant="body1"
                        sx={{
                            mb: 6,
                            fontSize: { xs: '1.1rem', md: '1.25rem' },
                            fontWeight: 300,
                            lineHeight: 1.6,
                            opacity: 0.9,
                            maxWidth: '550px',
                            color: alpha('#FFFFFF', 0.9)
                        }}
                    >
                        Discover unique treasures directly from local artisans. Every item tells a story of craftsmanship, tradition, and passion.
                    </Typography>

                    {/* Call to Action Buttons */}
                    <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
                        <Button
                            component={Link}
                            to="/marketplace"
                            variant="contained"
                            sx={{
                                bgcolor: 'white',
                                color: '#1A1A1A',
                                '&:hover': { bgcolor: '#F3F4F6', transform: 'translateY(-2px)' },
                                py: 2,
                                px: 5,
                                borderRadius: '100px',
                                textTransform: 'none',
                                fontWeight: 700,
                                fontSize: '1rem',
                                transition: 'all 0.3s ease'
                            }}
                        >
                            Shop Collection
                        </Button>
                        <Button
                            component={Link}
                            to="/artist-login"
                            variant="outlined"
                            sx={{
                                borderColor: 'rgba(255,255,255,0.2)',
                                color: 'white',
                                bgcolor: 'rgba(255,255,255,0.1)',
                                backdropFilter: 'blur(10px)',
                                '&:hover': {
                                    borderColor: 'white',
                                    bgcolor: 'rgba(255,255,255,0.2)',
                                    transform: 'translateY(-2px)'
                                },
                                py: 2,
                                px: 5,
                                borderRadius: '100px',
                                textTransform: 'none',
                                fontWeight: 600,
                                fontSize: '1rem',
                                transition: 'all 0.3s ease'
                            }}
                        >
                            Join as Artisan
                        </Button>
                    </Stack>
                </Box>
            </Container>
        </Box>
    );
};

export default HeroSection;
