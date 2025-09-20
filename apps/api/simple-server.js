// Simple working API server - no dependencies needed
const http = require('http');
const url = require('url');
const fs = require('fs');
const path = require('path');

const port = 3001;

// Simple CORS headers
const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
  'Content-Type': 'application/json'
};

const server = http.createServer((req, res) => {
  const parsedUrl = url.parse(req.url, true);
  const path = parsedUrl.pathname;
  const method = req.method;

  // Handle CORS preflight
  if (method === 'OPTIONS') {
    res.writeHead(200, corsHeaders);
    res.end();
    return;
  }

  // Serve the dashboard HTML file
  if (path === '/' || path === '/dashboard') {
    const filePath = path.join(__dirname, 'public', 'index.html');
    try {
      const content = fs.readFileSync(filePath, 'utf8');
      res.writeHead(200, { 'Content-Type': 'text/html' });
      res.end(content);
      return;
    } catch (error) {
      res.writeHead(404, { 'Content-Type': 'text/html' });
      res.end('<h1>Dashboard not found</h1>');
      return;
    }
  }

  // Health check endpoint
  if (path === '/api/v1/health' && method === 'GET') {
    res.writeHead(200, corsHeaders);
    res.end(JSON.stringify({
      status: 'OK',
      message: 'LY Discounts API is running!',
      timestamp: new Date().toISOString(),
      version: '1.0.0'
    }));
    return;
  }

  // Test endpoint
  if (path === '/api/v1/test' && method === 'GET') {
    res.writeHead(200, corsHeaders);
    res.end(JSON.stringify({
      message: 'Hello from LY Discounts API!',
      data: {
        app: 'LY Discounts',
        version: '1.0.0',
        environment: 'development',
        features: [
          'User Authentication',
          'Merchant Management',
          'Discount Offers',
          'Location-based Search'
        ]
      }
    }));
    return;
  }

  // Users endpoint (mock data)
  if (path === '/api/v1/users' && method === 'GET') {
    res.writeHead(200, corsHeaders);
    res.end(JSON.stringify({
      users: [
        { id: 1, name: 'Ahmed Ali', phone: '+218912345678', role: 'user' },
        { id: 2, name: 'Fatima Hassan', phone: '+218912345679', role: 'merchant' }
      ],
      total: 2
    }));
    return;
  }

  // Merchants endpoint (mock data)
  if (path === '/api/v1/merchants' && method === 'GET') {
    res.writeHead(200, corsHeaders);
    res.end(JSON.stringify({
      merchants: [
        { id: 1, name: 'Tripoli Mall', category: 'Shopping', status: 'active' },
        { id: 2, name: 'Benghazi Restaurant', category: 'Food', status: 'active' }
      ],
      total: 2
    }));
    return;
  }

  // 404 for unknown routes
  res.writeHead(404, corsHeaders);
  res.end(JSON.stringify({
    error: 'Not Found',
    message: `Route ${path} not found`,
    availableRoutes: [
      'GET /api/v1/health',
      'GET /api/v1/test',
      'GET /api/v1/users',
      'GET /api/v1/merchants'
    ]
  }));
});

server.listen(port, () => {
  console.log(`🚀 LY Discounts API Server running on http://localhost:${port}`);
  console.log(`📊 Dashboard: http://localhost:${port}/`);
  console.log(`📊 Health check: http://localhost:${port}/api/v1/health`);
  console.log(`🧪 Test endpoint: http://localhost:${port}/api/v1/test`);
  console.log(`👥 Users endpoint: http://localhost:${port}/api/v1/users`);
  console.log(`🏪 Merchants endpoint: http://localhost:${port}/api/v1/merchants`);
  console.log(`\n✨ Ready for development! Open http://localhost:${port} in your browser to see the dashboard.`);
});