# Deployment Checklist

## Pre-Deployment (Development → Staging)

### Environment Setup
- [ ] Copy `.env.example` to `.env.staging`
- [ ] Update `NODE_ENV=staging`
- [ ] Update `BASE_URL=https://staging.yourdomain.com`
- [ ] Update `FRONTEND_URL=https://staging.yourdomain.com`
- [ ] Get PayPro staging credentials
- [ ] Update `PAYPRO_SECRET_KEY=<staging-secret>`

### Code Review
- [ ] All routes tested locally
- [ ] No hardcoded secrets in code
- [ ] No console.logs left in production code
- [ ] Error messages are user-friendly
- [ ] Input validation on all endpoints
- [ ] SQL injection protected (using Sequelize)

### Testing
- [ ] All 5 test endpoints working
- [ ] Payment webhook flow tested
- [ ] Dispute flow tested
- [ ] Admin release tested
- [ ] Database persistence verified
- [ ] Docker build succeeds with `--no-cache`

### Database
- [ ] SQLite database volume configured
- [ ] Backup strategy defined
- [ ] Database reset tested
- [ ] Migration path planned (if upgrading DB)

### Security
- [ ] `x-user-role` header removed for staging
- [ ] Implement JWT authentication
- [ ] CORS configured for staging domain
- [ ] Rate limiting enabled
- [ ] Security headers added (helmet.js)

---

## Staging Deployment

### 1. Build Docker Image
```bash
docker-compose -f docker-compose.yml build backend --no-cache
```

### 2. Deploy to Staging Server
```bash
# SSH into staging server
ssh user@staging.yourdomain.com

# Pull latest code
cd /app/kraft-konnect
git pull origin main

# Set environment
cp .env.example .env.staging
# Edit .env.staging with staging credentials

# Build and start
docker-compose -f docker-compose.yml build backend --no-cache
docker-compose -f docker-compose.yml up -d
```

### 3. Verify Staging Deployment
```bash
# Check containers running
docker ps

# Check logs for errors
docker logs -f kraft-konnect-updated-backend-1

# Test API
curl https://staging.yourdomain.com/

# Verify database created
docker exec kraft-konnect-updated-backend-1 ls -la /app/data/
```

### 4. Run Staging Tests
```bash
# Create order
curl -X POST https://staging.yourdomain.com/test/create-order \
  -H "Content-Type: application/json" \
  -d '{"order_amount": 1000}'

# Simulate webhook
curl -X POST https://staging.yourdomain.com/test/simulate-webhook \
  -H "Content-Type: application/json" \
  -d '{"order_id": 1, "amount": 1000}'

# Check escrow
curl https://staging.yourdomain.com/test/escrows
```

### 5. Load Testing (Optional)
```bash
# Using Apache Bench
ab -n 1000 -c 10 https://staging.yourdomain.com/test/orders

# Using wrk
wrk -t4 -c100 -d30s https://staging.yourdomain.com/
```

---

## Production Deployment

### Environment Setup
- [ ] Copy `.env.example` to `.env.production`
- [ ] Update `NODE_ENV=production`
- [ ] Update `BASE_URL=https://yourdomain.com`
- [ ] Update `FRONTEND_URL=https://yourdomain.com`
- [ ] Get PayPro production credentials
- [ ] Update `PAYPRO_SECRET_KEY=<production-secret>`
- [ ] Setup database backup path
- [ ] Setup logging aggregation (ELK, DataDog, etc.)

### Security Hardening
- [ ] Remove all test endpoints from production
- [ ] Implement JWT token refresh strategy
- [ ] Add rate limiting (100 requests/min per IP)
- [ ] Setup WAF (Web Application Firewall)
- [ ] Enable HTTPS with valid SSL certificate
- [ ] Setup CORS strictly (only your domain)
- [ ] Configure CSRF protection
- [ ] Add request signing for webhooks
- [ ] Setup secrets management (AWS Secrets Manager, Vault)

