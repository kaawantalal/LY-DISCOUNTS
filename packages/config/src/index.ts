import { z } from 'zod';

// Environment schema
const EnvironmentSchema = z.enum(['development', 'staging', 'production']);

// Database configuration
const DatabaseConfigSchema = z.object({
  url: z.string().min(1),
  maxConnections: z.coerce.number().default(10),
  connectionTimeout: z.coerce.number().default(30000),
});

// Redis configuration
const RedisConfigSchema = z.object({
  url: z.string().min(1),
  maxRetries: z.coerce.number().default(3),
  retryDelayMs: z.coerce.number().default(1000),
});

// OpenSearch configuration
const OpenSearchConfigSchema = z.object({
  url: z.string().min(1),
  username: z.string().optional(),
  password: z.string().optional(),
  indexPrefix: z.string().default('ly-discounts'),
});

// S3 configuration
const S3ConfigSchema = z.object({
  accessKeyId: z.string().min(1),
  secretAccessKey: z.string().min(1),
  region: z.string().default('eu-central-1'),
  bucket: z.string().min(1),
  endpoint: z.string().optional(),
});

// Keycloak configuration
const KeycloakConfigSchema = z.object({
  url: z.string().url(),
  realm: z.string().min(1),
  clientId: z.string().min(1),
  clientSecret: z.string().min(1),
});

// Firebase configuration
const FirebaseConfigSchema = z.object({
  projectId: z.string().min(1),
  privateKey: z.string().min(1),
  clientEmail: z.string().email(),
});

// External services configuration
const ExternalServicesConfigSchema = z.object({
  mapbox: z.object({
    accessToken: z.string().min(1),
  }),
  mailgun: z.object({
    apiKey: z.string().min(1),
    domain: z.string().min(1),
  }),
  twilio: z.object({
    accountSid: z.string().min(1),
    authToken: z.string().min(1),
    fromNumber: z.string().min(1),
  }),
  postHog: z.object({
    apiKey: z.string().min(1),
    host: z.string().url().default('https://app.posthog.com'),
  }),
  sentry: z.object({
    dsn: z.string().url(),
    environment: z.string().default('development'),
  }),
});

// API configuration
const ApiConfigSchema = z.object({
  port: z.coerce.number().default(3001),
  host: z.string().default('0.0.0.0'),
  corsOrigins: z.array(z.string()).default(['http://localhost:3000']),
  jwtSecret: z.string().min(32),
  rateLimitWindowMs: z.coerce.number().default(15 * 60 * 1000), // 15 minutes
  rateLimitMaxRequests: z.coerce.number().default(100),
});

// Mobile app configuration
const MobileConfigSchema = z.object({
  bundleId: z.string().min(1),
  version: z.string().min(1),
  buildNumber: z.coerce.number().default(1),
  easProjectId: z.string().optional(),
});

// Main configuration schema
const ConfigSchema = z.object({
  env: EnvironmentSchema,
  database: DatabaseConfigSchema,
  redis: RedisConfigSchema,
  openSearch: OpenSearchConfigSchema,
  s3: S3ConfigSchema,
  keycloak: KeycloakConfigSchema,
  firebase: FirebaseConfigSchema,
  externalServices: ExternalServicesConfigSchema,
  api: ApiConfigSchema,
  mobile: MobileConfigSchema.optional(),
});

export type Config = z.infer<typeof ConfigSchema>;
export type Environment = z.infer<typeof EnvironmentSchema>;

