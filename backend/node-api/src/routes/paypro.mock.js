import express from 'express';
import crypto from 'crypto';
import { Order } from '../models/index.js';

const router = express.Router();

// POST /paypro/create-payment
// Returns a paymentUrl where a user would be redirected to "complete" payment
router.post('/create-payment', async (req, res) => {
  try {
    const { amount, item_name, item_description, order_id } = req.body;
    const transaction_id = `TPRO_${Date.now()}`;
    const base = process.env.BASE_URL || `http://localhost:${process.env.PORT || 5000}`;

    // Create or ensure Order exists
    let order;
    if (order_id) {
      order = await Order.findByPk(order_id);
      if (!order) {
        // Create new order if it doesn't exist
        order = await Order.create({
          id: order_id,
          amount: amount,
          status: 'pending_payment',
        });
      }
    } else {
      // Create order without specific ID
      order = await Order.create({
        amount: amount,
        status: 'pending_payment',
      });
    }

    const paymentUrl = `${base}/paypro/complete?transaction_id=${transaction_id}&amount=${encodeURIComponent(amount)}&order_id=${encodeURIComponent(order.id || '')}`;

    res.json({ success: true, paymentUrl, transaction_id, amount, item_name, item_description });
  } catch (err) {
    console.error('Error creating mock PayPro payment:', err);
    res.status(500).json({ error: err.message });
  }
});

// GET /paypro/complete
// Simulate user completing payment on gateway and trigger backend webhook
router.get('/complete', async (req, res) => {
  try {
    const { transaction_id, amount, order_id } = req.query;

    const payload = {
      order_id: order_id || null,
      amount: Number(amount) || 0,
      status: 'success',
      transaction_id,
    };

    const payloadStr = JSON.stringify(payload);
    const secret = process.env.PAYPRO_SECRET_KEY || 'replace_me_with_real_secret';
    const signature = crypto.createHmac('sha256', secret).update(payloadStr).digest('hex');

    const webhookUrl = `${process.env.BASE_URL || 'http://localhost:5000'}/payments/paypro/webhook`;

    // Call the existing webhook endpoint to simulate gateway callback
    const response = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ payload: payloadStr, signature }),
    });

    let result = null;
    try {
      result = await response.json();
    } catch (e) {
      result = { text: await response.text() };
    }

    // Redirect to frontend success page instead of returning JSON
    const frontendBase = process.env.FRONTEND_URL || 'http://localhost:3000';
    res.redirect(`${frontendBase}/payment-success?transaction_id=${transaction_id}&order_id=${order_id}`);
  } catch (err) {
    console.error('Error completing mock PayPro payment:', err);
    const frontendBase = process.env.FRONTEND_URL || 'http://localhost:3000';
    res.redirect(`${frontendBase}/payment-failed?error=${encodeURIComponent(err.message)}`);
  }
});

export default router;
