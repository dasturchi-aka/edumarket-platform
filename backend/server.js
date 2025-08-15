const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Simple auth endpoint
app.post('/api/auth/send-code', async (req, res) => {
  const { email } = req.body;
  // Bu yerda email yuborish kodi bo'ladi
  console.log('Sending code to:', email);
  res.json({ success: true, message: 'Code sent' });
});

app.post('/api/auth/verify', async (req, res) => {
  const { email, code } = req.body;
  // Demo verification
  if (code === '123456' || code === '999999') {
    res.json({
      success: true,
      token: 'demo-token-' + Date.now(),
      user: {
        email,
        isAdmin: email === 'sarvarbeksanjarivich@gmail.com'
      }
    });
  } else {
    res.status(400).json({ error: 'Invalid code' });
  }
});

// Products endpoints
app.get('/api/products', (req, res) => {
  res.json({ success: true, products: [] });
});

app.post('/api/products', (req, res) => {
  res.json({ success: true, message: 'Product added' });
});

// Payment endpoints
app.post('/api/payments/create', (req, res) => {
  res.json({
    success: true,
    paymentUrl: 'https://checkout.stripe.com/demo',
    orderId: 'ORD-' + Date.now()
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});