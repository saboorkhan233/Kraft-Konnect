import React from 'react';
import {
    Box,
    Container,
    Grid,
    Typography,
    Avatar,
    Button,
    Card,
    CardContent,
    Rating,
    Chip,
    LinearProgress,
    Divider
} from '@mui/material';
import { useParams } from 'react-router-dom';
import {
    LocationOn,
    ChatBubbleOutline,
    Send,
    CalendarMonth,
    Star
} from '@mui/icons-material';

// Dummy Data
const artistDatabase = [
    {
        id: 1,
        name: 'Raja Ram',
        handle: '@rajarampotter',
        level: 'Top Rated',
        isVetted: true,
        vettedFor: 'Software Development',
        hourlyRate: 'PKR 14,699/hour',
        status: 'Offline • 01:59 PM local time',
        image:
            'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=faces',
        description:
            'Experienced Master Potter with 15+ years of experience, dedicated to preserving traditional techniques while delivering high-quality modern ceramic arts. Proactive and passionate about clay modeling, glazing, and sculpting. Leading workshops and creating bespoke pieces for international clients.',
        from: 'India',
        responseTime: '4 hours',
        languages: ['Hindi', 'English'],
        skills: [
            'Pottery',
            'Ceramics',
            'Clay Modeling',
            'Glazing',
            'Sculpting',
            'Wheel Throwing',
            'Kiln Firing',
        ],
        rating: 5.0,
        reviews: 62,
    },
];

