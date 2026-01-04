import React from 'react';
import {
    Container,
    Typography,
    Box,
    Button,
    InputBase,
    styled,
} from '@mui/material';
import { Mail } from 'lucide-react';

const NewsletterContainer = styled(Box)(({ theme }) => ({
    backgroundColor: '#1A1A1A',
    color: 'white',
    textAlign: 'center',
}));

const JoinCommunity = () => {
    return (
        <NewsletterContainer sx={{ py: { xs: 8, md: 12 } }}>
            <Container maxWidth="md">
                <Box sx={{
                    width: 50,
                    height: 50,
                    bgcolor: 'rgba(212, 163, 115, 0.1)',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    mx: 'auto',
                    mb: 4,
                    color: '#D4A373'
                }}>
                    <Mail size={24} />
                </Box>
                <Typography variant="h2" sx={{ color: 'white', mb: 2 }}>
                    Join Our Community
                </Typography>
                <Typography variant="body1" sx={{ color: 'rgba(255,255,255,0.7)', mb: 6, fontSize: '1.1rem' }}>
                    Subscribe to our newsletter and get updates on new artisans, featured collections, and exclusive offers.
                </Typography>

                <Box sx={{
                    display: 'flex',
                    maxWidth: 500,
                    mx: 'auto',
                    bgcolor: 'rgba(255,255,255,0.05)',
                    borderRadius: '100px',
                    p: 1,
                    border: '1px solid rgba(255,255,255,0.1)'
                }}>
                    <InputBase
                        placeholder="Enter your email address"
                        sx={{
                            ml: 3,
                            flex: 1,
                            color: 'white',
                            fontSize: '0.9rem'
                        }}
                    />
                    <Button
                        variant="contained"
                        disableElevation
                        sx={{
                            bgcolor: '#D4A373',
                            color: 'white',
                            '&:hover': { bgcolor: '#C59362' },
                            borderRadius: '100px',
                            px: 4
                        }}
                    >
                        Subscribe
                    </Button>
                </Box>
                <Typography variant="caption" sx={{ display: 'block', mt: 3, color: 'rgba(255,255,255,0.4)' }}>
                    By subscribing, you agree to our Privacy Policy and Terms of Service.
                </Typography>
            </Container>
        </NewsletterContainer>
    );
};

export default JoinCommunity;
