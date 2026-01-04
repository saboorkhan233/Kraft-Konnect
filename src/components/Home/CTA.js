import React from 'react';
  
  const CTA = () =>  {
	return (
	  <div>
	  </div>
	);
  }
  
  export default CTA;
  import React from 'react';
import {
    Container,
    Typography,
    Button,
    Box,
    alpha,
} from '@mui/material';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { motion } from 'framer-motion';

const CTA = () => {
    const { isAuthenticated } = useAuth();

    return (
        <Box
            sx={{
                background: 'linear-gradient(135deg, #1E3A8A 0%, #3B82F6 100%)',
                color: 'white',
                py: 12,
                textAlign: 'center',
                overflow: 'hidden'
            }}
        >
            <Container maxWidth="md">
                <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <Typography variant="h3" component="h2" gutterBottom sx={{ color: 'white' }} >
                        Ready to Showcase Your Art?
                    </Typography>
                    <Typography variant="h6" sx={{ mb: 4, opacity: 0.9, fontWeight: 300, color: 'white' }}>
                        Join thousands of artisans who are growing their business with Kraft Konnect
                    </Typography>
                    {!isAuthenticated && (
                        <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2, flexWrap: 'wrap' }}>
                            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                                <Button
                                    variant="contained"
                                    color="secondary"
                                    size="large"
                                    component={Link}
                                    to="/artist-login"
                                    sx={{ fontSize: '1.1rem', px: 6, py: 1.5 }}
                                >
                                    Get Started Today
                                </Button>
                            </motion.div>
                            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                                <Button
                                    variant="outlined"
                                    size="large"
                                    component={Link}
                                    to="/marketplace"
                                    sx={{
                                        fontSize: '1.1rem',
                                        px: 6,
                                        py: 1.5,
                                        borderColor: 'white',
                                        color: 'white',
                                        '&:hover': {
                                            borderColor: 'white',
                                            backgroundColor: alpha('#FFFFFF', 0.1),
                                        },
                                    }}
                                >
                                    Browse Crafts
                                </Button>
                            </motion.div>
                        </Box>
                    )}
                </motion.div>
            </Container>
        </Box>
    );
};

export default CTA;
