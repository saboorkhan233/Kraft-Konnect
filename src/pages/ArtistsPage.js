import React from 'react';
import {
    Box,
    Container,
    Card,
    CardContent,
    Typography,
    Avatar,
    Chip,
    Button,
    Rating
} from '@mui/material';
import { styled } from '@mui/material/styles';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

// Dummy Data - Updated for Kraft Konnect (Artisans/Handicrafts)
const artists = [
    {
        id: 1,
        name: "Raja Ram",
        level: "Top Rated",
        levelColor: "#ffbe5b",
        image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=faces",
        description: "Master Potter specializing in traditional clay work and modern ceramic arts with 15+ years of experience.",
        skills: ["Pottery", "Ceramics", "Clay Modeling", "Glazing", "Sculpting"],
        rating: 4.9,
        reviews: 128,
        languages: ["Hindi", "English"]
    },
    {
        id: 2,
        name: "Sarah Jenkins",
        level: "Top Rated",
        levelColor: "#ffbe5b",
        image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=faces",
        description: "Handcrafted jewelry designer creating unique pieces using semi-precious stones and recycled metals.",
        skills: ["Jewelry Design", "Silver Smithing", "Gem Setting", "Beading"],
        rating: 5.0,
        reviews: 84,
        languages: ["English", "French"]
    },
    {
        id: 3,
        name: "David Chen",
        level: "Level 2",
        levelColor: "#b5b6ba",
        image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=faces",
        description: "Expert woodworker creating bespoke furniture and intricate wooden sculptures for home decor.",
        skills: ["Woodworking", "Furniture Design", "Carving", "Joinery"],
        rating: 4.8,
        reviews: 56,
        languages: ["English", "Mandarin"]
    },
    {
        id: 4,
        name: "Amina Khan",
        level: "Top Rated",
        levelColor: "#ffbe5b",
        image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=faces",
        description: "Textile artist focusing on sustainable weaving techniques and natural fabric dyeing processes.",
        skills: ["Weaving", "Textile Design", "Natural Dyeing", "Embroidery"],
        rating: 4.9,
        reviews: 210,
        languages: ["Urdu", "English", "Hindi"]
    },
    {
        id: 5,
        name: "Elena Rodriguez",
        level: "Level 1",
        levelColor: "#b5b6ba",
        image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=faces",
        description: "Leather craftsman dedicated to creating durable and stylish leather bags, belts, and accessories.",
        skills: ["Leather Craft", "Stitching", "Pattern Making", "Tooling"],
        rating: 4.7,
        reviews: 32,
        languages: ["English", "Spanish"]
    },
    {
        id: 6,
        name: "Vikram Singh",
        level: "",
        image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop&crop=faces",
        description: "Traditional metal worker preserving ancient techniques to create brass and copper decorative items.",
        skills: ["Metalwork", "Casting", "Engraving", "Polishing"],
        rating: 4.8,
        reviews: 19,
        languages: ["Hindi", "English"]
    }
];

const StyledCard = styled(Card)(({ theme }) => ({
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between', // Ensures footer stays at bottom
    border: '1px solid #e4e5e7',
    borderRadius: '8px',
    boxShadow: 'none',
    transition: 'box-shadow 0.2s ease-in-out, transform 0.2s ease-in-out',
    '&:hover': {
        boxShadow: '0 5px 10px rgba(0,0,0,0.1)',
        transform: 'translateY(-2px)'
    }
}));

