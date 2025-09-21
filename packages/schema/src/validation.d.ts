import { z } from 'zod';
export declare const CreateUserSchema: z.ZodObject<{
    phoneE164: z.ZodString;
    email: z.ZodOptional<z.ZodString>;
    locale: z.ZodDefault<z.ZodEnum<["ar", "en"]>>;
    deviceHash: z.ZodString;
}, "strip", z.ZodTypeAny, {
    phoneE164: string;
    deviceHash: string;
    locale: "ar" | "en";
    email?: string | undefined;
}, {
    phoneE164: string;
    deviceHash: string;
    email?: string | undefined;
    locale?: "ar" | "en" | undefined;
}>;
export declare const UpdateUserSchema: z.ZodObject<Omit<{
    phoneE164: z.ZodOptional<z.ZodString>;
    email: z.ZodOptional<z.ZodOptional<z.ZodString>>;
    locale: z.ZodOptional<z.ZodDefault<z.ZodEnum<["ar", "en"]>>>;
    deviceHash: z.ZodOptional<z.ZodString>;
}, "phoneE164" | "deviceHash">, "strip", z.ZodTypeAny, {
    email?: string | undefined;
    locale?: "ar" | "en" | undefined;
}, {
    email?: string | undefined;
    locale?: "ar" | "en" | undefined;
}>;
export declare const CreateMerchantSchema: z.ZodObject<{
    name: z.ZodString;
    slug: z.ZodString;
    logoUrl: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    name: string;
    slug: string;
    logoUrl?: string | undefined;
}, {
    name: string;
    slug: string;
    logoUrl?: string | undefined;
}>;
export declare const UpdateMerchantSchema: z.ZodObject<{
    name: z.ZodOptional<z.ZodString>;
    slug: z.ZodOptional<z.ZodString>;
    logoUrl: z.ZodOptional<z.ZodOptional<z.ZodString>>;
}, "strip", z.ZodTypeAny, {
    name?: string | undefined;
    slug?: string | undefined;
    logoUrl?: string | undefined;
}, {
    name?: string | undefined;
    slug?: string | undefined;
    logoUrl?: string | undefined;
}>;
export declare const CreateStoreSchema: z.ZodObject<{
    merchantId: z.ZodString;
    name: z.ZodString;
    phone: z.ZodOptional<z.ZodString>;
    address: z.ZodString;
    city: z.ZodString;
    latitude: z.ZodNumber;
    longitude: z.ZodNumber;
    timezone: z.ZodDefault<z.ZodString>;
    amenities: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
}, "strip", z.ZodTypeAny, {
    name: string;
    merchantId: string;
    address: string;
    latitude: number;
    longitude: number;
    city: string;
    timezone: string;
    phone?: string | undefined;
    amenities?: Record<string, unknown> | undefined;
}, {
    name: string;
    merchantId: string;
    address: string;
    latitude: number;
    longitude: number;
    city: string;
    phone?: string | undefined;
    timezone?: string | undefined;
    amenities?: Record<string, unknown> | undefined;
}>;
export declare const UpdateStoreSchema: z.ZodObject<Omit<{
    merchantId: z.ZodOptional<z.ZodString>;
    name: z.ZodOptional<z.ZodString>;
    phone: z.ZodOptional<z.ZodOptional<z.ZodString>>;
    address: z.ZodOptional<z.ZodString>;
    city: z.ZodOptional<z.ZodString>;
    latitude: z.ZodOptional<z.ZodNumber>;
    longitude: z.ZodOptional<z.ZodNumber>;
    timezone: z.ZodOptional<z.ZodDefault<z.ZodString>>;
    amenities: z.ZodOptional<z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>>;
}, "merchantId">, "strip", z.ZodTypeAny, {
    name?: string | undefined;
    address?: string | undefined;
    latitude?: number | undefined;
    longitude?: number | undefined;
    phone?: string | undefined;
    city?: string | undefined;
    timezone?: string | undefined;
    amenities?: Record<string, unknown> | undefined;
}, {
    name?: string | undefined;
    address?: string | undefined;
    latitude?: number | undefined;
    longitude?: number | undefined;
    phone?: string | undefined;
    city?: string | undefined;
    timezone?: string | undefined;
    amenities?: Record<string, unknown> | undefined;
}>;
export declare const StoreHourSchema: z.ZodObject<{
    day: z.ZodNumber;
    openMinute: z.ZodNumber;
    closeMinute: z.ZodNumber;
}, "strip", z.ZodTypeAny, {
    day: number;
    openMinute: number;
    closeMinute: number;
}, {
    day: number;
    openMinute: number;
    closeMinute: number;
}>;
export declare const CreateStoreHoursSchema: z.ZodArray<z.ZodObject<{
    day: z.ZodNumber;
    openMinute: z.ZodNumber;
    closeMinute: z.ZodNumber;
}, "strip", z.ZodTypeAny, {
    day: number;
    openMinute: number;
    closeMinute: number;
}, {
    day: number;
    openMinute: number;
    closeMinute: number;
}>, "many">;
export declare const CreateCategorySchema: z.ZodObject<{
    nameEn: z.ZodString;
    nameAr: z.ZodString;
    slug: z.ZodString;
}, "strip", z.ZodTypeAny, {
    slug: string;
    nameEn: string;
    nameAr: string;
}, {
    slug: string;
    nameEn: string;
    nameAr: string;
}>;
export declare const OfferTypeSchema: z.ZodEnum<["PCT", "FIXED", "BOGO", "BUNDLE", "FLASH", "QTY", "STUDENT", "FIRST_TIME", "HAPPY_HOUR"]>;
export declare const OfferValuesSchema: z.ZodRecord<z.ZodString, z.ZodUnknown>;
export declare const CreateOfferSchema: z.ZodObject<{
    merchantId: z.ZodString;
    storeId: z.ZodOptional<z.ZodString>;
    title: z.ZodString;
    titleAr: z.ZodString;
    description: z.ZodOptional<z.ZodString>;
    descAr: z.ZodOptional<z.ZodString>;
    type: z.ZodEnum<["PCT", "FIXED", "BOGO", "BUNDLE", "FLASH", "QTY", "STUDENT", "FIRST_TIME", "HAPPY_HOUR"]>;
    values: z.ZodRecord<z.ZodString, z.ZodUnknown>;
    startsAt: z.ZodDate;
    endsAt: z.ZodDate;
    imageUrls: z.ZodArray<z.ZodString, "many">;
    terms: z.ZodOptional<z.ZodString>;
    termsAr: z.ZodOptional<z.ZodString>;
    categoryIds: z.ZodArray<z.ZodString, "many">;
    geoFence: z.ZodOptional<z.ZodArray<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>, "many">>;
}, "strip", z.ZodTypeAny, {
    type: "PCT" | "FIXED" | "BOGO" | "BUNDLE" | "FLASH" | "QTY" | "STUDENT" | "FIRST_TIME" | "HAPPY_HOUR";
    values: Record<string, unknown>;
    title: string;
    merchantId: string;
    titleAr: string;
    startsAt: Date;
    endsAt: Date;
    imageUrls: string[];
    categoryIds: string[];
    description?: string | undefined;
    terms?: string | undefined;
    storeId?: string | undefined;
    descAr?: string | undefined;
    termsAr?: string | undefined;
    geoFence?: [number, number][] | undefined;
}, {
    type: "PCT" | "FIXED" | "BOGO" | "BUNDLE" | "FLASH" | "QTY" | "STUDENT" | "FIRST_TIME" | "HAPPY_HOUR";
    values: Record<string, unknown>;
    title: string;
    merchantId: string;
    titleAr: string;
    startsAt: Date;
    endsAt: Date;
    imageUrls: string[];
    categoryIds: string[];
    description?: string | undefined;
    terms?: string | undefined;
    storeId?: string | undefined;
    descAr?: string | undefined;
    termsAr?: string | undefined;
    geoFence?: [number, number][] | undefined;
}>;
export declare const UpdateOfferSchema: z.ZodObject<Omit<{
    merchantId: z.ZodOptional<z.ZodString>;
    storeId: z.ZodOptional<z.ZodOptional<z.ZodString>>;
    title: z.ZodOptional<z.ZodString>;
    titleAr: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodOptional<z.ZodString>>;
    descAr: z.ZodOptional<z.ZodOptional<z.ZodString>>;
    type: z.ZodOptional<z.ZodEnum<["PCT", "FIXED", "BOGO", "BUNDLE", "FLASH", "QTY", "STUDENT", "FIRST_TIME", "HAPPY_HOUR"]>>;
    values: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
    startsAt: z.ZodOptional<z.ZodDate>;
    endsAt: z.ZodOptional<z.ZodDate>;
    imageUrls: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    terms: z.ZodOptional<z.ZodOptional<z.ZodString>>;
    termsAr: z.ZodOptional<z.ZodOptional<z.ZodString>>;
    categoryIds: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    geoFence: z.ZodOptional<z.ZodOptional<z.ZodArray<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>, "many">>>;
}, "merchantId">, "strip", z.ZodTypeAny, {
    type?: "PCT" | "FIXED" | "BOGO" | "BUNDLE" | "FLASH" | "QTY" | "STUDENT" | "FIRST_TIME" | "HAPPY_HOUR" | undefined;
    values?: Record<string, unknown> | undefined;
    title?: string | undefined;
    description?: string | undefined;
    terms?: string | undefined;
    storeId?: string | undefined;
    titleAr?: string | undefined;
    descAr?: string | undefined;
    startsAt?: Date | undefined;
    endsAt?: Date | undefined;
    imageUrls?: string[] | undefined;
    termsAr?: string | undefined;
    categoryIds?: string[] | undefined;
    geoFence?: [number, number][] | undefined;
}, {
    type?: "PCT" | "FIXED" | "BOGO" | "BUNDLE" | "FLASH" | "QTY" | "STUDENT" | "FIRST_TIME" | "HAPPY_HOUR" | undefined;
    values?: Record<string, unknown> | undefined;
    title?: string | undefined;
    description?: string | undefined;
    terms?: string | undefined;
    storeId?: string | undefined;
    titleAr?: string | undefined;
    descAr?: string | undefined;
    startsAt?: Date | undefined;
    endsAt?: Date | undefined;
    imageUrls?: string[] | undefined;
    termsAr?: string | undefined;
    categoryIds?: string[] | undefined;
    geoFence?: [number, number][] | undefined;
}>;
export declare const SearchOffersSchema: z.ZodObject<{
    query: z.ZodOptional<z.ZodString>;
    category: z.ZodOptional<z.ZodString>;
    merchant: z.ZodOptional<z.ZodString>;
    sort: z.ZodDefault<z.ZodEnum<["best", "newest", "ending", "distance"]>>;
    lat: z.ZodOptional<z.ZodNumber>;
    lon: z.ZodOptional<z.ZodNumber>;
    radius: z.ZodDefault<z.ZodNumber>;
    page: z.ZodDefault<z.ZodNumber>;
    limit: z.ZodDefault<z.ZodNumber>;
    openNow: z.ZodDefault<z.ZodBoolean>;
    flash: z.ZodDefault<z.ZodBoolean>;
}, "strip", z.ZodTypeAny, {
    page: number;
    limit: number;
    sort: "distance" | "best" | "newest" | "ending";
    radius: number;
    openNow: boolean;
    flash: boolean;
    query?: string | undefined;
    merchant?: string | undefined;
    category?: string | undefined;
    lat?: number | undefined;
    lon?: number | undefined;
}, {
    query?: string | undefined;
    page?: number | undefined;
    limit?: number | undefined;
    merchant?: string | undefined;
    sort?: "distance" | "best" | "newest" | "ending" | undefined;
    category?: string | undefined;
    lat?: number | undefined;
    radius?: number | undefined;
    lon?: number | undefined;
    openNow?: boolean | undefined;
    flash?: boolean | undefined;
}>;
export declare const NearbyStoresSchema: z.ZodObject<{
    lat: z.ZodNumber;
    lon: z.ZodNumber;
    radius: z.ZodDefault<z.ZodNumber>;
    limit: z.ZodDefault<z.ZodNumber>;
}, "strip", z.ZodTypeAny, {
    limit: number;
    lat: number;
    radius: number;
    lon: number;
}, {
    lat: number;
    lon: number;
    limit?: number | undefined;
    radius?: number | undefined;
}>;
export declare const RedeemOfferSchema: z.ZodObject<{
    deviceHash: z.ZodString;
    lat: z.ZodOptional<z.ZodNumber>;
    lon: z.ZodOptional<z.ZodNumber>;
}, "strip", z.ZodTypeAny, {
    deviceHash: string;
    lat?: number | undefined;
    lon?: number | undefined;
}, {
    deviceHash: string;
    lat?: number | undefined;
    lon?: number | undefined;
}>;
export declare const UseRedemptionSchema: z.ZodObject<{
    code: z.ZodString;
    storeId: z.ZodOptional<z.ZodString>;
    lat: z.ZodOptional<z.ZodNumber>;
    lon: z.ZodOptional<z.ZodNumber>;
}, "strip", z.ZodTypeAny, {
    code: string;
    lat?: number | undefined;
    storeId?: string | undefined;
    lon?: number | undefined;
}, {
    code: string;
    lat?: number | undefined;
    storeId?: string | undefined;
    lon?: number | undefined;
}>;
export declare const LoginSchema: z.ZodObject<{
    phoneE164: z.ZodString;
    deviceHash: z.ZodString;
}, "strip", z.ZodTypeAny, {
    phoneE164: string;
    deviceHash: string;
}, {
    phoneE164: string;
    deviceHash: string;
}>;
export declare const VerifyOtpSchema: z.ZodObject<{
    phoneE164: z.ZodString;
    otp: z.ZodString;
    deviceHash: z.ZodString;
}, "strip", z.ZodTypeAny, {
    phoneE164: string;
    deviceHash: string;
    otp: string;
}, {
    phoneE164: string;
    deviceHash: string;
    otp: string;
}>;
export declare const CsvIngestionSchema: z.ZodObject<{
    file: z.ZodType<File, z.ZodTypeDef, File>;
    mapping: z.ZodRecord<z.ZodString, z.ZodString>;
}, "strip", z.ZodTypeAny, {
    file: File;
    mapping: Record<string, string>;
}, {
    file: File;
    mapping: Record<string, string>;
}>;
export declare const SheetIngestionSchema: z.ZodObject<{
    sheetUrl: z.ZodString;
    mapping: z.ZodRecord<z.ZodString, z.ZodString>;
}, "strip", z.ZodTypeAny, {
    mapping: Record<string, string>;
    sheetUrl: string;
}, {
    mapping: Record<string, string>;
    sheetUrl: string;
}>;
export declare const WebhookIngestionSchema: z.ZodObject<{
    source: z.ZodString;
    data: z.ZodRecord<z.ZodString, z.ZodUnknown>;
    signature: z.ZodString;
}, "strip", z.ZodTypeAny, {
    data: Record<string, unknown>;
    source: string;
    signature: string;
}, {
    data: Record<string, unknown>;
    source: string;
    signature: string;
}>;
export declare const PaginatedResponseSchema: <T extends z.ZodTypeAny>(itemSchema: T) => z.ZodObject<{
    data: z.ZodArray<T, "many">;
    pagination: z.ZodObject<{
        page: z.ZodNumber;
        limit: z.ZodNumber;
        total: z.ZodNumber;
        totalPages: z.ZodNumber;
        hasNext: z.ZodBoolean;
        hasPrev: z.ZodBoolean;
    }, "strip", z.ZodTypeAny, {
        total: number;
        page: number;
        limit: number;
        totalPages: number;
        hasNext: boolean;
        hasPrev: boolean;
    }, {
        total: number;
        page: number;
        limit: number;
        totalPages: number;
        hasNext: boolean;
        hasPrev: boolean;
    }>;
}, "strip", z.ZodTypeAny, {
    data: T["_output"][];
    pagination: {
        total: number;
        page: number;
        limit: number;
        totalPages: number;
        hasNext: boolean;
        hasPrev: boolean;
    };
}, {
    data: T["_input"][];
    pagination: {
        total: number;
        page: number;
        limit: number;
        totalPages: number;
        hasNext: boolean;
        hasPrev: boolean;
    };
}>;
export declare const ErrorResponseSchema: z.ZodObject<{
    type: z.ZodString;
    title: z.ZodString;
    status: z.ZodNumber;
    detail: z.ZodOptional<z.ZodString>;
    instance: z.ZodOptional<z.ZodString>;
    errors: z.ZodOptional<z.ZodArray<z.ZodObject<{
        field: z.ZodString;
        message: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        message: string;
        field: string;
    }, {
        message: string;
        field: string;
    }>, "many">>;
}, "strip", z.ZodTypeAny, {
    type: string;
    status: number;
    title: string;
    detail?: string | undefined;
    instance?: string | undefined;
    errors?: {
        message: string;
        field: string;
    }[] | undefined;
}, {
    type: string;
    status: number;
    title: string;
    detail?: string | undefined;
    instance?: string | undefined;
    errors?: {
        message: string;
        field: string;
    }[] | undefined;
}>;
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
//# sourceMappingURL=validation.d.ts.map