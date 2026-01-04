import express from 'express';
import { Escrow, Order } from '../models/index.js';
import adminAuth from '../middleware/adminAuth.js';

const router = express.Router();

// POST /escrow/:orderId/release - Admin releases escrow funds
router.post('/:orderId/release', adminAuth, async (req, res) => {
	try {
		const { orderId } = req.params;

		const escrow = await Escrow.findOne({ where: { order_id: orderId } });
		if (!escrow) {
			return res.status(404).json({ error: 'Escrow not found' });
		}

		// Check if dispute exists
		if (escrow.status === 'DISPUTED') {
			return res.status(400).json({ error: 'Cannot release disputed escrow' });
		}

		// Update escrow status to RELEASED
		await escrow.update({ status: 'RELEASED' });

		// Update order status to completed
		await Order.update({ status: 'completed' }, { where: { id: orderId } });

		res.json({ success: true, message: 'Escrow released', escrow });
	} catch (err) {
		console.error('Error releasing escrow:', err);
		res.status(500).json({ error: err.message });
	}
});

// POST /escrow/:orderId/dispute - Customer marks escrow as disputed
router.post('/:orderId/dispute', async (req, res) => {
	try {
		const { orderId } = req.params;
		const { reason } = req.body;

		const escrow = await Escrow.findOne({ where: { order_id: orderId } });
		if (!escrow) {
			return res.status(404).json({ error: 'Escrow not found' });
		}

		// Update escrow status to DISPUTED
		await escrow.update({ status: 'DISPUTED', dispute_reason: reason });

		res.json({ success: true, message: 'Escrow marked as disputed', escrow });
	} catch (err) {
		console.error('Error marking dispute:', err);
		res.status(500).json({ error: err.message });
	}
});

export default router;
