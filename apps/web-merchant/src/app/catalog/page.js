'use client';
"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = CatalogPage;
const react_1 = __importStar(require("react"));
const navigation_1 = require("next/navigation");
function CatalogPage() {
    const router = (0, navigation_1.useRouter)();
    const [offers, setOffers] = (0, react_1.useState)([]);
    const [loading, setLoading] = (0, react_1.useState)(true);
    const [selectedCategory, setSelectedCategory] = (0, react_1.useState)('all');
    const [selectedStatus, setSelectedStatus] = (0, react_1.useState)('all');
    const [searchQuery, setSearchQuery] = (0, react_1.useState)('');
    (0, react_1.useEffect)(() => {
        fetchOffers();
    }, [selectedCategory, selectedStatus]);
    const fetchOffers = async () => {
        try {
            setLoading(true);
            // Mock data - in real app, this would fetch from API
            const mockOffers = [
                {
                    id: 'offer_1',
                    merchantId: 'merchant_1',
                    title: 'Margherita Pizza',
                    description: 'Classic pizza with tomato sauce, mozzarella, and fresh basil',
                    imageUrls: ['https://picsum.photos/800/600?random=1'],
                    categoryId: 'category_1',
                    active: true,
                    startsAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
                    endsAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
                    values: {
                        price: 15.99,
                        currency: 'LYD',
                        stock: 50,
                        maxRedemptionsPerUser: 3,
                    },
                    createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
                    updatedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
                    category: {
                        name: 'Food',
                    },
                },
                {
                    id: 'offer_2',
                    merchantId: 'merchant_1',
                    title: 'Caesar Salad',
                    description: 'Fresh romaine lettuce with caesar dressing and croutons',
                    imageUrls: ['https://picsum.photos/800/600?random=2'],
                    categoryId: 'category_1',
                    active: true,
                    startsAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
                    endsAt: new Date(Date.now() + 25 * 24 * 60 * 60 * 1000).toISOString(),
                    values: {
                        price: 8.99,
                        currency: 'LYD',
                        stock: 30,
                        maxRedemptionsPerUser: 5,
                    },
                    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
                    updatedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
                    category: {
                        name: 'Food',
                    },
                },
                {
                    id: 'offer_3',
                    merchantId: 'merchant_1',
                    title: 'Free Coffee',
                    description: 'Get a free coffee with any purchase over 20 LYD',
                    imageUrls: ['https://picsum.photos/800/600?random=3'],
                    categoryId: 'category_2',
                    active: false,
                    startsAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
                    endsAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
                    values: {
                        discount: 100,
                        currency: 'LYD',
                        minPurchase: 20,
                        stock: 0,
                        maxRedemptionsPerUser: 1,
                    },
                    createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
                    updatedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
                    category: {
                        name: 'Beverages',
                    },
                },
            ];
            let filteredOffers = mockOffers;
            if (selectedCategory !== 'all') {
                filteredOffers = filteredOffers.filter(offer => offer.categoryId === selectedCategory);
            }
            if (selectedStatus !== 'all') {
                if (selectedStatus === 'active') {
                    filteredOffers = filteredOffers.filter(offer => offer.active);
                }
                else if (selectedStatus === 'inactive') {
                    filteredOffers = filteredOffers.filter(offer => !offer.active);
                }
            }
            if (searchQuery.trim()) {
                filteredOffers = filteredOffers.filter(offer => offer.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                    offer.description.toLowerCase().includes(searchQuery.toLowerCase()));
            }
            setOffers(filteredOffers);
        }
        catch (error) {
            console.error('Failed to fetch offers:', error);
        }
        finally {
            setLoading(false);
        }
    };
    const handleToggleActive = async (offerId, currentStatus) => {
        try {
            // In real app, this would call the API
            setOffers(offers.map(offer => offer.id === offerId
                ? { ...offer, active: !currentStatus, updatedAt: new Date().toISOString() }
                : offer));
        }
        catch (error) {
            console.error('Failed to toggle offer status:', error);
        }
    };
    const handleDeleteOffer = async (offerId) => {
        if (!confirm('Are you sure you want to delete this offer?'))
            return;
        try {
            // In real app, this would call the API
            setOffers(offers.filter(offer => offer.id !== offerId));
        }
        catch (error) {
            console.error('Failed to delete offer:', error);
        }
    };
    const getStockStatus = (stock) => {
        if (stock === 0)
            return { text: 'Out of Stock', color: 'text-red-600' };
        if (stock <= 10)
            return { text: 'Low Stock', color: 'text-yellow-600' };
        return { text: 'In Stock', color: 'text-green-600' };
    };
    if (loading) {
        return (<div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading catalog...</p>
        </div>
      </div>);
    }
    return (<div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Catalog</h1>
              <p className="mt-2 text-gray-600">Manage your offers and products</p>
            </div>
            <button onClick={() => router.push('/catalog/new-offer')} className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500">
              Add New Offer
            </button>
          </div>
        </div>

        {/* Filters */}
        <div className="mb-6 bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Search</label>
              <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Search offers..." className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"/>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
              <select value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option value="all">All Categories</option>
                <option value="category_1">Food</option>
                <option value="category_2">Beverages</option>
                <option value="category_3">Services</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
              <select value={selectedStatus} onChange={(e) => setSelectedStatus(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option value="all">All Status</option>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
            </div>
            <div className="flex items-end">
              <button onClick={fetchOffers} className="w-full bg-gray-600 text-white px-4 py-2 rounded-md hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-500">
                Apply Filters
              </button>
            </div>
          </div>
        </div>

        {/* Offers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {offers.length === 0 ? (<div className="col-span-full bg-white rounded-lg shadow-sm border border-gray-200 p-12 text-center">
              <div className="mx-auto h-12 w-12 text-gray-400">
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/>
                </svg>
              </div>
              <h3 className="mt-4 text-lg font-medium text-gray-900">No offers found</h3>
              <p className="mt-2 text-gray-500">Create your first offer to get started.</p>
              <button onClick={() => router.push('/catalog/new-offer')} className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500">
                Add New Offer
              </button>
            </div>) : (offers.map((offer) => (<div key={offer.id} className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
                {offer.imageUrls[0] && (<img src={offer.imageUrls[0]} alt={offer.title} className="h-48 w-full object-cover"/>)}
                
                <div className="p-6">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="text-lg font-semibold text-gray-900">{offer.title}</h3>
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${offer.active ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                      {offer.active ? 'Active' : 'Inactive'}
                    </span>
                  </div>
                  
                  <p className="text-sm text-gray-600 mb-4 line-clamp-2">{offer.description}</p>
                  
                  <div className="space-y-2 mb-4">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Category:</span>
                      <span className="text-gray-900">{offer.category?.name}</span>
                    </div>
                    
                    {offer.values.price && (<div className="flex justify-between text-sm">
                        <span className="text-gray-600">Price:</span>
                        <span className="text-gray-900 font-medium">
                          {offer.values.price} {offer.values.currency}
                        </span>
                      </div>)}
                    
                    {offer.values.stock !== undefined && (<div className="flex justify-between text-sm">
                        <span className="text-gray-600">Stock:</span>
                        <span className={`font-medium ${getStockStatus(offer.values.stock).color}`}>
                          {offer.values.stock} ({getStockStatus(offer.values.stock).text})
                        </span>
                      </div>)}
                    
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Valid Until:</span>
                      <span className="text-gray-900">
                        {new Date(offer.endsAt).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                  
                  <div className="flex space-x-2">
                    <button onClick={() => router.push(`/catalog/${offer.id}/edit`)} className="flex-1 bg-blue-600 text-white px-3 py-2 rounded-md text-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500">
                      Edit
                    </button>
                    
                    <button onClick={() => handleToggleActive(offer.id, offer.active)} className={`flex-1 px-3 py-2 rounded-md text-sm focus:outline-none focus:ring-2 ${offer.active
                ? 'bg-yellow-600 text-white hover:bg-yellow-700 focus:ring-yellow-500'
                : 'bg-green-600 text-white hover:bg-green-700 focus:ring-green-500'}`}>
                      {offer.active ? 'Deactivate' : 'Activate'}
                    </button>
                    
                    <button onClick={() => handleDeleteOffer(offer.id)} className="bg-red-600 text-white px-3 py-2 rounded-md text-sm hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500">
                      Delete
                    </button>
                  </div>
                </div>
              </div>)))}
        </div>
      </div>
    </div>);
}
//# sourceMappingURL=page.js.map