const ArtistsPage = () => {
    const { currentUser } = useAuth();
    const navigate = useNavigate();

    // Check if user is an artist
    // Assuming 'role' property exists on currentUser. 
    // If not, we might need to rely on the fact that customers don't have this field or differ in some way.
    // For now, I will use strict check for 'artist'.
    const isArtist = currentUser?.role === 'artist';

    return (
        <Container maxWidth="xl" sx={{ py: 4, bgcolor: '#fafafa', minHeight: '100vh' }}>

            {/* Header Section */}
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
                <Typography variant="h4" sx={{ fontWeight: 700, color: '#404145' }}>
                    Explore Our Artisans
                </Typography>

                {/* Conditional Button for Artists */}
                {isArtist && (
                    <Button
                        variant="contained"
                        onClick={() => navigate('/artist/profile')} // Navigates to the profile setup page
                        sx={{
                            bgcolor: '#1A1A1A',
                            color: 'white',
                            '&:hover': { bgcolor: '#000000' }
                        }}
                    >
                        Set up Your Profile
                    </Button>
                )}
            </Box>

            {/* Grid of Artists (Flexbox Fallback) */}
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 3, mx: -1.5 }}> {/* mx negative to offset pading if needed, but gap handles it. Using nice gap */}
                {/* Actually, let's use standard flex wrap without negative margin hack if we use gap. */}
            </Box>
            <Box
                sx={{
                    display: 'grid',
                    gridTemplateColumns: {
                        xs: '1fr',
                        sm: 'repeat(2, 1fr)',
                        md: 'repeat(3, 1fr)'
                    },
                    gap: 3
                }}
            >
                {artists.map((artist) => (
                    <Box key={artist.id} sx={{ display: 'flex', minWidth: 0 }}>
                        <StyledCard sx={{ width: '100%' }}>
                            <CardContent sx={{ p: 3, flexGrow: 1 }}>

                                {/* Header: Avatar, Name, Level */}
                                <Box sx={{ display: 'flex', alignItems: 'flex-start', mb: 2 }}>
                                    <Avatar
                                        src={artist.image}
                                        alt={artist.name}
                                        sx={{ width: 56, height: 56, mr: 2 }}
                                    />
                                    <Box>
                                        <Typography variant="h6" sx={{ fontWeight: 700, fontSize: '1.1rem', lineHeight: 1.2 }}>
                                            {artist.name}
                                        </Typography>
                                        {artist.level ? (
                                            <Box sx={{ display: 'flex', alignItems: 'center', mt: 0.5 }}>
                                                <Typography
                                                    variant="caption"
                                                    sx={{
                                                        color: artist.level === 'Top Rated' ? '#6c2b2b' : '#74767e',
                                                        bgcolor: artist.level === 'Top Rated' ? '#ffe0b2' : '#f0f0f0',
                                                        px: 1,
                                                        py: 0.2,
                                                        borderRadius: '12px',
                                                        fontWeight: 600,
                                                        display: 'flex',
                                                        alignItems: 'center'
                                                    }}
                                                >
                                                    {artist.level === 'Top Rated' && <span style={{ marginRight: '4px', color: '#f5c85e' }}>✦✦✦</span>}
                                                    {artist.level}
                                                </Typography>
                                            </Box>
                                        ) : <Box sx={{ height: '24px' }} />}
                                        {/* Spacer to keep name height aligned if no level */}

                                        {/* Languages */}
                                        {artist.languages && (
                                            <Typography variant="caption" color="text.secondary" display="block" sx={{ mt: 0.5 }}>
                                                {artist.languages.join(', ')}
                                            </Typography>
                                        )}
                                    </Box>
                                </Box>

                                {/* Description */}
                                <Typography
                                    variant="body2"
                                    color="text.secondary"
                                    sx={{
                                        mb: 2,
                                        display: '-webkit-box',
                                        overflow: 'hidden',
                                        WebkitBoxOrient: 'vertical',
                                        WebkitLineClamp: 3,
                                        minHeight: '63px' // Fixed height for description alignment
                                    }}
                                >
                                    {artist.description}
                                </Typography>

                                {/* Skills */}
                                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 2 }}>
                                    {artist.skills.slice(0, 4).map(skill => (
                                        <Chip
                                            key={skill}
                                            label={skill}
                                            size="small"
                                            sx={{
                                                bgcolor: '#f5f5f5',
                                                color: '#74767e',
                                                fontWeight: 600,
                                                fontSize: '0.75rem'
                                            }}
                                        />
                                    ))}
                                </Box>

                            </CardContent>

                            {/* Footer */}
                            <Box
                                sx={{
                                    p: 2,
                                    borderTop: '1px solid #e4e5e7',
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'center',
                                    mt: 'auto'
                                }}
                            >
                                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                    <Rating value={5} max={1} readOnly size="small" sx={{ color: '#1A1A1A' }} />
                                    <Typography variant="body2" sx={{ fontWeight: 700, ml: 0.5 }}>
                                        {artist.rating}
                                    </Typography>
                                    <Typography variant="caption" sx={{ color: '#b5b6ba', ml: 0.5 }}>
                                        ({artist.reviews})
                                    </Typography>
                                </Box>
                                <Button
                                    variant="contained"
                                    size="small"
                                    onClick={() => navigate(`/artists/${artist.id}`)}
                                    sx={{
                                        bgcolor: '#1A1A1A',
                                        color: 'white',
                                        textTransform: 'none',
                                        '&:hover': { bgcolor: '#333' }
                                    }}
                                >
                                    See profile
                                </Button>
                            </Box>
                        </StyledCard>
                    </Box>
                ))}
            </Box>
        </Container>
    );
};

export default ArtistsPage;
