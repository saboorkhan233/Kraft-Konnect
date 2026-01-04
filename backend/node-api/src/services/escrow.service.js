import { Escrow, Order } from '../models/index.js';

// Release escrow funds (check for disputes)
export async function releaseEscrow(orderId) {
	try {
		const escrow = await Escrow.findOne({ where: { order_id: orderId } });

		if (!escrow) {
			throw new Error('Escrow not found');
		}

		if (escrow.status === 'DISPUTED') {
			throw new Error('Cannot release disputed escrow');
		}

		// Mark as released
		await escrow.update({ status: 'RELEASED' });

		// Update order status
		await Order.update({ status: 'completed' }, { where: { id: orderId } });

		return escrow;
	} catch (err) {
		console.error('Error releasing escrow:', err);
		throw err;
	}
}

// Auto-release escrow after X days
export async function autoReleaseEscrow(days = 7) {
	try {
		const cutoffDate = new Date();
		cutoffDate.setDate(cutoffDate.getDate() - days);

		const escrows = await Escrow.findAll({
			where: {
				status: 'HOLDING',
				createdAt: { $lt: cutoffDate },
			},
		});

		for (const escrow of escrows) {
			await releaseEscrow(escrow.order_id);
		}

		return escrows;
	} catch (err) {
		console.error('Error auto-releasing escrows:', err);
		throw err;
	}
}
