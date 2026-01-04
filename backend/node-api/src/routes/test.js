import express from 'express';
import { Order, Payment, Escrow } from '../models/index.js';
import crypto from 'crypto';

const router = express.Router();

// POST /test/create-order - Create a test order
router.post('/create-order', async (req, res) => {
	try {
		const order = await Order.create({
			amount: 1000.00,
			status: 'pending_payment',
		});

		res.json({ success: true, order });
	} catch (err) {
		console.error('Error creating test order:', err);
		res.status(500).json({ error: err.message });
	}
});

// POST /test/simulate-webhook - Simulate a PayPro webhook
router.post('/simulate-webhook', async (req, res) => {
	try {
		const { order_id, amount } = req.body;

		// Create payload
		const payload = {
			order_id,
			amount,
			status: 'success',
			transaction_id: `TXN_${Date.now()}`,
		};

		const payloadStr = JSON.stringify(payload);

		// Generate signature
		const secret = process.env.PAYPRO_SECRET_KEY || 'replace_me_with_real_secret';
		const signature = crypto
			.createHmac('sha256', secret)
			.update(payloadStr)
			.digest('hex');

		// Call webhook
		const response = await fetch(`${process.env.BASE_URL || 'http://localhost:5000'}/payments/paypro/webhook`, {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify({ payload: payloadStr, signature }),
		});

		const result = await response.json();

		res.json({ success: true, message: 'Webhook simulated', result });
	} catch (err) {
		console.error('Error simulating webhook:', err);
		res.status(500).json({ error: err.message });
	}
});

// GET /test/orders - List all orders
router.get('/orders', async (req, res) => {
	try {
		const orders = await Order.findAll();
		res.json({ orders });
	} catch (err) {
		console.error('Error listing orders:', err);
		res.status(500).json({ error: err.message });
	}
});

// GET /test/payments - List all payments
router.get('/payments', async (req, res) => {
	try {
		const payments = await Payment.findAll();
		res.json({ payments });
	} catch (err) {
		console.error('Error listing payments:', err);
		res.status(500).json({ error: err.message });
	}
});

// GET /test/escrows - List all escrows
router.get('/escrows', async (req, res) => {
	try {
		const escrows = await Escrow.findAll();
		res.json({ escrows });
	} catch (err) {
		console.error('Error listing escrows:', err);
		res.status(500).json({ error: err.message });
	}
});

export default router;
