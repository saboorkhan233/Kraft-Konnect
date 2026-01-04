import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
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
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Divider,
    Chip,
    Card,
    CardMedia,
    CardActions,
    IconButton,
    Stack,
    Tooltip,
    InputLabel,
    FormHelperText,
    Tabs,
    Tab,
    Avatar,
} from '@mui/material';
import {
    Save as SaveIcon,
    Delete as DeleteIcon,
    ArrowBack as ArrowBackIcon,
    PhotoCamera as PhotoCameraIcon,
    AttachMoney as MoneyIcon,
    Category as CategoryIcon,
    Inventory as InventoryIcon,
    LocalOffer as LocalOfferIcon,
    Star as StarIcon,
    Add as AddIcon,
    Visibility as VisibilityIcon,
    Image as ImageIcon,
    Close as CloseIcon,
    Collections as CollectionsIcon,
    DragIndicator as DragIndicatorIcon,
} from '@mui/icons-material';

const categories = ['Pottery', 'Woodwork', 'Textile', 'Metalwork', 'Bamboo', 'Jewelry'];

const EditProduct = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { currentUser } = useAuth();

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [newImageUrl, setNewImageUrl] = useState('');
    const [activeTab, setActiveTab] = useState(0);

    const [product, setProduct] = useState({
        name: '',
        description: '',
        price: '',
        originalPrice: '',
        category: '',
        stock: '',
        featured: false,
        images: [], // Changed from single image to array
        artist: ''
    });

    const [formErrors, setFormErrors] = useState({});

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                setLoading(true);
                const token = await auth.currentUser.getIdToken(true);
                const response = await api.get(`/api/products/get/${id}`, {
                    headers: { Authorization: `Bearer ${token}` }
                });

                const data = response.data;

                // Handle both single image and images array from backend
                const productImages = data.images || (data.image ? [data.image] : []);

                setProduct({
                    name: data.name || data.title || '',
                    description: data.description || '',
                    price: data.price || '',
                    originalPrice: data.originalPrice || '',
                    category: data.category || '',
                    stock: data.stock !== undefined ? data.stock : '',
                    featured: data.featured || false,
                    images: productImages,
                    artist: data.artist || currentUser?.name || ''
                });

                setLoading(false);
            } catch (err) {
                console.error("Failed to fetch product", err);
                setError("Failed to load product details.");
                setLoading(false);
            }
        };

        fetchProduct();
    }, [id, currentUser]);

    const validateForm = () => {
        const errors = {};
        if (!product.name.trim()) errors.name = 'Product name is required';
        if (!product.description.trim()) errors.description = 'Description is required';
        if (!product.price || Number(product.price) <= 0) errors.price = 'Valid price is required';
        if (!product.category) errors.category = 'Category is required';
        if (product.stock === '' || product.stock === null || Number(product.stock) < 0) errors.stock = 'Valid stock quantity is required';
        if (product.images.length === 0) errors.images = 'At least one image is required';

        setFormErrors(errors);
        return Object.keys(errors).length === 0;
    };

    const handleSave = async () => {
        if (!validateForm()) return;

        setSaving(true);
        setError('');
        setSuccess('');

        try {
            const token = await auth.currentUser.getIdToken(true);
            const payload = {
                ...product,
                price: Number(product.price),
                originalPrice: product.originalPrice ? Number(product.originalPrice) : null,
                stock: Number(product.stock),
                title: product.name,
                image: product.images[0], // For backward compatibility
                images: product.images,
            };

            await api.put(`/api/products/update/${id}`, payload, {
                headers: { Authorization: `Bearer ${token}` }
            });

            setSuccess("Product updated successfully!");
            setTimeout(() => navigate('/products'), 1500);
        } catch (err) {
            console.error(err);
            setError(err.response?.data?.error || "Failed to update product.");
            setSaving(false);
        }
    };

    const handleDelete = async () => {
        try {
            const token = await auth.currentUser.getIdToken(true);
            await api.delete(`/api/products/delete/${id}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setDeleteDialogOpen(false);
            navigate('/products');
        } catch (err) {
            console.error(err);
            setError("Failed to delete product.");
        }
    };

    const handleAddImage = () => {
        if (newImageUrl.trim() && !product.images.includes(newImageUrl.trim())) {
            if (product.images.length >= 10) {
                setError('Maximum 10 images allowed');
                return;
            }

            setProduct({
                ...product,
                images: [...product.images, newImageUrl.trim()]
            });
            setNewImageUrl('');
            setFormErrors({ ...formErrors, images: null });
        }
    };

    const handleRemoveImage = (index) => {
        setProduct({
            ...product,
            images: product.images.filter((_, i) => i !== index)
        });
    };

    const handleMoveImage = (fromIndex, toIndex) => {
        const newImages = [...product.images];
        const [movedImage] = newImages.splice(fromIndex, 1);
        newImages.splice(toIndex, 0, movedImage);
        setProduct({ ...product, images: newImages });
    };

    if (loading) {
        return (
            <Box display="flex" justifyContent="center" alignItems="center" minHeight="80vh" flexDirection="column" gap={2}>
                <CircularProgress size={60} />
                <Typography variant="h6" color="text.secondary">
                    Loading product details...
                </Typography>
            </Box>
        );
    }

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
                        Edit Product
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                        Update your product details and images
                    </Typography>
                </Box>
                <Button
                    variant="outlined"
                    color="error"
                    startIcon={<DeleteIcon />}
                    onClick={() => setDeleteDialogOpen(true)}
                    sx={{ borderRadius: 2 }}
                >
                    Delete
                </Button>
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
                {/* FORM SECTION */}
                <Grid item xs={12} lg={6}>
                    <Paper
                        sx={{
                            p: 4,
                            borderRadius: 3,
                            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.08)',
                            height: '100%'
                        }}
                    >
                        <Tabs
                            value={activeTab}
                            onChange={(e, newValue) => setActiveTab(newValue)}
                            sx={{ mb: 3 }}
                        >
                            <Tab
                                label="Basic Info"
                                icon={<LocalOfferIcon />}
                                iconPosition="start"
                            />
                            <Tab
                                label="Pricing & Stock"
                                icon={<MoneyIcon />}
                                iconPosition="start"
                            />
                        </Tabs>

                        {activeTab === 0 && (
                            <>
                                {/* Product Name */}
                                <Box sx={{ mb: 3 }}>
                                    <InputLabel sx={{ mb: 1, fontWeight: 600 }}>
                                        Product Name *
                                        {formErrors.name && (
                                            <Typography variant="caption" color="error" sx={{ ml: 1 }}>
                                                {formErrors.name}
                                            </Typography>
                                        )}
                                    </InputLabel>
                                    <TextField
                                        fullWidth
                                        placeholder="Enter product name"
                                        value={product.name}
                                        onChange={(e) => setProduct({ ...product, name: e.target.value })}
                                        error={!!formErrors.name}
                                        InputProps={{
                                            startAdornment: (
                                                <InputAdornment position="start">
                                                    <LocalOfferIcon color="primary" />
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

                                {/* Description */}
                                <Box sx={{ mb: 3 }}>
                                    <InputLabel sx={{ mb: 1, fontWeight: 600 }}>
                                        Description *
                                        {formErrors.description && (
                                            <Typography variant="caption" color="error" sx={{ ml: 1 }}>
                                                {formErrors.description}
                                            </Typography>
                                        )}
                                    </InputLabel>
                                    <TextField
                                        fullWidth
                                        multiline
                                        rows={5}
                                        placeholder="Describe your product in detail..."
                                        value={product.description}
                                        onChange={(e) => setProduct({ ...product, description: e.target.value })}
                                        error={!!formErrors.description}
                                        sx={{
                                            '& .MuiOutlinedInput-root': {
                                                borderRadius: 2,
                                            }
                                        }}
                                    />
                                </Box>

                                {/* Category */}
                                <Box sx={{ mb: 3 }}>
                                    <InputLabel sx={{ mb: 1, fontWeight: 600 }}>
                                        Category *
                                        {formErrors.category && (
                                            <Typography variant="caption" color="error" sx={{ ml: 1 }}>
                                                {formErrors.category}
                                            </Typography>
                                        )}
                                    </InputLabel>
                                    <TextField
                                        select
                                        fullWidth
                                        value={product.category}
                                        onChange={(e) => setProduct({ ...product, category: e.target.value })}
                                        error={!!formErrors.category}
                                        sx={{
                                            '& .MuiOutlinedInput-root': {
                                                borderRadius: 2,
                                            }
                                        }}
                                    >
                                        {categories.map((option) => (
                                            <MenuItem key={option} value={option}>
                                                {option}
                                            </MenuItem>
                                        ))}
                                    </TextField>
                                </Box>

                                {/* Featured Switch */}
                                <Box sx={{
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
                                                onChange={(e) => setProduct({ ...product, featured: e.target.checked })}
                                                color="warning"
                                            />
                                        }
                                        label={
                                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                                <StarIcon color={product.featured ? "warning" : "action"} />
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
                            </>
                        )}

                        {activeTab === 1 && (
                            <>
                                {/* Price Section */}
                                <Typography variant="h6" fontWeight={600} sx={{ mb: 3 }}>
                                    Pricing & Inventory
                                </Typography>

                                <Grid container spacing={3} sx={{ mb: 4 }}>
                                    <Grid item xs={12} md={6}>
                                        <InputLabel sx={{ mb: 1, fontWeight: 600 }}>
                                            Selling Price *
                                            {formErrors.price && (
                                                <Typography variant="caption" color="error" sx={{ ml: 1 }}>
                                                    {formErrors.price}
                                                </Typography>
                                            )}
                                        </InputLabel>
                                        <TextField
                                            fullWidth
                                            type="number"
                                            placeholder="0.00"
                                            value={product.price}
                                            onChange={(e) => setProduct({ ...product, price: e.target.value })}
                                            error={!!formErrors.price}
                                            InputProps={{
                                                startAdornment: (
                                                    <InputAdornment position="start">
                                                        <MoneyIcon color="primary" />
                                                    </InputAdornment>
                                                ),
                                            }}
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
                                            onChange={(e) => setProduct({ ...product, originalPrice: e.target.value })}
                                            InputProps={{
                                                startAdornment: (
                                                    <InputAdornment position="start">
                                                        <MoneyIcon color="action" />
                                                    </InputAdornment>
                                                ),
                                            }}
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

                                {/* Stock */}
                                <Box sx={{ mb: 3 }}>
                                    <InputLabel sx={{ mb: 1, fontWeight: 600 }}>
                                        Stock Quantity *
                                        {formErrors.stock && (
                                            <Typography variant="caption" color="error" sx={{ ml: 1 }}>
                                                {formErrors.stock}
                                            </Typography>
                                        )}
                                    </InputLabel>
                                    <TextField
                                        fullWidth
                                        type="number"
                                        placeholder="0"
                                        value={product.stock}
                                        onChange={(e) => setProduct({ ...product, stock: e.target.value })}
                                        error={!!formErrors.stock}
                                        InputProps={{
                                            startAdornment: (
                                                <InputAdornment position="start">
                                                    <InventoryIcon color="primary" />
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

                                {/* Product ID Display */}
                                <Box sx={{
                                    mt: 4,
                                    p: 2,
                                    bgcolor: 'grey.50',
                                    borderRadius: 2,
                                    border: '1px solid',
                                    borderColor: 'grey.200'
                                }}>
                                    <Typography variant="body2" color="text.secondary" gutterBottom>
                                        Product ID
                                    </Typography>
                                    <Typography variant="body1" fontWeight={600} fontFamily="monospace">
                                        {id}
                                    </Typography>
                                </Box>
                            </>
                        )}
                    </Paper>
                </Grid>

                {/* IMAGES SECTION */}
                <Grid item xs={12} lg={6}>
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
                            <CollectionsIcon />
                            Product Images ({product.images.length})
                            {formErrors.images && (
                                <Typography variant="caption" color="error" sx={{ ml: 2 }}>
                                    {formErrors.images}
                                </Typography>
                            )}
                        </Typography>

                        {/* Image Upload Area */}
                        <Box sx={{ mb: 3 }}>
                            <InputLabel sx={{ mb: 1, fontWeight: 600 }}>
                                Add Image URL
                                <Typography variant="caption" color="text.secondary" sx={{ ml: 1 }}>
                                    (Drag to reorder, first image is main)
                                </Typography>
                            </InputLabel>
                            <Box sx={{ display: 'flex', gap: 1, mb: 2 }}>
                                <TextField
                                    fullWidth
                                    placeholder="https://example.com/image.jpg"
                                    value={newImageUrl}
                                    onChange={(e) => setNewImageUrl(e.target.value)}
                                    size="small"
                                    sx={{
                                        '& .MuiOutlinedInput-root': {
                                            borderRadius: 2,
                                        }
                                    }}
                                    onKeyPress={(e) => {
                                        if (e.key === 'Enter') {
                                            handleAddImage();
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
                                Add up to 10 images. Drag images to change order.
                            </FormHelperText>
                        </Box>

                        {/* Image Thumbnails Grid */}
                        {product.images.length > 0 ? (
                            <Box sx={{ mb: 4 }}>
                                <Grid container spacing={1}>
                                    {product.images.map((img, index) => (
                                        <Grid item xs={3} key={index}>
                                            <Card
                                                sx={{
                                                    position: 'relative',
                                                    borderRadius: 2,
                                                    overflow: 'hidden',
                                                    border: index === 0 ? '2px solid' : '1px solid',
                                                    borderColor: index === 0 ? 'primary.main' : 'grey.200',
                                                    cursor: 'move',
                                                    height: '100%',
                                                    '&:hover': {
                                                        boxShadow: 3,
                                                        transform: 'translateY(-2px)',
                                                        transition: 'all 0.2s ease'
                                                    }
                                                }}
                                                draggable
                                                onDragStart={(e) => e.dataTransfer.setData('text/plain', index)}
                                                onDragOver={(e) => e.preventDefault()}
                                                onDrop={(e) => {
                                                    e.preventDefault();
                                                    const fromIndex = parseInt(e.dataTransfer.getData('text/plain'));
                                                    const toIndex = index;
                                                    if (fromIndex !== toIndex) {
                                                        handleMoveImage(fromIndex, toIndex);
                                                    }
                                                }}
                                            >
                                                <Box sx={{ position: 'relative', paddingTop: '100%' /* 1:1 Aspect Ratio */ }}>
                                                    <CardMedia
                                                        component="img"
                                                        image={img}
                                                        alt={`Product image ${index + 1}`}
                                                        sx={{
                                                            position: 'absolute',
                                                            top: 0,
                                                            left: 0,
                                                            width: '100%',
                                                            height: '100%',
                                                            objectFit: 'cover'
                                                        }}
                                                        onError={(e) => {
                                                            e.target.src = 'https://via.placeholder.com/150?text=Invalid+Image';
                                                        }}
                                                    />
                                                </Box>
                                                {index === 0 && (
                                                    <Chip
                                                        label="Main"
                                                        size="small"
                                                        color="primary"
                                                        sx={{
                                                            position: 'absolute',
                                                            top: 8,
                                                            left: 8,
                                                            fontSize: '0.65rem',
                                                            fontWeight: 600
                                                        }}
                                                    />
                                                )}
                                                <CardActions sx={{ p: 0.5, justifyContent: 'space-between' }}>
                                                    <Tooltip title="Drag to reorder">
                                                        <IconButton size="small" sx={{ cursor: 'move' }}>
                                                            <DragIndicatorIcon fontSize="small" />
                                                        </IconButton>
                                                    </Tooltip>
                                                    <Tooltip title="Remove">
                                                        <IconButton
                                                            size="small"
                                                            onClick={() => handleRemoveImage(index)}
                                                            sx={{
                                                                bgcolor: 'error.light',
                                                                '&:hover': { bgcolor: 'error.main' }
                                                            }}
                                                        >
                                                            <CloseIcon fontSize="small" sx={{ color: 'white' }} />
                                                        </IconButton>
                                                    </Tooltip>
                                                </CardActions>
                                            </Card>
                                            <Typography variant="caption" color="text.secondary" sx={{ textAlign: 'center', display: 'block', mt: 0.5 }}>
                                                Image {index + 1}
                                            </Typography>
                                        </Grid>
                                    ))}
                                </Grid>
                            </Box>
                        ) : (
                            <Box sx={{
                                mb: 4,
                                p: 6,
                                textAlign: 'center',
                                bgcolor: 'grey.50',
                                borderRadius: 2,
                                border: '2px dashed',
                                borderColor: 'grey.300'
                            }}>
                                <ImageIcon sx={{ fontSize: 48, color: 'grey.400', mb: 2 }} />
                                <Typography color="text.secondary">
                                    No images added yet. Add at least one image.
                                </Typography>
                            </Box>
                        )}

                        {/* Live Preview */}
                        <Divider sx={{ my: 3 }} />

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
                            Live Preview
                        </Typography>

                        <Card sx={{ borderRadius: 2, overflow: 'hidden' }}>
                            <CardMedia
                                component="img"
                                height="200"
                                image={product.images[0] || 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=800&auto=format&fit=crop&q=60'}
                                alt="Product preview"
                                sx={{ objectFit: 'cover' }}
                            />
                            <Box sx={{ p: 2.5 }}>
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
                                    {product.description || 'Product description...'}
                                </Typography>

                                <Stack direction="row" justifyContent="space-between" alignItems="center">
                                    <Box>
                                        <Typography variant="h6" color="primary" fontWeight={700}>
                                            ${product.price || '0.00'}
                                        </Typography>
                                        {product.originalPrice && product.originalPrice > product.price && (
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

                                <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: 'block' }}>
                                    {product.stock || 0} items in stock • {product.images.length} images
                                </Typography>
                            </Box>
                        </Card>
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
                    <Typography variant="caption" color="text.secondary">
                        Editing: {product.name || 'Untitled Product'}
                    </Typography>
                </Box>

                <Stack direction="row" spacing={2}>
                    <Button
                        variant="outlined"
                        onClick={() => navigate('/products')}
                        sx={{ borderRadius: 2, px: 3 }}
                    >
                        Discard Changes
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
                        {saving ? 'Saving...' : 'Save Changes'}
                    </Button>
                </Stack>
            </Paper>

            {/* Delete Confirmation Dialog */}
            <Dialog
                open={deleteDialogOpen}
                onClose={() => setDeleteDialogOpen(false)}
                PaperProps={{
                    sx: { borderRadius: 3 }
                }}
            >
                <DialogTitle sx={{ fontWeight: 700 }}>
                    <DeleteIcon color="error" sx={{ mr: 1, verticalAlign: 'middle' }} />
                    Delete Product
                </DialogTitle>
                <DialogContent>
                    <Typography sx={{ mb: 2 }}>
                        Are you sure you want to delete <strong>{product.name}</strong>?
                    </Typography>
                    <Alert severity="warning" sx={{ borderRadius: 2 }}>
                        This action cannot be undone. All product data including {product.images.length} images will be permanently deleted.
                    </Alert>
                </DialogContent>
                <DialogActions sx={{ p: 3 }}>
                    <Button
                        onClick={() => setDeleteDialogOpen(false)}
                        sx={{ borderRadius: 2 }}
                    >
                        Cancel
                    </Button>
                    <Button
                        onClick={handleDelete}
                        color="error"
                        variant="contained"
                        startIcon={<DeleteIcon />}
                        sx={{ borderRadius: 2 }}
                    >
                        Delete Product
                    </Button>
                </DialogActions>
            </Dialog>
        </Container>
    );
};

export default EditProduct;