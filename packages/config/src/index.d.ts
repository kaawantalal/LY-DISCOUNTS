import { z } from 'zod';
declare const EnvironmentSchema: z.ZodEnum<["development", "staging", "production"]>;
declare const ConfigSchema: z.ZodObject<{
    env: z.ZodEnum<["development", "staging", "production"]>;
    database: z.ZodObject<{
        url: z.ZodString;
        maxConnections: z.ZodDefault<z.ZodNumber>;
        connectionTimeout: z.ZodDefault<z.ZodNumber>;
    }, "strip", z.ZodTypeAny, {
        url: string;
        maxConnections: number;
        connectionTimeout: number;
    }, {
        url: string;
        maxConnections?: number | undefined;
        connectionTimeout?: number | undefined;
    }>;
    redis: z.ZodObject<{
        url: z.ZodString;
        maxRetries: z.ZodDefault<z.ZodNumber>;
        retryDelayMs: z.ZodDefault<z.ZodNumber>;
    }, "strip", z.ZodTypeAny, {
        url: string;
        maxRetries: number;
        retryDelayMs: number;
    }, {
        url: string;
        maxRetries?: number | undefined;
        retryDelayMs?: number | undefined;
    }>;
    openSearch: z.ZodObject<{
        url: z.ZodString;
        username: z.ZodOptional<z.ZodString>;
        password: z.ZodOptional<z.ZodString>;
        indexPrefix: z.ZodDefault<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        url: string;
        indexPrefix: string;
        username?: string | undefined;
        password?: string | undefined;
    }, {
        url: string;
        username?: string | undefined;
        password?: string | undefined;
        indexPrefix?: string | undefined;
    }>;
    s3: z.ZodObject<{
        accessKeyId: z.ZodString;
        secretAccessKey: z.ZodString;
        region: z.ZodDefault<z.ZodString>;
        bucket: z.ZodString;
        endpoint: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        region: string;
        accessKeyId: string;
        secretAccessKey: string;
        bucket: string;
        endpoint?: string | undefined;
    }, {
        accessKeyId: string;
        secretAccessKey: string;
        bucket: string;
        region?: string | undefined;
        endpoint?: string | undefined;
    }>;
    keycloak: z.ZodObject<{
        url: z.ZodString;
        realm: z.ZodString;
        clientId: z.ZodString;
        clientSecret: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        url: string;
        realm: string;
        clientId: string;
        clientSecret: string;
    }, {
        url: string;
        realm: string;
        clientId: string;
        clientSecret: string;
    }>;
    firebase: z.ZodObject<{
        projectId: z.ZodString;
        privateKey: z.ZodString;
        clientEmail: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        privateKey: string;
        projectId: string;
        clientEmail: string;
    }, {
        privateKey: string;
        projectId: string;
        clientEmail: string;
    }>;
    externalServices: z.ZodObject<{
        mapbox: z.ZodObject<{
            accessToken: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            accessToken: string;
        }, {
            accessToken: string;
        }>;
        mailgun: z.ZodObject<{
            apiKey: z.ZodString;
            domain: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            apiKey: string;
            domain: string;
        }, {
            apiKey: string;
            domain: string;
        }>;
        twilio: z.ZodObject<{
            accountSid: z.ZodString;
            authToken: z.ZodString;
            fromNumber: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            accountSid: string;
            authToken: string;
            fromNumber: string;
        }, {
            accountSid: string;
            authToken: string;
            fromNumber: string;
        }>;
        postHog: z.ZodObject<{
            apiKey: z.ZodString;
            host: z.ZodDefault<z.ZodString>;
        }, "strip", z.ZodTypeAny, {
            host: string;
            apiKey: string;
        }, {
            apiKey: string;
            host?: string | undefined;
        }>;
        sentry: z.ZodObject<{
            dsn: z.ZodString;
            environment: z.ZodDefault<z.ZodString>;
        }, "strip", z.ZodTypeAny, {
            dsn: string;
            environment: string;
        }, {
            dsn: string;
            environment?: string | undefined;
        }>;
    }, "strip", z.ZodTypeAny, {
        mapbox: {
            accessToken: string;
        };
        mailgun: {
            apiKey: string;
            domain: string;
        };
        twilio: {
            accountSid: string;
            authToken: string;
            fromNumber: string;
        };
        postHog: {
            host: string;
            apiKey: string;
        };
        sentry: {
            dsn: string;
            environment: string;
        };
    }, {
        mapbox: {
            accessToken: string;
        };
        mailgun: {
            apiKey: string;
            domain: string;
        };
        twilio: {
            accountSid: string;
            authToken: string;
            fromNumber: string;
        };
        postHog: {
            apiKey: string;
            host?: string | undefined;
        };
        sentry: {
            dsn: string;
            environment?: string | undefined;
        };
    }>;
    api: z.ZodObject<{
        port: z.ZodDefault<z.ZodNumber>;
        host: z.ZodDefault<z.ZodString>;
        corsOrigins: z.ZodDefault<z.ZodArray<z.ZodString, "many">>;
        jwtSecret: z.ZodString;
        rateLimitWindowMs: z.ZodDefault<z.ZodNumber>;
        rateLimitMaxRequests: z.ZodDefault<z.ZodNumber>;
    }, "strip", z.ZodTypeAny, {
        port: number;
        host: string;
        corsOrigins: string[];
        jwtSecret: string;
        rateLimitWindowMs: number;
        rateLimitMaxRequests: number;
    }, {
        jwtSecret: string;
        port?: number | undefined;
        host?: string | undefined;
        corsOrigins?: string[] | undefined;
        rateLimitWindowMs?: number | undefined;
        rateLimitMaxRequests?: number | undefined;
    }>;
    mobile: z.ZodOptional<z.ZodObject<{
        bundleId: z.ZodString;
        version: z.ZodString;
        buildNumber: z.ZodDefault<z.ZodNumber>;
        easProjectId: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        bundleId: string;
        version: string;
        buildNumber: number;
        easProjectId?: string | undefined;
    }, {
        bundleId: string;
        version: string;
        buildNumber?: number | undefined;
        easProjectId?: string | undefined;
    }>>;
}, "strip", z.ZodTypeAny, {
    env: "development" | "staging" | "production";
    database: {
        url: string;
        maxConnections: number;
        connectionTimeout: number;
    };
    redis: {
        url: string;
        maxRetries: number;
        retryDelayMs: number;
    };
    openSearch: {
        url: string;
        indexPrefix: string;
        username?: string | undefined;
        password?: string | undefined;
    };
    s3: {
        region: string;
        accessKeyId: string;
        secretAccessKey: string;
        bucket: string;
        endpoint?: string | undefined;
    };
    keycloak: {
        url: string;
        realm: string;
        clientId: string;
        clientSecret: string;
    };
    firebase: {
        privateKey: string;
        projectId: string;
        clientEmail: string;
    };
    externalServices: {
        mapbox: {
            accessToken: string;
        };
        mailgun: {
            apiKey: string;
            domain: string;
        };
        twilio: {
            accountSid: string;
            authToken: string;
            fromNumber: string;
        };
        postHog: {
            host: string;
            apiKey: string;
        };
        sentry: {
            dsn: string;
            environment: string;
        };
    };
    api: {
        port: number;
        host: string;
        corsOrigins: string[];
        jwtSecret: string;
        rateLimitWindowMs: number;
        rateLimitMaxRequests: number;
    };
    mobile?: {
        bundleId: string;
        version: string;
        buildNumber: number;
        easProjectId?: string | undefined;
    } | undefined;
}, {
    env: "development" | "staging" | "production";
    database: {
        url: string;
        maxConnections?: number | undefined;
        connectionTimeout?: number | undefined;
    };
    redis: {
        url: string;
        maxRetries?: number | undefined;
        retryDelayMs?: number | undefined;
    };
    openSearch: {
        url: string;
        username?: string | undefined;
        password?: string | undefined;
        indexPrefix?: string | undefined;
    };
    s3: {
        accessKeyId: string;
        secretAccessKey: string;
        bucket: string;
        region?: string | undefined;
        endpoint?: string | undefined;
    };
    keycloak: {
        url: string;
        realm: string;
        clientId: string;
        clientSecret: string;
    };
    firebase: {
        privateKey: string;
        projectId: string;
        clientEmail: string;
    };
    externalServices: {
        mapbox: {
            accessToken: string;
        };
        mailgun: {
            apiKey: string;
            domain: string;
        };
        twilio: {
            accountSid: string;
            authToken: string;
            fromNumber: string;
        };
        postHog: {
            apiKey: string;
            host?: string | undefined;
        };
        sentry: {
            dsn: string;
            environment?: string | undefined;
        };
    };
    api: {
        jwtSecret: string;
        port?: number | undefined;
        host?: string | undefined;
        corsOrigins?: string[] | undefined;
        rateLimitWindowMs?: number | undefined;
        rateLimitMaxRequests?: number | undefined;
    };
    mobile?: {
        bundleId: string;
        version: string;
        buildNumber?: number | undefined;
        easProjectId?: string | undefined;
    } | undefined;
}>;
export type Config = z.infer<typeof ConfigSchema>;
export type Environment = z.infer<typeof EnvironmentSchema>;
export declare function loadConfig(): Config;
export declare const getEnvironmentDefaults: (env: Environment) => {
    database: {
        maxConnections: number;
    };
    api: {
        corsOrigins: string[];
        rateLimitMaxRequests: number;
    };
} | {
    database: {
        maxConnections: number;
    };
    api: {
        corsOrigins: string[];
        rateLimitMaxRequests: number;
    };
} | {
    database: {
        maxConnections: number;
    };
    api: {
        corsOrigins: string[];
        rateLimitMaxRequests: number;
    };
};
export declare const validateRequiredEnvVars: (requiredVars: string[]) => void;
export declare const isDevelopment: () => boolean;
export declare const isProduction: () => boolean;
export declare const isStaging: () => boolean;
export {};
//# sourceMappingURL=index.d.ts.map