-- Initialize PostGIS and other extensions for LY Discounts
CREATE EXTENSION IF NOT EXISTS postgis;
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS pg_trgm;

-- Create indexes for better performance
-- These will be created by Prisma, but we ensure extensions are available
