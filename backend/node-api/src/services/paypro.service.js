import crypto from 'crypto';

// Generate a PayPro payment payload
export function generatePayProPayload(order) {
	return {
		order_id: order.id,
		amount: order.amount,
		description: `Payment for Order #${order.id}`,
		callback_url: `${process.env.BASE_URL || 'http://localhost:5000'}/payments/paypro/webhook`,
		return_url: `${process.env.FRONTEND_URL || 'http://localhost:3000'}/payment-success`,
	};
}

// Verify PayPro webhook signature
export function verifyPayProSignature(payload, signature) {
	const secret = process.env.PAYPRO_SECRET_KEY || 'replace_me_with_real_secret';
	const computedSignature = crypto
		.createHmac('sha256', secret)
		.update(payload)
		.digest('hex');

	return computedSignature === signature;
}
