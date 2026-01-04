import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import { CssBaseline } from '@mui/material';
import Navbar from './components/Layout/Navbar';
import { AuthProvider } from './context/AuthContext';

// Pages
import Home from './pages/Home';
import Marketplace from './pages/Marketplace';
import ArtistDashboard from './pages/ArtistDashboard';
import ArtistLogin from './pages/ArtistLogin';
import ArtistProfile from './pages/ArtistProfile';
import PublicArtistProfile from './pages/PublicArtistProfile';
import ArtistsPage from './pages/ArtistsPage';
import PaymentPage from './pages/PaymentPage';
import ProductList from './pages/ProductList';
import ProductDetails from './pages/ProductDetails';
import EditProduct from './pages/EditProduct';
import AddProduct from './pages/AddProduct';
import PaymentSuccess from './pages/PaymentSuccess';
import PaymentFailed from './pages/PaymentFailed';

import PromoModal from './components/Promotions/PromoModal';

const theme = createTheme({
  palette: {
    primary: {
      main: '#1A1A1A', // Dark charcoal/black
      contrastText: '#FFFFFF',
    },
    secondary: {
      main: '#D4A373', // Warm tan/gold
      light: '#E9C46A',
      dark: '#BC8A5F',
      contrastText: '#FFFFFF',
    },
    background: {
      default: '#FDFCF6', // Cream white
      paper: '#FFFFFF',
    },
    text: {
      primary: '#1A1A1A',
      secondary: '#6B6B6B',
    },
  },
  typography: {
    fontFamily: '"Inter", "system-ui", "-apple-system", "sans-serif"',
    h1: {
      fontFamily: '"Playfair Display", serif',
      fontWeight: 700,
      fontSize: '4.5rem',
      lineHeight: 1.1,
      color: '#1A1A1A',
    },
    h2: {
      fontFamily: '"Playfair Display", serif',
      fontWeight: 700,
      fontSize: '3.5rem',
      color: '#1A1A1A',
    },
    h3: {
      fontFamily: '"Playfair Display", serif',
      fontWeight: 600,
      fontSize: '2.5rem',
      color: '#1A1A1A',
    },
    h4: {
      fontFamily: '"Playfair Display", serif',
      fontWeight: 600,
      fontSize: '2rem',
      color: '#1A1A1A',
    },
    h5: {
      fontFamily: '"Playfair Display", serif',
      fontWeight: 600,
      fontSize: '1.5rem',
      color: '#1A1A1A',
    },
    button: {
      textTransform: 'none',
      fontWeight: 500,
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: '100px', // More rounded buttons
          padding: '12px 32px',
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: '16px',
          boxShadow: 'none',
          border: '1px solid #EFEFEF',
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
        },
      },
    },
  },
});



function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <AuthProvider>
        <Router>
          <div className="App">
            <PromoModal />
            <Navbar />
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/marketplace" element={<Marketplace />} />
              <Route path="/artist/dashboard" element={<ArtistDashboard />} />
              <Route path="/artist-dashboard" element={<ArtistDashboard />} />
              <Route path="/artist/login" element={<ArtistLogin />} />
              <Route path="/artist/profile" element={<ArtistProfile />} />
              <Route path="/artist-profile" element={<ArtistProfile />} />
              <Route path="/artists" element={<ArtistsPage />} />
              <Route path="/artists/:id" element={<PublicArtistProfile />} />
              <Route path="/products" element={<ProductList />} />
              <Route path="/products/new" element={<AddProduct />} />
              <Route path="/products/edit/:id" element={<EditProduct />} />
              <Route path="/product/:id" element={<ProductDetails />} />
              <Route path="/payment" element={<PaymentPage />} />
              <Route path="/payment-success" element={<PaymentSuccess />} />
              <Route path="/payment-failed" element={<PaymentFailed />} />
            </Routes>
          </div>
        </Router>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;