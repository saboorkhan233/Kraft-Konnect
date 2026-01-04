import React from 'react';
import { useLocation } from 'react-router-dom';
import { loadStripe } from '@stripe/stripe-js';
import { Elements } from '@stripe/react-stripe-js';
import { Container, Paper, Typography, Box } from '@mui/material';
import CheckoutForm from '../components/Payment/CheckoutForm';

// Replace with your actual Stripe publishable key
const stripePromise = loadStripe('pk_test_placeholder_key_replace_me');

const PaymentPage = () => {
    const location = useLocation();
    const { product } = location.state || { product: { name: 'Test Product', price: 100 } };

    return (
        <Container maxWidth="sm" sx={{ py: 8 }}>
            <Paper elevation={3} sx={{ p: 4 }}>
                <Typography variant="h4" component="h1" gutterBottom align="center">
                    Checkout
                </Typography>

                <Box sx={{ mb: 4 }}>
                    <Typography variant="h6">{product.name}</Typography>
                    <Typography variant="body1" color="text.secondary">
                        Total to pay: <strong>Rs.{product.price}</strong>
                    </Typography>
                </Box>

                <Elements stripe={stripePromise}>
                    <CheckoutForm amount={product.price} />
                </Elements>
            </Paper>
        </Container>
    );
};

export default PaymentPage;
