// Simple HTTP server to serve the LY Discounts mobile app
const express = require('express');
const path = require('path');
const cors = require('cors');
const { spawn } = require('child_process');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.static(path.join(__dirname, 'apps/mobile')));

// Serve the complete mobile app
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'apps/mobile/complete-app.html'));
});

// Serve the simple mobile app demo
app.get('/demo', (req, res) => {
  res.sendFile(path.join(__dirname, 'apps/mobile/index.html'));
});

// API proxy to the backend (simplified)
app.use('/api', (req, res) => {
  res.status(200).json({ 
    message: 'API proxy endpoint', 
    note: 'Direct API calls should go to http://localhost:3001' 
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 LY Discounts Mobile App running on http://localhost:${PORT}`);
  console.log(`📱 Complete App: http://localhost:${PORT}/`);
  console.log(`🎯 Demo App: http://localhost:${PORT}/demo`);
  console.log(`🔗 API Proxy: http://localhost:${PORT}/api/*`);
  console.log(`📋 Make sure the API server is running on port 3001`);
  console.log(`🐍 Python Flask app available at: http://localhost:3000/python`);
});
