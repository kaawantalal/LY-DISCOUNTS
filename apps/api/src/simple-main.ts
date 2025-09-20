// Simple working API server for development
import express from 'express';
import cors from 'cors';

const app = express();
const port = 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Basic health check endpoint
app.get('/api/v1/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    message: 'LY Discounts API is running!',
    timestamp: new Date().toISOString()
  });
});

// Basic test endpoint
app.get('/api/v1/test', (req, res) => {
  res.json({ 
    message: 'Hello from LY Discounts API!',
    data: {
      app: 'LY Discounts',
      version: '1.0.0',
      environment: 'development'
    }
  });
});

// Start server
app.listen(port, () => {
  console.log(`🚀 API server running on http://localhost:${port}`);
  console.log(`📊 Health check: http://localhost:${port}/api/v1/health`);
  console.log(`🧪 Test endpoint: http://localhost:${port}/api/v1/test`);
});
