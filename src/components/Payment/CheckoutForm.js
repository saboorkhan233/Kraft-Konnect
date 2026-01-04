import React, { useState } from 'react';
import api from '../../services/api';
import { CardElement, useStripe, useElements } from '@stripe/react-stripe-js';
import { Button, Box, Typography, CircularProgress, Alert } from '@mui/material';

const CheckoutForm = ({ amount }) => {
    const stripe = useStripe();
    const elements = useElements();
    const [error, setError] = useState(null);
    const [processing, setProcessing] = useState(false);
    const [succeeded, setSucceeded] = useState(false);

    const handleSubmit = async (event) => {
        event.preventDefault();
        setProcessing(true);

        if (!stripe || !elements) {
            return;
        }

        // Create PaymentIntent on the server
        const resp = await api.post('/create-payment-intent', { amount: amount * 100 });
        const { clientSecret } = resp.data || {};

        const payload = await stripe.confirmCardPayment(clientSecret, {
            payment_method: {
                card: elements.getElement(CardElement),
            },
        });

        if (payload.error) {
            setError(`Payment failed: ${payload.error.message}`);
            setProcessing(false);
        } else {
            setError(null);
            setProcessing(false);
            setSucceeded(true);
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <Box sx={{ mb: 3, p: 2, border: '1px solid #ccc', borderRadius: '4px' }}>
                <CardElement options={{
                    style: {
                        base: {
                            fontSize: '16px',
                            color: '#424770',
                            '::placeholder': {
                                color: '#aab7c4',
                            },
                        },
                        invalid: {
                            color: '#9e2146',
                        },
                    },
                }} />
            </Box>

            {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
            {succeeded && <Alert severity="success" sx={{ mb: 2 }}>Payment Succeeded!</Alert>}

            <Button
                type="submit"
                variant="contained"
                color="primary"
                disabled={!stripe || processing || succeeded}
                fullWidth
            >
                {processing ? <CircularProgress size={24} /> : `Pay ₹${amount}`}
            </Button>
        </form>
    );
};

export default CheckoutForm;
