import React from 'react';
import {
    Container,
    Typography,
    Box,
    IconButton,
} from '@mui/material';
import { Heart, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const ProductCard = ({ product }) => (
    <Box sx={{ position: 'relative', height: '100%' }}>
        {/* Product Image Container */}
        <Box
            sx={{
                position: 'relative',
                height: { xs: 350, md: 420 },
                borderRadius: '24px',
                overflow: 'hidden',
                mb: 2.5,
                bgcolor: '#F5F5F7',
                '&:hover img': { transform: 'scale(1.05)' }
            }}
        >
            <Box
                component="img"
                src={product.image}
                alt={product.name}
                sx={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transition: 'transform 0.6s cubic-bezier(0.165, 0.84, 0.44, 1)'
                }}
            />
            <IconButton
                sx={{
                    position: 'absolute',
                    top: 16,
                    right: 16,
                    bgcolor: 'white',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                    '&:hover': { bgcolor: '#F3F4F6' }
                }}
                size="small"
            >
                <Heart size={18} color="#1A1A1A" />
            </IconButton>
        </Box>

        {/* Product Info */}
        <Box sx={{ px: 1 }}>
            <Typography
                variant="overline"
                sx={{
                    color: '#D4A373',
                    fontWeight: 700,
                    letterSpacing: '0.1em',
                    fontSize: '0.7rem'
                }}
            >
                {product.category}
            </Typography>
            <Typography
                variant="h6"
                sx={{
                    fontWeight: 600,
                    mb: 0.5,
                    color: '#1A1A1A',
                    fontFamily: '"Inter", sans-serif',
                    fontSize: '1.1rem'
                }}
            >
                {product.name}
            </Typography>
            <Typography
                variant="subtitle1"
                sx={{
                    color: '#1A1A1A',
                    fontWeight: 700,
                    fontSize: '1rem'
                }}
            >
                {product.price}
            </Typography>
        </Box>
    </Box>
);

const TrendingNow = () => {
    const products = [
        {
            id: 1,
            name: 'Oak Finish Pot',
            category: 'POTTERY',
            price: '$45.00',
            image: 'https://images.unsplash.com/photo-1595196155184-116852731455?auto=format&fit=crop&q=80&w=600',
        },
        {
            id: 2,
            name: 'Special Edition Mug',
            category: 'POTTERY',
            price: '$28.00',
            image: 'https://images.unsplash.com/photo-1574633844412-f79a9ef27fb6?auto=format&fit=crop&q=80&w=600',
        },
        {
            id: 3,
            name: 'Handwoven Scarf',
            category: 'TEXTILES',
            price: '$65.00',
            image: 'https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?auto=format&fit=crop&q=80&w=600',
        },
        {
            id: 4,
            name: 'Classic Leather Tote',
            category: 'LEATHER',
            price: '$120.00',
            image: 'https://images.unsplash.com/photo-1547949003-9792a18a2601?auto=format&fit=crop&q=80&w=600',
        },
    ];

    return (
        <Box sx={{ bgcolor: 'white', py: { xs: 8, md: 12 } }}>
            <Container maxWidth="xl">
                {/* Header Section - Matched to Categories behavior */}
                <Box sx={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'baseline',
                    mb: 6,
                    pb: 2,
                    borderBottom: '1px solid rgba(0,0,0,0.08)'
                }}>
                    <Box>
                        <Typography
                            variant="overline"
                            sx={{
                                letterSpacing: '0.12em',
                                fontWeight: 700,
                                color: '#D4A373',
                                display: 'block',
                                mb: 0.5,
                                fontSize: '0.75rem'
                            }}
                        >
                            TOP PICKS
                        </Typography>
                        <Typography
                            variant="h2"
                            sx={{
                                fontFamily: '"Playfair Display", serif',
                                fontWeight: 700,
                                fontSize: { xs: '2.2rem', md: '2.8rem' },
                                color: '#1A1A1A'
                            }}
                        >
                            Trending Now
                        </Typography>
                    </Box>
                    <Typography
                        component={Link}
                        to="/marketplace"
                        sx={{
                            color: '#555',
                            textDecoration: 'none',
                            fontWeight: 600,
                            display: 'flex',
                            alignItems: 'center',
                            gap: 1,
                            fontSize: '0.95rem',
                            transition: 'all 0.2s',
                            '&:hover': { color: '#D4A373', gap: 1.5 }
                        }}
                    >
                        View Marketplace <ArrowRight size={18} />
                    </Typography>
                </Box>

                {/* 4-Column Grid Layout - Forced into one line with identical widths */}
                <Box
                    sx={{
                        display: 'grid',
                        gridTemplateColumns: {
                            xs: 'repeat(2, 1fr)',
                            md: 'repeat(4, 1fr)'
                        },
                        gap: { xs: 3, md: 4 },
                        width: '100%'
                    }}
                >
                    {products.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </Box>
            </Container>
        </Box>
    );
};

export default TrendingNow;
