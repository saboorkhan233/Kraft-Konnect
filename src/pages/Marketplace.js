// src/pages/Marketplace.js
import React, { useState, useEffect } from 'react';
import {
  Container,
  Grid,
  Card,
  CardContent,
  CardMedia,
  Typography,
  TextField,
  Box,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Pagination,
  Chip,
  IconButton,
  InputAdornment,
  Button,
  Drawer,
  Divider,
  Slider,
  Switch,
  FormControlLabel,
  Checkbox,
  FormGroup,
  Paper
} from '@mui/material';
import {
  Search as SearchIcon,
  Favorite as FavoriteIcon,
  FavoriteBorder as FavoriteBorderIcon,
  ViewList as ViewListIcon,
  ViewModule as ViewModuleIcon,
  Tune as TuneIcon,
  FilterList as FilterListIcon,
  Close as CloseIcon,
  ExpandMore as ExpandMoreIcon,
  LocationOn as LocationIcon,
  Star as StarIcon,
  ArrowForward as ArrowForwardIcon
} from '@mui/icons-material';
import { Link, useNavigate } from 'react-router-dom';
import Footer from '../components/Layout/Footer';
import api from '../services/api';

// Define theme colors based on the image
const themeColors = {
  heroBg: '#6D4C41', // Brown/Bronze
  heroText: '#FFFFFF',
  accentOrange: '#F57C00', // Button/Price color
  accentGreen: '#388E3C', // Sustainable badge
  accentRed: '#D32F2F', // Bestseller badge
  textPrimary: '#333333',
  textSecondary: '#757575',
  cardBg: '#FFFFFF',
  pageBg: '#FAFAFA' // Slightly off-white for page background
};

