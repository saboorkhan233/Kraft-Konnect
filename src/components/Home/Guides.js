import React from 'react';
  
  const Guides = () =>  {
	return (
	  <div>
	  </div>
	);
  }
  
  export default Guides;
  import React from 'react';
import {
    Container,
    Typography,
    Grid,
    Card,
    Box,
} from '@mui/material';
import {
    Brush,
    Storefront,
    LocalShipping,
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer } from './animations';

const Guides = () => {
    return (
        <Box sx={{ py: 10, backgroundColor: 'background.default' }}>
            <Container>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <Typography variant="h2" component="h2" textAlign="center" gutterBottom sx={{ mb: 2 }}>
                        Artisan & Buyer Guides
                    </Typography>
                    <Typography
                        variant="h6"
                        textAlign="center"
                        color="text.secondary"
                        sx={{ mb: 6, maxWidth: 800, mx: 'auto' }}
                    >
                        Practical tips and tutorials to help artisans grow their craft and buyers make informed purchases.
                    </Typography>
                </motion.div>

                <Grid
                    container
                    spacing={4}
                    component={motion.div}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={staggerContainer}
                >
                    {[
                        {
                            title: 'Selling Tips for Artisans',
                            description: 'Learn how to showcase your work, set fair pricing, and attract loyal buyers.',
                            icon: <Brush sx={{ fontSize: 40, color: 'primary.main' }} />,
                        },
                        {
                            title: 'Buying Handmade Art',
                            description: 'Tips to find authentic pieces, check artisan credentials, and enjoy secure transactions.',
                            icon: <Storefront sx={{ fontSize: 40, color: 'primary.main' }} />,
                        },
                        {
                            title: 'Shipping & Packaging',
                            description: 'Guidelines to safely pack and ship your handmade creations to buyers worldwide.',
                            icon: <LocalShipping sx={{ fontSize: 40, color: 'primary.main' }} />,
                        },
                    ].map((guide, idx) => (
                        <Grid item xs={12} md={4} key={idx} component={motion.div} variants={fadeInUp}>
                            <motion.div whileHover={{ y: -10 }} style={{ height: '100%' }}>
                                <Card sx={{ p: 3, height: '100%', borderRadius: 3, transition: '0.3s', '&:hover': { boxShadow: 4 } }}>
                                    <Box sx={{ mb: 2 }}>{guide.icon}</Box>
                                    <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
                                        {guide.title}
                                    </Typography>
                                    <Typography variant="body2" color="text.secondary">
                                        {guide.description}
                                    </Typography>
                                </Card>
                            </motion.div>
                        </Grid>
                    ))}
                </Grid>
            </Container>
        </Box>
    );
};

export default Guides;
