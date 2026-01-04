// src/pages/AddProduct.js
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import { auth } from '../config/firebase';
import { useAuth } from '../context/AuthContext';
import {
  Container,
  Paper,
  Typography,
  TextField,
  Button,
  Grid,
  Box,
  MenuItem,
  InputAdornment,
  Switch,
  FormControlLabel,
  CircularProgress,
  Alert,
  Divider,
  Chip,
  IconButton,
  Card,
  CardMedia,
  CardActions,
  Avatar,
  Stack,
  Tooltip,
  InputLabel,
  FormControl,
  FormHelperText,
} from '@mui/material';
import {
  Save as SaveIcon,
  ArrowBack as ArrowBackIcon,
  PhotoCamera as PhotoCameraIcon,
  AttachMoney as MoneyIcon,
  Category as CategoryIcon,
  Inventory as InventoryIcon,
  LocalOffer as LocalOfferIcon,
  Star as StarIcon,
  Description as DescriptionIcon,
  Add as AddIcon,
  Delete as DeleteIcon,
  Upload as UploadIcon,
  Image as ImageIcon,
  Visibility as VisibilityIcon,
} from '@mui/icons-material';

const categories = ['Pottery', 'Woodwork', 'Textile', 'Metalwork', 'Bamboo', 'Jewelry'];
const fallbackImage = 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=800&auto=format&fit=crop&q=60';

