import React from 'react';
  
  const Stats = () =>  {
	return (
	  <div>
	  </div>
	);
  }
  
  export default Stats;
  import React from 'react';
import {
    Container,
    Typography,
    Grid,
    Box,
} from '@mui/material';
import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer } from './animations';

const Stats = () => {
    const stats = [
        { value: '3,500+', label: 'Artisans Onboard' },
        { value: '20,000+', label: 'Happy Buyers' },
        { value: '50+', label: 'Countries Connected' },
        { value: '4.8/5', label: 'Average Craft Rating' },
    ];

    return (
        <Box sx={{ py: 8 }}>
            <Container>
                <Grid
                    container
                    spacing={4}
                    justifyContent="center"
                    component={motion.div}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={staggerContainer}
                >
                    {stats.map((s, i) => (
                        <Grid item xs={6} md={3} key={i} component={motion.div} variants={fadeInUp}>
                            <motion.div whileHover={{ scale: 1.1 }}>
                                <Box sx={{ textAlign: 'center' }}>
                                    <Typography variant="h3" sx={{ fontWeight: 800, color: 'primary.main' }}>
                                        {s.value}
                                    </Typography>
                                    <Typography variant="body1" color="text.secondary">{s.label}</Typography>
                                </Box>
                            </motion.div>
                        </Grid>
                    ))}
                </Grid>
            </Container>
        </Box>
    );
};

export default Stats;
