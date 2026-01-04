import React from 'react';
  
  const HomeLoader = () =>  {
	return (
	  <div>
	  </div>
	);
  }
  
  export default HomeLoader;
  import React from 'react';
import { Container, Grid, Skeleton, Box } from '@mui/material';

const HomeLoader = () => {
    return (
        <Box sx={{ py: 15, background: 'linear-gradient(135deg, #1E3A8A 0%, #3B82F6 100%)', minHeight: '100vh' }}>
            <Container maxWidth="lg">
                <Grid container spacing={4} alignItems="center">
                    <Grid item xs={12} md={6}>
                        <Skeleton variant="text" width="60%" height={80} sx={{ bgcolor: 'rgba(255,255,255,0.1)' }} />
                        <Skeleton variant="text" width="40%" height={40} sx={{ bgcolor: 'rgba(255,255,255,0.1)' }} />
                        <Skeleton variant="text" width="80%" height={20} sx={{ bgcolor: 'rgba(255,255,255,0.1)', mt: 2 }} />
                        <Skeleton variant="text" width="80%" height={20} sx={{ bgcolor: 'rgba(255,255,255,0.1)' }} />
                        <Box sx={{ display: 'flex', gap: 2, mt: 4 }}>
                            <Skeleton variant="rectangular" width={150} height={50} sx={{ bgcolor: 'rgba(255,255,255,0.1)', borderRadius: 2 }} />
                            <Skeleton variant="rectangular" width={150} height={50} sx={{ bgcolor: 'rgba(255,255,255,0.1)', borderRadius: 2 }} />
                        </Box>
                    </Grid>
                    <Grid item xs={12} md={6}>
                        <Grid container spacing={2}>
                            {[1, 2, 3].map((item) => (
                                <Grid item xs={12} sm={4} key={item}>
                                    <Skeleton variant="rectangular" height={300} sx={{ bgcolor: 'rgba(255,255,255,0.1)', borderRadius: 4 }} />
                                </Grid>
                            ))}
                        </Grid>
                    </Grid>
                </Grid>
            </Container>
        </Box>
    );
};

export default HomeLoader;
