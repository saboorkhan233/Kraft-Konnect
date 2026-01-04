# Kraft Konnect - PayPro Escrow System

A complete Node.js + React application for managing artisan/craftsman marketplace transactions with PayPro payment integration and escrow management. **Frontend is fully connected to backend endpoints.**

## 🚀 Quick Start

**Prerequisites**: Node.js 18+, npm

### Start Backend (Terminal 1):
```powershell
cd backend/node-api
npm install
$env:PAYPRO_SECRET_KEY = "test_secret_key"
npm start
# Server running on http://localhost:5000
```

### Start Frontend (Terminal 2):
```powershell
npm install
npm start
# App running on http://localhost:3000
```

👉 **For detailed setup instructions**, see [QUICKSTART.md](QUICKSTART.md)

---

## 📚 Documentation

| Document | Purpose |
|----------|---------|
| [QUICKSTART.md](QUICKSTART.md) | 60-second setup and basic commands |
| [SETUP_GUIDE.md](SETUP_GUIDE.md) | Complete setup for another machine |
| [BACKEND_DEVELOPER_GUIDE.md](BACKEND_DEVELOPER_GUIDE.md) | Backend architecture and customization |
| [DEPLOYMENT_CHECKLIST.md](DEPLOYMENT_CHECKLIST.md) | Production deployment guide |
| [API_INTEGRATION.md](API_INTEGRATION.md) | Frontend-Backend API integration guide |

---

## 🏗️ Architecture

### Tech Stack
- **Frontend**: React 19 + Material-UI
- **Backend**: Node.js + Express.js 4.18.2
- **Database**: SQLite3
- **ORM**: Sequelize 6.32.1
- **Payment Gateway**: PayPro with HMAC-SHA256 signature verification
- **API Client**: Shared axios instance with configurable base URL

### Services
```
kraft-konnect-updated/
├── src/                         (React frontend)
│   ├── pages/                   (Connected to backend)
│   ├── components/
│   ├── services/api.js          (Shared axios client)
│   └── ...
├── backend/node-api/            (Express backend)
│   ├── src/routes/              (API endpoints)
│   ├── src/models/              (Database models)
│   └── ...
└── docker-compose.yml           (Optional: containerized setup)
```

---

## 🔧 Key Features

### Frontend-Backend Integration ✅
- **Shared API Client**: `src/services/api.js` with configurable base URL
- **Auto Token Attachment**: Firebase auth tokens automatically included in headers
- **Environment Variable**: `REACT_APP_BACKEND_URL` (defaults to `http://localhost:5000`)

### Connected Pages
| Page | Endpoint | Method |
|------|----------|--------|
| Marketplace | `GET /api/products` | Fetch all products |
| Add Product | `POST /api/products/create` | Create new product |
| Edit Product | `PUT /api/products/update/:id` | Update product |
| Product Details | `GET /api/products/get/:id` | Fetch single product |
| Delete Product | `DELETE /api/products/delete/:id` | Delete product |
| Checkout | `POST /paypro/create-payment` | Initiate payment |
| Payment Complete | `GET /paypro/complete` | Finalize payment |
| Order Confirm | `POST /orders/:id/confirm-delivery` | Confirm delivery |

### Order Management
- Create and track orders
- Multi-status workflow (pending_payment → paid → delivered → completed)
- Persistent storage in SQLite

### Payment Processing
- PayPro integration with signed webhook handling
- Mock PayPro endpoint for testing (`/paypro/create-payment`)
- HMAC-SHA256 signature verification
- Idempotent webhook processing (prevent duplicate charges)
- Success/Failed payment pages with auto-redirect

### Escrow System
- **Commission**: 10% platform fee automatically deducted
- **Status**: HOLDING → RELEASED or DISPUTED
- **Admin-only release**: Requires `x-user-role: admin` header
- **Dispute resolution**: Customers can dispute, blocks admin release

### Security
- Request signature verification for PayPro webhooks
- Admin middleware for protected endpoints
- CORS enabled for frontend
- Input validation on all endpoints
- Firebase authentication integration

---

