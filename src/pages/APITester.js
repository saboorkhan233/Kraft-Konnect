import React, { useState } from 'react';
import {
  Container,
  Box,
  Typography,
  TextField,
  Button,
  Grid,
  Alert,
  CircularProgress,
} from '@mui/material';
import api from '../services/api';

const APITester = () => {
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState(null);
  const [error, setError] = useState(null);

  // Form states
  const [productName, setProductName] = useState('Test Product');
  const [productPrice, setProductPrice] = useState('150');
  const [productStock, setProductStock] = useState('10');
  const [productId, setProductId] = useState('1');
  const [orderId, setOrderId] = useState('1');
  const [amount, setAmount] = useState('250');

  const testEndpoint = async (name, fn) => {
    setLoading(true);
    setError(null);
    setResponse(null);
    try {
      const result = await fn();
      setResponse({ name, data: result });
    } catch (err) {
      setError({ name, message: err.response?.data || err.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="md" sx={{ py: 6 }}>
      <Typography variant="h3" sx={{ mb: 1 }}>
        API Tester 🧪
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 4 }}>
        Quick API testing - no fancy UI, just testing
      </Typography>

      <Grid container spacing={4}>
        {/* Left: Quick Inputs */}
        <Grid item xs={12} sm={5}>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <TextField
              size="small"
              label="Product Name"
              value={productName}
              onChange={(e) => setProductName(e.target.value)}
            />
            <TextField
              size="small"
              label="Price"
              type="number"
              value={productPrice}
              onChange={(e) => setProductPrice(e.target.value)}
            />
            <TextField
              size="small"
              label="Stock"
              type="number"
              value={productStock}
              onChange={(e) => setProductStock(e.target.value)}
            />
            <TextField
              size="small"
              label="Product ID"
              value={productId}
              onChange={(e) => setProductId(e.target.value)}
            />
            <TextField
              size="small"
              label="Order ID"
              value={orderId}
              onChange={(e) => setOrderId(e.target.value)}
            />
            <TextField
              size="small"
              label="Amount"
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />
          </Box>
        </Grid>

        {/* Right: Test Buttons */}
        <Grid item xs={12} sm={7}>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
            <Typography variant="subtitle2" fontWeight={700}>
              Products
            </Typography>
            <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 1 }}>
              <Button
                size="small"
                variant="outlined"
                onClick={() =>
                  testEndpoint('Create Product', () =>
                    api.post('/api/products/create', {
                      name: productName,
                      price: Number(productPrice),
                      stock: Number(productStock),
                      description: 'Test',
                      category: 'Pottery',
                    })
                  )
                }
              >
                Create
              </Button>
              <Button
                size="small"
                variant="outlined"
                onClick={() =>
                  testEndpoint('Get All', () => api.get('/api/products/my-products'))
                }
              >
                Get All
              </Button>
              <Button
                size="small"
                variant="outlined"
                onClick={() =>
                  testEndpoint('Get One', () => api.get(`/api/products/get/${productId}`))
                }
              >
                Get One
              </Button>
              <Button
                size="small"
                variant="outlined"
                onClick={() =>
                  testEndpoint('Update', () =>
                    api.put(`/api/products/update/${productId}`, {
                      name: productName,
                      price: Number(productPrice),
                    })
                  )
                }
              >
                Update
              </Button>
              <Button
                size="small"
                variant="outlined"
                color="error"
                onClick={() =>
                  testEndpoint('Delete', () =>
                    api.delete(`/api/products/delete/${productId}`)
                  )
                }
              >
                Delete
              </Button>
            </Box>

            <Typography variant="subtitle2" fontWeight={700} sx={{ mt: 2 }}>
              Orders
            </Typography>
            <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 1 }}>
              <Button
                size="small"
                variant="outlined"
                onClick={() =>
                  testEndpoint('Confirm Delivery', () =>
                    api.post(`/orders/${orderId}/confirm-delivery`, {})
                  )
                }
              >
                Confirm Delivery
              </Button>
              <Button
                size="small"
                variant="outlined"
                onClick={() => testEndpoint('List Orders', () => api.get('/test/orders'))}
              >
                List Orders
              </Button>
            </Box>

            <Typography variant="subtitle2" fontWeight={700} sx={{ mt: 2 }}>
              Payments
            </Typography>
            <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 1 }}>
              <Button
                size="small"
                variant="outlined"
                onClick={() =>
                  testEndpoint('Create Test Order', () =>
                    api.post('/test/create-order', {})
                  )
                }
              >
                Create Test Order
              </Button>
              <Button
                size="small"
                variant="outlined"
                onClick={() =>
                  testEndpoint('Mock Payment', () =>
                    api.post('/paypro/create-payment', {
                      amount: Number(amount),
                      item_name: productName,
                      order_id: orderId,
                    })
                  )
                }
              >
                Mock Payment
              </Button>
              <Button
                size="small"
                variant="outlined"
                onClick={() => testEndpoint('List Payments', () => api.get('/test/payments'))}
              >
                List Payments
              </Button>
              <Button
                size="small"
                variant="outlined"
                onClick={() => testEndpoint('List Escrows', () => api.get('/test/escrows'))}
              >
                List Escrows
              </Button>
            </Box>
          </Box>
        </Grid>
      </Grid>

      {/* Response */}
      <Box sx={{ mt: 4 }}>
        {loading && (
          <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
            <CircularProgress size={24} />
            <Typography>Testing...</Typography>
          </Box>
        )}

        {error && (
          <Alert severity="error">
            <Typography variant="body2" fontWeight={600}>
              {error.name} Failed
            </Typography>
            <pre style={{ fontSize: '11px', marginTop: 8, overflow: 'auto' }}>
              {JSON.stringify(error.message, null, 2)}
            </pre>
          </Alert>
        )}

        {response && (
          <Alert severity="success">
            <Typography variant="body2" fontWeight={600}>
              ✓ {response.name}
            </Typography>
            <pre style={{ fontSize: '11px', marginTop: 8, overflow: 'auto' }}>
              {JSON.stringify(response.data, null, 2)}
            </pre>
          </Alert>
        )}
      </Box>
    </Container>
  );
};

export default APITester;
