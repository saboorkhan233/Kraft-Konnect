# Kraft Konnect - Setup & Development Guide

## Table of Contents
1. [Prerequisites](#prerequisites)
2. [Project Overview](#project-overview)
3. [Local Development Setup](#local-development-setup)
4. [Running the Application](#running-the-application)
5. [API Integration](#api-integration)
6. [Testing](#testing)
7. [Troubleshooting](#troubleshooting)

---

## Prerequisites

Before setting up the project, ensure you have the following installed:

- **Node.js** (version 18+) 
  - Download: https://nodejs.org/
  - Required for both frontend and backend
  
- **npm** (comes with Node.js)
  - Verify: `npm --version`
  
- **Git** - *For cloning the repository*
  - Download: https://git-scm.com/

- **Postman** (optional, for API testing)
  - Download: https://www.postman.com/downloads/

---

## Project Overview

### Architecture
```
Kraft Konnect (PayPro Escrow System)
├── Frontend (React + Material-UI)
│   ├── Port: 3000
│   ├── Marketplace UI for artists and buyers
│   └── Shared API Client (src/services/api.js)
│
├── Backend (Node.js + Express)
│   ├── Port: 5000
│   ├── Database: SQLite
│   └── Payment Gateway: PayPro Integration (Mock + Real)
│
└── Database
    └── SQLite (backend/node-api/database.sqlite)
```

### Connected Components

All frontend pages are connected to backend API endpoints through a centralized axios client:

| Frontend Page | Backend Endpoint | Method |
|---------------|------------------|--------|
| Marketplace | `GET /api/products` | Fetch all products |
| ProductDetails | `GET /api/products/get/:id` | Fetch product details |
| ProductList (Dashboard) | `GET /api/products/my-products` | Fetch user's products |
| AddProduct | `POST /api/products/create` | Create product |
| EditProduct | `PUT /api/products/update/:id` | Update product |
| EditProduct | `DELETE /api/products/delete/:id` | Delete product |
| ArtistLogin | `POST /api/auth/register` | Register artist |
| Checkout | `POST /paypro/create-payment` | Create payment |
| Payment Complete | `POST /payments/paypro/webhook` | Process webhook |

### Key Features
- **Order Management**: Create and track orders
- **Payment Processing**: PayPro webhook integration with HMAC-SHA256 signature verification
- **Escrow System**: 
  - 10% platform commission
  - Holds funds during transaction
  - Admin-only release capability
  - Dispute resolution workflow
- **Authentication**: Header-based dev authentication (x-user-role header)

---

## Local Development Setup

### 1. Clone/Download the Project

```bash
# If using git
git clone <repository-url>
cd kraft-konnect-updated

# Or extract from archive
```

### 2. Project Structure

```
kraft-konnect-updated/
├── backend/
│   ├── node-api/
│   │   ├── src/
│   │   │   ├── app.js                 # Express app entry point
│   │   │   ├── models/index.js        # Sequelize ORM models
│   │   │   ├── routes/                # API endpoints
│   │   │   │   ├── payments.paypro.js
│   │   │   │   ├── paypro.mock.js     # Mock PayPro for testing
│   │   │   │   ├── orders.js
│   │   │   │   ├── escrow.js
│   │   │   │   └── test.js
│   │   │   ├── services/              # Business logic
│   │   │   │   ├── paypro.service.js
│   │   │   │   └── escrow.service.js
│   │   │   ├── middleware/            # Custom middleware
│   │   │   │   └── adminAuth.js
│   │   │   └── config/                # Configuration
│   │   │       └── payment.config.js
│   │   ├── package.json
│   │   └── .env (optional)
│   └── firebase/                      # Firebase config (optional)
│
├── src/                               # React frontend
│   ├── components/
│   ├── pages/
│   ├── services/
│   │   └── api.js                     # Shared API client
│   └── App.js
│
├── QUICKSTART.md                      # 2-minute setup guide
├── API_INTEGRATION.md                 # Detailed API docs
├── README.md
└── package.json
```

### 3. Environment Variables

**For Backend** - Create `.env` in `backend/node-api/`:

```env
# Node environment
NODE_ENV=development

# Server config
PORT=5000
BASE_URL=http://localhost:5000
FRONTEND_URL=http://localhost:3000

# PayPro gateway (for mock testing)
PAYPRO_SECRET_KEY=test_secret_key

# Optional: Database path (defaults to ./database.sqlite)
DATABASE_URL=
```

**For Frontend** - Create `.env` in root directory:

```env
# Backend API URL
REACT_APP_BACKEND_URL=http://localhost:5000
```

**Important**: Update `PAYPRO_SECRET_KEY` with your actual PayPro secret key from your merchant account when deploying.

### 4. Install Dependencies

**Backend Setup:**
```bash
cd backend/node-api
npm install
```

**Frontend Setup:**
```bash
cd (back to root)
npm install
```

### 5. Database Setup

The SQLite database is automatically created on first run:
```bash
# Database will be created at: backend/node-api/database.sqlite
# No manual setup required
```

To reset the database:
```bash
# Delete the database file
rm backend/node-api/database.sqlite
# Or on Windows:
del backend\node-api\database.sqlite
# Restart the backend - database will be recreated
```

---

## Running the Application

### Terminal 1: Start Backend

```bash
# Navigate to backend directory
cd backend/node-api

# Install dependencies (first time only)
npm install

# Start the backend server
npm start
# Server will start on: http://localhost:5000
```

**Expected output:**
```
Server running on port 5000
Database synced
```

### Terminal 2: Start Frontend

```bash
# From project root directory (kraft-konnect-updated)
npm install  # First time only

# Start the frontend development server
npm start
# Frontend will open at: http://localhost:3000
```

**Expected output:**
```
Compiled successfully!
On Your Network: http://[your-ip]:3000
```

### Verify Services are Running

**Backend Health Check:**
```bash
# In a third terminal
curl http://localhost:5000/
```

**Frontend Check:**
- Open browser: http://localhost:3000
- Should see the Kraft Konnect marketplace homepage

### Common Development Commands

```bash
# Backend - Stop server
# Press: Ctrl+C

# Backend - Restart with fresh database
rm database.sqlite
npm start

# Frontend - Hot reload is automatic
# Just save changes in src/ and browser updates

# View backend logs (tail)
npm start  # Shows logs in same terminal
```

---

## API Integration

### Shared API Client

All frontend-backend communication uses a centralized axios client at `src/services/api.js`:

```javascript
import api from '../services/api';

// Automatically uses REACT_APP_BACKEND_URL environment variable
// GET request
const products = await api.get('/api/products');

// POST request with data
const order = await api.post('/api/orders', { amount: 100 });

// Error handling
try {
  const data = await api.get('/api/products/123');
} catch (error) {
  console.error(error.response.data.message);
}
```

### Available Endpoints

See [API_INTEGRATION.md](API_INTEGRATION.md) for comprehensive documentation of all endpoints, usage patterns, and code examples.

**Quick Reference:**

| Endpoint | Method | Purpose |
|----------|--------|---------|
| `/api/products` | GET | List all products |
| `/api/products/:id` | GET | Get product details |
| `/api/products/create` | POST | Create product (auth required) |
| `/api/products/update/:id` | PUT | Update product (auth required) |
| `/api/products/delete/:id` | DELETE | Delete product (auth required) |
| `/api/auth/register` | POST | Register artist account |
| `/paypro/create-payment` | POST | Initiate PayPro payment |
| `/payments/paypro/webhook` | POST | PayPro webhook handler |
| `/api/orders` | GET/POST | Order management |
| `/api/escrow/:id` | GET | Get escrow details |

### Access the Application

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000
- **API Root Test**: http://localhost:5000/ (should return "Kraft Konnect Backend")

---

---

## Testing

### Test the Full Payment Flow

1. **Start both services** (see [Running the Application](#running-the-application))

2. **Open Frontend**: http://localhost:3000

3. **Test Product CRUD**:
   - Go to **Artist Portal** → **Sign Up**
   - Login with your test account
   - Click **My Products** → **Add Product**
   - Create a product, edit it, view details
   - All CRUD operations use `api.js` to call backend

4. **Test Payment Flow**:
   - Go to **Marketplace**
   - Add any product to cart
   - Proceed to checkout
   - Click on the payment URL provided
   - Complete the mock payment
   - Should redirect to success page with transaction ID

### Manual Backend Testing

```bash
# Create a test order
curl -X POST http://localhost:5000/test/create-order \
  -H "Content-Type: application/json" \
  -d '{"order_amount": 1000}'

# Response: { "success": true, "order": { "id": 1, ... } }

# Simulate PayPro webhook
curl -X POST http://localhost:5000/test/simulate-webhook \
  -H "Content-Type: application/json" \
  -d '{"order_id": 1, "amount": 1000}'

# Response: { "success": true, "message": "Webhook processed" }

# List all orders
curl http://localhost:5000/test/orders

# List all escrows
curl http://localhost:5000/test/escrows
```

### Using Postman

1. Open Postman
2. Import the following requests:

**Create Order**
```
POST http://localhost:5000/test/create-order
Body (JSON):
{
  "order_amount": 1000
}
```

**Simulate Webhook**
```
POST http://localhost:5000/test/simulate-webhook
Body (JSON):
{
  "order_id": 1,
  "amount": 1000
}
```

---

## Production Deployment

### Before Going Live

1. **Update Environment Variables**
   ```env
   NODE_ENV=production
   PAYPRO_SECRET_KEY=<real-secret-key-from-paypro>
   REACT_APP_BACKEND_URL=https://your-api-domain.com
   BASE_URL=https://your-api-domain.com
   FRONTEND_URL=https://your-frontend-domain.com
   ```

2. **Replace Authentication**
   - Remove header-based auth in `app.js`
   - Implement Firebase Authentication or JWT tokens
   - Update API client to auto-attach tokens

3. **Enable HTTPS**
   - Obtain SSL certificate (Let's Encrypt)
   - Configure reverse proxy (Nginx)
   - Update CORS settings in backend

4. **Database Backup**
   - Set up automated SQLite backup
   - Or migrate to PostgreSQL/MySQL
   - Configure regular exports

5. **Security Hardening**
   - Add helmet.js for security headers
   - Implement rate limiting
   - Add CSRF protection
   - Enable CORS properly (not `*`)

6. **Logging & Monitoring**
   - Add structured logging (Winston)
   - Monitor uptime and performance
   - Set up error alerts

### Deploy to Production

**Option 1: VPS/Dedicated Server**
```bash
# SSH into your server
ssh user@your-server.com

# Clone repository
git clone <repo-url>
cd kraft-konnect-updated

# Setup PM2 for process management
npm install -g pm2

# Start both services with PM2
pm2 start backend/node-api/src/app.js --name "kraft-backend"
pm2 start npm --name "kraft-frontend" -- start

# Save PM2 config
pm2 save
pm2 startup
```

**Option 2: Docker Containers**
```bash
# Build production images
docker build -t kraft-konnect-frontend:latest .
docker build -t kraft-konnect-backend:latest backend/node-api

# Run with docker-compose
docker-compose -f docker-compose.prod.yml up -d
```

**Option 3: Cloud Platforms**
- **Vercel** (frontend): `vercel deploy`
- **Heroku** (backend): `git push heroku main`
- **AWS**: EC2 + RDS + S3
- **DigitalOcean**: App Platform or Droplet + Managed Database

---

## Troubleshooting

### Backend Won't Start

``ash
# Check if port 5000 is already in use
netstat -ano | findstr :5000
taskkill /PID <PID> /F
npm start
``

### Frontend Can't Connect to Backend

1. Verify backend is running: curl http://localhost:5000/
2. Check environment: REACT_APP_BACKEND_URL=http://localhost:5000

### Database Issues

``ash
del backend\node-api\database.sqlite
npm start
``

---

## Documentation

- [QUICKSTART.md](QUICKSTART.md) - 2-minute setup
- [API_INTEGRATION.md](API_INTEGRATION.md) - Complete API guide
- [README.md](README.md) - Project overview

**Last Updated**: January 2024
