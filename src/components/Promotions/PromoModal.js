import React, { useState, useEffect } from 'react';
import {
    Dialog,
    Box,
    Typography,
    TextField,
    Button,
    Radio,
    RadioGroup,
    FormControlLabel,
    FormControl,
    IconButton
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';

import { useNavigate } from 'react-router-dom';

const PromoModal = () => {
    const navigate = useNavigate();
    const [open, setOpen] = useState(false);
    const [email, setEmail] = useState('');
    const [hasPurchased, setHasPurchased] = useState('no'); // Default to 'no' or empty

    useEffect(() => {
        console.log('PromoModal MOUNTED - FORCING 10s TIMER');

        const timer = setTimeout(() => {
            console.log('TIMER FINISHED - CALLING setOpen(true)');
            setOpen(true);
        }, 10000);

        return () => {
            console.log('Cleaning up PromoModal timer');
            clearTimeout(timer);
        };
    }, []);

    const handleClose = () => {
        console.log('PromoModal manually closed');
        setOpen(false);
    };

    const handleSignUp = () => {
        console.log('Sign Up clicked - Redirecting to login');
        setOpen(false);
        navigate('/artist/login');
    };

    return (
        <Dialog
            open={open}
            onClose={handleClose}
            maxWidth="md"
            fullWidth
            sx={{ zIndex: 99999 }} // Ensure it's on top of everything
            PaperProps={{
                sx: {
                    borderRadius: 0, // Clean edges like the design
                    overflow: 'hidden',
                    maxHeight: '90vh',
                    p: 0,
                    backgroundImage: 'none'
                }
            }}
        >
            <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, minHeight: 500 }}>

                {/* Left Side - Content */}
                <Box sx={{
                    flex: 1,
                    p: 6,
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    bgcolor: '#fff',
                    position: 'relative'
                }}>

                    <Typography variant="h4" component="h2" sx={{ textAlign: 'center', mb: 1, fontWeight: 400 }}>
                        Unlock
                    </Typography>
                    <Typography variant="h2" component="h2" sx={{ textAlign: 'center', mb: 1, fontWeight: 700, fontSize: '3.5rem' }}>
                        10% Off
                    </Typography>
                    <Typography variant="h5" component="h2" sx={{ textAlign: 'center', mb: 5, fontWeight: 400 }}>
                        Original Art
                    </Typography>

                    <TextField
                        fullWidth
                        placeholder="Email address"
                        variant="outlined"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        sx={{ mb: 3 }}
                    />

                    <Typography sx={{ textAlign: 'center', mb: 2 }}>
                        Have you purchased original art before?
                    </Typography>

                    <FormControl component="fieldset" sx={{ mb: 4, width: '100%' }}>
                        <RadioGroup
                            row
                            aria-label="purchased-before"
                            name="purchased-before"
                            value={hasPurchased}
                            onChange={(e) => setHasPurchased(e.target.value)}
                            sx={{ justifyContent: 'center', gap: 4 }}
                        >
                            <FormControlLabel value="yes" control={<Radio color="default" />} label="Yes" />
                            <FormControlLabel value="no" control={<Radio color="default" />} label="No" />
                        </RadioGroup>
                    </FormControl>

                    <Button
                        fullWidth
                        variant="contained"
                        onClick={handleSignUp}
                        sx={{
                            bgcolor: '#1A1A1A',
                            color: '#fff',
                            py: 1.5,
                            borderRadius: 0, // Square button
                            fontWeight: 600,
                            fontSize: '1rem',
                            '&:hover': {
                                bgcolor: '#333'
                            }
                        }}
                    >
                        SIGN UP NOW
                    </Button>

                    <Typography variant="caption" sx={{ mt: 3, textAlign: 'center', color: '#777', fontSize: '0.7rem', lineHeight: 1.2 }}>
                        By subscribing, I agree to the <span style={{ textDecoration: 'underline' }}>Terms of Use</span> and acknowledge that my information will be used as described in the <span style={{ textDecoration: 'underline' }}>Privacy Notice</span>.
                    </Typography>

                </Box>

                {/* Right Side - Image */}
                <Box sx={{
                    flex: 1,
                    bgcolor: '#eee',
                    backgroundImage: 'url(https://images.unsplash.com/photo-1541963463532-d68292c34b19?q=80&w=1000&auto=format&fit=crop)', // Abstract art
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    position: 'relative'
                }}>
                    <IconButton
                        onClick={handleClose}
                        sx={{
                            position: 'absolute',
                            top: 16,
                            right: 16,
                            color: '#fff',
                            bgcolor: 'rgba(0,0,0,0.2)',
                            '&:hover': { bgcolor: 'rgba(0,0,0,0.4)' }
                        }}
                    >
                        <CloseIcon />
                    </IconButton>
                </Box>
            </Box>
        </Dialog>
    );
};

export default PromoModal;
