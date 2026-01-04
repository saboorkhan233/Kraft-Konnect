import express from 'express';
import { Order, Escrow } from '../models/index.js';

const router = express.Router();

// POST /orders/:id/confirm-delivery - Customer confirms delivery
router.post('/:id/confirm-delivery', async (req, res) => {
	try {
		const { id } = req.params;

		const order = await Order.findByPk(id);
		if (!order) {
			return res.status(404).json({ error: 'Order not found' });
		}

		// Update order status to 'delivered'
		await order.update({ status: 'delivered' });

		res.json({ success: true, message: 'Delivery confirmed', order });
	} catch (err) {
		console.error('Error confirming delivery:', err);
		res.status(500).json({ error: err.message });
	}
});

export default router;