### Infrastructure
- [ ] SSL/TLS certificate from trusted CA
- [ ] Load balancer configured
- [ ] Auto-scaling rules defined
- [ ] CDN setup (for static assets)
- [ ] Database backup automated
- [ ] Monitoring alerts configured
- [ ] Log aggregation setup
- [ ] Error tracking (Sentry, etc.)

### Deployment Process

#### 1. Final Testing
```bash
# Run full test suite against staging
npm run test
# Run load test
npm run load-test
# Security scan
npm audit
```

#### 2. Backup Current Production
```bash
# Backup database
docker exec kraft-konnect-updated-backend-1 \
  sqlite3 /app/data/database.sqlite ".backup /backups/database_$(date +%Y%m%d_%H%M%S).sqlite"

# Backup config
cp .env .env.backup.$(date +%Y%m%d_%H%M%S)
```

#### 3. Deploy New Version
```bash
# Stop current services
docker-compose down --remove-orphans

# Pull new code
git pull origin main

# Build new image
docker-compose -f docker-compose.yml build backend --no-cache

# Start services (without removing old volume)
docker-compose -f docker-compose.yml up -d
```

#### 4. Verify Production
```bash
# Check services
docker ps
docker logs -f kraft-konnect-updated-backend-1

# Health check
curl -f https://yourdomain.com/ || exit 1

# Test critical endpoints
curl https://yourdomain.com/test/orders

# Monitor error logs
docker logs kraft-konnect-updated-backend-1 | grep -i error
```

#### 5. Rollback Plan (if needed)
```bash
# Stop services
docker-compose down

# Restore previous database backup
sqlite3 /app/data/database.sqlite < /backups/database_previous.sqlite

# Checkout previous code version
git checkout previous-version

# Rebuild and start
docker-compose build backend --no-cache
docker-compose up -d

# Verify
docker logs -f kraft-konnect-updated-backend-1
```

---

## Post-Deployment Monitoring

### Daily Checks
- [ ] Monitor API response times
- [ ] Check error logs for exceptions
- [ ] Verify webhook processing
- [ ] Monitor database size
- [ ] Check CPU/memory usage

### Weekly Checks
- [ ] Review payment disputes
- [ ] Audit escrow releases
- [ ] Check for security alerts
- [ ] Review user feedback
- [ ] Backup database integrity test

### Monthly Checks
- [ ] Security scan with OWASP ZAP
- [ ] Performance analysis
- [ ] Database optimization
- [ ] Update dependencies
- [ ] Review and rotate secrets
- [ ] Disaster recovery drill

---

## Monitoring Setup

### Application Monitoring
```javascript
// Add to app.js for basic monitoring
app.use((req, res, next) => {
  const start = Date.now();
  res.on('finish', () => {
    const duration = Date.now() - start;
    console.log(`${req.method} ${req.path} - ${res.statusCode} (${duration}ms)`);
  });
  next();
});
```

### Health Check Endpoint
```javascript
// Add to routes
app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date(),
    uptime: process.uptime()
  });
});
```

### Database Health Check
```javascript
app.get('/health/db', async (req, res) => {
  try {
    await sequelize.authenticate();
    res.json({ status: 'connected' });
  } catch (err) {
    res.status(500).json({ status: 'disconnected', error: err.message });
  }
});
```

---

## Alerts & Escalation

### Critical Alerts
- [ ] API response time > 5 seconds
- [ ] Error rate > 5% of requests
- [ ] Database connection failures
- [ ] Webhook processing failures
- [ ] Disk space < 10%
- [ ] Memory usage > 90%

### Escalation Path
1. **Alert** → PagerDuty/Slack notification
2. **Acknowledge** → On-call engineer acknowledges
3. **Investigate** → Check logs, metrics, user reports
4. **Remediate** → Fix or rollback
5. **Communicate** → Update status page
6. **Post-Mortem** → Root cause analysis

---

## Database Maintenance

### Backups
```bash
# Daily backup
0 2 * * * sqlite3 /app/data/database.sqlite ".backup /backups/daily-$(date +\%Y\%m\%d).sqlite"

# Weekly full backup
0 3 * * 0 tar -czf /backups/kraft-konnect-$(date +\%Y\%m\%d).tar.gz /app/data/

# Keep only last 30 days
find /backups -name "daily-*.sqlite" -mtime +30 -delete
```