const PublicArtistProfile = () => {
    const { id } = useParams();
    const artist =
        artistDatabase.find(a => a.id === parseInt(id)) || artistDatabase[0];

    return (
        <Container maxWidth="xl" sx={{ py: 5, bgcolor: '#fff' }}>
            {/* ================= HEADER ================= */}
            <Box sx={{ mb: 5 }}>
                <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 3 }}>
                    <Avatar src={artist.image} sx={{ width: 120, height: 120 }} />

                    {/* TEXT COLUMN */}
                    <Box sx={{ maxWidth: 680 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
                            <Typography sx={{ fontSize: 32, fontWeight: 700, color: '#404145' }}>
                                {artist.name}
                            </Typography>
                            <Typography sx={{ color: '#74767e' }}>
                                {artist.handle}
                            </Typography>
                            {artist.isVetted && (
                                <Chip
                                    label="Vetted Pro"
                                    size="small"
                                    sx={{
                                        bgcolor: '#e4e5e7',
                                        fontWeight: 600,
                                        height: 22,
                                        borderRadius: 1,
                                    }}
                                />
                            )}
                        </Box>

                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.2, mb: 1 }}>
                            <Rating value={artist.rating} readOnly size="small" />
                            <Typography sx={{ fontWeight: 700, color: '#ffb33e' }}>
                                {artist.rating}
                            </Typography>
                            <Typography sx={{ color: '#74767e' }}>
                                ({artist.reviews})
                            </Typography>
                            <Typography sx={{ color: '#b5b6ba' }}>•</Typography>
                            <Typography sx={{ fontWeight: 600 }}>
                                {artist.level}
                            </Typography>
                            <Typography sx={{ color: '#b5b6ba' }}>✦✦✦</Typography>
                        </Box>

                        <Box sx={{ display: 'flex', gap: 3 }}>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                                <LocationOn fontSize="small" />
                                <Typography sx={{ color: '#74767e' }}>
                                    {artist.from}
                                </Typography>
                            </Box>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                                <ChatBubbleOutline fontSize="small" />
                                <Typography sx={{ color: '#74767e' }}>
                                    {artist.languages.join(', ')}
                                </Typography>
                            </Box>
                        </Box>
                    </Box>

                    {/* CTA */}
                    <Box sx={{ ml: 'auto' }}>
                        <Button
                            variant="outlined"
                            sx={{
                                height: 40,
                                px: 3,
                                textTransform: 'none',
                                borderRadius: 2,
                                fontWeight: 600,
                                borderColor: '#dadbdd',
                                color: '#404145',
                            }}
                        >
                            More about me
                        </Button>
                    </Box>
                </Box>
            </Box>

            {/* ================= MAIN GRID ================= */}
            <Grid container spacing={6}>
                {/* LEFT CONTENT */}
                <Grid item xs={12} md={8}>
                    <Box sx={{ maxWidth: 720 }}>
                        {artist.isVetted && (
                            <Box sx={{ mb: 4 }}>
                                <Typography sx={{ fontWeight: 700, mb: 1 }}>
                                    Vetted by Fiverr Pro
                                </Typography>
                                <Typography sx={{ color: '#62646a', mb: 2 }}>
                                    {artist.name} was selected by the Fiverr Pro team for their
                                    expertise.
                                </Typography>

                                <Typography sx={{ fontWeight: 700, mb: 1 }}>
                                    Vetted for
                                </Typography>
                                <Typography sx={{ color: '#62646a' }}>
                                    ✓ {artist.vettedFor}
                                </Typography>
                            </Box>
                        )}

                        <Box sx={{ mb: 4 }}>
                            <Typography sx={{ fontWeight: 700, mb: 2 }}>
                                About me
                            </Typography>
                            <Typography sx={{ color: '#62646a', lineHeight: 1.7 }}>
                                {artist.description}
                            </Typography>
                        </Box>

                        <Box sx={{ mb: 6 }}>
                            <Typography sx={{ fontWeight: 700, mb: 2 }}>
                                Skills
                            </Typography>
                            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                                {artist.skills.map(skill => (
                                    <Chip
                                        key={skill}
                                        label={skill}
                                        variant="outlined"
                                        sx={{
                                            borderRadius: 20,
                                            borderColor: '#dadbdd',
                                            color: '#404145',
                                            fontWeight: 500,
                                        }}
                                    />
                                ))}
                            </Box>
                        </Box>

                        {/* My Crafts Section */}
                        <Box sx={{ mb: 6 }}>
                            <Typography variant="h5" sx={{ fontWeight: 700, mb: 3, color: '#404145' }}>My Crafts</Typography>
                            <Grid container spacing={3}>
                                {[1, 2, 3].map((item) => (
                                    <Grid item xs={12} sm={6} md={4} key={item}>
                                        <Card
                                            sx={{
                                                height: '100%',
                                                border: '1px solid #e4e5e7',
                                                boxShadow: 'none',
                                                borderRadius: 3,
                                                transition: 'all 0.3s ease',
                                                '&:hover': {
                                                    transform: 'translateY(-4px)',
                                                    boxShadow: '0 12px 24px rgba(0,0,0,0.08)'
                                                }
                                            }}
                                        >
                                            <Box sx={{ height: 200, bgcolor: '#f5f5f5', overflow: 'hidden', position: 'relative' }}>
                                                <img
                                                    src={`https://source.unsplash.com/random/400x300?art,craft,${item}`}
                                                    alt="Craft"
                                                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                                />
                                                <Box sx={{ position: 'absolute', top: 12, right: 12 }}>
                                                    <Chip label="Top Selling" size="small" sx={{ bgcolor: 'rgba(255,255,255,0.9)', fontWeight: 700, fontSize: 11 }} />
                                                </Box>
                                            </Box>
                                            <CardContent sx={{ p: 2.5 }}>
                                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1.5 }}>
                                                    <Avatar src={artist.image} sx={{ width: 28, height: 28 }} />
                                                    <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>{artist.name}</Typography>
                                                    <Typography variant="caption" sx={{ color: '#b5b6ba' }}>•</Typography>
                                                    <Typography variant="caption" sx={{ color: '#74767e' }}>Level 2</Typography>
                                                </Box>

                                                <Typography variant="body1" sx={{ fontWeight: 600, mb: 1.5, lineHeight: 1.4, height: 44, overflow: 'hidden', textOverflow: 'ellipsis', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical' }}>
                                                    I will create a custom handmade {artist.skills[0] || 'craft'} for your home
                                                </Typography>

                                                {/* Skills used in this craft */}
                                                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5, mb: 2, height: 50, overflow: 'hidden' }}>
                                                    {artist.skills.slice(0, 3).map(skill => (
                                                        <Chip key={skill} label={skill} size="small" sx={{ fontSize: 10, height: 20 }} />
                                                    ))}
                                                </Box>

                                                <Divider sx={{ mb: 2 }} />

                                                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                                                        <Star sx={{ fontSize: 16, color: '#1A1A1A' }} />
                                                        <Typography variant="body2" sx={{ fontWeight: 700 }}>5.0</Typography>
                                                        <Typography variant="caption" sx={{ color: '#74767e' }}>(12)</Typography>
                                                    </Box>
                                                    <Box sx={{ textAlign: 'right' }}>
                                                        <Typography variant="caption" sx={{ color: '#74767e', display: 'block' }}>Starting at</Typography>
                                                        <Typography variant="body1" sx={{ fontWeight: 700 }}>$50</Typography>
                                                    </Box>
                                                </Box>
                                            </CardContent>
                                        </Card>
                                    </Grid>
                                ))}
                            </Grid>
                        </Box>

                        {/* Reviews Section */}
                        <Box>
                            <Typography variant="h5" sx={{ fontWeight: 700, mb: 3, color: '#404145' }}>Reviews as Artisan</Typography>

                            <Box sx={{ mb: 4 }}>
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                                    <Typography sx={{ fontWeight: 700 }}>{artist.reviews} Reviews</Typography>
                                    <Rating value={artist.rating} readOnly size="small" />
                                    <Typography sx={{ fontWeight: 700, color: '#ffb33e' }}>{artist.rating}</Typography>
                                </Box>

                                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, maxWidth: 400 }}>
                                    {[5, 4, 3, 2, 1].map((star) => (
                                        <Box key={star} sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                                            <Typography variant="body2" sx={{ minWidth: 60, fontWeight: 600, color: '#62646a' }}>{star} Stars</Typography>
                                            <LinearProgress
                                                variant="determinate"
                                                value={star === 5 ? 85 : star === 4 ? 10 : 2}
                                                sx={{
                                                    flexGrow: 1,
                                                    height: 8,
                                                    borderRadius: 4,
                                                    bgcolor: '#e4e5e7',
                                                    '& .MuiLinearProgress-bar': { bgcolor: '#404145' }
                                                }}
                                            />
                                            <Typography variant="body2" color="text.secondary">({star === 5 ? 54 : star === 4 ? 6 : 2})</Typography>
                                        </Box>
                                    ))}
                                </Box>
                            </Box>

                            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                                {[1, 2].map((review) => (
                                    <Box key={review} sx={{ borderTop: '1px solid #dadbdd', pt: 3 }}>
                                        <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
                                            <Avatar src={`https://randomuser.me/api/portraits/men/${review * 12}.jpg`} />
                                            <Box>
                                                <Typography sx={{ fontWeight: 700, fontSize: 14 }}>John Doe</Typography>
                                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                                                        <Star sx={{ fontSize: 14, color: '#ffb33e' }} />
                                                        <Typography sx={{ fontWeight: 700, fontSize: 13 }}>5</Typography>
                                                    </Box>
                                                    <Typography sx={{ fontSize: 13, color: '#b5b6ba' }}>|</Typography>
                                                    <Typography sx={{ fontSize: 13, color: '#74767e' }}>2 months ago</Typography>
                                                </Box>
                                            </Box>
                                        </Box>
                                        <Typography sx={{ color: '#404145', lineHeight: 1.6, mb: 2 }}>
                                            Absolutely amazing craftsmanship. The attention to detail is stunning. Highly recommended! The delivery was also very fast and the packaging was secure.
                                        </Typography>
                                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                            <img src="https://source.unsplash.com/random/40x40?craft" alt="product" style={{ borderRadius: 4, width: 40, height: 40, objectFit: 'cover' }} />
                                            <Typography variant="caption" sx={{ fontWeight: 600, color: '#404145' }}>Ordered: Custom Clay Pot</Typography>
                                        </Box>
                                    </Box>
                                ))}
                            </Box>
                        </Box>
                    </Box>
                </Grid>

                {/* RIGHT SIDEBAR */}
                <Grid item xs={12} md={4}>
                    <Box sx={{ height: '100%' }}>
                        <Card
                            sx={{
                                border: '1px solid #dadbdd',
                                borderRadius: 2,
                                boxShadow: 'none',
                                position: 'sticky',
                                top: 24,
                                zIndex: 10
                            }}
                        >
                            <CardContent sx={{ p: 3 }}>
                                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
                                    <Box sx={{ display: 'flex', gap: 1.5 }}>
                                        <Avatar src={artist.image} sx={{ width: 44, height: 44 }} />
                                        <Box>
                                            <Typography sx={{ fontWeight: 700 }}>
                                                {artist.name}
                                            </Typography>
                                            <Typography sx={{ fontSize: 13, color: '#74767e' }}>
                                                {artist.status}
                                            </Typography>
                                        </Box>
                                    </Box>
                                    <Typography sx={{ fontWeight: 700 }}>
                                        {artist.hourlyRate}
                                    </Typography>
                                </Box>

                                <Button
                                    fullWidth
                                    variant="contained"
                                    startIcon={<Send />}
                                    sx={{
                                        bgcolor: '#1a1a1a',
                                        py: 1.3,
                                        mb: 2,
                                        textTransform: 'none',
                                        fontWeight: 700,
                                        borderRadius: 2,
                                        '&:hover': { bgcolor: '#333' },
                                    }}
                                >
                                    Contact me
                                </Button>

                                <Button
                                    fullWidth
                                    variant="outlined"
                                    startIcon={<CalendarMonth />}
                                    sx={{
                                        py: 1.3,
                                        textTransform: 'none',
                                        fontWeight: 700,
                                        borderRadius: 2,
                                        borderColor: '#404145',
                                        color: '#404145',
                                    }}
                                >
                                    Book a consultation
                                </Button>

                                <Typography
                                    sx={{
                                        mt: 2,
                                        fontSize: 12,
                                        textAlign: 'center',
                                        color: '#74767e',
                                    }}
                                >
                                    Average response time: {artist.responseTime}
                                </Typography>
                            </CardContent>
                        </Card>
                    </Box>
                </Grid>
            </Grid>
        </Container>
    );
};

export default PublicArtistProfile;
