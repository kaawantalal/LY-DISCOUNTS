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

// Mock data
const mockOffers = [
  {
    id: "o1",
    title: "20% off Margherita Pizza",
    merchantId: "m1",
    category: "Food",
    type: "product",
    price: 15.99,
    originalPrice: 19.99,
    discountPercent: 20,
    distanceKm: 1.2,
    endAt: new Date(Date.now() + 86400000).toISOString(),
    images: [
      "https://picsum.photos/seed/pizza1/800/600",
      "https://picsum.photos/seed/pizza2/800/600"
    ],
    rating: 4.6,
    status: "active",
    description: "Delicious Margherita pizza with fresh mozzarella, tomato sauce, and basil",
    terms: "Fresh ingredients, made to order. Delivery available.",
    stock: 50,
    weight: "500g",
    dimensions: "30cm diameter",
    merchant: {
      id: "m1",
      name: "Demo Pizza Place",
      logo: "https://picsum.photos/seed/logo/160/160",
      rating: 4.5,
    },
    variants: [
      { id: "v1", name: "Small", price: 12.99, originalPrice: 15.99, stock: 30 },
      { id: "v2", name: "Large", price: 18.99, originalPrice: 22.99, stock: 20 }
    ],
    specifications: {
      ingredients: ["Mozzarella", "Tomato sauce", "Fresh basil", "Olive oil"],
      allergens: ["Gluten", "Dairy"],
      preparationTime: "15-20 minutes"
    }
  },
  {
    id: "o2",
    title: "Beef Burger Special",
    merchantId: "m2",
    category: "Food",
    type: "product",
    price: 12.99,
    originalPrice: 15.99,
    discountPercent: 19,
    distanceKm: 0.8,
    endAt: new Date(Date.now() + 172800000).toISOString(),
    images: [
      "https://picsum.photos/seed/burger1/800/600",
      "https://picsum.photos/seed/burger2/800/600"
    ],
    rating: 4.4,
    status: "active",
    description: "Juicy beef burger with fresh vegetables and special sauce",
    terms: "Dine-in only. Cannot be combined with other offers.",
    stock: 25,
    merchant: {
      id: "m2",
      name: "Burger Palace",
      logo: "https://picsum.photos/seed/logo2/160/160",
      rating: 4.3,
    },
    variants: [
      { id: "v3", name: "Regular", price: 12.99, originalPrice: 15.99, stock: 25 },
      { id: "v4", name: "Large", price: 15.99, originalPrice: 19.99, stock: 15 }
    ]
  },
  {
    id: "o3",
    title: "Cappuccino Delight",
    merchantId: "m3",
    category: "Beverage",
    type: "product",
    price: 4.99,
    originalPrice: 5.99,
    discountPercent: 17,
    distanceKm: 2.1,
    endAt: new Date(Date.now() + 259200000).toISOString(),
    images: [
      "https://picsum.photos/seed/coffee1/800/600",
      "https://picsum.photos/seed/coffee2/800/600"
    ],
    rating: 4.7,
    status: "active",
    description: "Rich and creamy cappuccino made with premium coffee beans",
    terms: "Takeaway available. Valid until 2 PM.",
    stock: 100,
    merchant: {
      id: "m3",
      name: "Coffee Corner",
      logo: "https://picsum.photos/seed/logo3/160/160",
      rating: 4.6,
    }
  }
];

const mockMerchants = [
  {
    id: "m1",
    name: "Demo Pizza Place",
    logo: "https://picsum.photos/seed/logo/160/160",
    rating: 4.5,
    description: "Authentic Italian pizza made with fresh ingredients",
    categories: ["Food", "Restaurant"],
    branches: [
      {
        id: "b1",
        name: "Main Branch",
        lat: 32.88,
        lng: 13.19,
        address: "Tripoli, Libya",
        openHours: "09:00–23:00",
        phone: "+218-21-123-4567",
      }
    ]
  },
  {
    id: "m2",
    name: "Burger Palace",
    logo: "https://picsum.photos/seed/logo2/160/160",
    rating: 4.3,
    description: "Best burgers in town with premium ingredients",
    categories: ["Food", "Fast Food"],
    branches: [
      {
        id: "b2",
        name: "Downtown Branch",
        lat: 32.89,
        lng: 13.20,
        address: "Downtown Tripoli, Libya",
        openHours: "10:00–22:00",
        phone: "+218-21-234-5678",
      }
    ]
  }
];

