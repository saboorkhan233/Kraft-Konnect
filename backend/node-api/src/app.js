import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import paymentsRouter from './routes/payments.paypro.js';
import payproMockRouter from './routes/paypro.mock.js';
import ordersRouter from './routes/orders.js';
import escrowRouter from './routes/escrow.js';
import testRouter from './routes/test.js';
import productsRouter from './routes/products.js';
import { sequelize } from './models/index.js';

const app = express();
app.use(cors());
app.use(express.json());

// Development helper: allow setting req.user via `x-user-role` header for testing admin routes
if (process.env.NODE_ENV === 'development') {
	app.use((req, res, next) => {
		const role = req.headers['x-user-role'];
		if (role) req.user = { role };
		next();
	});
}

app.use('/payments/paypro', paymentsRouter);
app.use('/paypro', payproMockRouter);
app.use('/orders', ordersRouter);
app.use('/escrow', escrowRouter);
app.use('/api/products', productsRouter);
app.use('/test', testRouter);

app.get('/', (req, res) => res.send('Kraft Konnect Backend'));

const port = process.env.PORT || 5000;

(async () => {
	try {
		await sequelize.sync();
		app.listen(port, () => console.log(`Backend running on port ${port}`));
	} catch (err) {
		console.error('Failed to sync database', err);
		process.exit(1);
	}
})();