### Database Optimization
```bash
# Monthly: Vacuum and analyze
docker exec kraft-konnect-updated-backend-1 sqlite3 /app/data/database.sqlite "VACUUM; ANALYZE;"

# Monitor database size
docker exec kraft-konnect-updated-backend-1 ls -lh /app/data/database.sqlite
```

---

## Performance Optimization

### Caching
```javascript
// Add Redis for session/payment caching
import redis from 'redis';
const cache = redis.createClient();

router.get('/orders/:id', async (req, res) => {
  const cached = await cache.get(`order:${req.params.id}`);
  if (cached) return res.json(JSON.parse(cached));
  
  const order = await Order.findByPk(req.params.id);
  await cache.setex(`order:${req.params.id}`, 3600, JSON.stringify(order));
  res.json(order);
});
```

### Database Indexing
```javascript
// In models/index.js, add indexes
Order.addIndex(['status']);
Payment.addIndex(['transaction_id']);
Escrow.addIndex(['order_id']);
```

### Pagination
```javascript
router.get('/orders', async (req, res) => {
  const page = req.query.page || 1;
  const limit = req.query.limit || 20;
  
  const orders = await Order.findAll({
    limit,
    offset: (page - 1) * limit
  });
  
  res.json({ orders, page, limit });
});
```

---

## Version Management

### Semantic Versioning
- **MAJOR** (1.0.0): Breaking changes, database schema changes
- **MINOR** (1.1.0): New features, backwards compatible
- **PATCH** (1.1.1): Bug fixes, security patches

### Release Process
```bash
# Tag release
git tag -a v1.1.0 -m "Release 1.1.0"

# Push to repository
git push origin v1.1.0

# Build Docker image with tag
docker build -t kraft-konnect:1.1.0 .
docker tag kraft-konnect:1.1.0 kraft-konnect:latest
```

---

## Emergency Procedures

### API Down
```bash
# 1. Check container status
docker ps -a

# 2. Check logs for errors
docker logs kraft-konnect-updated-backend-1

# 3. Restart if crashed
docker-compose restart backend

# 4. Check database
docker exec kraft-konnect-updated-backend-1 sqlite3 /app/data/database.sqlite ".databases"

# 5. Notify users
# ... update status page
```

### Data Corruption
```bash
# 1. Stop services immediately
docker-compose down

# 2. Restore from latest backup
sqlite3 /app/data/database.sqlite < /backups/latest.sqlite

# 3. Restart services
docker-compose up -d

# 4. Verify integrity
docker exec kraft-konnect-updated-backend-1 sqlite3 /app/data/database.sqlite "PRAGMA integrity_check;"
```

### Security Breach
```bash
# 1. Rotate all secrets immediately
# Update PAYPRO_SECRET_KEY in .env

# 2. Rebuild and restart
docker-compose down
docker-compose build backend --no-cache
docker-compose up -d

# 3. Check logs for suspicious activity
docker logs kraft-konnect-updated-backend-1 | grep -E "Error|failed|unauthorized"

# 4. Notify security team
```

---

## Helpful Commands

```bash
# View all running services
docker-compose ps

# View detailed logs with timestamps
docker logs -f --timestamps kraft-konnect-updated-backend-1

# Execute command in container
docker exec kraft-konnect-updated-backend-1 node --version

# Copy file from container
docker cp kraft-konnect-updated-backend-1:/app/data/database.sqlite ./backup.sqlite

# Stop services without removing volumes
docker-compose stop

# Remove everything (containers, networks, volumes)
docker-compose down -v --remove-orphans
```

---

## Contacts & Escalation

| Role | Contact | Availability |
|------|---------|--------------|
| On-Call Engineer | pagerduty | 24/7 |
| Backend Lead | slack #backend | Business hours |
| DevOps | slack #devops | Business hours |
| Database Admin | email | Business hours |

---

**Last Updated**: December 28, 2025  
**Next Review**: January 28, 2026
