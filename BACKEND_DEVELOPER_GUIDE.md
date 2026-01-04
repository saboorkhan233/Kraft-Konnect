# Backend Developer Guide

## Architecture Overview

### Tech Stack

- **Framework**: Express.js 4.18.2
- **ORM**: Sequelize 6.32.1
- **Database**: SQLite3
- **Module System**: ES Modules (import/export)
- **Environment**: Node 18 Alpine

### Directory Structure

```Markdown
src/
├── app.js                      # Express app setup & route mounting
├── models/
│   └── index.js               # Sequelize models (Order, Payment, Escrow)
├── routes/
│   ├── payments.paypro.js      # Payment creation & webhook handling
│   ├── orders.js               # Order confirmation flow
│   ├── escrow.js               # Dispute & release endpoints
│   └── test.js                 # Development test endpoints
├── services/
│   ├── paypro.service.js       # PayPro signature & payload generation
│   └── escrow.service.js       # Escrow business logic
├── middleware/
│   └── adminAuth.js            # Admin role verification
└── config/
    └── payment.config.js       # Commission, fees, gateway config
```

---

## Models (Database Layer)

### Order Model

```javascript
{
  id: INTEGER (primary key),
  amount: FLOAT,
  status: STRING ('pending_payment', 'paid', 'completed'),
  createdAt: DATE,
  updatedAt: DATE
}
```

### Payment Model

```javascript
{
  id: INTEGER (primary key),
  transaction_id: STRING (unique),
  order_id: INTEGER (foreign key → Order),
  amount: FLOAT,
  gateway: STRING ('paypro'),
  status: STRING ('pending', 'success', 'failed'),
  createdAt: DATE,
  updatedAt: DATE
}
```

### Escrow Model

```javascript
{
  id: INTEGER (primary key),
  order_id: INTEGER (unique, foreign key → Order),
  gross_amount: FLOAT (original order amount),
  platform_fee: FLOAT (10% of gross_amount),
  craftsman_amount: FLOAT (90% of gross_amount),
  status: STRING ('HOLDING', 'RELEASED', 'DISPUTED'),
  dispute_reason: TEXT (nullable),
  createdAt: DATE,
  updatedAt: DATE
}
```

---

## Routes

### Payment Routes (`/payments/paypro`)

#### POST `/create`

Creates a payment request with PayPro.

**Flow**:

1. Receive order_id & amount
2. Verify order exists
3. Create Payment record (status: 'pending')
4. Generate PayPro payload with HMAC signature
5. Return payload for redirect

**Code Location**: `routes/payments.paypro.js:7-25`

#### POST `/webhook`

Receives signed notification from PayPro when payment succeeds.

**Flow**:

1. Extract signature from request
2. Verify HMAC-SHA256 signature
3. Check idempotency (already processed?)
4. Update Payment status to 'success'
5. Create Escrow record with commission calculated
6. Update Order status to 'paid'
7. Return success

**Idempotency**: Uses `transaction_id` to prevent duplicate processing

**Code Location**: `routes/payments.paypro.js:26-80`

### Order Routes (`/orders`)

#### POST `/:id/confirm-delivery`

Customer marks order as delivered.

**Effect**: Updates Order status from 'paid' to 'completed'

**Code Location**: `routes/orders.js`

### Escrow Routes (`/escrow`)

#### POST `/:orderId/dispute`

Customer marks escrow as disputed.

**Effect**:

- Sets Escrow status to 'DISPUTED'
- Stores dispute reason
- Blocks admin release

**Code Location**: `routes/escrow.js:6-25`

#### POST `/:orderId/release`

Admin releases escrowed funds to craftsman.

**Requirements**:

- Header: `x-user-role: admin`
- Escrow status must NOT be 'DISPUTED'

**Effect**:

- Sets Escrow status to 'RELEASED'
- Updates Order status to 'completed'

**Code Location**: `routes/escrow.js:27-45`

### Test Routes (`/test`)

Development-only endpoints for testing without PayPro.

| Endpoint | Method | Purpose |
| ---------- | -------- | --------- |
| `/create-order` | POST | Create order directly |
| `/simulate-webhook` | POST | Trigger webhook processing |
| `/orders` | GET | List all orders |
| `/payments` | GET | List all payments |
| `/escrows` | GET | List all escrows |

**Code Location**: `routes/test.js`

---

## Services

### PayPro Service (`services/paypro.service.js`)

#### `generatePayProPayload(order)`

Creates unsigned payload for PayPro.

```javascript
{
  merchant_id: "KRAFT_MERCHANT",
  order_id: "123",
  amount: 1000,
  currency: "USD",
  customer_email: "customer@example.com",
  success_url: "http://localhost:3000/success",
  failure_url: "http://localhost:3000/failure"
}
```

#### `verifyPayProSignature(payload, signature)`

Validates HMAC-SHA256 signature.

**Process**:

1. Serialize payload to JSON
2. Create HMAC-SHA256 hash using PAYPRO_SECRET_KEY
3. Compare with provided signature
4. Return boolean

**Code Location**: `services/paypro.service.js:18-24`

### Escrow Service (`services/escrow.service.js`)

#### `releaseEscrow(orderId)`

Business logic for releasing escrowed funds.

**Validations**:

1. Find escrow by order_id
2. Check status is NOT 'DISPUTED'
3. If disputed, throw error
4. Update status to 'RELEASED'
5. Update Order status to 'completed'

**Code Location**: `services/escrow.service.js`

---

## Middleware

### Admin Auth Middleware (`middleware/adminAuth.js`)

Protects admin-only routes.

**Current Implementation**:

```javascript
export default (req, res, next) => {
  if (!req.user || req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Admin access required' });
  }
  next();
};
```

