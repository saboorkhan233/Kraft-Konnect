import React from 'react';
import {
    Container,
    Typography,
    Box,
} from '@mui/material';
import {
    Leaf,
    Heart,
    Verified,
    Truck,
} from 'lucide-react';

const FeatureCard = ({ icon: Icon, title, desc }) => (
    <Box
        sx={{
            p: { xs: 4, md: 5 },
            height: '100%',
            bgcolor: '#F9F7F4', // Correct mockup paper color
            borderRadius: '24px',
            transition: 'all 0.3s ease',
            '&:hover': {
                bgcolor: '#F2EDE7', // Slightly deeper on hover
                transform: 'translateY(-5px)'
            }
        }}
    >
        <Box
            sx={{
                mb: 4,
                width: 48,
                height: 48,
                bgcolor: '#F3E9E2', // Mockup icon box background
                borderRadius: '12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#D4A373'
            }}
        >
            <Icon size={24} fill={title === "Direct Support" || title === "Eco-conscious" ? "currentColor" : "none"} />
        </Box>
        <Typography
            variant="h6"
            sx={{
                mb: 2,
                fontWeight: 700,
                fontFamily: '"Playfair Display", serif',
                fontSize: '1.25rem',
                color: '#1A1A1A'
            }}
        >
            {title}
        </Typography>
        <Typography
            variant="body2"
            sx={{
                color: '#666',
                lineHeight: 1.7,
                fontSize: '0.95rem'
            }}
        >
            {desc}
        </Typography>
    </Box>
);

const WhyShop = () => {
    const features = [
        {
            icon: Leaf,
            title: "Eco-conscious",
            desc: "We prioritize makers who use sustainable materials and plastic-free packaging for a greener planet."
        },
        {
            icon: Heart,
            title: "Direct Support",
            desc: "Empower local economies. 100% of the product price goes directly to the artisan community."
        },
        {
            icon: Verified,
            title: "Verified Handmade",
            desc: "No mass production here. Every item is vetted for authenticity, quality, and craftsmanship."
        },
        {
            icon: Truck,
            title: "Carbon Neutral Shipping",
            desc: "We offset 100% of carbon emissions from shipping on every order placed on our platform."
        }
    ];

    return (
        <Box sx={{ bgcolor: 'white', py: { xs: 8, md: 15 } }}>
            <Container maxWidth="xl">
                <Box
                    sx={{
                        display: 'flex',
                        flexDirection: { xs: 'column', md: 'row' },
                        gap: { xs: 8, md: 12 },
                        alignItems: 'flex-start'
                    }}
                >
                    {/* Left Side: Header Content */}
                    <Box sx={{ flex: { xs: '1 1 100%', md: '0 0 40%' } }}>
                        <Typography
                            variant="h2"
                            sx={{
                                mb: 3,
                                fontSize: { xs: '2.8rem', md: '3.8rem' },
                                fontFamily: '"Playfair Display", serif',
                                fontWeight: 700,
                                color: '#1A1A1A',
                                lineHeight: 1.1
                            }}
                        >
                            Why Shop <br /> With Artisan.
                        </Typography>

                        <Typography
                            variant="body1"
                            sx={{
                                color: '#555',
                                fontSize: '1.15rem',
                                maxWidth: { md: 400 },
                                mb: 6,
                                lineHeight: 1.6
                            }}
                        >
                            We're building a bridge between conscious consumers and talented makers. It's commerce with a conscience.
                        </Typography>

                        <Box sx={{ width: 60, height: 4, bgcolor: '#D4A373', borderRadius: 1 }} />
                    </Box>

                    {/* Right Side: Features Grid */}
                    <Box
                        sx={{
                            flex: { xs: '1 1 100%', md: '1 1 60%' },
                            display: 'grid',
                            gridTemplateColumns: {
                                xs: '1fr',
                                sm: '1fr 1fr'
                            },
                            gap: 3
                        }}
                    >
                        {features.map((feature, index) => (
                            <FeatureCard
                                key={index}
                                icon={feature.icon}
                                title={feature.title}
                                desc={feature.desc}
                            />
                        ))}
                    </Box>
                </Box>
            </Container>
        </Box>
    );
};

export default WhyShop;
