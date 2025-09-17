import { PrismaClient } from '@prisma/client';

declare global {
  // eslint-disable-next-line no-var
  var __prisma: PrismaClient | undefined;
}

export function createPrismaClient(): PrismaClient {
  const client = new PrismaClient({
    log: process.env.NODE_ENV === 'development' ? ['query', 'error', 'warn'] : ['error'],
  });

  // Enable PostGIS extension
  client.$executeRaw`CREATE EXTENSION IF NOT EXISTS postgis;`.catch(() => {
    // Extension might already exist or user might not have permissions
    console.warn('Could not create PostGIS extension');
  });

  return client;
}

// Singleton for development to prevent multiple instances
export const prisma = global.__prisma || createPrismaClient();

if (process.env.NODE_ENV === 'development') {
  global.__prisma = prisma;
}