// Configuration loader
export function loadConfig(): Config {
  const config = {
    env: process.env.NODE_ENV || 'development',
    database: {
      url: process.env.DATABASE_URL,
      maxConnections: process.env.DATABASE_MAX_CONNECTIONS,
      connectionTimeout: process.env.DATABASE_CONNECTION_TIMEOUT,
    },
    redis: {
      url: process.env.REDIS_URL,
      maxRetries: process.env.REDIS_MAX_RETRIES,
      retryDelayMs: process.env.REDIS_RETRY_DELAY_MS,
    },
    openSearch: {
      url: process.env.OPENSEARCH_URL,
      username: process.env.OPENSEARCH_USERNAME,
      password: process.env.OPENSEARCH_PASSWORD,
      indexPrefix: process.env.OPENSEARCH_INDEX_PREFIX,
    },
    s3: {
      accessKeyId: process.env.S3_ACCESS_KEY_ID,
      secretAccessKey: process.env.S3_SECRET_ACCESS_KEY,
      region: process.env.S3_REGION,
      bucket: process.env.S3_BUCKET,
      endpoint: process.env.S3_ENDPOINT,
    },
    keycloak: {
      url: process.env.KEYCLOAK_URL,
      realm: process.env.KEYCLOAK_REALM,
      clientId: process.env.KEYCLOAK_CLIENT_ID,
      clientSecret: process.env.KEYCLOAK_CLIENT_SECRET,
    },
    firebase: {
      projectId: process.env.FIREBASE_PROJECT_ID,
      privateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
      clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
    },
    externalServices: {
      mapbox: {
        accessToken: process.env.MAPBOX_ACCESS_TOKEN,
      },
      mailgun: {
        apiKey: process.env.MAILGUN_API_KEY,
        domain: process.env.MAILGUN_DOMAIN,
      },
      twilio: {
        accountSid: process.env.TWILIO_ACCOUNT_SID,
        authToken: process.env.TWILIO_AUTH_TOKEN,
        fromNumber: process.env.TWILIO_FROM_NUMBER,
      },
      postHog: {
        apiKey: process.env.POSTHOG_API_KEY,
        host: process.env.POSTHOG_HOST,
      },
      sentry: {
        dsn: process.env.SENTRY_DSN,
        environment: process.env.SENTRY_ENVIRONMENT,
      },
    },
    api: {
      port: process.env.API_PORT,
      host: process.env.API_HOST,
      corsOrigins: process.env.CORS_ORIGINS?.split(',') || undefined,
      jwtSecret: process.env.JWT_SECRET,
      rateLimitWindowMs: process.env.RATE_LIMIT_WINDOW_MS,
      rateLimitMaxRequests: process.env.RATE_LIMIT_MAX_REQUESTS,
    },
    mobile: process.env.MOBILE_BUNDLE_ID ? {
      bundleId: process.env.MOBILE_BUNDLE_ID,
      version: process.env.MOBILE_VERSION,
      buildNumber: process.env.MOBILE_BUILD_NUMBER,
      easProjectId: process.env.EAS_PROJECT_ID,
    } : undefined,
  };

  try {
    return ConfigSchema.parse(config);
  } catch (error) {
    if (error instanceof z.ZodError) {
      const missingFields = error.errors.map(err => err.path.join('.')).join(', ');
      throw new Error(`Invalid configuration: ${missingFields}`);
    }
    throw error;
  }
}

// Environment-specific defaults
export const getEnvironmentDefaults = (env: Environment) => {
  const defaults = {
    development: {
      database: {
        maxConnections: 5,
      },
      api: {
        corsOrigins: ['http://localhost:3000', 'http://localhost:19006'],
        rateLimitMaxRequests: 1000,
      },
    },
    staging: {
      database: {
        maxConnections: 10,
      },
      api: {
        corsOrigins: ['https://staging-merchant.ly-discounts.ly', 'https://staging-admin.ly-discounts.ly'],
        rateLimitMaxRequests: 500,
      },
    },
    production: {
      database: {
        maxConnections: 20,
      },
      api: {
        corsOrigins: ['https://merchant.ly-discounts.ly', 'https://admin.ly-discounts.ly'],
        rateLimitMaxRequests: 100,
      },
    },
  };

  return defaults[env];
};

// Validation helpers
export const validateRequiredEnvVars = (requiredVars: string[]) => {
  const missing = requiredVars.filter(varName => !process.env[varName]);
  if (missing.length > 0) {
    throw new Error(`Missing required environment variables: ${missing.join(', ')}`);
  }
};

// Export commonly used environment checks
export const isDevelopment = () => process.env.NODE_ENV === 'development';
export const isProduction = () => process.env.NODE_ENV === 'production';
export const isStaging = () => process.env.NODE_ENV === 'staging';
