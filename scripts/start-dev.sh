#!/bin/bash

# LY Discounts Development Startup Script
echo "🚀 Starting LY Discounts Development Environment..."

# Check if .env exists
if [ ! -f .env ]; then
    echo "⚠️  .env file not found. Creating from template..."
    cp env.example .env
    echo "✅ Created .env file from template"
    echo "📝 Please update the .env file with your actual configuration values"
fi

# Install dependencies if needed
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    pnpm install
fi

# Start the API server
echo "🔧 Starting API server on port 3001..."
cd apps/api
pnpm dev &
API_PID=$!

# Wait a moment for API to start
sleep 3

# Check if API is running
if curl -s http://localhost:3001/api/v1/health > /dev/null; then
    echo "✅ API server is running on http://localhost:3001"
else
    echo "❌ API server failed to start. Check the logs above."
    kill $API_PID 2>/dev/null
    exit 1
fi

echo ""
echo "🎉 Development environment is ready!"
echo "📱 Mobile app should connect to: http://localhost:3001"
echo "🌐 API server running on: http://localhost:3001"
echo "📚 API docs available at: http://localhost:3001/api/docs (when enabled)"
echo ""
echo "To stop the servers, press Ctrl+C"

# Keep script running
wait $API_PID
