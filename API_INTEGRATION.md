# API Integration Guide

This document explains how the frontend is connected to the backend API endpoints.

## Overview

The frontend uses a **shared axios client** (`src/services/api.js`) to communicate with the backend. All API calls go through this centralized client, making it easy to manage base URLs, headers, and interceptors.

---

## API Client Setup

### Location: `src/services/api.js`

```javascript
import axios from 'axios';

const BASE_URL = process.env.REACT_APP_BACKEND_URL || 'http://localhost:5000';

const api = axios.create({
  baseURL: BASE_URL,
});

export default api;
```

### How to Use

In any React component:

```javascript
import api from '../services/api';

// GET request
const response = await api.get('/api/products/my-products');

// POST request
const response = await api.post('/api/products/create', {
  name: 'Test Product',
  price: 150,
});

// PUT request
const response = await api.put(`/api/products/update/${id}`, {
  name: 'Updated Name',
});

// DELETE request
const response = await api.delete(`/api/products/delete/${id}`);
```

### Environment Variable

Set `REACT_APP_BACKEND_URL` to change the backend URL:

```powershell
# .env file in root
REACT_APP_BACKEND_URL=http://localhost:5000
```

Or export it before running:

```powershell
$env:REACT_APP_BACKEND_URL = "http://localhost:5000"
npm start
```

---

## Connected Pages

### 1. **Marketplace** (`src/pages/Marketplace.js`)

**Fetches all products:**
```javascript
const response = await api.get('/api/products');
```

Displays products from the database and allows filtering by category, price, etc.

---

### 2. **Add Product** (`src/pages/AddProduct.js`)

**Create a new product:**
```javascript
await api.post('/api/products/create', {
  name: 'Product Name',
  description: 'Description',
  price: 150,
  stock: 10,
  category: 'Pottery',
  images: ['url1', 'url2'],
});
```

Located at `/products/new` (artist dashboard).

---

### 3. **Edit Product** (`src/pages/EditProduct.js`)

**Fetch product details:**
```javascript
const response = await api.get(`/api/products/get/${id}`);
```

**Update product:**
```javascript
await api.put(`/api/products/update/${id}`, {
  name: 'Updated Name',
  price: 200,
});
```

**Delete product:**
```javascript
await api.delete(`/api/products/delete/${id}`);
```

Located at `/products/edit/:id`.

---

### 4. **Product Details** (`src/pages/ProductDetails.js`)

**Fetch single product and related products:**
```javascript
const [productRes, allProductsRes] = await Promise.all([
  api.get(`/api/products/get/${id}`),
  api.get(`/api/products/my-products`)
]);
```

Displays detailed view with images, descriptions, and related products.

---

### 5. **Marketplace Checkout** (`src/pages/Marketplace.js`)

**Initiate mock PayPro payment:**
```javascript
const resp = await api.post('/paypro/create-payment', {
  amount: product.price,
  item_name: product.name,
  item_description: product.description,
  order_id: product.id
});

// Redirect to payment URL
window.location.href = resp.data.paymentUrl;
```

---

### 6. **Payment Success** (`src/pages/PaymentSuccess.js`)

Displays after successful payment with:
- Transaction ID
- Order ID
- Auto-redirects to home after 5 seconds

---

### 7. **Payment Failed** (`src/pages/PaymentFailed.js`)

Displays if payment fails with error message and redirect to marketplace.

---

## Authentication Headers

### Firebase Token Integration (Future)

To automatically attach Firebase auth tokens to all requests, add an interceptor:

```javascript
// In src/services/api.js
api.interceptors.request.use(async (config) => {
  try {
    const token = await auth.currentUser?.getIdToken(true);
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  } catch (err) {
    console.error('Token error:', err);
  }
  return config;
});
```

Currently, components manually attach tokens where needed:

```javascript
const token = await auth.currentUser.getIdToken(true);
await api.post('/api/products/create', data, {
  headers: { Authorization: `Bearer ${token}` }
});
```

---

## Endpoint Summary

| Endpoint | Method | Page | Purpose |
|----------|--------|------|---------|
| `/api/products` | GET | Marketplace | Fetch all products |
| `/api/products/my-products` | GET | ProductDetails | Fetch user's products |
| `/api/products/create` | POST | AddProduct | Create product |
| `/api/products/get/:id` | GET | ProductDetails, EditProduct | Fetch single product |
| `/api/products/update/:id` | PUT | EditProduct | Update product |
| `/api/products/delete/:id` | DELETE | EditProduct | Delete product |
| `/paypro/create-payment` | POST | Marketplace | Create mock payment |
| `/paypro/complete` | GET | Browser redirect | Complete payment & webhook |
| `/orders/:id/confirm-delivery` | POST | (Future) | Confirm delivery |
| `/escrow/:orderId/dispute` | POST | (Future) | Dispute escrow |
| `/escrow/:orderId/release` | POST | (Future) | Release escrow (admin) |

---

## Error Handling

All components have error handling for failed requests:

```javascript
try {
  const response = await api.get('/api/products');
  setProducts(response.data);
} catch (err) {
  console.error('Error:', err.response?.data || err.message);
  setError('Failed to load products');
}
```

Common error responses:

```javascript
// 404 - Not Found
{ success: false, error: 'Product not found' }

// 500 - Server Error
{ error: 'Database connection failed' }

// Validation Error
{ success: false, error: 'Price is required' }
```

---

## Testing the Endpoints

### From Frontend
1. Open `http://localhost:3000`
2. Navigate to pages that use endpoints
3. Check browser console for API calls (F12 → Network tab)

### From Terminal
```powershell
# Test backend directly
curl http://localhost:5000/test/orders
curl http://localhost:5000/test/payments
curl http://localhost:5000/test/escrows
```

---

## Adding New Endpoints

To add a new endpoint integration:

1. **Create the backend route** in `backend/node-api/src/routes/`
2. **Mount it** in `backend/node-api/src/app.js`
3. **Use `api` client** in your React component:
   ```javascript
   import api from '../services/api';
   const response = await api.get('/path/to/endpoint');
   ```

---

## Best Practices

✅ **Always use the shared `api` client** from `src/services/api.js`

✅ **Use environment variables** for backend URL configuration

✅ **Add error boundaries** in components that call APIs

✅ **Show loading states** while fetching data

✅ **Validate responses** before rendering

✅ **Use try-catch** around API calls

❌ **Don't hardcode URLs** in components

❌ **Don't use raw `fetch`** without good reason

❌ **Don't ignore errors** - log and display them
