import express from 'express';
import { Order, Payment, Escrow } from '../models/index.js';
import { generatePayProPayload, verifyPayProSignature } from '../services/paypro.service.js';

const router = express.Router();

// POST /payments/paypro/create - Create a payment request
router.post('/create', async (req, res) => {
	try {
		const { order_id, amount } = req.body;

		// Verify order exists
		const order = await Order.findByPk(order_id);
		if (!order) {
			return res.status(404).json({ error: 'Order not found' });
		}

		// Create payment record with 'pending' status
		const payment = await Payment.create({
			transaction_id: `TXN_${Date.now()}`,
			order_id,
			amount,
			gateway: 'paypro',
			status: 'pending',
		});

		// Generate PayPro payload
		const payload = generatePayProPayload(order);

		res.json({
			success: true,
			payment_id: payment.id,
			payload,
		});
	} catch (err) {
		console.error('Error creating payment:', err);
		res.status(500).json({ error: err.message });
	}
});

// POST /payments/paypro/webhook - PayPro webhook callback
router.post('/webhook', async (req, res) => {
	try {
		const { payload, signature } = req.body;

		// Verify signature
		if (!verifyPayProSignature(payload, signature)) {
			return res.status(401).json({ error: 'Invalid signature' });
		}

		const data = JSON.parse(payload);
		const { order_id, status, amount } = data;

		// Check if payment already processed (idempotency)
		const existingPayment = await Payment.findOne({
			where: { transaction_id: data.transaction_id },
		});

		if (existingPayment && existingPayment.status === 'success') {
			return res.json({ message: 'Already processed' });
		}

		// Update or create payment
		let payment;
		if (existingPayment) {
			await existingPayment.update({ status: 'success' });
			payment = existingPayment;
		} else {
			payment = await Payment.create({
				transaction_id: data.transaction_id,
				order_id,
				amount,
				gateway: 'paypro',
				status: 'success',
			});
		}

		// Create escrow when payment succeeds
		if (status === 'success') {
			const commission = amount * 0.1; // 10% commission
			const craftsman_amount = amount - commission;

			await Escrow.create({
				order_id,
				gross_amount: amount,
				platform_fee: commission,
				craftsman_amount,
				status: 'HOLDING',
			});

			// Update order status to 'paid'
			await Order.update({ status: 'paid' }, { where: { id: order_id } });
		}

		res.json({ success: true, message: 'Payment processed' });
	} catch (err) {
		console.error('Error processing webhook:', err);
		res.status(500).json({ error: err.message });
	}
});

export default router;
