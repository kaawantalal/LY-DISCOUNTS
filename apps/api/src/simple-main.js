"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
// Simple working API server for development
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const app = (0, express_1.default)();
const port = 3001;
// Middleware
app.use((0, cors_1.default)());
app.use(express_1.default.json());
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
//# sourceMappingURL=simple-main.js.map