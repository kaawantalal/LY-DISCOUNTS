import { z } from 'zod';

// User validation schemas
export const CreateUserSchema = z.object({
  phoneE164: z.string().regex(/^\+[1-9]\d{1,14}$/, 'Invalid E164 phone format'),
  email: z.string().email().optional(),
  locale: z.enum(['ar', 'en']).default('ar'),
  deviceHash: z.string().min(1),
});

export const UpdateUserSchema = CreateUserSchema.partial().omit({
  phoneE164: true,
  deviceHash: true,
});

// Merchant validation schemas
export const CreateMerchantSchema = z.object({
  name: z.string().min(1).max(100),
  slug: z.string().regex(/^[a-z0-9-]+$/, 'Invalid slug format'),
  logoUrl: z.string().url().optional(),
});

export const UpdateMerchantSchema = CreateMerchantSchema.partial();

// Store validation schemas
export const CreateStoreSchema = z.object({
  merchantId: z.string().cuid(),
  name: z.string().min(1).max(100),
  phone: z.string().optional(),
  address: z.string().min(1),
  city: z.string().min(1),
  latitude: z.number().min(-90).max(90),
  longitude: z.number().min(-180).max(180),
  timezone: z.string().default('Africa/Tripoli'),
  amenities: z.record(z.unknown()).optional(),
});

export const UpdateStoreSchema = CreateStoreSchema.partial().omit({
  merchantId: true,
});

// Store hours validation
export const StoreHourSchema = z.object({
  day: z.number().min(0).max(6),
  openMinute: z.number().min(0).max(1439),
  closeMinute: z.number().min(0).max(1439),
});

export const CreateStoreHoursSchema = z.array(StoreHourSchema);

// Category validation schemas
export const CreateCategorySchema = z.object({
  nameEn: z.string().min(1).max(50),
  nameAr: z.string().min(1).max(50),
  slug: z.string().regex(/^[a-z0-9-]+$/, 'Invalid slug format'),
});

// Offer validation schemas
export const OfferTypeSchema = z.enum([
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

export const OfferValuesSchema = z.record(z.unknown());

export const CreateOfferSchema = z.object({
  merchantId: z.string().cuid(),
  storeId: z.string().cuid().optional(),
  title: z.string().min(1).max(200),
  titleAr: z.string().min(1).max(200),
  description: z.string().max(1000).optional(),
  descAr: z.string().max(1000).optional(),
  type: OfferTypeSchema,
  values: OfferValuesSchema,
  startsAt: z.coerce.date(),
  endsAt: z.coerce.date(),
  imageUrls: z.array(z.string().url()).max(5),
  terms: z.string().max(2000).optional(),
  termsAr: z.string().max(2000).optional(),
  categoryIds: z.array(z.string().cuid()).min(1),
  geoFence: z
    .array(z.tuple([z.number(), z.number()]))
    .min(3)
    .optional(), // Array of [lng, lat] coordinates
});

export const UpdateOfferSchema = CreateOfferSchema.partial().omit({
  merchantId: true,
});

// Search and filtering schemas
export const SearchOffersSchema = z.object({
  query: z.string().optional(),
  category: z.string().cuid().optional(),
  merchant: z.string().cuid().optional(),
  sort: z.enum(['best', 'newest', 'ending', 'distance']).default('best'),
  lat: z.coerce.number().min(-90).max(90).optional(),
  lon: z.coerce.number().min(-180).max(180).optional(),
  radius: z.coerce.number().min(0.1).max(50).default(10), // km
  page: z.coerce.number().min(1).default(1),
  limit: z.coerce.number().min(1).max(50).default(20),
  openNow: z.coerce.boolean().default(false),
  flash: z.coerce.boolean().default(false),
});

export const NearbyStoresSchema = z.object({
  lat: z.coerce.number().min(-90).max(90),
  lon: z.coerce.number().min(-180).max(180),
  radius: z.coerce.number().min(0.1).max(50).default(10), // km
  limit: z.coerce.number().min(1).max(100).default(20),
});

// Redemption validation schemas
export const RedeemOfferSchema = z.object({
  deviceHash: z.string().min(1),
  lat: z.number().min(-90).max(90).optional(),
  lon: z.number().min(-180).max(180).optional(),
});

export const UseRedemptionSchema = z.object({
  code: z.string().min(1),
  storeId: z.string().cuid().optional(),
  lat: z.number().min(-90).max(90).optional(),
  lon: z.number().min(-180).max(180).optional(),
});

// Auth validation schemas
export const LoginSchema = z.object({
  phoneE164: z.string().regex(/^\+[1-9]\d{1,14}$/, 'Invalid E164 phone format'),
  deviceHash: z.string().min(1),
});

export const VerifyOtpSchema = z.object({
  phoneE164: z.string().regex(/^\+[1-9]\d{1,14}$/, 'Invalid E164 phone format'),
  otp: z.string().length(6),
  deviceHash: z.string().min(1),
});

// Ingestion validation schemas
export const CsvIngestionSchema = z.object({
  file: z.instanceof(File),
  mapping: z.record(z.string()),
});

export const SheetIngestionSchema = z.object({
  sheetUrl: z.string().url(),
  mapping: z.record(z.string()),
});

export const WebhookIngestionSchema = z.object({
  source: z.string(),
  data: z.record(z.unknown()),
  signature: z.string(),
});

// Response schemas
export const PaginatedResponseSchema = <T extends z.ZodTypeAny>(itemSchema: T) =>
  z.object({
    data: z.array(itemSchema),
    pagination: z.object({
      page: z.number(),
      limit: z.number(),
      total: z.number(),
      totalPages: z.number(),
      hasNext: z.boolean(),
      hasPrev: z.boolean(),
    }),
  });

export const ErrorResponseSchema = z.object({
  type: z.string(),
  title: z.string(),
  status: z.number(),
  detail: z.string().optional(),
  instance: z.string().optional(),
  errors: z.array(
    z.object({
      field: z.string(),
      message: z.string(),
    })
  ).optional(),
});

// Export types
export type CreateUser = z.infer<typeof CreateUserSchema>;
export type UpdateUser = z.infer<typeof UpdateUserSchema>;
export type CreateMerchant = z.infer<typeof CreateMerchantSchema>;
export type UpdateMerchant = z.infer<typeof UpdateMerchantSchema>;
export type CreateStore = z.infer<typeof CreateStoreSchema>;
export type UpdateStore = z.infer<typeof UpdateStoreSchema>;
export type StoreHourType = z.infer<typeof StoreHourSchema>;
export type CreateStoreHours = z.infer<typeof CreateStoreHoursSchema>;
export type CreateCategory = z.infer<typeof CreateCategorySchema>;
export type CreateOffer = z.infer<typeof CreateOfferSchema>;
export type UpdateOffer = z.infer<typeof UpdateOfferSchema>;
export type SearchOffers = z.infer<typeof SearchOffersSchema>;
export type NearbyStores = z.infer<typeof NearbyStoresSchema>;
export type RedeemOffer = z.infer<typeof RedeemOfferSchema>;
export type UseRedemption = z.infer<typeof UseRedemptionSchema>;
export type Login = z.infer<typeof LoginSchema>;
export type VerifyOtp = z.infer<typeof VerifyOtpSchema>;
export type CsvIngestion = z.infer<typeof CsvIngestionSchema>;
export type SheetIngestion = z.infer<typeof SheetIngestionSchema>;
export type WebhookIngestion = z.infer<typeof WebhookIngestionSchema>;
export type ErrorResponse = z.infer<typeof ErrorResponseSchema>;
