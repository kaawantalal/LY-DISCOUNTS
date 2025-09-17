// Re-export Prisma client and types
export { PrismaClient } from '@prisma/client';
export type * from '@prisma/client';

// Re-export validation schemas and types
export * from './validation';

// Database utilities
export { createPrismaClient } from './client';
export { seedDatabase } from './seed';
