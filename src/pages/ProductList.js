// src/pages/ProductList.js
import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { auth } from '../config/firebase';
import {
  Container,
  Grid,
  Card,
  CardContent,
  CardMedia,
  Typography,
  Button,
  Box,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Fab,
  IconButton,
  Chip,
  Avatar,
  Tooltip,
  Alert,
  Collapse,
  Divider,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Badge,
  Switch,
  FormControlLabel,
  Tabs,
  Tab,
  InputAdornment,
  CircularProgress,
  LinearProgress,
  Paper,
} from '@mui/material';
import {
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Visibility as VisibilityIcon,
  Star as StarIcon,
  LocalOffer as LocalOfferIcon,
  Search as SearchIcon,
  Close as CloseIcon,
  Inventory as InventoryIcon,
  PhotoCamera as PhotoCameraIcon,
  Save as SaveIcon,
  Cancel as CancelIcon,
  FilterList as FilterListIcon,
  Restore as RestoreIcon,
  AttachMoney as MoneyIcon,
  Category as CategoryIcon,
  Favorite as FavoriteIcon,
  TrendingUp as TrendingUpIcon,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ProductList = () => {
  const { currentUser } = useAuth();
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);

  // ... (keep existing code) ...

  // Fetch products from backend
  const [firebaseInitialized, setFirebaseInitialized] = useState(false);

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((user) => {
      if (user) {
        setFirebaseInitialized(true);
      }
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        if (!auth.currentUser) return;

        const token = await auth.currentUser.getIdToken(true);
        const response = await api.get('/api/products/my-products', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setProducts(response.data);
      } catch (error) {
        console.error("Error fetching products:", error);
      }
    };

    if (firebaseInitialized) {
      fetchProducts();
    }
  }, [firebaseInitialized]);

  const [open, setOpen] = useState(false);
  const [deleteDialog, setDeleteDialog] = useState(false);
  const [productToDelete, setProductToDelete] = useState(null);
  const [editMode, setEditMode] = useState(false);
  const [currentProduct, setCurrentProduct] = useState({});
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [stockFilter, setStockFilter] = useState('All');
  const [featuredFilter, setFeaturedFilter] = useState('All');
  const [tabValue, setTabValue] = useState(0);
  const [formErrors, setFormErrors] = useState({});
  const [imagePreview, setImagePreview] = useState('');
  const [notification, setNotification] = useState({ open: false, message: '', severity: 'success' });

  const categories = ['Pottery', 'Woodwork', 'Textile', 'Metalwork', 'Bamboo', 'Jewelry'];

  // Filter products based on current filters
  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === 'All' || product.category === categoryFilter;

    let matchesStock = true;
    if (stockFilter === 'In Stock') {
      matchesStock = product.stock > 0;
    } else if (stockFilter === 'Low Stock') {
      matchesStock = product.stock > 0 && product.stock < 5;
    } else if (stockFilter === 'Out of Stock') {
      matchesStock = product.stock === 0;
    }

    let matchesFeatured = true;
    if (featuredFilter === 'Featured') {
      matchesFeatured = product.featured === true;
    } else if (featuredFilter === 'Not Featured') {
      matchesFeatured = product.featured === false;
    }

    let matchesTab = true;
    if (tabValue === 1) {
      matchesTab = product.stock <= 5;
    } else if (tabValue === 2) {
      matchesTab = product.stock === 0;
    }

    return matchesSearch && matchesCategory && matchesStock && matchesFeatured && matchesTab;
  });

  // Get unique categories for filter dropdown
  const uniqueCategories = ['All', ...new Set(products.map(p => p.category))];

  const handleAddProduct = () => {
    navigate('/products/new');
  };

  const handleEditProduct = (product) => {
    navigate(`/products/edit/${product.id}`);
  };

  const handleDeleteClick = (product) => {
    setProductToDelete(product);
    setDeleteDialog(true);
  };

  const handleConfirmDelete = async () => {
    if (productToDelete) {
      try {
        const token = await auth.currentUser.getIdToken(true);
        await api.delete(`/api/products/delete/${productToDelete.id}`, {
          headers: { Authorization: `Bearer ${token}` }
        });

        setProducts(products.filter(p => p.id !== productToDelete.id));
        setNotification({
          open: true,
          message: `${productToDelete.name} has been successfully deleted`,
          severity: 'success'
        });
      } catch (error) {
        console.error("Error deleting product:", error);
        setNotification({
          open: true,
          message: 'Failed to delete product',
          severity: 'error'
        });
      }
      setDeleteDialog(false);
      setProductToDelete(null);
    }
  };

  const validateForm = () => {
    const errors = {};
    if (!currentProduct.name) errors.name = 'Product name is required';
    if (!currentProduct.description) errors.description = 'Description is required';
    if (!currentProduct.price) errors.price = 'Price is required';
    if (!currentProduct.category) errors.category = 'Category is required';
    if (!currentProduct.stock && currentProduct.stock !== 0) errors.stock = 'Stock quantity is required';

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSaveProduct = async () => {
    if (!validateForm()) return;

    const formattedProduct = {
      ...currentProduct,
      price: Number(currentProduct.price),
      originalPrice: currentProduct.originalPrice ? Number(currentProduct.originalPrice) : null,
      stock: Number(currentProduct.stock),
      title: currentProduct.name,
    };

    if (editMode) {
      try {
        const token = await auth.currentUser.getIdToken(true);
        await api.put(`/api/products/update/${currentProduct.id}`, formattedProduct, {
          headers: { Authorization: `Bearer ${token}` }
        });

        setProducts(products.map(p => p.id === currentProduct.id ? formattedProduct : p));
        setNotification({
          open: true,
          message: 'Product updated successfully!',
          severity: 'success'
        });
      } catch (error) {
        console.error("Error updating product:", error);
        setNotification({
          open: true,
          message: 'Failed to update product',
          severity: 'error'
        });
      }
    } else {
      try {
        if (!auth.currentUser) {
          throw new Error("No user logged in");
        }
        const token = await auth.currentUser.getIdToken(true);
        const response = await api.post('/api/products/create', formattedProduct, {
          headers: { Authorization: `Bearer ${token}` }
        });

        if (response.data.success) {
          const newProduct = {
            ...formattedProduct,
            id: response.data.product.id || Date.now(),
            views: 0,
            orders: 0,
            rating: 0,
            reviews: 0,
          };
          setProducts([...products, newProduct]);
          setNotification({
            open: true,
            message: 'New product added successfully to Database!',
            severity: 'success'
          });
        }
      } catch (error) {
        console.error("Error creating product:", error);
        setNotification({
          open: true,
          message: 'Failed to save product to database: ' + (error.response?.data?.error || error.message),
          severity: 'error'
        });
        return;
      }
    }

    setOpen(false);
  };

  const handleImageChange = (e) => {
    const imageUrl = e.target.value;
    setCurrentProduct({ ...currentProduct, image: imageUrl });
    if (imageUrl) {
      setImagePreview(imageUrl);
    } else {
      setImagePreview('');
    }
  };

  const getStockStatus = (stock) => {
    if (stock === 0) return { label: 'Out of Stock', color: 'error', bg: 'linear-gradient(135deg, #ff6b6b 0%, #ee5a52 100%)' };
    if (stock < 5) return { label: 'Low Stock', color: 'warning', bg: 'linear-gradient(135deg, #feca57 0%, #ff9ff3 100%)' };
    return { label: 'In Stock', color: 'success', bg: 'linear-gradient(135deg, #00b894 0%, #00cec9 100%)' };
  };

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  const clearFilters = () => {
    setSearchTerm('');
    setCategoryFilter('All');
    setStockFilter('All');
    setFeaturedFilter('All');
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(price);
  };

  const getCategoryColor = (category) => {
    const colors = {
      'Pottery': '#e17055',
      'Woodwork': '#00b894',
      'Textile': '#fdcb6e',
      'Metalwork': '#6c5ce7',
      'Bamboo': '#a29bfe',
      'Jewelry': '#fd79a8',
      default: '#ddd'
    };
    return colors[category] || colors.default;
  };

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
        <Box>
          <Typography
            variant="h3"
            component="h1"
            fontWeight="900"
            sx={{
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              mb: 1
            }}
          >
            My Products
          </Typography>
          <Typography variant="h6" color="text.secondary" fontWeight="300">
            Manage your handmade masterpieces ✨
          </Typography>
        </Box>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={handleAddProduct}
          sx={{
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            boxShadow: '0 10px 30px rgba(102, 126, 234, 0.4)',
            borderRadius: 3,
            fontWeight: 700,
            px: 4,
            py: 1.5,
            textTransform: 'none',
            fontSize: '1.1rem',
            '&:hover': {
              transform: 'translateY(-2px)',
              boxShadow: '0 15px 40px rgba(102, 126, 234, 0.6)',
            }
          }}
        >
          Add Product
        </Button>
      </Box>

      <Collapse in={notification.open}>
        <Alert
          severity={notification.severity}
          sx={{ mb: 4, borderRadius: 3 }}
          onClose={() => setNotification({ ...notification, open: false })}
        >
          {notification.message}
        </Alert>
      </Collapse>

      {/* Filters and Search */}
      <Paper elevation={0} sx={{
        mb: 4,
        p: 3,
        borderRadius: 3,
        background: 'rgba(255, 255, 255, 0.6)',
        backdropFilter: 'blur(20px)',
        border: '1px solid rgba(255, 255, 255, 0.2)'
      }}>
        <Grid container spacing={2} alignItems="center">
          <Grid item xs={12} md={4}>
            <TextField
              fullWidth
              placeholder="Search your products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon sx={{ color: 'text.secondary' }} />
                  </InputAdornment>
                ),
              }}
              sx={{
                '& .MuiOutlinedInput-root': {
                  borderRadius: 3,
                  background: 'rgba(255, 255, 255, 0.8)',
                  backdropFilter: 'blur(10px)'
                }
              }}
            />
          </Grid>
          {/* ... rest of filters remain the same ... */}
          <Grid item xs={12} sm={4} md={2}>
            <FormControl fullWidth>
              <InputLabel>Category</InputLabel>
              <Select
                value={categoryFilter}
                label="Category"
                onChange={(e) => setCategoryFilter(e.target.value)}
              >
                {uniqueCategories.map((cat) => (
                  <MenuItem key={cat} value={cat}>
                    {cat}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12} sm={4} md={2}>
            <FormControl fullWidth>
              <InputLabel>Stock</InputLabel>
              <Select
                value={stockFilter}
                label="Stock"
                onChange={(e) => setStockFilter(e.target.value)}
              >
                <MenuItem value="All">All Stock</MenuItem>
                <MenuItem value="In Stock">In Stock</MenuItem>
                <MenuItem value="Low Stock">Low Stock</MenuItem>
                <MenuItem value="Out of Stock">Out of Stock</MenuItem>
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12} sm={4} md={2}>
            <FormControl fullWidth>
              <InputLabel>Featured</InputLabel>
              <Select
                value={featuredFilter}
                label="Featured"
                onChange={(e) => setFeaturedFilter(e.target.value)}
              >
                <MenuItem value="All">All</MenuItem>
                <MenuItem value="Featured">Featured</MenuItem>
                <MenuItem value="Not Featured">Not Featured</MenuItem>
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12} md={2}>
            <Button
              variant="outlined"
              fullWidth
              startIcon={<RestoreIcon />}
              onClick={clearFilters}
              sx={{
                borderRadius: 3,
                borderColor: 'primary.main',
                color: 'primary.main',
                fontWeight: 600,
                textTransform: 'none',
                py: 1.2,
                '&:hover': {
                  background: 'primary.main',
                  color: 'white'
                }
              }}
            >
              Clear Filters
            </Button>
          </Grid>
        </Grid>
      </Paper>

      {/* Enhanced Tabs */}
      <Paper elevation={0} sx={{
        mb: 4,
        borderRadius: 3,
        background: 'rgba(255, 255, 255, 0.6)',
        backdropFilter: 'blur(20px)',
        border: '1px solid rgba(255, 255, 255, 0.2)'
      }}>
        <Tabs
          value={tabValue}
          onChange={handleTabChange}
          sx={{ '& .MuiTabs-indicator': { background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', height: 3 } }}
        >
          <Tab
            label={
              <Badge badgeContent={products.length} sx={{ '& .MuiBadge-badge': { fontSize: '0.75rem', minWidth: 20, height: 20 } }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, fontWeight: 600 }}>
                  All Products
                </Box>
              </Badge>
            }
          />
          <Tab
            label={
              <Badge badgeContent={products.filter(p => p.stock > 0 && p.stock < 5).length} color="warning">
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, fontWeight: 600 }}>
                  Low Stock
                </Box>
              </Badge>
            }
          />
          <Tab
            label={
              <Badge badgeContent={products.filter(p => p.stock === 0).length} color="error">
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, fontWeight: 600 }}>
                  Out of Stock
                </Box>
              </Badge>
            }
          />
        </Tabs>
      </Paper>

      {/* Results count */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4, px: 2, py: 2 }}>
        <Typography variant="h6" fontWeight="700" color="primary.main">
          Showing <strong>{filteredProducts.length}</strong> of <strong>{products.length}</strong> products
        </Typography>
        <Box sx={{ display: 'flex', gap: 2, fontSize: '0.9rem' }}>
          <Typography color="warning.main">
            Low: <strong>{products.filter(p => p.stock < 5 && p.stock > 0).length}</strong>
          </Typography>
          <Typography color="error.main">
            Out: <strong>{products.filter(p => p.stock === 0).length}</strong>
          </Typography>
        </Box>
      </Box>

      {/* ENHANCED PRODUCTS GRID */}
      <Grid container spacing={4}>
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product, index) => {
            const stockStatus = getStockStatus(product.stock);
            const delay = index * 50; // Staggered animation

            return (
              <Grid item key={product.id} xs={12} sm={12} md={6} lg={4}>
                <Card
                  onClick={() => navigate(`/product/${product.id}`)}
                  sx={{
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    borderRadius: 4,
                    position: 'relative',
                    overflow: 'hidden',
                    background: 'rgba(255, 255, 255, 0.1)',
                    backdropFilter: 'blur(20px)',
                    border: '1px solid rgba(255, 255, 255, 0.2)',
                    animation: `fadeInUp 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275) ${delay}ms both`,
                    cursor: 'pointer',
                    transition: 'all 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
                    boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
                    '&:before': {
                      content: '""',
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      right: 0,
                      height: '1px',
                      background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.5), transparent)'
                    },
                    '&:hover': {
                      transform: 'translateY(-12px) scale(1.02)',
                      boxShadow: '0 25px 50px rgba(0,0,0,0.2)',
                      background: 'rgba(255, 255, 255, 0.15)',
                      '& .glass-overlay': {
                        opacity: 1,
                        transform: 'translateY(0)',
                      },
                      '& .action-buttons': {
                        opacity: 1,
                        transform: 'translateY(0)',
                      }
                    }
                  }}
                >
                  {/* Premium Image Container */}
                  <Box sx={{
                    position: 'relative',
                    pt: '60%',
                    overflow: 'hidden',
                    '&:after': {
                      content: '""',
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      right: 0,
                      bottom: 0,
                      background: 'linear-gradient(135deg, rgba(102,126,234,0.1) 0%, rgba(118,75,162,0.1) 100%)',
                      opacity: 0,
                      transition: 'opacity 0.4s ease',
                    },
                    '&:hover:after': {
                      opacity: 1
                    }
                  }}>

                    {/* Featured Badge */}
                    {product.featured && (
                      <Chip
                        label="✨ FEATURED"
                        size="small"
                        sx={{
                          position: 'absolute',
                          top: 16,
                          left: 16,
                          zIndex: 3,
                          fontWeight: 800,
                          fontSize: '0.65rem',
                          height: 24,
                          background: 'linear-gradient(135deg, #ffd700 0%, #ffed4e 100%)',
                          color: '#333',
                          textTransform: 'uppercase',
                          letterSpacing: '1px',
                          boxShadow: '0 4px 20px rgba(255,215,0,0.4)',
                          border: 'none',
                          animation: 'pulse 2s infinite'
                        }}
                      />
                    )}

                    {/* Category Badge */}
                    <Chip
                      label={product.category}
                      size="small"
                      sx={{
                        position: 'absolute',
                        top: 16,
                        right: 16,
                        zIndex: 3,
                        height: 24,
                        fontSize: '0.65rem',
                        fontWeight: 700,
                        background: `linear-gradient(135deg, ${getCategoryColor(product.category)}, ${getCategoryColor(product.category)}ee)`,
                        color: 'white',
                        textTransform: 'uppercase',
                        letterSpacing: '0.5px',
                        boxShadow: `0 4px 15px ${getCategoryColor(product.category)}20`,
                        border: 'none'
                      }}
                    />

                    {/* Image */}
                    <CardMedia
                      component="img"
                      image={product.image || 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=800&auto=format&fit=crop&q=80'}
                      alt={product.name}
                      sx={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        transition: 'transform 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
                        filter: 'brightness(0.9) contrast(1.1)',
                        '&:hover': {
                          transform: 'scale(1.1)',
                        }
                      }}
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=800&auto=format&fit=crop&q=80';
                      }}
                    />

                    {/* Glassmorphism Action Overlay */}
                    <Box className="glass-overlay" sx={{
                      position: 'absolute',
                      bottom: 0,
                      left: 0,
                      right: 0,
                      p: 3,
                      background: 'rgba(255, 255, 255, 0.1)',
                      backdropFilter: 'blur(20px)',
                      borderTop: '1px solid rgba(255, 255, 255, 0.2)',
                      opacity: 0,
                      transform: 'translateY(20px)',
                      transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
                      display: 'flex',
                      gap: 2,
                      justifyContent: 'center'
                    }}>
                      <Tooltip title="Edit Product">
                        <IconButton
                          className="action-buttons"
                          size="medium"
                          sx={{
                            background: 'rgba(255, 255, 255, 0.9)',
                            backdropFilter: 'blur(10px)',
                            color: 'primary.main',
                            width: 44,
                            height: 44,
                            boxShadow: '0 8px 25px rgba(0,0,0,0.15)',
                            transition: 'all 0.3s ease',
                            opacity: 0,
                            transform: 'translateY(10px)',
                            '&:hover': {
                              transform: 'translateY(-2px) scale(1.05)',
                              background: 'rgba(255, 255, 255, 1)',
                              boxShadow: '0 12px 35px rgba(0,0,0,0.25)',
                            }
                          }}
                          onClick={(e) => {
                            e.stopPropagation();
                            handleEditProduct(product);
                          }}
                        >
                          <EditIcon />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title="Delete Product">
                        <IconButton
                          className="action-buttons"
                          size="medium"
                          sx={{
                            background: 'rgba(255, 107, 107, 0.9)',
                            backdropFilter: 'blur(10px)',
                            color: 'white',
                            width: 44,
                            height: 44,
                            boxShadow: '0 8px 25px rgba(255, 107, 107, 0.4)',
                            transition: 'all 0.3s ease',
                            opacity: 0,
                            transform: 'translateY(10px)',
                            '&:hover': {
                              transform: 'translateY(-2px) scale(1.05)',
                              background: 'rgba(255, 107, 107, 1)',
                              boxShadow: '0 12px 35px rgba(255, 107, 107, 0.6)',
                            }
                          }}
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDeleteClick(product);
                          }}
                        >
                          <DeleteIcon />
                        </IconButton>
                      </Tooltip>
                    </Box>
                  </Box>

                  {/* Enhanced Content */}
                  <CardContent sx={{
                    p: 3,
                    flexGrow: 1,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 2.5,
                    background: 'rgba(255, 255, 255, 0.05)',
                    backdropFilter: 'blur(10px)',
                    borderTop: '1px solid rgba(255, 255, 255, 0.1)'
                  }}>

                    {/* Product Title & Artist */}
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                      <Box sx={{ flex: 1 }}>
                        <Typography
                          variant="h5"
                          fontWeight="800"
                          sx={{
                            color: 'text.primary',
                            lineHeight: 1.2,
                            mb: 0.5,
                            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent'
                          }}
                        >
                          {product.name}
                        </Typography>
                        <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 500 }}>
                          by <strong>{product.artist || currentUser?.name || 'You'}</strong>
                        </Typography>
                      </Box>
                    </Box>

                    {/* Premium Stats Cards */}
                    <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 1.5 }}>
                      <Paper
                        elevation={0}
                        sx={{
                          p: 2,
                          textAlign: 'center',
                          borderRadius: 2,
                          background: 'rgba(255, 255, 255, 0.1)',
                          backdropFilter: 'blur(10px)',
                          border: '1px solid rgba(255, 255, 255, 0.2)',
                          transition: 'all 0.3s ease',
                          '&:hover': {
                            transform: 'translateY(-2px)',
                            background: 'rgba(255, 255, 255, 0.2)'
                          }
                        }}
                      >
                        <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 0.5, fontSize: '0.7rem' }}>
                          Views
                        </Typography>
                        <Typography variant="h6" fontWeight="800" color="primary.main">
                          {product.views || 0}
                        </Typography>
                      </Paper>

                      <Paper
                        elevation={0}
                        sx={{
                          p: 2,
                          textAlign: 'center',
                          borderRadius: 2,
                          background: 'rgba(255, 255, 255, 0.1)',
                          backdropFilter: 'blur(10px)',
                          border: '1px solid rgba(255, 255, 255, 0.2)',
                          transition: 'all 0.3s ease',
                          '&:hover': {
                            transform: 'translateY(-2px)',
                            background: 'rgba(255, 255, 255, 0.2)'
                          }
                        }}
                      >
                        <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 0.5, fontSize: '0.7rem' }}>
                          Orders
                        </Typography>
                        <Typography variant="h6" fontWeight="800" color="success.main">
                          {product.orders || 0}
                        </Typography>
                      </Paper>

                      <Paper
                        elevation={0}
                        sx={{
                          p: 2,
                          textAlign: 'center',
                          borderRadius: 2,
                          background: 'rgba(255, 255, 255, 0.1)',
                          backdropFilter: 'blur(10px)',
                          border: '1px solid rgba(255, 255, 255, 0.2)',
                          transition: 'all 0.3s ease',
                          '&:hover': {
                            transform: 'translateY(-2px)',
                            background: 'rgba(255, 255, 255, 0.2)'
                          }
                        }}
                      >
                        <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 0.5, fontSize: '0.7rem' }}>
                          Rating
                        </Typography>
                        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 0.5 }}>
                          <Typography variant="h6" fontWeight="800" color="warning.main">
                            {product.rating || '0.0'}
                          </Typography>
                          <StarIcon sx={{ fontSize: 16, color: 'warning.main' }} />
                        </Box>
                      </Paper>
                    </Box>

                    {/* Price & Stock - Bottom Bar */}
                    <Box sx={{
                      mt: 'auto',
                      pt: 2,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      pb: 1
                    }}>
                      <Box>
                        <Typography
                          variant="h4"
                          fontWeight="900"
                          sx={{
                            background: 'linear-gradient(135deg, #00b894 0%, #00cec9 100%)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            lineHeight: 1
                          }}
                        >
                          {formatPrice(product.price)}
                        </Typography>
                        {product.originalPrice && (
                          <Typography
                            variant="body2"
                            sx={{
                              textDecoration: 'line-through',
                              color: 'text.secondary',
                              fontSize: '0.85rem',
                              mt: 0.5
                            }}
                          >
                            {formatPrice(product.originalPrice)}
                          </Typography>
                        )}
                      </Box>

                      <Box sx={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'flex-end',
                        gap: 0.5
                      }}>
                        <Chip
                          label={stockStatus.label}
                          size="small"
                          sx={{
                            height: 28,
                            fontWeight: 700,
                            fontSize: '0.75rem',
                            background: stockStatus.bg,
                            color: 'white',
                            textTransform: 'uppercase',
                            letterSpacing: '0.5px',
                            boxShadow: '0 4px 15px rgba(0,0,0,0.2)'
                          }}
                        />
                        {product.stock > 0 && (
                          <Typography variant="caption" color="text.secondary" fontWeight="600">
                            {product.stock} available
                          </Typography>
                        )}
                      </Box>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            );
          })
        ) : (
          <Grid item xs={12}>
            <Paper
              elevation={0}
              sx={{
                textAlign: 'center',
                py: 12,
                borderRadius: 4,
                background: 'rgba(255, 255, 255, 0.1)',
                backdropFilter: 'blur(20px)',
                border: '2px dashed rgba(255, 255, 255, 0.3)'
              }}
            >
              <Typography variant="h4" color="text.secondary" sx={{ mb: 2, fontWeight: 300 }}>
                No products found ✨
              </Typography>
              <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
                Start creating your first masterpiece
              </Typography>
              <Button
                variant="contained"
                size="large"
                sx={{
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  boxShadow: '0 10px 30px rgba(102, 126, 234, 0.4)',
                  borderRadius: 3,
                  fontWeight: 700,
                  px: 5,
                  py: 1.5,
                  '&:hover': {
                    boxShadow: '0 15px 40px rgba(102, 126, 234, 0.6)',
                  }
                }}
                startIcon={<AddIcon />}
                onClick={handleAddProduct}
              >
                Create First Product
              </Button>
            </Paper>
          </Grid>
        )}
      </Grid>

      {/* Rest of dialogs remain the same... */}
      {/* Add/Edit Product Dialog */}
      <Dialog open={open} onClose={() => setOpen(false)} maxWidth="md" fullWidth>
        {/* Dialog content remains the same */}
        <DialogTitle>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Typography variant="h5">
              {editMode ? '✏️ Edit Product' : '✨ Add New Product'}
            </Typography>
            <IconButton onClick={() => setOpen(false)}>
              <CloseIcon />
            </IconButton>
          </Box>
        </DialogTitle>
        {/* ... rest of dialog content ... */}
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog open={deleteDialog} onClose={() => setDeleteDialog(false)}>
        <DialogTitle>
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <DeleteIcon color="error" sx={{ mr: 1 }} />
            Confirm Delete
          </Box>
        </DialogTitle>
        <DialogContent>
          <Typography>
            Are you sure you want to delete the product "{productToDelete?.name}"?
            This action cannot be undone.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button variant="outlined" onClick={() => setDeleteDialog(false)}>
            Cancel
          </Button>
          <Button variant="contained" color="error" onClick={handleConfirmDelete} startIcon={<DeleteIcon />}>
            Delete
          </Button>
        </DialogActions>
      </Dialog>

      {/* Add CSS animations */}
      <style jsx global>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes pulse {
          0%, 100% {
            opacity: 1;
            transform: scale(1);
          }
          50% {
            opacity: 0.8;
            transform: scale(1.05);
          }
        }
        
        .glass-overlay {
          transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275) !important;
        }
      `}</style>
    </Container>
  );
};

export default ProductList;