**Dev Helper** (in app.js):
Sets `req.user` from `x-user-role` header in development mode.

**For Production**:

Replace with JWT verification:

```javascript
const token = req.headers.authorization?.split(' ')[1];
const decoded = verifyJWT(token);
if (decoded.role !== 'admin') return res.status(403).json({...})
```

---

## Configuration

### Payment Config (`config/payment.config.js`)

```javascript
export const COMMISSION_PERCENTAGE = 10;  // % taken by platform
export const AUTO_RELEASE_DAYS = 7;      // Days before auto-release
export const PAYMENT_GATEWAY = 'paypro'; // Gateway name
export const PAYOUT_TRIGGER = 'MANUAL';  // MANUAL or AUTO
```

**Usage**:

```javascript
import { COMMISSION_PERCENTAGE } from '../config/payment.config.js';

const fee = amount * (COMMISSION_PERCENTAGE / 100);
const craftsman_amount = amount - fee;
```

---

## Common Tasks

### Add a New Endpoint

1. **Create route file** or add to existing route file:

```javascript
// routes/example.js
import express from 'express';
import { Order } from '../models/index.js';

const router = express.Router();

router.get('/:id', async (req, res) => {
  try {
    const order = await Order.findByPk(req.params.id);
    if (!order) return res.status(404).json({ error: 'Not found' });
    res.json(order);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
```

2. **Mount in app.js**:

```javascript
import exampleRouter from './routes/example.js';
app.use('/example', exampleRouter);
```

3. **Rebuild Docker**:

```bash
docker-compose build backend --no-cache
docker-compose up -d backend
```

### Modify Commission Percentage

Edit `config/payment.config.js`:

```javascript
export const COMMISSION_PERCENTAGE = 15;  // Changed from 10
```

The escrow creation automatically recalculates:

```javascript
const platform_fee = gross_amount * (COMMISSION_PERCENTAGE / 100);
const craftsman_amount = gross_amount - platform_fee;
```

### Add Logging

Use console methods (automatically captured in Docker logs):

```javascript
console.log('Processing payment:', payment_id);
console.warn('Signature mismatch');
console.error('Database error:', err);
```

View logs:

```bash
docker logs kraft-konnect-updated-backend-1 -f
```

### Query Database Directly

```bash
docker exec -it kraft-konnect-updated-backend-1 sqlite3 /app/data/database.sqlite

# Inside sqlite3:
SELECT * FROM Orders WHERE status = 'paid';
SELECT * FROM Escrows WHERE status = 'DISPUTED';
UPDATE Escrows SET status = 'HOLDING' WHERE id = 1;
```

---

## Error Handling

### Sequelize Errors

```javascript
try {
  const order = await Order.findByPk(id);
} catch (err) {
  console.error('Database error:', err);
  res.status(500).json({ error: 'Database error' });
}
```

### Validation Errors

```javascript
if (!order) {
  return res.status(404).json({ error: 'Order not found' });
}

if (amount <= 0) {
  return res.status(400).json({ error: 'Invalid amount' });
}
```

### Authorization Errors

```javascript
if (!req.user || req.user.role !== 'admin') {
  return res.status(403).json({ error: 'Unauthorized' });
}
```

---

## Testing Locally

### Create Test Order

```bash
curl -X POST http://localhost:5000/test/create-order \
  -H "Content-Type: application/json" \
  -d '{"order_amount": 5000}'
```

### Simulate Full Payment Flow

```bash
curl -X POST http://localhost:5000/test/simulate-webhook \
  -H "Content-Type: application/json" \
  -d '{"order_id": 1, "amount": 5000}'
```

### Test Admin Release with Dispute Blocker

```bash
# First mark as disputed
curl -X POST http://localhost:5000/escrow/1/dispute \
  -H "Content-Type: application/json" \
  -d '{"reason": "Testing"}'

# Try to release (should fail)
curl -X POST http://localhost:5000/escrow/1/release \
  -H "x-user-role: admin"
# Expected: Error - Escrow is disputed
```

---

## Production Checklist

- [ ] Replace `x-user-role` header auth with JWT
- [ ] Set `NODE_ENV=production` in `.env`
- [ ] Use real `PAYPRO_SECRET_KEY` from PayPro account
- [ ] Enable HTTPS in nginx config
- [ ] Add rate limiting middleware
- [ ] Implement structured logging (Winston, Pino)
- [ ] Add helmet.js for security headers
- [ ] Set up database backups
- [ ] Configure CORS for production domain
- [ ] Add email notifications for disputes
- [ ] Implement auto-release cron job
- [ ] Add transaction monitoring/alerts

---

## Debugging Tips

### Enable SQL Logging

In `models/index.js`:

```javascript
export const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: dbPath,
  logging: console.log  // Show SQL queries
});
```

### Check Request/Response

```javascript
router.post('/test', (req, res) => {
  console.log('Body:', req.body);
  console.log('Headers:', req.headers);
  console.log('User:', req.user);
  res.json({ received: true });
});
```

### Docker Shell Access

```bash
docker exec -it kraft-konnect-updated-backend-1 /bin/sh

# Inside container:
ps aux                           # View processes
ls -la /app/src/                 # Check files
node -e "console.log(process.env.PAYPRO_SECRET_KEY)"
```

---

## Version Info

- **Backend**: Created Dec 28, 2025
- **Node**: 18 Alpine
- **Express**: 4.18.2
- **Sequelize**: 6.32.1
- **Last Updated**: Dec 28, 2025

For questions, check:

1. Docker logs: `docker-compose logs -f backend`
2. Database: `docker exec ... sqlite3 ...`
3. Source code comments: All functions documented inline
