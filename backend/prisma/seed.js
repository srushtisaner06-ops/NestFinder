"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const bcrypt_1 = __importDefault(require("bcrypt"));
const prisma = new client_1.PrismaClient();
const CITIES = [
    { city: 'Mumbai', state: 'Maharashtra', lat: 19.076, lng: 72.8777 },
    { city: 'Bangalore', state: 'Karnataka', lat: 12.9716, lng: 77.5946 },
    { city: 'Delhi', state: 'Delhi', lat: 28.6139, lng: 77.209 },
    { city: 'Pune', state: 'Maharashtra', lat: 18.5204, lng: 73.8567 },
    { city: 'Hyderabad', state: 'Telangana', lat: 17.385, lng: 78.4867 },
];
const PROPERTY_TYPES = ['Apartment', 'Villa', 'Studio', 'PG', 'Independent_House'];
const BHK_TYPES = ['RK_1', 'BHK_1', 'BHK_2', 'BHK_3', 'BHK_4'];
const FURNISHED = ['Furnished', 'Semi_Furnished', 'Unfurnished'];
const AMENITIES = ['WiFi', 'Parking', 'Gym', 'Pool', 'Lift', 'Security', 'Power Backup', 'AC', 'Balcony', 'Garden'];
const IMAGES = [
    'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800',
    'https://images.unsplash.com/photo-1502672260066-1c1ef2d93688?w=800',
    'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800',
    'https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800',
];
async function main() {
    console.log('Seeding NestFinder database...');
    await prisma.aIRecommendation.deleteMany();
    await prisma.chatHistory.deleteMany();
    await prisma.review.deleteMany();
    await prisma.payment.deleteMany();
    await prisma.favorite.deleteMany();
    await prisma.booking.deleteMany();
    await prisma.property.deleteMany();
    await prisma.user.deleteMany();
    const password = await bcrypt_1.default.hash('Password123!', 12);
    const admin = await prisma.user.create({
        data: {
            email: 'admin@nestfinder.com',
            password,
            name: 'Admin User',
            role: 'ADMIN',
            avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=admin',
        },
    });
    const owners = await Promise.all(['owner1', 'owner2', 'owner3'].map((seed, i) => prisma.user.create({
        data: {
            email: `owner${i + 1}@nestfinder.com`,
            password,
            name: `Property Owner ${i + 1}`,
            role: 'OWNER',
            phone: `+91-98765-4321${i}`,
            avatarUrl: `https://api.dicebear.com/7.x/avataaars/svg?seed=${seed}`,
        },
    })));
    const renter = await prisma.user.create({
        data: {
            email: 'renter@nestfinder.com',
            password,
            name: 'Demo Renter',
            role: 'RENTER',
            city: 'Bangalore',
            avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=renter',
        },
    });
    const titles = [
        'Modern Skyline Apartment',
        'Cozy Garden Villa',
        'Downtown Studio Loft',
        'Premium PG for Professionals',
        'Spacious Independent House',
        'Lake View Residence',
        'Tech Park Nearby Flat',
        'Luxury Penthouse Suite',
    ];
    let count = 0;
    for (const owner of owners) {
        for (let i = 0; i < 8; i++) {
            const loc = CITIES[count % CITIES.length];
            const price = 15000 + Math.floor(Math.random() * 85000);
            const bhk = BHK_TYPES[i % BHK_TYPES.length];
            const verificationStatus = count % 5 === 0 ? 'Pending' : count % 7 === 0 ? 'Rejected' : 'Approved';
            await prisma.property.create({
                data: {
                    title: `${titles[i % titles.length]} - ${loc.city}`,
                    description: `Beautiful ${PROPERTY_TYPES[i % PROPERTY_TYPES.length].replace('_', ' ')} in ${loc.city}. Perfect for families and professionals. Close to metro, schools, and shopping.`,
                    price,
                    city: loc.city,
                    state: loc.state,
                    country: 'India',
                    address: `${100 + count} Main Street, ${loc.city}`,
                    latitude: loc.lat + (Math.random() - 0.5) * 0.05,
                    longitude: loc.lng + (Math.random() - 0.5) * 0.05,
                    propertyType: PROPERTY_TYPES[i % PROPERTY_TYPES.length],
                    bhkType: bhk,
                    bathrooms: 1 + (i % 3),
                    areaSqFt: 400 + i * 150,
                    furnishedStatus: FURNISHED[i % FURNISHED.length],
                    amenities: AMENITIES.slice(0, 3 + (i % 5)),
                    images: [IMAGES[i % IMAGES.length], IMAGES[(i + 1) % IMAGES.length]],
                    ownerId: owner.id,
                    verificationStatus,
                    availabilityStatus: 'Available',
                    nearbyPlaces: [
                        { name: 'Metro Station', type: 'transit', distanceKm: 0.5 + Math.random() },
                        { name: 'Supermarket', type: 'shopping', distanceKm: 0.3 + Math.random() },
                        { name: 'IT Park', type: 'work', distanceKm: 2 + Math.random() * 3 },
                    ],
                    aiSummary: `AI Summary: Ideal ${bhk.replace('_', ' ')} in ${loc.city} with great connectivity and modern amenities.`,
                    rules: ['No smoking indoors', 'Guests until 10 PM', 'Maintain cleanliness'],
                    petFriendly: i % 2 === 0,
                    parkingAvailable: i % 3 !== 0,
                },
            });
            count++;
        }
    }
    const approved = await prisma.property.findFirst({
        where: { verificationStatus: 'Approved' },
    });
    if (approved) {
        await prisma.favorite.create({
            data: { userId: renter.id, propertyId: approved.id },
        });
        await prisma.booking.create({
            data: {
                propertyId: approved.id,
                renterId: renter.id,
                visitDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
                visitTime: '10:00 AM',
                status: 'Pending',
                notes: 'Interested in long-term lease',
            },
        });
    }
    console.log('Seed complete!');
    console.log('Accounts (password: Password123!):');
    console.log('  Admin:  admin@nestfinder.com');
    console.log('  Owner:  owner1@nestfinder.com');
    console.log('  Renter: renter@nestfinder.com');
    console.log(`  Properties: ${count}`);
    void admin;
}
main()
    .catch(console.error)
    .finally(() => prisma.$disconnect());