const Marketplace = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [category, setCategory] = useState({
    Ceramics: true,
    Woodworking: false,
    Textiles: false,
    FineArt: false,
    Jewelry: false
  });
  const [page, setPage] = useState(1);
  const [sortBy, setSortBy] = useState('newest');
  const [viewMode, setViewMode] = useState('grid');
  const [priceRange, setPriceRange] = useState([0, 300]);
  const [wishlist, setWishlist] = useState([]);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Hardcoded for demo if API fails or for extended UI testing
  const demoProducts = [
    { id: 101, name: 'Curve Vase No. 4', artist: 'Studio Klay', price: 85.00, rating: 4.9, image: 'https://www.bing.com/th/id/OIP.6x7T_CNC15_0I2iuebscCAHaHa?w=199&h=211&c=8&rs=1&qlt=90&o=6&dpr=1.2&pid=3.1&rm=2', category: 'Ceramics', isBestseller: true },
    { id: 102, name: 'Oak Serving Bowl', artist: 'Timber & Earth', price: 120.00, rating: 5.0, image: 'https://www.bing.com/th/id/OIP.UZUcI0_mmpraeIMux1EyMQHaE5?w=275&h=211&c=8&rs=1&qlt=90&o=6&dpr=1.2&pid=3.1&rm=2', category: 'Woodworking', isNew: true },
    { id: 103, name: 'Sunset Woven Wall Hanging', artist: 'Loom Life', price: 245.00, rating: 4.7, image: 'https://th.bing.com/th/id/OIP.x6zyA-FV6oGlzu1H6hTwmQHaJ3?w=146&h=195&c=7&r=0&o=7&dpr=1.2&pid=1.7&rm=3', category: 'Textiles' },
    { id: 104, name: 'Matcha Bowl - Moss', artist: 'Zen Clay', price: 45.00, rating: 4.8, image: 'https://th.bing.com/th/id/OIP.5BDTIk24yIukCepuCnBsLwHaHa?w=176&h=180&c=7&r=0&o=7&dpr=1.2&pid=1.7&rm=3', category: 'Ceramics', isSustainable: true },
    { id: 105, name: '"Azure Dreams" Abstract', artist: 'Elena Arts', price: 350.00, rating: 5.0, image: 'https://images.unsplash.com/photo-1579783902614-a3fb39279c42?auto=format&fit=crop&q=80&w=800', category: 'Fine Art' },
    { id: 106, name: 'Geo Brass Earrings', artist: 'Gold & Stone', price: 42.00, rating: 4.6, image: 'https://m.media-amazon.com/images/I/71+Jey3T5WL._AC_SX695_.jpg', category: 'Jewelry', isOneOfAKind: true },
  ];

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await api.get('/api/products');
        const data = response.data;
        setProducts(data.length > 0 ? data.map(p => ({ ...p, rating: p.rating || 4.5, artist: p.artist || 'Unknown Artisan' })) : demoProducts);
      } catch (err) {
        console.error("Error loading products:", err);
        setProducts(demoProducts);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  // Filter Logic
  const filteredProducts = products.filter(product => {
    // 1. Search
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (product.artist && product.artist.toLowerCase().includes(searchTerm.toLowerCase()));

    // 2. Category (Check if any selected category matches)
    // If all are false, show all? Or show none? Usually show all if "All" logic, but here we have specific checkboxes.
    // Let's assume if any key in `category` object is true, we filter by those. If all false, show everything?
    const activeCategories = Object.keys(category).filter(key => category[key]);
    const matchesCategory = activeCategories.length === 0 || activeCategories.some(cat =>
      product.category === cat || (cat === 'Ceramics' && product.category === 'Pottery') // Map pottery to ceramics
    );

    // 3. Price
    const matchesPrice = product.price >= priceRange[0] && product.price <= priceRange[1];

    return matchesSearch && matchesCategory && matchesPrice;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case 'price-low': return a.price - b.price;
      case 'price-high': return b.price - a.price;
      case 'rating': return b.rating - a.rating;
      case 'newest': return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
      default: return 0; // Default order
    }
  });

  const productsPerPage = 12;
  const totalPages = Math.ceil(sortedProducts.length / productsPerPage);
  const startIndex = (page - 1) * productsPerPage;
  const displayedProducts = sortedProducts.slice(startIndex, startIndex + productsPerPage);

  const toggleWishlist = (id) => {
    setWishlist(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
  };

  const handleCategoryChange = (event) => {
    setCategory({ ...category, [event.target.name]: event.target.checked });
  };

  return (
    <Box sx={{ bgcolor: themeColors.pageBg, minHeight: '100vh' }}>

      {/* Hero Section */}
      <Container maxWidth="xl" sx={{ pt: 4, pb: 2 }}>
        <Paper
          sx={{
            position: 'relative',
            bgcolor: themeColors.heroBg,
            color: 'white',
            borderRadius: 4,
            overflow: 'hidden',
            minHeight: 400,
            display: 'flex',
            alignItems: 'center',
            backgroundImage: 'url(https://images.unsplash.com/photo-1493106641515-6b5631de4bb9?q=80&w=2560&auto=format&fit=crop)', // Artisan/Pottery background
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            boxShadow: '0 10px 30px rgba(0,0,0,0.2)'
          }}
        >
          {/* Overlay for text readability */}
          <Box sx={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, bgcolor: 'rgba(62, 39, 35, 0.6)' }} />

          <Grid container sx={{ position: 'relative', zIndex: 1, p: { xs: 4, md: 8 } }}>
            <Grid item xs={12} md={7}>
              <Chip
                label="HANDMADE COLLECTION"
                sx={{
                  bgcolor: themeColors.accentOrange,
                  color: 'white',
                  fontWeight: 'bold',
                  fontSize: '0.75rem',
                  mb: 2,
                  height: 24
                }}
              />
              <Typography variant="h2" component="h1" fontWeight="800" sx={{ mb: 2, lineHeight: 1.1, color: "white", fontSize: { xs: '2.5rem', md: '3.5rem' } }}>
                Browse Unique <br /> Handcrafted Goods
              </Typography>
              <Typography variant="h6" sx={{ mb: 4, maxWidth: 600, opacity: 0.9, fontWeight: 'normal', color: "white" }}>
                Connecting you directly with local artisans. Find your next masterpiece from creators who pour their heart into every piece.
              </Typography>
            </Grid>
            {/* Right side could be empty or have an image element if using <img> instead of background */}
          </Grid>
        </Paper>
      </Container>

      {/* Breadcrumbs could go here */}
      <Container maxWidth="xl" sx={{ py: 2 }}>
        <Typography variant="caption" color="text.secondary">HOME &gt; SHOP ALL</Typography>
      </Container>


      <Container maxWidth="xl" sx={{ pb: 8 }}>
        <Grid container spacing={3}>

          {/* Sidebar Filters */}
          <Grid item xs={12} md={3} sx={{ display: { xs: 'none', md: 'block' } }}>
            <Box sx={{ pr: 2 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                {/* Icon placeholder if needed */}
                <Typography variant="h6" fontWeight="bold">Find Artisan</Typography>
              </Box>

              <TextField
                fullWidth
                placeholder="Artisan or Studio Name"
                variant="outlined"
                size="small"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                InputProps={{
                  endAdornment: <SearchIcon color="action" fontSize="small" />,
                  sx: { borderRadius: 1, bgcolor: 'white', '& fieldset': { borderColor: '#E0E0E0' } }
                }}
                sx={{ mb: 4 }}
              />

              {/* Categories */}
              <Box sx={{ mb: 4 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="subtitle1" fontWeight="bold">Category</Typography>
                  <Typography variant="caption" color="text.secondary" sx={{ cursor: 'pointer', textDecoration: 'underline' }} onClick={() => setCategory({ Ceramics: false, Woodworking: false, Textiles: false, FineArt: false, Jewelry: false })}>Clear</Typography>
                </Box>
                <FormGroup>
                  {Object.keys(category).map((cat) => (
                    <Box key={cat} sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <FormControlLabel
                        control={
                          <Checkbox
                            checked={category[cat]}
                            onChange={handleCategoryChange}
                            name={cat}
                            sx={{
                              color: '#E0E0E0',
                              '&.Mui-checked': { color: themeColors.accentOrange }
                            }}
                          />
                        }
                        label={<Typography variant="body2">{cat}</Typography>}
                      />
                      <Typography variant="caption" color="text.secondary">
                        {/* Mock counts */}
                        {cat === 'Ceramics' ? 42 : cat === 'Woodworking' ? 18 : cat === 'Textiles' ? 35 : cat === 'FineArt' ? 12 : 56}
                      </Typography>
                    </Box>
                  ))}
                </FormGroup>
              </Box>

              {/* Price Range */}
              <Box sx={{ mb: 4 }}>
                <Typography variant="subtitle1" fontWeight="bold" sx={{ mb: 2 }}>Price Range</Typography>
                <Slider
                  value={priceRange}
                  onChange={(e, val) => setPriceRange(val)}
                  valueLabelDisplay="auto"
                  min={0}
                  max={500}
                  sx={{ color: themeColors.accentOrange, mb: 2 }}
                />
                <Box sx={{ display: 'flex', gap: 2 }}>
                  <Box sx={{ border: '1px solid #E0E0E0', borderRadius: 1, p: 1, bgcolor: 'white', flex: 1, textAlign: 'center' }}>
                    <Typography variant="caption" color="text.secondary">$ {priceRange[0]}</Typography>
                  </Box>
                  <Box sx={{ border: '1px solid #E0E0E0', borderRadius: 1, p: 1, bgcolor: 'white', flex: 1, textAlign: 'center' }}>
                    <Typography variant="caption" color="text.secondary">$ {priceRange[1]}</Typography>
                  </Box>
                </Box>
              </Box>

            </Box>
          </Grid>

          {/* Main Content */}
          <Grid item xs={12} md={9} sx={{ width: '100%', maxWidth: { md: '75%' } }}>

            {/* Result Header */}
            {/* Result Header */}
            <Paper elevation={0} sx={{ p: 2, mb: 3, borderRadius: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center', border: '1px solid #E0E0E0' }}>
              <Box>
                <Typography variant="body2">
                  Showing <Box component="span" fontWeight="bold" color={themeColors.accentOrange}>{displayedProducts.length}</Box> results
                </Typography>
                <Typography variant="caption" color="text.secondary">Updated just now</Typography>
              </Box>

              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', bgcolor: '#F5F5F5', borderRadius: 1, px: 1 }}>
                  <Typography variant="caption" color="text.secondary" sx={{ mr: 1, fontWeight: 'bold' }}>Sort by:</Typography>
                  <Select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    variant="standard"
                    disableUnderline
                    sx={{ fontSize: '0.875rem', fontWeight: 'bold' }}
                  >
                    <MenuItem value="newest">Newest</MenuItem>
                    <MenuItem value="popular">Popular</MenuItem>
                    <MenuItem value="price-low">Price: Low to High</MenuItem>
                    <MenuItem value="price-high">Price: High to Low</MenuItem>
                  </Select>
                </Box>

                <Box sx={{ display: 'flex', border: '1px solid #E0E0E0', borderRadius: 1 }}>
                  <IconButton
                    size="small"
                    onClick={() => setViewMode('grid')}
                    sx={{ color: viewMode === 'grid' ? themeColors.accentOrange : 'action.active' }}
                  >
                    <ViewModuleIcon fontSize="small" />
                  </IconButton>
                  <Divider orientation="vertical" flexItem />
                  <IconButton
                    size="small"
                    onClick={() => setViewMode('list')}
                    sx={{ color: viewMode === 'list' ? themeColors.accentOrange : 'action.active' }}
                  >
                    <ViewListIcon fontSize="small" />
                  </IconButton>
                </Box>
              </Box>
            </Paper>

            {/* Products Grid */}
            <Grid container spacing={3} alignItems="stretch" sx={{ '& > .MuiGrid-item': { display: 'flex' } }}>
              {displayedProducts.map((product) => (
                <Grid item key={product.id} xs={12} sm={6} md={4}>
                  <Card
                    elevation={0}
                    sx={{
                      height: 450, // Fixed height for strict uniformity
                      width: '100%',
                      display: 'flex',
                      flexDirection: 'column',
                      borderRadius: 3,
                      border: '1px solid transparent',
                      transition: 'all 0.2s ease',
                      '&:hover': {
                        boxShadow: '0 10px 30px rgba(0,0,0,0.08)',
                        borderColor: '#E0E0E0'
                      }
                    }}
                  >
                    <Box sx={{ position: 'relative' }}>
                      <CardMedia
                        component="img"
                        image={product.image || 'https://via.placeholder.com/300'}
                        alt={product.name}
                        sx={{ height: 280, objectFit: 'cover', borderRadius: 3 }}
                      />
                      {/* Badges */}
                      {product.isBestseller && (
                        <Chip
                          label="BESTSELLER"
                          size="small"
                          sx={{
                            position: 'absolute', top: 12, left: 12,
                            bgcolor: themeColors.accentRed, color: 'white',
                            fontWeight: 'bold', fontSize: '0.65rem', borderRadius: 1, height: 22
                          }}
                        />
                      )}
                      {product.isNew && (
                        <Chip
                          label="NEW"
                          size="small"
                          sx={{
                            position: 'absolute', top: 12, left: 12,
                            bgcolor: themeColors.accentOrange, color: 'white',
                            fontWeight: 'bold', fontSize: '0.65rem', borderRadius: 1, height: 22
                          }}
                        />
                      )}
                      {product.isSustainable && (
                        <Chip
                          label="SUSTAINABLE"
                          size="small"
                          sx={{
                            position: 'absolute', top: 12, left: 12,
                            bgcolor: themeColors.accentGreen, color: 'white',
                            fontWeight: 'bold', fontSize: '0.65rem', borderRadius: 1, height: 22
                          }}
                        />
                      )}
                      {product.isOneOfAKind && (
                        <Chip
                          label="ONE OF A KIND"
                          size="small"
                          sx={{
                            position: 'absolute', top: 12, left: 12,
                            bgcolor: '#212121', color: 'white',
                            fontWeight: 'bold', fontSize: '0.65rem', borderRadius: 1, height: 22
                          }}
                        />
                      )}
                    </Box>

                    <CardContent sx={{ px: 2, py: 2, flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 0.5 }}>
                        <Typography
                          variant="subtitle1"
                          fontWeight="bold"
                          sx={{
                            lineHeight: 1.2,
                            fontSize: '1rem',
                            display: '-webkit-box',
                            WebkitLineClamp: 2,
                            WebkitBoxOrient: 'vertical',
                            overflow: 'hidden',
                            minHeight: '2.4em'
                          }}
                        >
                          {product.name}
                        </Typography>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, flexShrink: 0, ml: 1 }}>
                          <StarIcon sx={{ fontSize: 16, color: themeColors.accentOrange }} />
                          <Typography variant="body2" fontWeight="bold">{product.rating}</Typography>
                        </Box>
                      </Box>

                      <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{
                          mb: 2,
                          minHeight: '1.5em',
                          overflow: 'hidden',
                          whiteSpace: 'nowrap',
                          textOverflow: 'ellipsis'
                        }}
                      >
                        by {product.artist}
                      </Typography>

                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 'auto' }}>
                        <Typography variant="h6" fontWeight="800" color={themeColors.accentOrange}>
                          ${product.price.toFixed(2)}
                        </Typography>
                        <Button
                          size="small"
                          sx={{
                            color: 'text.primary',
                            fontWeight: 'bold',
                            textTransform: 'none',
                            minWidth: 'auto',
                            p: 0,
                            '&:hover': { color: themeColors.accentOrange, bgcolor: 'transparent' }
                          }}
                          onClick={async () => {
                            // Keep existing payment logic but visually it's "Add to Cart"
                            try {
                              try {
                                const resp = await api.post('/paypro/create-payment', { amount: product.price, item_name: product.name, item_description: product.description, order_id: product.id });
                                const { paymentUrl } = resp.data || {};
                                if (paymentUrl) window.location.href = paymentUrl;
                                else throw new Error('No payment URL returned');
                              } catch (err) {
                                throw err;
                              }
                            } catch (err) {
                              console.error('PayFast error:', err);
                              alert('Unable to start payment. Please try again later.');
                            }
                          }}
                        >
                          Add to Cart
                        </Button>
                      </Box>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>

            {/* Load More */}
            <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mt: 6 }}>
              <Typography variant="caption" color="text.secondary" sx={{ mb: 1 }}>
                Showing {displayedProducts.length} of {sortedProducts.length} products
              </Typography>
              {/* Progress bar simulation */}
              <Box sx={{ width: 200, height: 4, bgcolor: '#EEEEEE', borderRadius: 2, mb: 3 }}>
                <Box sx={{ width: '40%', height: '100%', bgcolor: themeColors.accentOrange, borderRadius: 2 }} />
              </Box>

              <Button
                variant="outlined"
                endIcon={<ArrowForwardIcon />}
                sx={{
                  borderRadius: 10,
                  color: 'text.primary',
                  borderColor: '#E0E0E0',
                  px: 4,
                  py: 1,
                  textTransform: 'none',
                  fontWeight: 'bold',
                  '&:hover': { borderColor: themeColors.accentOrange, color: themeColors.accentOrange }
                }}
                onClick={() => setPage(prev => prev + 1)}
                disabled={page >= totalPages}
              >
                Load More Products
              </Button>
            </Box>

          </Grid>
        </Grid>
      </Container>

      <Footer />
    </Box>
  );
};

export default Marketplace;
