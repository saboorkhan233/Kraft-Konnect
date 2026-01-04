import React from 'react';
import {
    Container,
    Typography,
    Box,
    Grid,
} from '@mui/material';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import catPottery from '../../assets/category_pottery.jpg';
import catTextiles from '../../assets/category_textiles.jpg';

const CategoryCard = ({ name, subtext, image, path }) => (
    <Box
        component={Link}
        to={path}
        sx={{
            position: 'relative',
            display: 'block',
            height: { xs: 400, md: 450, lg: 480 },
            borderRadius: '24px', // Slightly adjusted for that "squircle" feel
            overflow: 'hidden',
            textDecoration: 'none',
            '&:hover img': {
                transform: 'scale(1.03)',
            },
            '&:hover .overlay': {
                bgcolor: 'rgba(0,0,0,0.3)',
            }
        }}
    >
        <Box
            component="img"
            src={image}
            alt={name}
            sx={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                transition: 'transform 0.6s cubic-bezier(0.165, 0.84, 0.44, 1)',
            }}
        />
        <Box
            className="overlay"
            sx={{
                position: 'absolute',
                top: 0, left: 0, right: 0, bottom: 0,
                background: 'linear-gradient(to top, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.2) 30%, transparent 60%)',
                transition: 'background-color 0.4s ease',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'flex-end',
                p: { xs: 3.5, md: 4 },
                textAlign: 'left'
            }}
        >
            <Typography
                variant="h4"
                sx={{
                    color: 'white',
                    fontWeight: 400,
                    fontFamily: '"Playfair Display", serif',
                    fontStyle: 'italic',
                    mb: 0.5,
                    fontSize: { xs: '1.8rem', md: '2.2rem' },
                    lineHeight: 1.2
                }}
            >
                {name}
            </Typography>
            <Typography
                variant="body2"
                sx={{
                    color: 'rgba(255,255,255,0.7)',
                    fontWeight: 500,
                    letterSpacing: '0.01em',
                    fontSize: '0.9rem'
                }}
            >
                {subtext}
            </Typography>
        </Box>
    </Box>
);

const Categories = () => {
    const categories = [
        {
            name: 'Ceramics',
            subtext: 'Bowls, Vases, Mugs',
            image: catPottery,
            path: '/marketplace?category=Pottery'
        },
        {
            name: 'Textiles',
            subtext: 'Rugs, Scarves, Throws',
            image: catTextiles,
            path: '/marketplace?category=Textiles'
        },
        {
            name: 'Woodwork',
            subtext: 'Furniture, Utensils',
            image: 'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&q=80&w=800',
            path: '/marketplace?category=Woodwork'
        },
        {
            name: 'Jewelry',
            subtext: 'Rings, Necklaces',
            image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=800',
            path: '/marketplace?category=Jewelry'
        },
    ];

    return (
        <Box sx={{ bgcolor: 'transparent', py: { xs: 8, md: 12 } }}>
            <Container maxWidth="xl">
                {/* Header Section */}
                <Box sx={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'baseline',
                    mb: 4,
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
                            COLLECTIONS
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
                            Browse by Category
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
                        View All Categories <ArrowRight size={18} />
                    </Typography>
                </Box>

                {/* 4-Column Grid Layout - Forced into one line with identical widths */}
                <Box
                    sx={{
                        display: 'grid',
                        gridTemplateColumns: {
                            xs: 'repeat(2, 1fr)', // 2 per row on mobile to maintain readability
                            md: 'repeat(4, 1fr)'  // Exact one line on desktop
                        },
                        gap: 3.5,
                        width: '100%'
                    }}
                >
                    {categories.map((cat, index) => (
                        <CategoryCard
                            key={index}
                            name={cat.name}
                            subtext={cat.subtext}
                            image={cat.image}
                            path={cat.path}
                        />
                    ))}
                </Box>
            </Container>
        </Box>
    );
};

export default Categories;