const mockCategories = [
  { id: "food", name: "Food", icon: "food" },
  { id: "beverage", name: "Beverage", icon: "cup" },
  { id: "shopping", name: "Shopping", icon: "shopping" },
  { id: "beauty", name: "Beauty", icon: "face-woman" },
  { id: "fitness", name: "Fitness", icon: "dumbbell" },
  { id: "entertainment", name: "Entertainment", icon: "movie" },
];

// Mock endpoints for mobile app
app.get('/api/v1/offers', (req, res) => {
  const { category, minDiscount, lat, lng, radius, sort } = req.query;
  
  let filteredOffers = [...mockOffers];
  
  // Filter by category
  if (category) {
    filteredOffers = filteredOffers.filter(offer => offer.category.toLowerCase() === category.toLowerCase());
  }
  
  // Filter by minimum discount
  if (minDiscount) {
    filteredOffers = filteredOffers.filter(offer => offer.discountPercent >= parseInt(minDiscount));
  }
  
  // Filter by location (mock implementation)
  if (lat && lng && radius) {
    // Simple distance filtering (mock)
    filteredOffers = filteredOffers.filter(offer => offer.distanceKm <= parseInt(radius));
  }
  
  // Sort offers
  if (sort === 'discount') {
    filteredOffers.sort((a, b) => b.discountPercent - a.discountPercent);
  } else if (sort === 'distance') {
    filteredOffers.sort((a, b) => a.distanceKm - b.distanceKm);
  } else if (sort === 'rating') {
    filteredOffers.sort((a, b) => b.rating - a.rating);
  }
  
  res.json({
    offers: filteredOffers,
    total: filteredOffers.length
  });
});

app.get('/api/v1/offers/:id', (req, res) => {
  const offer = mockOffers.find(o => o.id === req.params.id);
  if (offer) {
    res.json(offer);
  } else {
    res.status(404).json({ error: 'Offer not found' });
  }
});

app.post('/api/v1/offers/:id/redeem', (req, res) => {
  const offer = mockOffers.find(o => o.id === req.params.id);
  if (offer) {
    res.json({
      tokenId: `rt_${req.params.id}_${Date.now()}`,
      expiresAt: Date.now() + 60000, // 1 minute
      offer: offer
    });
  } else {
    res.status(404).json({ error: 'Offer not found' });
  }
});

app.get('/api/v1/merchants/:id', (req, res) => {
  const merchant = mockMerchants.find(m => m.id === req.params.id);
  if (merchant) {
    res.json(merchant);
  } else {
    res.status(404).json({ error: 'Merchant not found' });
  }
});

app.get('/api/v1/merchants/:id/branches', (req, res) => {
  const merchant = mockMerchants.find(m => m.id === req.params.id);
  if (merchant) {
    res.json(merchant.branches);
  } else {
    res.status(404).json({ error: 'Merchant not found' });
  }
});

app.get('/api/v1/merchants/:id/offers', (req, res) => {
  const merchantOffers = mockOffers.filter(o => o.merchantId === req.params.id);
  res.json({ offers: merchantOffers });
});

app.get('/api/v1/categories', (req, res) => {
  res.json(mockCategories);
});

// Cart endpoints
app.get('/api/v1/cart', (req, res) => {
  res.json({ items: [], total: 0, itemCount: 0 });
});

app.post('/api/v1/cart/items', (req, res) => {
  const { offerId, variantId, quantity } = req.body;
  res.json({ success: true, itemId: `cart_${Date.now()}` });
});

app.put('/api/v1/cart/items/:itemId', (req, res) => {
  const { quantity } = req.body;
  res.json({ success: true });
});

app.delete('/api/v1/cart/items/:itemId', (req, res) => {
  res.json({ success: true });
});

app.delete('/api/v1/cart', (req, res) => {
  res.json({ success: true });
});

// Order endpoints
app.post('/api/v1/orders', (req, res) => {
  const { items, shippingAddress, paymentMethod } = req.body;
  res.json({
    orderId: `order_${Date.now()}`,
    status: 'pending',
    total: 25.99,
    paymentUrl: 'https://tlink.ly/payment/demo'
  });
});

