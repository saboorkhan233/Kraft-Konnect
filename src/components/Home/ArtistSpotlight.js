import React from 'react';
import {
    Container,
    Typography,
    Box,
    Button,
    Stack,
} from '@mui/material';
import { Link } from 'react-router-dom';
import { Quote } from 'lucide-react';
import elenaImage from '../../assets/elena.png';

const ArtistSpotlight = () => {
    return (
        <Box sx={{ py: { xs: 8, md: 15 } }}> {/* Removed bgcolor from here */}
            <Container maxWidth="xl">
                <Box
                    sx={{
                        display: 'flex',
                        flexDirection: { xs: 'column', md: 'row' },
                        alignItems: 'stretch',
                        borderRadius: { xs: '32px', md: '48px' },
                        // Shadow increased for more depth
                        boxShadow: '0 30px 60px -15px rgba(0, 0, 0, 0.25)',
                        overflow: 'hidden',
                        bgcolor: '#F2EDE7'
                    }}
                >
                    {/* Image Column */}
                    <Box
                        sx={{
                            flex: { xs: '1 1 100%', md: '0 0 45%' },
                            minHeight: { xs: 350 },
                            order: { xs: 1, md: 0 }
                        }}
                    >
                        <Box
                            component="img"
                            src={elenaImage}
                            alt="Elena at her weaver studio"
                            sx={{
                                width: '100%',
                                height: '100%',
                                objectFit: 'cover',
                                display: 'block'
                            }}
                        />
                    </Box>
                    {/* Content Column */}
                    <Box
                        sx={{
                            flex: { xs: '1 1 100%', md: '0 0 55%' },
                            p: { xs: 5, md: 8, lg: 12 },
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'center',
                            position: 'relative',
                            order: { xs: 2, md: 1 }
                        }}
                    >
                        {/* Decorative Quote Icon */}
                        <Quote
                            size={120}
                            color="#E6E0D8"
                            style={{
                                position: 'absolute',
                                top: '10%',
                                right: '10%',
                                opacity: 0.5,
                                zIndex: 0
                            }}
                        />
                        <Box sx={{ position: 'relative', zIndex: 1 }}>
                            {/* Badge */}
                            <Box sx={{ mb: 4 }}>
                                <Box
                                    sx={{
                                        bgcolor: 'white',
                                        px: 3,
                                        py: 1,
                                        borderRadius: '100px',
                                        display: 'inline-block',
                                        boxShadow: '0 4px 10px rgba(0,0,0,0.03)'
                                    }}
                                >
                                    <Typography
                                        sx={{
                                            fontSize: '0.75rem',
                                            fontWeight: 700,
                                            letterSpacing: '0.12em',
                                            color: '#D4A373',
                                        }}
                                    >
                                        MAKER OF THE MONTH
                                    </Typography>
                                </Box>
                            </Box>
                            {/* Title */}
                            <Box sx={{ mb: 4 }}>
                                <Typography
                                    variant="h2"
                                    sx={{
                                        fontFamily: '"Playfair Display", serif',
                                        fontWeight: 700,
                                        lineHeight: 1.1,
                                        color: '#1A1A1A',
                                        fontSize: { xs: '2.8rem', md: '3.8rem', lg: '4.8rem' },
                                    }}
                                >
                                    Elena&apos;s
                                </Typography>
                                <Typography
                                    variant="h2"
                                    sx={{
                                        fontFamily: '"Playfair Display", serif',
                                        fontWeight: 400,
                                        fontStyle: 'italic',
                                        lineHeight: 1.1,
                                        color: '#555',
                                        fontSize: { xs: '2.8rem', md: '3.8rem', lg: '4.8rem' },
                                    }}
                                >
                                    Weaver Studio
                                </Typography>
                            </Box>
                            {/* Quote Section */}
                            <Box
                                sx={{
                                    borderLeft: '4px solid #D4A373',
                                    pl: 4,
                                    mb: 6,
                                    maxWidth: 600,
                                }}
                            >
                                <Typography
                                    sx={{
                                        color: '#555',
                                        fontSize: { xs: '1.1rem', md: '1.3rem' },
                                        lineHeight: 1.6,
                                        fontStyle: 'italic',
                                    }}
                                >
                                    &ldquo;For me, weaving isn&apos;t just about creating fabric. It&apos;s about
                                    restoring tradition, one thread at a time. Every piece tells a
                                    story of the landscape where I grew up.&rdquo;
                                </Typography>
                            </Box>
                            {/* Action Buttons */}
                            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2.5}>
                                <Button
                                    component={Link}
                                    to="/artist-profile"
                                    variant="contained"
                                    disableElevation
                                    sx={{
                                        bgcolor: '#1A1A1A',
                                        color: 'white',
                                        px: 6,
                                        py: 2,
                                        borderRadius: '100px',
                                        textTransform: 'none',
                                        fontWeight: 600,
                                        fontSize: '1rem',
                                        '&:hover': {
                                            bgcolor: '#333',
                                            transform: 'translateY(-2px)'
                                        },
                                        transition: 'all 0.3s ease'
                                    }}
                                >
                                    Read Her Story
                                </Button>
                                <Button
                                    component={Link}
                                    to="/marketplace"
                                    variant="outlined"
                                    sx={{
                                        borderColor: 'rgba(26, 26, 26, 0.2)',
                                        color: '#1A1A1A',
                                        borderWidth: '1.5px',
                                        px: 6,
                                        py: 2,
                                        borderRadius: '100px',
                                        textTransform: 'none',
                                        fontWeight: 600,
                                        fontSize: '1rem',
                                        '&:hover': {
                                            borderColor: '#1A1A1A',
                                            bgcolor: 'rgba(26, 26, 26, 0.05)',
                                            transform: 'translateY(-2px)'
                                        },
                                        transition: 'all 0.3s ease'
                                    }}
                                >
                                    Shop Collection
                                </Button>
                            </Stack>
                        </Box>
                    </Box>
                </Box>
            </Container>
        </Box>
    );
};

export default ArtistSpotlight;

