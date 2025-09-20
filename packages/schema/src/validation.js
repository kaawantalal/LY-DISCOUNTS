"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ErrorResponseSchema = exports.PaginatedResponseSchema = exports.WebhookIngestionSchema = exports.SheetIngestionSchema = exports.CsvIngestionSchema = exports.VerifyOtpSchema = exports.LoginSchema = exports.UseRedemptionSchema = exports.RedeemOfferSchema = exports.NearbyStoresSchema = exports.SearchOffersSchema = exports.UpdateOfferSchema = exports.CreateOfferSchema = exports.OfferValuesSchema = exports.OfferTypeSchema = exports.CreateCategorySchema = exports.CreateStoreHoursSchema = exports.StoreHourSchema = exports.UpdateStoreSchema = exports.CreateStoreSchema = exports.UpdateMerchantSchema = exports.CreateMerchantSchema = exports.UpdateUserSchema = exports.CreateUserSchema = void 0;
const zod_1 = require("zod");
// User validation schemas
exports.CreateUserSchema = zod_1.z.object({
    phoneE164: zod_1.z.string().regex(/^\+[1-9]\d{1,14}$/, 'Invalid E164 phone format'),
    email: zod_1.z.string().email().optional(),
    locale: zod_1.z.enum(['ar', 'en']).default('ar'),
    deviceHash: zod_1.z.string().min(1),
});
exports.UpdateUserSchema = exports.CreateUserSchema.partial().omit({
    phoneE164: true,
    deviceHash: true,
});
// Merchant validation schemas
exports.CreateMerchantSchema = zod_1.z.object({
    name: zod_1.z.string().min(1).max(100),
    slug: zod_1.z.string().regex(/^[a-z0-9-]+$/, 'Invalid slug format'),
    logoUrl: zod_1.z.string().url().optional(),
});
exports.UpdateMerchantSchema = exports.CreateMerchantSchema.partial();
// Store validation schemas
exports.CreateStoreSchema = zod_1.z.object({
    merchantId: zod_1.z.string().cuid(),
    name: zod_1.z.string().min(1).max(100),
    phone: zod_1.z.string().optional(),
    address: zod_1.z.string().min(1),
    city: zod_1.z.string().min(1),
    latitude: zod_1.z.number().min(-90).max(90),
    longitude: zod_1.z.number().min(-180).max(180),
    timezone: zod_1.z.string().default('Africa/Tripoli'),
    amenities: zod_1.z.record(zod_1.z.unknown()).optional(),
});
exports.UpdateStoreSchema = exports.CreateStoreSchema.partial().omit({
    merchantId: true,
});
// Store hours validation
exports.StoreHourSchema = zod_1.z.object({
    day: zod_1.z.number().min(0).max(6),
    openMinute: zod_1.z.number().min(0).max(1439),
    closeMinute: zod_1.z.number().min(0).max(1439),
});
exports.CreateStoreHoursSchema = zod_1.z.array(exports.StoreHourSchema);
// Category validation schemas
exports.CreateCategorySchema = zod_1.z.object({
    nameEn: zod_1.z.string().min(1).max(50),
    nameAr: zod_1.z.string().min(1).max(50),
    slug: zod_1.z.string().regex(/^[a-z0-9-]+$/, 'Invalid slug format'),
});
// Offer validation schemas
exports.OfferTypeSchema = zod_1.z.enum([
    'PCT',
    'FIXED',
    'BOGO',
    'BUNDLE',
    'FLASH',
    'QTY',
    'STUDENT',
    'FIRST_TIME',
    'HAPPY_HOUR',
]);
exports.OfferValuesSchema = zod_1.z.record(zod_1.z.unknown());
exports.CreateOfferSchema = zod_1.z.object({
    merchantId: zod_1.z.string().cuid(),
    storeId: zod_1.z.string().cuid().optional(),
    title: zod_1.z.string().min(1).max(200),
    titleAr: zod_1.z.string().min(1).max(200),
    description: zod_1.z.string().max(1000).optional(),
    descAr: zod_1.z.string().max(1000).optional(),
    type: exports.OfferTypeSchema,
    values: exports.OfferValuesSchema,
    startsAt: zod_1.z.coerce.date(),
    endsAt: zod_1.z.coerce.date(),
    imageUrls: zod_1.z.array(zod_1.z.string().url()).max(5),
    terms: zod_1.z.string().max(2000).optional(),
    termsAr: zod_1.z.string().max(2000).optional(),
    categoryIds: zod_1.z.array(zod_1.z.string().cuid()).min(1),
    geoFence: zod_1.z
        .array(zod_1.z.tuple([zod_1.z.number(), zod_1.z.number()]))
        .min(3)
        .optional(), // Array of [lng, lat] coordinates
});
exports.UpdateOfferSchema = exports.CreateOfferSchema.partial().omit({
    merchantId: true,
});
// Search and filtering schemas
exports.SearchOffersSchema = zod_1.z.object({
    query: zod_1.z.string().optional(),
    category: zod_1.z.string().cuid().optional(),
    merchant: zod_1.z.string().cuid().optional(),
    sort: zod_1.z.enum(['best', 'newest', 'ending', 'distance']).default('best'),
    lat: zod_1.z.coerce.number().min(-90).max(90).optional(),
    lon: zod_1.z.coerce.number().min(-180).max(180).optional(),
    radius: zod_1.z.coerce.number().min(0.1).max(50).default(10), // km
    page: zod_1.z.coerce.number().min(1).default(1),
    limit: zod_1.z.coerce.number().min(1).max(50).default(20),
    openNow: zod_1.z.coerce.boolean().default(false),
    flash: zod_1.z.coerce.boolean().default(false),
});
exports.NearbyStoresSchema = zod_1.z.object({
    lat: zod_1.z.coerce.number().min(-90).max(90),
    lon: zod_1.z.coerce.number().min(-180).max(180),
    radius: zod_1.z.coerce.number().min(0.1).max(50).default(10), // km
    limit: zod_1.z.coerce.number().min(1).max(100).default(20),
});
// Redemption validation schemas
exports.RedeemOfferSchema = zod_1.z.object({
    deviceHash: zod_1.z.string().min(1),
    lat: zod_1.z.number().min(-90).max(90).optional(),
    lon: zod_1.z.number().min(-180).max(180).optional(),
});
exports.UseRedemptionSchema = zod_1.z.object({
    code: zod_1.z.string().min(1),
    storeId: zod_1.z.string().cuid().optional(),
    lat: zod_1.z.number().min(-90).max(90).optional(),
    lon: zod_1.z.number().min(-180).max(180).optional(),
});
// Auth validation schemas
exports.LoginSchema = zod_1.z.object({
    phoneE164: zod_1.z.string().regex(/^\+[1-9]\d{1,14}$/, 'Invalid E164 phone format'),
    deviceHash: zod_1.z.string().min(1),
});
exports.VerifyOtpSchema = zod_1.z.object({
    phoneE164: zod_1.z.string().regex(/^\+[1-9]\d{1,14}$/, 'Invalid E164 phone format'),
    otp: zod_1.z.string().length(6),
    deviceHash: zod_1.z.string().min(1),
});
// Ingestion validation schemas
exports.CsvIngestionSchema = zod_1.z.object({
    file: zod_1.z.instanceof(File),
    mapping: zod_1.z.record(zod_1.z.string()),
});
exports.SheetIngestionSchema = zod_1.z.object({
    sheetUrl: zod_1.z.string().url(),
    mapping: zod_1.z.record(zod_1.z.string()),
});
exports.WebhookIngestionSchema = zod_1.z.object({
    source: zod_1.z.string(),
    data: zod_1.z.record(zod_1.z.unknown()),
    signature: zod_1.z.string(),
});
// Response schemas
const PaginatedResponseSchema = (itemSchema) => zod_1.z.object({
    data: zod_1.z.array(itemSchema),
    pagination: zod_1.z.object({
        page: zod_1.z.number(),
        limit: zod_1.z.number(),
        total: zod_1.z.number(),
        totalPages: zod_1.z.number(),
        hasNext: zod_1.z.boolean(),
        hasPrev: zod_1.z.boolean(),
    }),
});
exports.PaginatedResponseSchema = PaginatedResponseSchema;
exports.ErrorResponseSchema = zod_1.z.object({
    type: zod_1.z.string(),
    title: zod_1.z.string(),
    status: zod_1.z.number(),
    detail: zod_1.z.string().optional(),
    instance: zod_1.z.string().optional(),
    errors: zod_1.z.array(zod_1.z.object({
        field: zod_1.z.string(),
        message: zod_1.z.string(),
    })).optional(),
});
//# sourceMappingURL=validation.js.map