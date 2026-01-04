# Quick Start - Kraft Konnect

## 2-Minute Local Setup

### Prerequisites
- Node.js 18+ and npm installed
- SQLite3 (usually included with Node.js)

### Steps

**Terminal 1 - Backend (port 5000)**
```bash
cd kraft-konnect-updated/backend/node-api
npm install
PAYPRO_SECRET_KEY=test_secret_key npm start
```

**Terminal 2 - Frontend (port 3000)**
```bash
cd kraft-konnect-updated
npm install
npm start
```

Services running on:
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

## Test Frontend ↔ Backend Integration

The frontend is fully integrated with the backend:

1. **View Products**: Navigate to **Marketplace**
   - Fetches from `GET /api/products`
   
2. **Artist Login/Signup**: Click **Artist Portal** → Sign Up
   - Calls `POST /api/auth/register` with email/password
   
3. **Manage Products**: After login, click **My Products**
   - CRUD operations: Create, Read, Update, Delete products
   - Connected endpoints: `/api/products/*`
   
4. **Checkout Flow** (Test PayPro Mock):
   - Add any product to cart and checkout
   - Calls `POST /paypro/create-payment` 
   - Redirects to mock payment page
   - Complete payment → redirect to success page with transaction ID

## API Quick Reference

| Page | Endpoints Called | Purpose |
|------|-----------------|---------|
| Marketplace | `GET /api/products` | Fetch all products for display |
| ProductDetails | `GET /api/products/get/:id` | Get single product details |
| ProductList (Dashboard) | `GET /api/products/my-products` | List artist's products |
| AddProduct | `POST /api/products/create` | Create new product |
| EditProduct | `PUT /api/products/update/:id`, `DELETE /api/products/delete/:id` | Edit/delete products |
| ArtistLogin | `POST /api/auth/register` | Register new artist account |
| Checkout | `POST /paypro/create-payment` | Initiate PayPro payment |

## Manual Backend Testing

```bash
# Create test order via curl
curl -X POST http://localhost:5000/test/create-order \
  -H "Content-Type: application/json" \
  -d '{"order_amount": 1000}'

# Simulate webhook
curl -X POST http://localhost:5000/test/simulate-webhook \
  -H "Content-Type: application/json" \
  -d '{"order_id": 1, "amount": 1000}'

# View all orders
curl http://localhost:5000/test/orders
```

## Troubleshooting

**Backend won't start:**
```bash
# Check if port 5000 is in use
# Windows: netstat -ano | findstr :5000
# Kill the process using port 5000 and try again
```

**Frontend can't connect to backend:**
- Ensure backend is running on port 5000
- Check browser console for CORS errors
- Set environment variable: `REACT_APP_BACKEND_URL=http://localhost:5000`

**Database issues:**
- Delete `backend/node-api/database.sqlite` and restart
- Database is auto-created on first run

# 3. Check escrow created
curl http://localhost:5000/test/escrows

# 4. Dispute (optional)
curl -X POST http://localhost:5000/escrow/1/dispute \
  -H "Content-Type: application/json" \
  -d '{"reason": "Test dispute"}'

# 5. Admin release
curl -X POST http://localhost:5000/escrow/1/release \
  -H "x-user-role: admin"
```

## Troubleshooting

**Backend won't start?**
```bash
docker logs kraft-konnect-updated-backend-1
```

**Port 5000 in use?**
```bash
# Edit .env and change PORT=5001, then rebuild
docker-compose build backend --no-cache
```

**Database errors?**
```bash
docker-compose down -v  # Remove volume
docker-compose up -d     # Fresh start
```

## Next Steps

- Read [SETUP_GUIDE.md](SETUP_GUIDE.md) for detailed documentation
- Update `.env` with real PayPro secret key
- Implement proper authentication (replace x-user-role header)
- Deploy to production

---

**Status**: Backend fully functional ✅
- All routes working
- Database persisting
- Escrow system operational (10% fee)
- Admin controls active
