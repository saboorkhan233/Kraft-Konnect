import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../services/api';
import {
    Container,
    Grid,
    Box,
    Typography,
    Button,
    Rating,
    Chip,
    Avatar,
    Divider,
    IconButton,
    Stack,
    CircularProgress,
    Tabs,
    Tab,
} from '@mui/material';
import {
    ShoppingCart,
    ChevronRight,
    MailOutline,
    LocalShippingOutlined,
    Verified,
    RestorePageOutlined,
    GrassOutlined,
    Add,
    Remove,
    PlayCircleOutline,
    ErrorOutline,
} from '@mui/icons-material';
import { Pause, PlayArrow, ArrowBackIosNew, ArrowForwardIos } from '@mui/icons-material';


const ProductDetails = () => {
    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const [relatedProducts, setRelatedProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [mainImage, setMainImage] = useState('');
    const [quantity, setQuantity] = useState(1);
    const [activeTab, setActiveTab] = useState(0);
    const images = React.useMemo(() => {
        if (!product) return [];
        if (product.images && product.images.length > 0) return product.images;
        if (product.image) return [product.image];
        return [];
    }, [product]);

    const [currentIndex, setCurrentIndex] = useState(0);
    const [isPlaying, setIsPlaying] = useState(true);




    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const [productRes, allProductsRes] = await Promise.all([
                    api.get(`/api/products/get/${id}`),
                    api.get(`/api/products/my-products`)
                ]);
                setProduct(productRes.data);
                setMainImage(productRes.data.images?.[0] || productRes.data.image);
                setRelatedProducts(
                    allProductsRes.data.filter(p => p.id !== Number(id)).slice(0, 6)
                );
            } catch {
                setProduct(null);
            } finally {
                setLoading(false);
            }
        };
        fetchProduct();
        window.scrollTo(0, 0);
    }, [id]);

    if (loading) {
        return (
            <Box minHeight="70vh" display="flex" alignItems="center" justifyContent="center">
                <CircularProgress />
            </Box>
        );
    }

    if (!product) {
        return (
            <Container sx={{ py: 12, textAlign: 'center' }}>
                <ErrorOutline sx={{ fontSize: 64 }} />
                <Typography variant="h6">Product not found</Typography>
            </Container>
        );
    }

    return (
        <Container maxWidth="xl" sx={{ py: 6 }}>
            <Grid container spacing={8}>
                {/* LEFT COLUMN */}
                <Grid item xs={12} md={7}>
                    <Box
                        sx={{ position: 'relative', mb: 2 }}
                        onMouseEnter={() => setIsPlaying(false)}
                        onMouseLeave={() => setIsPlaying(true)}
                    >
                        <Chip
                            label="BEST SELLER"
                            sx={{
                                position: 'absolute',
                                top: 16,
                                left: 16,
                                fontSize: 10,
                                fontWeight: 800,
                                bgcolor: '#fff',
                                borderRadius: '4px',
                                zIndex: 2,
                            }}
                        />

                        {/* IMAGE CONTAINER */}
                        <Box
                            sx={{
                                bgcolor: '#F9FAFB',
                                borderRadius: 4,
                                aspectRatio: '4 / 3',
                                overflow: 'hidden',
                                position: 'relative',
                            }}
                        >
                            <img
                                src={images[currentIndex]}
                                alt={product.name}
                                style={{
                                    width: '100%',
                                    height: '100%',
                                    objectFit: 'contain',
                                    transition: 'opacity 0.5s ease',
                                }}
                            />

                            {/* PREV */}
                            <IconButton
                                onClick={() =>
                                    setCurrentIndex(i => (i === 0 ? images.length - 1 : i - 1))
                                }
                                sx={{
                                    position: 'absolute',
                                    top: '50%',
                                    left: 12,
                                    transform: 'translateY(-50%)',
                                    bgcolor: '#fff',
                                    boxShadow: 1,
                                    '&:hover': { bgcolor: '#F3F4F6' },
                                }}
                            >
                                <ArrowBackIosNew fontSize="small" />
                            </IconButton>

                            {/* NEXT */}
                            <IconButton
                                onClick={() =>
                                    setCurrentIndex(i => (i + 1) % images.length)
                                }
                                sx={{
                                    position: 'absolute',
                                    top: '50%',
                                    right: 12,
                                    transform: 'translateY(-50%)',
                                    bgcolor: '#fff',
                                    boxShadow: 1,
                                    '&:hover': { bgcolor: '#F3F4F6' },
                                }}
                            >
                                <ArrowForwardIos fontSize="small" />
                            </IconButton>

                            {/* PLAY / PAUSE */}
                            <IconButton
                                onClick={() => setIsPlaying(p => !p)}
                                sx={{
                                    position: 'absolute',
                                    bottom: 12,
                                    right: 12,
                                    bgcolor: '#fff',
                                    boxShadow: 1,
                                    '&:hover': { bgcolor: '#F3F4F6' },
                                }}
                            >
                                {isPlaying ? <Pause fontSize="small" /> : <PlayArrow fontSize="small" />}
                            </IconButton>
                        </Box>
                    </Box>


                    <Stack direction="row" spacing={1.5} sx={{ mb: 6 }}>
                        {(product.images || [product.image]).map((img, i) => (
                            <Box
                                key={i}
                                onClick={() => {
                                    setCurrentIndex(i);
                                    setIsPlaying(false);
                                }}

                                sx={{
                                    width: 72,
                                    height: 72,
                                    borderRadius: 2,
                                    overflow: 'hidden',
                                    cursor: 'pointer',
                                    border: currentIndex === i
                                        ? '2px solid #F97316'
                                        : '1px solid #E5E7EB',

                                }}
                            >
                                <img src={img} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                            </Box>
                        ))}
                        <Box
                            sx={{
                                width: 72,
                                height: 72,
                                borderRadius: 2,
                                bgcolor: '#F3F4F6',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                border: '1px solid #E5E7EB',
                            }}
                        >
                            <PlayCircleOutline sx={{ color: '#9CA3AF' }} />
                        </Box>
                    </Stack>

                    <Tabs
                        value={activeTab}
                        onChange={(e, v) => setActiveTab(v)}
                        sx={{
                            borderBottom: '1px solid #E5E7EB',
                            '& .MuiTabs-indicator': { bgcolor: '#F97316', height: 3 },
                        }}
                    >
                        <Tab label="The Story" />
                        <Tab label="Materials & Care" />
                        <Tab label="Shipping & Returns" />
                    </Tabs>

                    <Box sx={{ py: 3 }}>
                        {activeTab === 0 && (
                            <>
                                <Typography sx={{ color: '#4B5563', lineHeight: 1.7, mb: 2 }}>
                                    {product.description}
                                </Typography>
                                <Typography sx={{ color: '#4B5563', lineHeight: 1.7 }}>
                                    Hand-finished with five coats of food-safe tung oil and beeswax.
                                </Typography>
                            </>
                        )}
                    </Box>

                    <Box sx={{ border: '1px solid #F3F4F6', borderRadius: 3, p: 3 }}>
                        <Typography
                            sx={{
                                fontSize: 11,
                                fontWeight: 800,
                                letterSpacing: '0.15em',
                                color: '#F97316',
                                mb: 2,
                            }}
                        >
                            SPECS
                        </Typography>

                        <Grid container spacing={2}>
                            {[
                                ['Diameter', '12 inches'],
                                ['Height', '4.5 inches'],
                                ['Weight', '2.1 lbs'],
                                ['Finish', 'Tung Oil & Beeswax'],
                            ].map(([label, value]) => (
                                <Grid item xs={6} sm={3} key={label}>
                                    <Typography sx={{ fontSize: 12, color: '#6B7280' }}>{label}</Typography>
                                    <Typography sx={{ fontWeight: 700 }}>{value}</Typography>
                                </Grid>
                            ))}
                        </Grid>
                    </Box>
                </Grid>

                {/* RIGHT COLUMN */}
                <Grid item xs={12} md={5}>
                    <Box sx={{ position: 'sticky', top: 32 }}>
                        <Stack direction="row" spacing={1} sx={{ mb: 1.5 }}>
                            <Chip label="IN STOCK" sx={{ fontSize: 10, fontWeight: 800, bgcolor: '#DCFCE7' }} />
                            <Chip label="HANDMADE" sx={{ fontSize: 10, fontWeight: 800 }} />
                        </Stack>

                        <Typography
                            sx={{
                                fontFamily: '"Playfair Display", serif',
                                fontWeight: 800,
                                fontSize: '2.6rem',
                                lineHeight: 1.15,
                                mb: 1.5,
                            }}
                        >
                            {product.name}
                        </Typography>

                        <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 3 }}>
                            <Typography sx={{ fontSize: '1.9rem', fontWeight: 800, color: '#F97316' }}>
                                ${product.price.toFixed(2)}
                            </Typography>
                            <Stack direction="row" spacing={0.75} alignItems="center">
                                <Rating value={5} readOnly size="small" />
                                <Typography sx={{ fontSize: 12, textDecoration: 'underline' }}>
                                    24 reviews
                                </Typography>
                            </Stack>
                        </Stack>

                        <Divider sx={{ mb: 3 }} />

                        <Box
                            sx={{
                                border: '1px solid #E5E7EB',
                                borderRadius: 2,
                                p: 2,
                                display: 'flex',
                                gap: 2,
                                mb: 4,
                            }}
                        >
                            <Avatar sx={{ width: 44, height: 44 }} />
                            <Box flex={1}>
                                <Typography sx={{ fontSize: 10, fontWeight: 800, color: '#9CA3AF' }}>
                                    MEET THE ARTISAN
                                </Typography>
                                <Typography sx={{ fontWeight: 700 }}>Elena Woods</Typography>
                                <Typography sx={{ fontSize: 12, color: '#6B7280' }}>
                                    Portland, OR · <span style={{ color: '#16A34A' }}>Usually responds in 2h</span>
                                </Typography>
                            </Box>
                            <ChevronRight sx={{ color: '#9CA3AF' }} />
                        </Box>

                        <Typography sx={{ fontSize: 12, fontWeight: 700, mb: 1 }}>Quantity</Typography>
                        <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 4 }}>
                            <Box sx={{ border: '1px solid #E5E7EB', borderRadius: 2, display: 'flex' }}>
                                <IconButton size="small" onClick={() => setQuantity(Math.max(1, quantity - 1))}>
                                    <Remove fontSize="small" />
                                </IconButton>
                                <Typography sx={{ px: 2, fontWeight: 700 }}>{quantity}</Typography>
                                <IconButton size="small" onClick={() => setQuantity(quantity + 1)}>
                                    <Add fontSize="small" />
                                </IconButton>
                            </Box>
                            <Typography sx={{ fontSize: 12 }}>
                                Only <b style={{ color: '#F97316' }}>3 left</b>
                            </Typography>
                        </Stack>

                        <Button
                            fullWidth
                            startIcon={<ShoppingCart />}
                            sx={{
                                bgcolor: '#F97316',
                                color: '#fff',
                                py: 1.6,
                                fontWeight: 800,
                                mb: 2,
                            }}
                        >
                            Add to Cart — ${(product.price * quantity).toFixed(2)}
                        </Button>

                        <Button
                            fullWidth
                            variant="outlined"
                            startIcon={<MailOutline />}
                            sx={{ py: 1.6, fontWeight: 800 }}
                        >
                            Ask a Question
                        </Button>

                        <Grid container spacing={2} sx={{ mt: 4 }}>
                            {[
                                [LocalShippingOutlined, 'Free Shipping'],
                                [Verified, 'Authentic'],
                                [RestorePageOutlined, 'Easy Returns'],
                                [GrassOutlined, 'Eco-Friendly'],
                            ].map(([Icon, label]) => (
                                <Grid item xs={6} key={label}>
                                    <Box sx={{ p: 2, bgcolor: '#F9FAFB', borderRadius: 2 }}>
                                        <Icon sx={{ fontSize: 18 }} />
                                        <Typography sx={{ fontSize: 12, fontWeight: 700 }}>{label}</Typography>
                                    </Box>
                                </Grid>
                            ))}
                        </Grid>
                    </Box>
                </Grid>
            </Grid>

            {/* SIMILAR PRODUCTS */}
            {relatedProducts.length > 0 && (
                <Box sx={{ mt: 15, pt: 10, borderTop: '1px solid #F3F4F6' }}>
                    <Box sx={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'baseline',
                        mb: 5,
                        pb: 2,
                        borderBottom: '1px solid rgba(0,0,0,0.06)'
                    }}>
                        <Box>
                            <Typography
                                variant="overline"
                                sx={{
                                    letterSpacing: '0.12em',
                                    fontWeight: 700,
                                    color: '#F97316',
                                    display: 'block',
                                    mb: 0.5,
                                    fontSize: '0.75rem'
                                }}
                            >
                                COLLECTIONS
                            </Typography>
                            <Typography
                                sx={{
                                    fontFamily: '"Playfair Display", serif',
                                    fontWeight: 700,
                                    fontSize: { xs: '2.2rem', md: '2.8rem' },
                                    color: '#111827'
                                }}
                            >
                                Similar Masterpieces
                            </Typography>
                        </Box>
                        <Typography
                            component={Link}
                            to="/marketplace"
                            sx={{
                                color: '#6B7280',
                                textDecoration: 'none',
                                fontWeight: 600,
                                display: 'flex',
                                alignItems: 'center',
                                gap: 1,
                                fontSize: '0.95rem',
                                transition: 'all 0.2s',
                                '&:hover': { color: '#F97316', gap: 1.5 }
                            }}
                        >
                            View All <ChevronRight size={18} />
                        </Typography>
                    </Box>

                    <Grid container spacing={2}>
                        {relatedProducts.map(p => (
                            <Grid item xs={6} sm={4} md={2} key={p.id}>
                                <Box
                                    component={Link}
                                    to={`/product/${p.id}`}
                                    sx={{
                                        position: 'relative',
                                        display: 'block',
                                        height: { xs: 240, md: 280 },
                                        borderRadius: '16px',
                                        overflow: 'hidden',
                                        textDecoration: 'none',
                                        '&:hover img': {
                                            transform: 'scale(1.05)',
                                        },
                                        '&:hover .overlay': {
                                            bgcolor: 'rgba(0,0,0,0.2)',
                                        }
                                    }}
                                >
                                    <Box
                                        component="img"
                                        src={p.image || (p.images && p.images[0])}
                                        alt={p.name}
                                        sx={{
                                            width: '100%',
                                            height: '100%',
                                            objectFit: 'cover',
                                            transition: 'transform 0.6s cubic-bezier(0.165, 0.84, 0.44, 1)',
                                        }}
                                    />
                                    <Box
                                        className="overlay"
                                        sx={{
                                            position: 'absolute',
                                            top: 0, left: 0, right: 0, bottom: 0,
                                            background: 'linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.3) 40%, transparent 80%)',
                                            transition: 'background-color 0.4s ease',
                                            display: 'flex',
                                            flexDirection: 'column',
                                            justifyContent: 'flex-end',
                                            p: 2,
                                            textAlign: 'left'
                                        }}
                                    >
                                        <Typography
                                            sx={{
                                                color: 'white',
                                                fontWeight: 500,
                                                fontFamily: '"Playfair Display", serif',
                                                fontStyle: 'italic',
                                                mb: 0.2,
                                                fontSize: '1rem',
                                                lineHeight: 1.2,
                                                display: '-webkit-box',
                                                WebkitLineClamp: 2,
                                                WebkitBoxOrient: 'vertical',
                                                overflow: 'hidden',
                                            }}
                                        >
                                            {p.name}
                                        </Typography>
                                        <Typography
                                            sx={{
                                                color: '#F97316',
                                                fontWeight: 800,
                                                fontSize: '1.1rem',
                                                letterSpacing: '0.01em',
                                            }}
                                        >
                                            ${p.price?.toFixed(2)}
                                        </Typography>
                                    </Box>
                                </Box>
                            </Grid>
                        ))}
                    </Grid>
                </Box>
            )}
        </Container>
    );
};

export default ProductDetails;