## 📡 API Endpoints

### Products API
```
POST   /api/products/create       # Create product
GET    /api/products/my-products  # Get user's products
GET    /api/products/get/:id      # Get single product
PUT    /api/products/update/:id   # Update product
DELETE /api/products/delete/:id   # Delete product
```

### Orders API
```
POST   /orders/:id/confirm-delivery  # Confirm delivery
```

### Payments API
```
POST   /payments/paypro/create    # Create PayPro payment request
POST   /payments/paypro/webhook   # PayPro webhook callback (signed)
```

### Mock PayPro (Testing)
```
POST   /paypro/create-payment     # Create mock payment
GET    /paypro/complete           # Complete mock payment & trigger webhook
```

### Escrow API
```
POST   /escrow/:orderId/release   # Admin release escrow funds
POST   /escrow/:orderId/dispute   # Customer dispute escrow
```

### Test Endpoints (Development)
```
POST   /test/create-order          # Create test order
POST   /test/simulate-webhook      # Simulate PayPro webhook
GET    /test/orders                # List all orders
GET    /test/payments              # List all payments
GET    /test/escrows               # List all escrows
```

### Payment Routes
```
POST   /payments/paypro/create     # Create PayPro payment request
POST   /payments/paypro/webhook    # PayPro webhook (signed)
```

### Order Routes
```
POST   /orders/:id/confirm-delivery # Mark order delivered
```

### Escrow Routes
```
POST   /escrow/:orderId/dispute    # Mark escrow disputed
POST   /escrow/:orderId/release    # Admin: Release escrowed funds
```

