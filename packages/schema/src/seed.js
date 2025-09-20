"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.seedDatabase = seedDatabase;
const client_1 = require("@prisma/client");
const client_2 = require("./client");
const prisma = (0, client_2.createPrismaClient)();
async function seedDatabase() {
    console.log('🌱 Starting database seeding...');
    // Create categories
    const categories = await Promise.all([
        prisma.category.upsert({
            where: { slug: 'food-dining' },
            update: {},
            create: {
                nameEn: 'Food & Dining',
                nameAr: 'الطعام والمطاعم',
                slug: 'food-dining',
            },
        }),
        prisma.category.upsert({
            where: { slug: 'fashion' },
            update: {},
            create: {
                nameEn: 'Fashion',
                nameAr: 'الأزياء',
                slug: 'fashion',
            },
        }),
        prisma.category.upsert({
            where: { slug: 'electronics' },
            update: {},
            create: {
                nameEn: 'Electronics',
                nameAr: 'الإلكترونيات',
                slug: 'electronics',
            },
        }),
        prisma.category.upsert({
            where: { slug: 'health-beauty' },
            update: {},
            create: {
                nameEn: 'Health & Beauty',
                nameAr: 'الصحة والجمال',
                slug: 'health-beauty',
            },
        }),
        prisma.category.upsert({
            where: { slug: 'entertainment' },
            update: {},
            create: {
                nameEn: 'Entertainment',
                nameAr: 'الترفيه',
                slug: 'entertainment',
            },
        }),
    ]);
    console.log(`✅ Created ${categories.length} categories`);
    // Create admin user
    const adminUser = await prisma.user.upsert({
        where: { phoneE164: '+218911234567' },
        update: {},
        create: {
            phoneE164: '+218911234567',
            email: 'admin@ly-discounts.ly',
            locale: 'ar',
            role: client_1.$Enums.UserRole.ADMIN,
            deviceHash: 'admin-device-hash',
        },
    });
    console.log('✅ Created admin user');
    // Create sample merchants
    const merchants = [];
    const merchantData = [
        {
            name: 'Pizza Corner',
            nameAr: 'ركن البيتزا',
            slug: 'pizza-corner',
            logoUrl: 'https://example.com/pizza-corner-logo.jpg',
        },
        {
            name: 'Fashion Hub',
            nameAr: 'مركز الأزياء',
            slug: 'fashion-hub',
            logoUrl: 'https://example.com/fashion-hub-logo.jpg',
        },
        {
            name: 'Tech World',
            nameAr: 'عالم التكنولوجيا',
            slug: 'tech-world',
            logoUrl: 'https://example.com/tech-world-logo.jpg',
        },
    ];
    for (const merchantInfo of merchantData) {
        const merchant = await prisma.merchant.upsert({
            where: { slug: merchantInfo.slug },
            update: {},
            create: {
                name: merchantInfo.name,
                slug: merchantInfo.slug,
                logoUrl: merchantInfo.logoUrl,
                status: client_1.$Enums.MerchantStatus.ACTIVE,
            },
        });
        merchants.push(merchant);
    }
    console.log(`✅ Created ${merchants.length} merchants`);
    // Create stores for each merchant (Tripoli locations)
    const stores = [];
    const storeLocations = [
        { lat: 32.8872, lng: 13.1913, address: 'شارع عمر المختار، طرابلس', city: 'طرابلس' },
        { lat: 32.8925, lng: 13.1825, address: 'شارع الجمهورية، طرابلس', city: 'طرابلس' },
        { lat: 32.8795, lng: 13.1965, address: 'شارع الشط، طرابلس', city: 'طرابلس' },
    ];
    for (let i = 0; i < merchants.length; i++) {
        const merchant = merchants[i];
        const location = storeLocations[i];
        // Create store with geometry using raw SQL
        const storeResult = await prisma.$queryRaw `
      INSERT INTO stores (id, merchant_id, name, phone, address, city, geom, tz, amenities, created_at, updated_at)
      VALUES (
        gen_random_uuid(),
        ${merchant.id}::text,
        ${`${merchant.name} - Main Branch`},
        ${`+21821${(i + 1).toString().padStart(6, '0')}`},
        ${location.address},
        ${location.city},
        ST_SetSRID(ST_MakePoint(${location.lng}, ${location.lat}), 4326),
        'Africa/Tripoli',
        ${JSON.stringify({
            parking: true,
            wifi: true,
            delivery: i === 0,
        })}::jsonb,
        NOW(),
        NOW()
      )
      RETURNING *
    `;
        const store = await prisma.store.findFirst({
            where: { merchantId: merchant.id },
            orderBy: { createdAt: 'desc' },
        });
        if (!store) {
            throw new Error(`Failed to create store for merchant ${merchant.id}`);
        }
        // Add store hours (9 AM to 10 PM, closed Fridays)
        const storeHours = [];
        for (let day = 0; day < 7; day++) {
            if (day !== 5) { // Not Friday
                storeHours.push({
                    storeId: store.id,
                    day,
                    openMinute: 9 * 60, // 9 AM
                    closeMinute: 22 * 60, // 10 PM
                });
            }
        }
        await prisma.storeHour.createMany({
            data: storeHours,
        });
        stores.push(store);
    }
    console.log(`✅ Created ${stores.length} stores with hours`);
    // Create sample offers
    const offers = [];
    const offerData = [
        {
            title: '50% Off Large Pizza',
            titleAr: 'خصم 50% على البيتزا الكبيرة',
            description: 'Get 50% off any large pizza. Valid for dine-in and takeaway.',
            descAr: 'احصل على خصم 50% على أي بيتزا كبيرة. صالح للأكل في المكان والطلبات الخارجية.',
            type: client_1.$Enums.OfferType.PCT,
            values: { percentage: 50, minOrder: 0 },
            categorySlug: 'food-dining',
        },
        {
            title: 'Buy 2 Get 1 Free',
            titleAr: 'اشتري 2 واحصل على 1 مجاناً',
            description: 'Buy any 2 items and get the 3rd one free.',
            descAr: 'اشتري أي قطعتين واحصل على الثالثة مجاناً.',
            type: client_1.$Enums.OfferType.BOGO,
            values: { buyQuantity: 2, getQuantity: 1 },
            categorySlug: 'fashion',
        },
        {
            title: '200 LYD Off Electronics',
            titleAr: 'خصم 200 دينار على الإلكترونيات',
            description: '200 LYD discount on electronics over 1000 LYD.',
            descAr: 'خصم 200 دينار على الإلكترونيات بقيمة تزيد عن 1000 دينار.',
            type: client_1.$Enums.OfferType.FIXED,
            values: { amount: 200, minOrder: 1000 },
            categorySlug: 'electronics',
        },
    ];
    for (let i = 0; i < offerData.length; i++) {
        const offerInfo = offerData[i];
        const merchant = merchants[i];
        const store = stores[i];
        const category = categories.find(c => c.slug === offerInfo.categorySlug);
        if (!category)
            continue;
        const offer = await prisma.offer.create({
            data: {
                merchantId: merchant.id,
                storeId: store.id,
                title: offerInfo.title,
                titleAr: offerInfo.titleAr,
                description: offerInfo.description,
                descAr: offerInfo.descAr,
                type: offerInfo.type,
                values: offerInfo.values,
                startsAt: new Date(),
                endsAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days from now
                active: true,
                imageUrls: [`https://example.com/offer-${i + 1}.jpg`],
                terms: 'Terms and conditions apply.',
                termsAr: 'تطبق الشروط والأحكام.',
            },
        });
        // Link offer to category
        await prisma.offerCategory.create({
            data: {
                offerId: offer.id,
                categoryId: category.id,
            },
        });
        offers.push(offer);
    }
    console.log(`✅ Created ${offers.length} offers`);
    // Create sample users
    const users = [];
    const userData = [
        { phone: '+218911111111', locale: 'ar' },
        { phone: '+218922222222', locale: 'en' },
        { phone: '+218933333333', locale: 'ar' },
    ];
    for (let i = 0; i < userData.length; i++) {
        const userInfo = userData[i];
        const user = await prisma.user.create({
            data: {
                phoneE164: userInfo.phone,
                locale: userInfo.locale,
                role: client_1.$Enums.UserRole.USER,
                deviceHash: `user-${i + 1}-device-hash`,
            },
        });
        users.push(user);
    }
    console.log(`✅ Created ${users.length} sample users`);
    console.log('🎉 Database seeding completed successfully!');
}
// Run seed if this file is executed directly
if (require.main === module) {
    seedDatabase()
        .catch((e) => {
        console.error('❌ Seeding failed:', e);
        process.exit(1);
    })
        .finally(async () => {
        await prisma.$disconnect();
    });
}
//# sourceMappingURL=seed.js.map