// src/pages/ArtistDashboard.js
import React, { useMemo, useState } from 'react';
import {
  Container,
  Grid,
  Card,
  CardContent,
  Typography,
  Button,
  Box,
  Paper,
  Avatar,
  Chip,
  LinearProgress,
  IconButton,
  Tooltip,
  Divider,
  Snackbar,
  Alert,
  alpha,
} from '@mui/material';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  Person,
  Inventory,
  Store,
  Analytics,
  AttachMoney,
  ShoppingCart,
  Star,
  TrendingUp,
  ContentCopy,
  Link as LinkIcon,
  Visibility,
  Edit,
  Message,
  LocalShipping,
  CheckCircle,
  Pending,
  CalendarToday,
  Add,
} from '@mui/icons-material';

const formatINR = (n) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n || 0);

const ArtistDashboard = () => {
  const { currentUser } = useAuth();
  const [toast, setToast] = useState({ open: false, severity: 'success', message: '' });

  // Sample data (replace with real API later)
  const stats = [
    { icon: <Inventory fontSize="inherit" />, label: 'Products', value: 12, color: 'primary' },
    { icon: <ShoppingCart fontSize="inherit" />, label: 'Items Sold', value: 8, color: 'secondary' },
    { icon: <AttachMoney fontSize="inherit" />, label: 'Monthly Revenue', value: 15000, color: 'success' },
    { icon: <Star fontSize="inherit" />, label: 'Avg. Rating', value: '4.8', color: 'warning' },
  ];

  const revenueData = [9000, 12000, 11000, 15000, 14000, 17000, 16000, 18000]; // last 8 periods
  const revenueChangePercent = useMemo(() => {
    const len = revenueData.length;
    if (len < 2) return 0;
    const prev = revenueData[len - 2];
    const curr = revenueData[len - 1];
    return Math.round(((curr - prev) / Math.max(prev, 1)) * 100);
  }, [revenueData]);

  const topProducts = [
    { id: 1, name: 'Clay Pot', sales: 24, price: 1200, image: '/api/placeholder/300/200' },
    { id: 2, name: 'Wood Sculpture', sales: 18, price: 2500, image: '/api/placeholder/300/200' },
    { id: 3, name: 'Terracotta Jewelry', sales: 15, price: 750, image: '/api/placeholder/300/200' },
  ];

  const recentOrders = [
    { id: 'ORD-1024', item: 'Brass Diya Set', buyer: 'Neha', status: 'Shipped', amount: 900, date: 'Nov 20' },
    { id: 'ORD-1023', item: 'Handwoven Shawl', buyer: 'Arjun', status: 'Processing', amount: 1800, date: 'Nov 19' },
    { id: 'ORD-1022', item: 'Bamboo Basket', buyer: 'Kavya', status: 'Delivered', amount: 600, date: 'Nov 18' },
  ];

  const messages = [
    { id: 1, from: 'Marco', preview: 'Could you make a custom shelf...', time: '2h ago' },
    { id: 2, from: 'Aisha', preview: 'Loved the glaze on the pot!', time: '1d ago' },
  ];

  const shopUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/marketplace?search=${encodeURIComponent(currentUser?.name || '')}`
      : '/marketplace';

  const shareShop = async () => {
    const text = `Explore my handmade crafts on Kraft Konnect`;
    try {
      if (navigator.share) {
        await navigator.share({ title: currentUser?.name || 'My Shop', text, url: shopUrl });
      } else {
        await navigator.clipboard.writeText(shopUrl);
        setToast({ open: true, severity: 'success', message: 'Shop link copied to clipboard!' });
      }
    } catch {
      setToast({ open: true, severity: 'info', message: 'Sharing canceled.' });
    }
  };

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(shopUrl);
      setToast({ open: true, severity: 'success', message: 'Link copied!' });
    } catch {
      setToast({ open: true, severity: 'error', message: 'Unable to copy link.' });
    }
  };

  return (
    <Container maxWidth="lg" sx={{ py: 5 }}>
      {/* Banner/Header */}
      <Box
        sx={{
          mb: 4,
          p: 3,
          borderRadius: 3,
          color: 'white',
          background: 'linear-gradient(135deg, #1E3A8A 0%, #3B82F6 100%)',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, position: 'relative', zIndex: 1 }}>
          <Avatar
            sx={{
              width: 64,
              height: 64,
              bgcolor: alpha('#FFFFFF', 0.2),
              border: '2px solid',
              borderColor: alpha('#FFFFFF', 0.6),
            }}
            alt={currentUser?.name}
          >
            {(currentUser?.name || 'AA')
              .split(' ')
              .map((n) => n[0])
              .join('')
              .slice(0, 2)}
          </Avatar>
          <Box sx={{ flex: 1 }}>
            <Typography variant="h5" sx={{ fontWeight: 700, color: 'white' }}>
              Welcome, {currentUser?.name || 'Artisan'} 👋
            </Typography>
            <Typography variant="body2" sx={{ opacity: 0.9 }}>
              Manage your artisan business with ease—add products, track orders, and engage buyers.
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
            <Button
              variant="contained"
              color="secondary"
              startIcon={<Add />}
              component={Link}
              to="/products"
            >
              Add Product
            </Button>
            <Button
              variant="outlined"
              startIcon={<Edit />}
              component={Link}
              to="/artist-profile"
              sx={{ color: 'white', borderColor: 'white' }}
            >
              Edit Profile
            </Button>
            <Button
              variant="outlined"
              startIcon={<Visibility />}
              component={Link}
              to="/marketplace"
              sx={{ color: 'white', borderColor: 'white' }}
            >
              View Shop
            </Button>
          </Box>
        </Box>

        {/* Decorative gradient blob */}
        <Box
          sx={{
            position: 'absolute',
            right: -60,
            bottom: -60,
            width: 220,
            height: 220,
            borderRadius: '50%',
            background: alpha('#06B6D4', 0.4),
            filter: 'blur(30px)',
          }}
        />
      </Box>

      {/* Stats */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        {stats.map((stat, i) => (
          <Grid item xs={12} sm={6} md={3} key={i}>
            <Card
              sx={{
                p: 2,
                borderRadius: 3,
                boxShadow: 3,
                transition: '0.25s ease',
                '&:hover': { boxShadow: 6, transform: 'translateY(-4px)' },
                height: '100%',
              }}
            >
              <CardContent sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Avatar
                  sx={{
                    bgcolor: `${stat.color}.light`,
                    color: `${stat.color}.dark`,
                    width: 56,
                    height: 56,
                    fontSize: '1.6rem',
                  }}
                >
                  {stat.icon}
                </Avatar>
                <Box>
                  <Typography variant="subtitle2" color="text.secondary">
                    {stat.label}
                  </Typography>
                  <Typography variant="h5" sx={{ fontWeight: 700 }}>
                    {typeof stat.value === 'number' ? (stat.label.includes('Revenue') ? formatINR(stat.value) : stat.value) : stat.value}
                  </Typography>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Revenue Overview + Shop Health + Quick Share */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} md={6}>
          <Paper
            sx={{
              p: 3,
              borderRadius: 3,
              boxShadow: 3,
              height: '100%',
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Analytics color="primary" />
                <Typography variant="h6" sx={{ fontWeight: 700 }}>
                  Revenue Overview
                </Typography>
              </Box>
              <Chip
                icon={<TrendingUp />}
                label={`${revenueChangePercent >= 0 ? '+' : ''}${revenueChangePercent}% vs last period`}
                color={revenueChangePercent >= 0 ? 'success' : 'error'}
                size="small"
              />
            </Box>

            {/* Simple sparkline bars */}
            <Box sx={{ display: 'flex', gap: 1, alignItems: 'flex-end', height: 100, mb: 2 }}>
              {revenueData.map((val, idx) => {
                const max = Math.max(...revenueData);
                const h = Math.max(8, Math.round((val / max) * 100));
                return (
                  <Box
                    key={idx}
                    sx={{
                      width: '100%',
                      maxWidth: 24,
                      height: h,
                      borderRadius: 1,
                      background: idx === revenueData.length - 1 ? 'primary.main' : alpha('#3B82F6', 0.5),
                    }}
                  />
                );
              })}
            </Box>
            <Typography variant="body2" color="text.secondary">
              Tip: Feature your bestsellers and offer custom requests to boost monthly revenue.
            </Typography>
          </Paper>
        </Grid>

        <Grid item xs={12} md={3}>
          <Paper sx={{ p: 3, borderRadius: 3, boxShadow: 3, height: '100%' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
              <CheckCircle color="success" />
              <Typography variant="h6" sx={{ fontWeight: 700 }}>
                Shop Health
              </Typography>
            </Box>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
              Profile completeness
            </Typography>
            <LinearProgress variant="determinate" value={82} sx={{ mb: 2 }} />
            <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
              <Chip label="Profile Photo" color="success" size="small" />
              <Chip label="Banner" color="success" size="small" />
              <Chip label="Policies" color="warning" size="small" />
              <Chip label="Shipping" color="warning" size="small" />
            </Box>
          </Paper>
        </Grid>

        <Grid item xs={12} md={3}>
          <Paper sx={{ p: 3, borderRadius: 3, boxShadow: 3, height: '100%' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
              <Store color="primary" />
              <Typography variant="h6" sx={{ fontWeight: 700 }}>
                Share Your Shop
              </Typography>
            </Box>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              Invite buyers to explore your handcrafted pieces.
            </Typography>
            <Box sx={{ display: 'flex', gap: 1 }}>
              <Button variant="contained" onClick={shareShop} startIcon={<LinkIcon />}>
                Share
              </Button>
              <Button variant="outlined" onClick={copyLink} startIcon={<ContentCopy />}>
                Copy Link
              </Button>
            </Box>
            <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: 'block' }}>
              {shopUrl}
            </Typography>
          </Paper>
        </Grid>
      </Grid>

      {/* Quick Actions */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} md={4}>
          <Paper
            sx={{
              p: 3,
              textAlign: 'center',
              borderRadius: 3,
              boxShadow: 3,
              transition: '0.3s ease',
              '&:hover': { boxShadow: 6, transform: 'translateY(-4px)' },
            }}
          >
            <Avatar
              sx={{ bgcolor: 'primary.light', color: 'primary.dark', width: 64, height: 64, margin: '0 auto', mb: 2 }}
            >
              <Person fontSize="large" />
            </Avatar>
            <Typography variant="h6" sx={{ fontWeight: 600 }}>
              Manage Profile
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              Update your artisan profile and workshop information.
            </Typography>
            <Button variant="contained" component={Link} to="/artist-profile">
              Edit Profile
            </Button>
          </Paper>
        </Grid>

        <Grid item xs={12} md={4}>
          <Paper
            sx={{
              p: 3,
              textAlign: 'center',
              borderRadius: 3,
              boxShadow: 3,
              transition: '0.3s ease',
              '&:hover': { boxShadow: 6, transform: 'translateY(-4px)' },
            }}
          >
            <Avatar
              sx={{ bgcolor: 'secondary.light', color: 'secondary.dark', width: 64, height: 64, margin: '0 auto', mb: 2 }}
            >
              <Inventory fontSize="large" />
            </Avatar>
            <Typography variant="h6" sx={{ fontWeight: 600 }}>
              Manage Products
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              Add, edit, or remove your handicraft products.
            </Typography>
            <Button
              variant="contained"
              component={Link}
              to="/products"
              sx={{ bgcolor: 'secondary.main', '&:hover': { bgcolor: 'secondary.dark' } }}
            >
              Go to Products
            </Button>
          </Paper>
        </Grid>

        <Grid item xs={12} md={4}>
          <Paper
            sx={{
              p: 3,
              textAlign: 'center',
              borderRadius: 3,
              boxShadow: 3,
              transition: '0.3s ease',
              '&:hover': { boxShadow: 6, transform: 'translateY(-4px)' },
            }}
          >
            <Avatar
              sx={{ bgcolor: 'success.light', color: 'success.dark', width: 64, height: 64, margin: '0 auto', mb: 2 }}
            >
              <Message fontSize="large" />
            </Avatar>
            <Typography variant="h6" sx={{ fontWeight: 600 }}>
              Buyer Messages
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              Respond to inquiries and custom requests.
            </Typography>
            <Button variant="contained" component={Link} to="/marketplace">
              Go to Marketplace
            </Button>
          </Paper>
        </Grid>
      </Grid>

      {/* Top Products, Orders, Messages */}
      <Grid container spacing={3}>
        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 3, borderRadius: 3, boxShadow: 3, height: '100%' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
              <Star color="warning" />
              <Typography variant="h6" sx={{ fontWeight: 700 }}>
                Top Products
              </Typography>
            </Box>
            <Box sx={{ display: 'grid', gap: 2 }}>
              {topProducts.map((p) => (
                <Card key={p.id} sx={{ display: 'flex', alignItems: 'center', p: 1.5, boxShadow: 1 }}>
                  <Box
                    component="img"
                    src={p.image}
                    alt={p.name}
                    sx={{ width: 56, height: 56, borderRadius: 1, objectFit: 'cover', mr: 1.5 }}
                  />
                  <Box sx={{ flex: 1 }}>
                    <Typography variant="body1" sx={{ fontWeight: 600 }}>
                      {p.name}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {p.sales} sold • {formatINR(p.price)}
                    </Typography>
                  </Box>
                  <IconButton
                    size="small"
                    component={Link}
                    to={`/marketplace?search=${encodeURIComponent(p.name)}`}
                  >
                    <Visibility fontSize="small" />
                  </IconButton>
                </Card>
              ))}
            </Box>
          </Paper>
        </Grid>

        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 3, borderRadius: 3, boxShadow: 3, height: '100%' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
              <LocalShipping color="info" />
              <Typography variant="h6" sx={{ fontWeight: 700 }}>
                Recent Orders
              </Typography>
            </Box>
            <Box sx={{ display: 'grid', gap: 2 }}>
              {recentOrders.map((o) => (
                <Card key={o.id} sx={{ p: 1.5, boxShadow: 1 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Box>
                      <Typography variant="body1" sx={{ fontWeight: 600 }}>
                        {o.item}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {o.id} • {o.date} • Buyer: {o.buyer}
                      </Typography>
                    </Box>
                    <Chip
                      label={o.status}
                      color={
                        o.status === 'Delivered'
                          ? 'success'
                          : o.status === 'Shipped'
                            ? 'info'
                            : 'warning'
                      }
                      size="small"
                    />
                  </Box>
                  <Divider sx={{ my: 1 }} />
                  <Typography variant="caption" color="text.secondary">
                    Amount: {formatINR(o.amount)}
                  </Typography>
                </Card>
              ))}
            </Box>
          </Paper>
        </Grid>

        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 3, borderRadius: 3, boxShadow: 3, height: '100%' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
              <Message color="primary" />
              <Typography variant="h6" sx={{ fontWeight: 700 }}>
                Messages
              </Typography>
            </Box>
            <Box sx={{ display: 'grid', gap: 2 }}>
              {messages.map((m) => (
                <Card key={m.id} sx={{ p: 1.5, boxShadow: 1 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Avatar sx={{ width: 28, height: 28 }}>
                      {m.from
                        .split(' ')
                        .map((s) => s[0])
                        .join('')
                        .slice(0, 2)}
                    </Avatar>
                    <Box sx={{ flex: 1 }}>
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>
                        {m.from}
                      </Typography>
                      <Typography variant="caption" color="text.secondary" noWrap>
                        {m.preview}
                      </Typography>
                    </Box>
                    <Typography variant="caption" color="text.secondary">
                      {m.time}
                    </Typography>
                  </Box>
                </Card>
              ))}
            </Box>
            <Button
              variant="text"
              size="small"
              sx={{ mt: 1 }}
              component={Link}
              to="/marketplace"
            >
              View all
            </Button>
          </Paper>
        </Grid>
      </Grid>

      {/* Snackbar */}
      <Snackbar
        open={toast.open}
        autoHideDuration={3000}
        onClose={() => setToast((t) => ({ ...t, open: false }))}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert
          severity={toast.severity}
          onClose={() => setToast((t) => ({ ...t, open: false }))}
          sx={{ width: '100%' }}
        >
          {toast.message}
        </Alert>
      </Snackbar>
    </Container>
  );
};

export default ArtistDashboard;