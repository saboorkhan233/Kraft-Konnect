// src/pages/Home.js
import React, { Suspense, lazy } from 'react';
import { Box, CircularProgress } from '@mui/material';
import Footer from '../components/Layout/Footer';

// Lazy load components for performance
const HeroSection = lazy(() => import('../components/Home/HeroSection'));
const WhyShop = lazy(() => import('../components/Home/WhyShop'));
const Categories = lazy(() => import('../components/Home/Categories'));
const ArtistSpotlight = lazy(() => import('../components/Home/ArtistSpotlight'));
const TrendingNow = lazy(() => import('../components/Home/TrendingNow'));

const Home = () => {
  return (
    <Box sx={{ bgcolor: '#FCFAF7', minHeight: '100vh' }}>
      <Suspense fallback={
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 20 }}>
          <CircularProgress color="primary" />
        </Box>
      }>
        <Box component="main">
          {/* Hero Section - No extra padding needed as it has its own internal spacing */}
          <HeroSection />

          {/* Structured Sections with consistent vertical spacing */}
          <Box sx={{ py: { xs: 8, md: 12 } }}>
            <WhyShop />
          </Box>

          <Box sx={{ py: { xs: 8, md: 12 }, bgcolor: 'white' }}>
            <Categories />
          </Box>

          <ArtistSpotlight />

          <Box sx={{ py: { xs: 8, md: 12 }, bgcolor: 'white' }}>
            <TrendingNow />
          </Box>
        </Box>
      </Suspense>
      <Footer />
    </Box>
  );
};

export default Home;
