import React, { useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { Container, Box, Typography, Button, Card, CardContent } from '@mui/material';
import { ArrowForward as ArrowForwardIcon, CheckCircle } from '@mui/icons-material';

const PaymentSuccess = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const transaction_id = searchParams.get('transaction_id');
  const order_id = searchParams.get('order_id');

  useEffect(() => {
    // Auto-redirect after 5 seconds
    const timer = setTimeout(() => {
      navigate('/');
    }, 5000);
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <Container maxWidth="sm" sx={{ py: 12 }}>
      <Box sx={{ textAlign: 'center' }}>
        <CheckCircle sx={{ fontSize: 80, color: '#10b981', mb: 2 }} />
        <Typography variant="h4" fontWeight={800} sx={{ mb: 2 }}>
          Payment Successful!
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
          Your payment has been processed successfully. Thank you for your purchase!
        </Typography>

        <Card sx={{ mb: 4, backgroundColor: '#f0fdf4' }}>
          <CardContent>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
              Transaction ID
            </Typography>
            <Typography
              variant="body2"
              fontWeight={700}
              sx={{ wordBreak: 'break-all', fontFamily: 'monospace', mb: 2 }}
            >
              {transaction_id || 'N/A'}
            </Typography>

            {order_id && (
              <>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                  Order ID
                </Typography>
                <Typography
                  variant="body2"
                  fontWeight={700}
                  sx={{ wordBreak: 'break-all', fontFamily: 'monospace' }}
                >
                  {order_id}
                </Typography>
              </>
            )}
          </CardContent>
        </Card>

        <Typography variant="body2" color="text.secondary" sx={{ mb: 4 }}>
          Redirecting to homepage in 5 seconds...
        </Typography>

        <Button
          variant="contained"
          endIcon={<ArrowForwardIcon />}
          onClick={() => navigate('/')}
          sx={{ borderRadius: 2, textTransform: 'none', fontWeight: 600 }}
        >
          Return to Home
        </Button>
      </Box>
    </Container>
  );
};

export default PaymentSuccess;
