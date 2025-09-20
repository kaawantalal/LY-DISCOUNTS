"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.prisma = void 0;
exports.createPrismaClient = createPrismaClient;
const client_1 = require("@prisma/client");
function createPrismaClient() {
    const client = new client_1.PrismaClient({
        log: process.env.NODE_ENV === 'development' ? ['query', 'error', 'warn'] : ['error'],
    });
    // Enable PostGIS extension
    client.$executeRaw `CREATE EXTENSION IF NOT EXISTS postgis;`.catch(() => {
        // Extension might already exist or user might not have permissions
        console.warn('Could not create PostGIS extension');
    });
    return client;
}
// Singleton for development to prevent multiple instances
exports.prisma = global.__prisma || createPrismaClient();
if (process.env.NODE_ENV === 'development') {
    global.__prisma = exports.prisma;
}
//# sourceMappingURL=client.js.map