const AddProduct = () => {
  const navigate = useNavigate();
  const { currentUser } = useAuth();

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [newImageUrl, setNewImageUrl] = useState('');

  const [product, setProduct] = useState({
    name: '',
    description: '',
    price: '',
    originalPrice: '',
    category: '',
    stock: '',
    featured: false,
    images: [], // Changed from single image to array
    artist: currentUser?.name || '',
  });

  const validate = () => {
    if (!product.name || !product.description || !product.price || !product.category || product.stock === '') {
      return false;
    }
    if (product.images.length === 0) {
      setError('Please add at least one product image.');
      return false;
    }
    return true;
  };

  const handleAddImage = () => {
    if (newImageUrl.trim() && !product.images.includes(newImageUrl)) {
      setProduct({
        ...product,
        images: [...product.images, newImageUrl.trim()]
      });
      setNewImageUrl('');
    }
  };

  const handleRemoveImage = (index) => {
    setProduct({
      ...product,
      images: product.images.filter((_, i) => i !== index)
    });
  };

  const handleSave = async () => {
    if (!validate()) {
      if (!error) setError('Please fill all required fields.');
      return;
    }

    setSaving(true);
    setError('');

    try {
      const token = await auth.currentUser.getIdToken(true);
      await api.post(
        '/api/products/create',
        {
          ...product,
          price: Number(product.price),
          originalPrice: product.originalPrice ? Number(product.originalPrice) : null,
          stock: Number(product.stock),
          title: product.name,
          image: product.images[0], // For backward compatibility
          images: product.images,
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setSuccess('Product published successfully!');
      setTimeout(() => navigate('/products'), 1500);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to publish product.');
      setSaving(false);
    }
  };

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      {/* Header */}
      <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Button
          startIcon={<ArrowBackIcon />}
          onClick={() => navigate('/products')}
          sx={{ borderRadius: 2 }}
        >
          Back to Products
        </Button>
        <Box sx={{ textAlign: 'center', flex: 1 }}>
          <Typography variant="h4" fontWeight={800} sx={{
            background: 'linear-gradient(45deg, #667eea 0%, #764ba2 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            mb: 0.5
          }}>
            Create New Product
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Add a new handmade product to your collection
          </Typography>
        </Box>
        <Box sx={{ width: 100 }} /> {/* Spacer for balance */}
      </Box>

      {/* Alerts */}
      {error && (
        <Alert
          severity="error"
          sx={{ mb: 3, borderRadius: 2 }}
          onClose={() => setError('')}
        >
          {error}
        </Alert>
      )}
      {success && (
        <Alert
          severity="success"
          sx={{ mb: 3, borderRadius: 2 }}
          onClose={() => setSuccess('')}
        >
          {success}
        </Alert>
      )}

      <Grid container spacing={4}>
        {/* FORM SECTION - Left Column */}
        <Grid item xs={12} lg={7}>
          <Paper
            sx={{
              p: 4,
              borderRadius: 3,
              boxShadow: '0 8px 32px rgba(0, 0, 0, 0.08)',
              height: '100%'
            }}
          >
            <Typography
              variant="h5"
              fontWeight={700}
              sx={{
                mb: 3,
                display: 'flex',
                alignItems: 'center',
                gap: 1,
                color: 'primary.main'
              }}
            >
              <LocalOfferIcon />
              Product Information
            </Typography>

            {/* Product Name */}
            <Box sx={{ mb: 3 }}>
              <InputLabel sx={{ mb: 1, fontWeight: 600 }}>Product Name *</InputLabel>
              <TextField
                fullWidth
                placeholder="Enter product name"
                value={product.name}
                onChange={e => setProduct({ ...product, name: e.target.value })}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <LocalOfferIcon color="primary" />
                    </InputAdornment>
                  ),
                }}
                size="medium"
                sx={{
                  '& .MuiOutlinedInput-root': {
                    borderRadius: 2,
                  }
                }}
              />
            </Box>

            {/* Description */}
            <Box sx={{ mb: 3 }}>
              <InputLabel sx={{ mb: 1, fontWeight: 600 }}>Description *</InputLabel>
              <TextField
                fullWidth
                multiline
                rows={5}
                placeholder="Describe your product in detail..."
                value={product.description}
                onChange={e => setProduct({ ...product, description: e.target.value })}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start" sx={{ alignSelf: 'flex-start', mt: 1 }}>
                      <DescriptionIcon color="primary" />
                    </InputAdornment>
                  ),
                }}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    borderRadius: 2,
                  }
                }}
              />
            </Box>

            {/* Category & Stock - 2 columns */}
            <Grid container spacing={3} sx={{ mb: 3 }}>
              <Grid item xs={12} md={6}>
                <InputLabel sx={{ mb: 1, fontWeight: 600 }}>Category *</InputLabel>
                <TextField
                  select
                  fullWidth
                  value={product.category}
                  onChange={e => setProduct({ ...product, category: e.target.value })}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <CategoryIcon color="primary" />
                      </InputAdornment>
                    ),
                  }}
                  size="medium"
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      borderRadius: 2,
                    }
                  }}
                >
                  {categories.map(c => (
                    <MenuItem key={c} value={c}>{c}</MenuItem>
                  ))}
                </TextField>
              </Grid>

              <Grid item xs={12} md={6}>
                <InputLabel sx={{ mb: 1, fontWeight: 600 }}>Stock Quantity *</InputLabel>
                <TextField
                  fullWidth
                  type="number"
                  placeholder="0"
                  value={product.stock}
                  onChange={e => setProduct({ ...product, stock: e.target.value })}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <InventoryIcon color="primary" />
                      </InputAdornment>
                    ),
                  }}
                  size="medium"
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      borderRadius: 2,
                    }
                  }}
                />
              </Grid>
            </Grid>

            <Divider sx={{ my: 3 }} />

            {/* Price Section */}
            <Typography variant="h6" fontWeight={600} sx={{ mb: 2 }}>
              Pricing
            </Typography>

            <Grid container spacing={3} sx={{ mb: 3 }}>
              <Grid item xs={12} md={6}>
                <InputLabel sx={{ mb: 1, fontWeight: 600 }}>Selling Price *</InputLabel>
                <TextField
                  fullWidth
                  type="number"
                  placeholder="0.00"
                  value={product.price}
                  onChange={e => setProduct({ ...product, price: e.target.value })}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <MoneyIcon color="primary" />
                      </InputAdornment>
                    ),
                  }}
                  size="medium"
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      borderRadius: 2,
                    }
                  }}
                />
              </Grid>

              <Grid item xs={12} md={6}>
                <InputLabel sx={{ mb: 1, fontWeight: 600 }}>
                  Original Price
                  <Typography variant="caption" color="text.secondary" sx={{ ml: 1 }}>
                    (Optional)
                  </Typography>
                </InputLabel>
                <TextField
                  fullWidth
                  type="number"
                  placeholder="0.00"
                  value={product.originalPrice}
                  onChange={e => setProduct({ ...product, originalPrice: e.target.value })}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <MoneyIcon color="action" />
                      </InputAdornment>
                    ),
                  }}
                  size="medium"
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      borderRadius: 2,
                    }
                  }}
                />
                {product.originalPrice && product.price && (
                  <FormHelperText sx={{ mt: 1 }}>
                    Discount: {Math.round((1 - product.price / product.originalPrice) * 100)}% off
                  </FormHelperText>
                )}
              </Grid>
            </Grid>

            {/* Featured Switch */}
            <Box sx={{
              mt: 4,
              p: 2,
              bgcolor: product.featured ? 'warning.light' : 'grey.50',
              borderRadius: 2,
              border: '1px solid',
              borderColor: product.featured ? 'warning.main' : 'grey.200',
              transition: 'all 0.3s ease'
            }}>
              <FormControlLabel
                control={
                  <Switch
                    checked={product.featured}
                    onChange={e => setProduct({ ...product, featured: e.target.checked })}
                    color="warning"
                  />
                }
                label={
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <StarIcon color="warning" />
                    <Typography fontWeight={600}>
                      Featured Product
                    </Typography>
                  </Box>
                }
              />
              <Typography variant="body2" color="text.secondary" sx={{ ml: 6, mt: 0.5 }}>
                Featured products are highlighted on the homepage
              </Typography>
            </Box>
          </Paper>
        </Grid>

        {/* IMAGES SECTION - Right Column */}
        <Grid item xs={12} lg={5}>
          <Paper
            sx={{
              p: 4,
              borderRadius: 3,
              boxShadow: '0 8px 32px rgba(0, 0, 0, 0.08)',
              height: '100%'
            }}
          >
            <Typography
              variant="h5"
              fontWeight={700}
              sx={{
                mb: 3,
                display: 'flex',
                alignItems: 'center',
                gap: 1,
                color: 'primary.main'
              }}
            >
              <ImageIcon />
              Product Images
            </Typography>

            {/* Image Upload Area */}
            <Box sx={{ mb: 3 }}>
              <InputLabel sx={{ mb: 1, fontWeight: 600 }}>
                Add Image URL
                <Typography variant="caption" color="text.secondary" sx={{ ml: 1 }}>
                  (At least 1 required)
                </Typography>
              </InputLabel>
              <Box sx={{ display: 'flex', gap: 1, mb: 2 }}>
                <TextField
                  fullWidth
                  placeholder="https://example.com/image.jpg"
                  value={newImageUrl}
                  onChange={e => setNewImageUrl(e.target.value)}
                  size="small"
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      borderRadius: 2,
                    }
                  }}
                />
                <Button
                  variant="contained"
                  startIcon={<AddIcon />}
                  onClick={handleAddImage}
                  disabled={!newImageUrl.trim()}
                  sx={{ borderRadius: 2, minWidth: 100 }}
                >
                  Add
                </Button>
              </Box>
              <FormHelperText>
                You can add up to 10 images. The first image will be used as the main display.
              </FormHelperText>
            </Box>

            {/* Image Thumbnails Grid */}
            {product.images.length > 0 && (
              <Box sx={{ mb: 3 }}>
                <Typography variant="subtitle1" fontWeight={600} sx={{ mb: 2 }}>
                  Uploaded Images ({product.images.length}/10)
                </Typography>
                <Grid container spacing={2}>
                  {product.images.map((img, index) => (
                    <Grid item xs={4} sm={3} key={index}>
                      <Card
                        sx={{
                          position: 'relative',
                          borderRadius: 2,
                          overflow: 'hidden',
                          border: index === 0 ? '2px solid' : '1px solid',
                          borderColor: index === 0 ? 'primary.main' : 'grey.200'
                        }}
                      >
                        <CardMedia
                          component="img"
                          height="100"
                          image={img}
                          alt={`Product ${index + 1}`}
                          sx={{ objectFit: 'cover' }}
                        />
                        {index === 0 && (
                          <Chip
                            label="Main"
                            size="small"
                            color="primary"
                            sx={{
                              position: 'absolute',
                              top: 8,
                              left: 8,
                              fontSize: '0.65rem'
                            }}
                          />
                        )}
                        <CardActions sx={{ p: 0.5, justifyContent: 'center' }}>
                          <Tooltip title="Remove">
                            <IconButton
                              size="small"
                              onClick={() => handleRemoveImage(index)}
                              sx={{
                                bgcolor: 'error.light',
                                '&:hover': { bgcolor: 'error.main' }
                              }}
                            >
                              <DeleteIcon fontSize="small" sx={{ color: 'white' }} />
                            </IconButton>
                          </Tooltip>
                        </CardActions>
                      </Card>
                    </Grid>
                  ))}
                </Grid>
              </Box>
            )}

            {/* Live Preview */}
            <Box sx={{ mt: 4 }}>
              <Typography
                variant="h6"
                fontWeight={600}
                sx={{
                  mb: 2,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1
                }}
              >
                <VisibilityIcon />
                Product Preview
              </Typography>

              <Card sx={{ borderRadius: 2, overflow: 'hidden' }}>
                <CardMedia
                  component="img"
                  height="200"
                  image={product.images[0] || fallbackImage}
                  alt="Product preview"
                  sx={{ objectFit: 'cover' }}
                />
                <Box sx={{ p: 2 }}>
                  <Typography variant="h6" fontWeight={600} gutterBottom>
                    {product.name || 'Product Name'}
                  </Typography>
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{
                      mb: 2,
                      display: '-webkit-box',
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: 'vertical',
                      overflow: 'hidden'
                    }}
                  >
                    {product.description || 'Product description will appear here...'}
                  </Typography>

                  <Stack direction="row" justifyContent="space-between" alignItems="center">
                    <Box>
                      <Typography variant="h6" color="primary" fontWeight={700}>
                        ${product.price || '0.00'}
                      </Typography>
                      {product.originalPrice && (
                        <Typography variant="body2" color="text.secondary" sx={{ textDecoration: 'line-through' }}>
                          ${product.originalPrice}
                        </Typography>
                      )}
                    </Box>

                    <Stack direction="row" spacing={1}>
                      {product.category && (
                        <Chip
                          label={product.category}
                          size="small"
                          sx={{ borderRadius: 1 }}
                        />
                      )}
                      {product.featured && (
                        <Chip
                          label="Featured"
                          color="warning"
                          size="small"
                          sx={{ borderRadius: 1 }}
                        />
                      )}
                    </Stack>
                  </Stack>

                  {product.stock && (
                    <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: 'block' }}>
                      {product.stock} items in stock
                    </Typography>
                  )}
                </Box>
              </Card>
            </Box>
          </Paper>
        </Grid>
      </Grid>

      {/* FIXED ACTION BAR */}
      <Paper
        sx={{
          mt: 4,
          p: 3,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          position: 'sticky',
          bottom: 16,
          borderRadius: 3,
          boxShadow: '0 -4px 20px rgba(0, 0, 0, 0.1)',
          backdropFilter: 'blur(10px)',
          backgroundColor: 'rgba(255, 255, 255, 0.9)',
          zIndex: 1000,
        }}
      >
        <Box>
          <Typography variant="body2" color="text.secondary">
            {product.images.length} images • {product.category || 'No category'} • {product.stock || 0} in stock
          </Typography>
        </Box>

        <Stack direction="row" spacing={2}>
          <Button
            variant="outlined"
            onClick={() => navigate('/products')}
            sx={{ borderRadius: 2, px: 3 }}
          >
            Cancel
          </Button>
          <Button
            variant="contained"
            startIcon={saving ? <CircularProgress size={20} /> : <SaveIcon />}
            disabled={saving}
            onClick={handleSave}
            sx={{
              borderRadius: 2,
              px: 4,
              background: 'linear-gradient(45deg, #667eea 0%, #764ba2 100%)',
              '&:hover': {
                background: 'linear-gradient(45deg, #764ba2 0%, #667eea 100%)',
              }
            }}
          >
            {saving ? 'Publishing...' : 'Publish Product'}
          </Button>
        </Stack>
      </Paper>
    </Container>
  );
};

export default AddProduct;