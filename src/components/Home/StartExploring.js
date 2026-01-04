import React from 'react';
  
  const StartExploring = () =>  {
	return (
	  <div>
	  </div>
	);
  }
  
  export default StartExploring;
  import React from 'react';
import {
    Container,
    Button,
    Box,
} from '@mui/material';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { motion } from 'framer-motion';
import { fadeInUp } from './animations';

const StartExploring = () => {
    const { isAuthenticated } = useAuth();

    if (isAuthenticated) return null;

    return (
        <Container>
            <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInUp}
            >
                <Box sx={{ textAlign: 'center', mt: 6, display: 'flex', justifyContent: 'center', gap: 2, flexWrap: 'wrap' }}>
                    <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                        <Button
                            variant="contained"
                            color="primary"
                            size="large"
                            component={Link}
                            to="/marketplace"
                            sx={{ px: 5, py: 1.5 }}
                        >
                            Start Exploring
                        </Button>
                    </motion.div>
                    <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                        <Button
                            variant="outlined"
                            color="primary"
                            size="large"
                            component={Link}
                            to="/artist/login"
                            sx={{ px: 5, py: 1.5 }}
                        >
                            Start Selling
                        </Button>
                    </motion.div>
                </Box>
            </motion.div>
        </Container>
    );
};

export default StartExploring;
