// Simple API server for immediate testing
const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Health check endpoint
app.get('/api/v1/health', (req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    service: 'LY Discounts API',
    version: '1.0.0',
    message: 'API is running successfully!'
  });
});

// Mock endpoints for mobile app
app.get('/api/v1/offers', (req, res) => {
  res.json({
    offers: [
      {
        id: "o1",
        title: "20% off Pizza",
        merchantId: "m1",
        category: "Food",
        discountPercent: 20,
        distanceKm: 1.2,
        endAt: new Date(Date.now() + 86400000).toISOString(),
        image: "https://picsum.photos/seed/pizza/800/600",
        rating: 4.6,
        status: "approved",
        description: "Delicious pizza with fresh ingredients",
        terms: "Valid for dine-in only. Cannot be combined with other offers.",
        merchant: {
          id: "m1",
          name: "Demo Pizza Place",
          logo: "https://picsum.photos/seed/logo/160/160",
          rating: 4.5,
        },
      }
    ],
    total: 1
  });
});

app.get('/api/v1/categories', (req, res) => {
  res.json([
    { id: "food", name: "Food", icon: "food" },
    { id: "beverage", name: "Beverage", icon: "cup" },
    { id: "shopping", name: "Shopping", icon: "shopping" },
    { id: "beauty", name: "Beauty", icon: "face-woman" },
    { id: "fitness", name: "Fitness", icon: "dumbbell" },
    { id: "entertainment", name: "Entertainment", icon: "movie" },
  ]);
});

// Root endpoint
app.get('/', (req, res) => {
  res.json({
    message: 'LY Discounts API Server',
    version: '1.0.0',
    endpoints: {
      health: '/api/v1/health',
      offers: '/api/v1/offers',
      categories: '/api/v1/categories'
    }
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Simple API server running on http://localhost:${PORT}`);
  console.log(`📱 Mobile app should connect to: http://localhost:${PORT}`);
  console.log(`🔍 Health check: http://localhost:${PORT}/api/v1/health`);
  console.log(`📋 Available endpoints:`);
  console.log(`   - GET /api/v1/health`);
  console.log(`   - GET /api/v1/offers`);
  console.log(`   - GET /api/v1/categories`);
});
