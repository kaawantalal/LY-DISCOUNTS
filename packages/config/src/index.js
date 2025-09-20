"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.isStaging = exports.isProduction = exports.isDevelopment = exports.validateRequiredEnvVars = exports.getEnvironmentDefaults = void 0;
exports.loadConfig = loadConfig;
const zod_1 = require("zod");
// Environment schema
const EnvironmentSchema = zod_1.z.enum(['development', 'staging', 'production']);
// Database configuration
const DatabaseConfigSchema = zod_1.z.object({
    url: zod_1.z.string().min(1),
    maxConnections: zod_1.z.coerce.number().default(10),
    connectionTimeout: zod_1.z.coerce.number().default(30000),
});
// Redis configuration
const RedisConfigSchema = zod_1.z.object({
    url: zod_1.z.string().min(1),
    maxRetries: zod_1.z.coerce.number().default(3),
    retryDelayMs: zod_1.z.coerce.number().default(1000),
});
// OpenSearch configuration
const OpenSearchConfigSchema = zod_1.z.object({
    url: zod_1.z.string().min(1),
    username: zod_1.z.string().optional(),
    password: zod_1.z.string().optional(),
    indexPrefix: zod_1.z.string().default('ly-discounts'),
});
// S3 configuration
const S3ConfigSchema = zod_1.z.object({
    accessKeyId: zod_1.z.string().min(1),
    secretAccessKey: zod_1.z.string().min(1),
    region: zod_1.z.string().default('eu-central-1'),
    bucket: zod_1.z.string().min(1),
    endpoint: zod_1.z.string().optional(),
});
// Keycloak configuration
const KeycloakConfigSchema = zod_1.z.object({
    url: zod_1.z.string().url(),
    realm: zod_1.z.string().min(1),
    clientId: zod_1.z.string().min(1),
    clientSecret: zod_1.z.string().min(1),
});
// Firebase configuration
const FirebaseConfigSchema = zod_1.z.object({
    projectId: zod_1.z.string().min(1),
    privateKey: zod_1.z.string().min(1),
    clientEmail: zod_1.z.string().email(),
});
// External services configuration
const ExternalServicesConfigSchema = zod_1.z.object({
    mapbox: zod_1.z.object({
        accessToken: zod_1.z.string().min(1),
    }),
    mailgun: zod_1.z.object({
        apiKey: zod_1.z.string().min(1),
        domain: zod_1.z.string().min(1),
    }),
    twilio: zod_1.z.object({
        accountSid: zod_1.z.string().min(1),
        authToken: zod_1.z.string().min(1),
        fromNumber: zod_1.z.string().min(1),
    }),
    postHog: zod_1.z.object({
        apiKey: zod_1.z.string().min(1),
        host: zod_1.z.string().url().default('https://app.posthog.com'),
    }),
    sentry: zod_1.z.object({
        dsn: zod_1.z.string().url(),
        environment: zod_1.z.string().default('development'),
    }),
});
// API configuration
const ApiConfigSchema = zod_1.z.object({
    port: zod_1.z.coerce.number().default(3001),
    host: zod_1.z.string().default('0.0.0.0'),
    corsOrigins: zod_1.z.array(zod_1.z.string()).default(['http://localhost:3000']),
    jwtSecret: zod_1.z.string().min(32),
    rateLimitWindowMs: zod_1.z.coerce.number().default(15 * 60 * 1000), // 15 minutes
    rateLimitMaxRequests: zod_1.z.coerce.number().default(100),
});
// Mobile app configuration
const MobileConfigSchema = zod_1.z.object({
    bundleId: zod_1.z.string().min(1),
    version: zod_1.z.string().min(1),
    buildNumber: zod_1.z.coerce.number().default(1),
    easProjectId: zod_1.z.string().optional(),
});
// Main configuration schema
const ConfigSchema = zod_1.z.object({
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
// Configuration loader
function loadConfig() {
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
    }
    catch (error) {
        if (error instanceof zod_1.z.ZodError) {
            const missingFields = error.errors.map(err => err.path.join('.')).join(', ');
            throw new Error(`Invalid configuration: ${missingFields}`);
        }
        throw error;
    }
}
// Environment-specific defaults
const getEnvironmentDefaults = (env) => {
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
exports.getEnvironmentDefaults = getEnvironmentDefaults;
// Validation helpers
const validateRequiredEnvVars = (requiredVars) => {
    const missing = requiredVars.filter(varName => !process.env[varName]);
    if (missing.length > 0) {
        throw new Error(`Missing required environment variables: ${missing.join(', ')}`);
    }
};
exports.validateRequiredEnvVars = validateRequiredEnvVars;
// Export commonly used environment checks
const isDevelopment = () => process.env.NODE_ENV === 'development';
exports.isDevelopment = isDevelopment;
const isProduction = () => process.env.NODE_ENV === 'production';
exports.isProduction = isProduction;
const isStaging = () => process.env.NODE_ENV === 'staging';
exports.isStaging = isStaging;
//# sourceMappingURL=index.js.map