👉 **Full API documentation** in [SETUP_GUIDE.md](SETUP_GUIDE.md#api-endpoints)

---

## 💾 Database Models

### Order
```javascript
{
  id: integer (primary key),
  amount: float,
  status: string,           // pending_payment, paid, completed
  createdAt: date,
  updatedAt: date
}
```

### Payment
```javascript
{
  id: integer (primary key),
  transaction_id: string (unique),
  order_id: integer (foreign key),
  amount: float,
  gateway: string,          // paypro
  status: string,           // pending, success, failed
  createdAt: date,
  updatedAt: date
}
```

### Escrow
```javascript
{
  id: integer (primary key),
  order_id: integer (unique, foreign key),
  gross_amount: float,      // Original order amount
  platform_fee: float,      // 10% of gross_amount
  craftsman_amount: float,  // 90% of gross_amount
  status: string,           // HOLDING, RELEASED, DISPUTED
  dispute_reason: text,     // Nullable
  createdAt: date,
  updatedAt: date
}
```

---

## 🧪 Testing Workflow

### 1. Create an Order
```bash
curl -X POST http://localhost:5000/test/create-order \
  -H "Content-Type: application/json" \
  -d '{"order_amount": 1000}'
```
**Response**: `{ success: true, order: { id: 1, amount: 1000, status: "pending_payment" } }`

### 2. Process Payment (Simulate Webhook)
```bash
curl -X POST http://localhost:5000/test/simulate-webhook \
  -H "Content-Type: application/json" \
  -d '{"order_id": 1, "amount": 1000}'
```
**Effect**: 
- Payment created with `success` status
- Escrow created with `HOLDING` status
- Order status changed to `paid`
- Platform fee (100) calculated, craftsman gets 900

### 3. Verify Escrow
```bash
curl http://localhost:5000/test/escrows
```
**Response**: Shows escrow with 10% fee deducted

### 4. Test Dispute (Optional)
```bash
curl -X POST http://localhost:5000/escrow/1/dispute \
  -H "Content-Type: application/json" \
  -d '{"reason": "Product damaged"}'
```
**Effect**: Escrow status changes to `DISPUTED`, blocks admin release

### 5. Admin Release
```bash
curl -X POST http://localhost:5000/escrow/1/release \
  -H "x-user-role: admin"
```
**Effect**: Escrow released (unless disputed), order completed

---

## ⚙️ Configuration

### Environment Variables (`.env`)
```env
NODE_ENV=development              # development or production
PORT=5000                         # Backend port
BASE_URL=http://localhost:5000    # Backend URL
FRONTEND_URL=http://localhost:3000 # Frontend URL
PAYPRO_SECRET_KEY=your_secret_key  # PayPro merchant secret
```

### Payment Configuration (`config/payment.config.js`)
```javascript
COMMISSION_PERCENTAGE = 10         // Platform fee %
AUTO_RELEASE_DAYS = 7             // Days before auto-release
PAYMENT_GATEWAY = 'paypro'        // Gateway name
PAYOUT_TRIGGER = 'MANUAL'         // Manual or auto
```

---

## 🐳 Docker Commands

```bash
# Start all services
docker-compose up -d

# View logs
docker-compose logs -f backend
docker-compose logs -f frontend

# Stop services
docker-compose down

# Clean start (remove database)
docker-compose down -v
docker-compose up -d

# Rebuild after code changes
docker-compose build backend --no-cache
docker-compose up -d backend

# Execute command in container
docker exec kraft-konnect-updated-backend-1 sqlite3 /app/data/database.sqlite "SELECT * FROM Orders;"
```

---

## 🔒 Authentication

### Current (Development)
Uses header-based authentication via `x-user-role` header:
```bash
curl -X POST http://localhost:5000/escrow/1/release \
  -H "x-user-role: admin"
```

### For Production
Replace with JWT tokens in `middleware/adminAuth.js`:
```javascript
const token = req.headers.authorization?.split(' ')[1];
const decoded = verifyJWT(token);
if (decoded.role !== 'admin') return res.status(403).json({ error: 'Unauthorized' });
```

---

## 🚀 Deployment

### Quick Deployment
1. Update `.env` with production values
2. Replace `x-user-role` auth with JWT
3. Run: `docker-compose build && docker-compose up -d`

### Full Deployment Guide
See [DEPLOYMENT_CHECKLIST.md](DEPLOYMENT_CHECKLIST.md) for:
- Security hardening
- SSL/TLS setup
- Monitoring configuration
- Backup strategy
- Rollback procedures

---

## 📊 Database Persistence

The SQLite database is persisted using Docker named volume `backend-data`:
- **Location**: `/app/data/database.sqlite` (inside container)
- **Survives**: Container restarts, even after `docker-compose down`
- **Remove**: `docker-compose down -v` (destroys volume)

To backup database:
```bash
docker cp kraft-konnect-updated-backend-1:/app/data/database.sqlite ./backup.sqlite
```

---

## 🆘 Troubleshooting

### Backend won't start?
```bash
docker logs kraft-konnect-updated-backend-1
# Check for missing environment variables, port conflicts, or dependency issues
```

### Port already in use?
```bash
# Change PORT in .env or kill process using port 5000
netstat -ano | findstr :5000
taskkill /PID <PID> /F
```

### Database errors?
```bash
# Reset database (removes all data!)
docker-compose down -v
docker-compose up -d
```

### PayPro webhook failing?
```bash
# Verify PAYPRO_SECRET_KEY matches your merchant account
# Check signature verification in logs
docker logs kraft-konnect-updated-backend-1 | grep -i signature
```

👉 **Full troubleshooting guide** in [SETUP_GUIDE.md](SETUP_GUIDE.md#troubleshooting)

---

## 📝 Changelog

### Version 1.0.0 (December 28, 2025)
- ✅ Backend API fully functional
- ✅ PayPro webhook integration
- ✅ Escrow system with 10% commission
- ✅ Admin controls and dispute flow
- ✅ SQLite persistence
- ✅ Docker containerization
- ✅ Comprehensive documentation

### Planned Features
- [ ] Real user authentication (JWT)
- [ ] Email notifications
- [ ] Admin dashboard
- [ ] Transaction history & analytics
- [ ] Dispute resolution workflow
- [ ] Auto-release cron job
- [ ] Rate limiting
- [ ] API key management

---

## 📞 Support

For the most current information and updates, check the documentation files listed above.

**Status**: ✅ Backend Fully Operational  
**Last Updated**: December 28, 2025
