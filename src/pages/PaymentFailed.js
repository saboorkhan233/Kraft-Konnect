import React, { useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { Container, Box, Typography, Button, Card, CardContent } from '@mui/material';
import { ArrowBack as ArrowBackIcon, ErrorOutline } from '@mui/icons-material';

const PaymentFailed = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const error = searchParams.get('error');

  useEffect(() => {
    // Auto-redirect after 7 seconds
    const timer = setTimeout(() => {
      navigate('/marketplace');
    }, 7000);
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <Container maxWidth="sm" sx={{ py: 12 }}>
      <Box sx={{ textAlign: 'center' }}>
        <ErrorOutline sx={{ fontSize: 80, color: '#ef4444', mb: 2 }} />
        <Typography variant="h4" fontWeight={800} sx={{ mb: 2 }}>
          Payment Failed
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
          Unfortunately, your payment could not be processed. Please try again.
        </Typography>

        {error && (
          <Card sx={{ mb: 4, backgroundColor: '#fef2f2', borderColor: '#fecaca', border: '1px solid' }}>
            <CardContent>
              <Typography variant="body2" color="error" sx={{ wordBreak: 'break-word' }}>
                {error}
              </Typography>
            </CardContent>
          </Card>
        )}

        <Typography variant="body2" color="text.secondary" sx={{ mb: 4 }}>
          Redirecting to marketplace in 7 seconds...
        </Typography>

        <Button
          variant="contained"
          color="error"
          startIcon={<ArrowBackIcon />}
          onClick={() => navigate('/marketplace')}
          sx={{ borderRadius: 2, textTransform: 'none', fontWeight: 600 }}
        >
          Back to Marketplace
        </Button>
      </Box>
    </Container>
  );
};

export default PaymentFailed;