app.get('/api/v1/orders/:orderId', (req, res) => {
  res.json({
    id: req.params.orderId,
    status: 'completed',
    total: 25.99,
    items: [],
    createdAt: new Date().toISOString()
  });
});

app.post('/api/v1/orders/:orderId/payment', (req, res) => {
  res.json({
    paymentUrl: 'https://tlink.ly/payment/demo',
    paymentId: `pay_${Date.now()}`
  });
});

// Notification endpoints
app.get('/api/v1/notifications/inbox', (req, res) => {
  res.json({ notifications: [], unread: 0 });
});

app.post('/api/v1/notifications/register-token', (req, res) => {
  res.json({ success: true });
});

app.get('/api/v1/notifications/preferences/:userId', (req, res) => {
  res.json({ optimalHour: 18 });
});

// Nearby offers endpoint
app.get('/api/v1/offers/nearby', (req, res) => {
  const { latitude, longitude, radius } = req.query;
  const nearbyOffers = mockOffers.filter(offer => offer.distanceKm <= (parseInt(radius) || 5));
  res.json(nearbyOffers);
});

// Analytics endpoints
app.get('/api/v1/analytics/user', (req, res) => {
  res.json({
    totalSpent: 150.99,
    totalOrders: 8,
    averageOrderValue: 18.87,
    favoriteCategories: [],
    loyaltyPoints: 150,
    tier: 'silver',
  });
});

app.get('/api/v1/analytics/merchant', (req, res) => {
  res.json({
    totalSales: 2500.99,
    totalOrders: 125,
    averageOrderValue: 20.01,
    conversionRate: 12.5,
    customerRetentionRate: 75.0,
  });
});

// Support endpoints
app.post('/api/v1/support/tickets', (req, res) => {
  const { subject, description, category, priority } = req.body;
  res.json({
    id: `ticket_${Date.now()}`,
    status: 'open',
    subject,
    description,
    category,
    priority
  });
});

app.get('/api/v1/support/tickets', (req, res) => {
  res.json([]);
});

app.post('/api/v1/support/chat/sessions', (req, res) => {
  res.json({
    id: `chat_${Date.now()}`,
    status: 'active',
  });
});

app.post('/api/v1/support/chat/sessions/:sessionId/messages', (req, res) => {
  const { message, type } = req.body;
  res.json({
    id: `msg_${Date.now()}`,
    message,
    timestamp: new Date().toISOString(),
  });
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
  console.log(`🚀 LY Discounts API Server running on http://localhost:${PORT}`);
  console.log(`📱 Mobile app should connect to: http://localhost:${PORT}`);
  console.log(`🔍 Health check: http://localhost:${PORT}/api/v1/health`);
  console.log(`📋 Available endpoints:`);
  console.log(`   - GET /api/v1/health`);
  console.log(`   - GET /api/v1/offers (with filters: category, minDiscount, lat, lng, radius, sort)`);
  console.log(`   - GET /api/v1/offers/:id`);
  console.log(`   - POST /api/v1/offers/:id/redeem`);
  console.log(`   - GET /api/v1/offers/nearby`);
  console.log(`   - GET /api/v1/categories`);
  console.log(`   - GET /api/v1/merchants/:id`);
  console.log(`   - GET /api/v1/merchants/:id/branches`);
  console.log(`   - GET /api/v1/merchants/:id/offers`);
  console.log(`   - Cart: GET/POST/PUT/DELETE /api/v1/cart*`);
  console.log(`   - Orders: POST/GET /api/v1/orders*`);
  console.log(`   - Notifications: GET/POST /api/v1/notifications*`);
  console.log(`   - Analytics: GET /api/v1/analytics/*`);
  console.log(`   - Support: POST/GET /api/v1/support/*`);
  console.log(`\n🎯 Features available:`);
  console.log(`   ✅ Dynamic offers with filtering and sorting`);
  console.log(`   ✅ Merchant management`);
  console.log(`   ✅ Shopping cart functionality`);
  console.log(`   ✅ Order processing`);
  console.log(`   ✅ Location-based offers`);
  console.log(`   ✅ Analytics and reporting`);
  console.log(`   ✅ Support and chat system`);
  console.log(`   ✅ Notification system`);
});
