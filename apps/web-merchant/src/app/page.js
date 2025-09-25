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
exports.default = MerchantPortal;
const react_1 = __importStar(require("react"));
const OfferForm_1 = require("./components/OfferForm");
const OfferList_1 = require("./components/OfferList");
const MerchantDashboard_1 = require("./components/MerchantDashboard");
function MerchantPortal() {
    const [offers, setOffers] = (0, react_1.useState)([]);
    const [selectedOffer, setSelectedOffer] = (0, react_1.useState)(null);
    const [isCreating, setIsCreating] = (0, react_1.useState)(false);
    const [loading, setLoading] = (0, react_1.useState)(true);
    (0, react_1.useEffect)(() => {
        fetchOffers();
    }, []);
    const fetchOffers = async () => {
        try {
            setLoading(true);
            // Mock data - in real app, this would fetch from API
            const mockOffers = [
                {
                    id: '1',
                    title: 'Margherita Pizza',
                    description: 'Delicious Margherita pizza with fresh mozzarella',
                    type: 'product',
                    price: 15.99,
                    originalPrice: 19.99,
                    category: 'Food',
                    images: ['https://picsum.photos/800/600?random=1'],
                    stock: 50,
                    status: 'approved',
                    createdAt: new Date().toISOString(),
                    updatedAt: new Date().toISOString(),
                },
                {
                    id: '2',
                    title: 'Haircut Service',
                    description: 'Professional haircut and styling',
                    type: 'service',
                    price: 25.00,
                    originalPrice: 30.00,
                    category: 'Beauty',
                    images: ['https://picsum.photos/800/600?random=2'],
                    status: 'pending',
                    createdAt: new Date().toISOString(),
                    updatedAt: new Date().toISOString(),
                },
            ];
            setOffers(mockOffers);
        }
        catch (error) {
            console.error('Failed to fetch offers:', error);
        }
        finally {
            setLoading(false);
        }
    };
    const handleCreateOffer = async (offerData) => {
        try {
            const newOffer = {
                id: Date.now().toString(),
                title: offerData.title || '',
                description: offerData.description || '',
                type: offerData.type || 'product',
                price: offerData.price || 0,
                originalPrice: offerData.originalPrice || 0,
                category: offerData.category || '',
                images: offerData.images || [],
                stock: offerData.stock,
                status: 'draft',
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString(),
            };
            setOffers(prev => [newOffer, ...prev]);
            setIsCreating(false);
            setSelectedOffer(null);
        }
        catch (error) {
            console.error('Failed to create offer:', error);
        }
    };
    const handleUpdateOffer = async (id, offerData) => {
        try {
            setOffers(prev => prev.map(offer => offer.id === id
                ? { ...offer, ...offerData, updatedAt: new Date().toISOString() }
                : offer));
            setSelectedOffer(null);
        }
        catch (error) {
            console.error('Failed to update offer:', error);
        }
    };
    const handleDeleteOffer = async (id) => {
        try {
            setOffers(prev => prev.filter(offer => offer.id !== id));
            setSelectedOffer(null);
        }
        catch (error) {
            console.error('Failed to delete offer:', error);
        }
    };
    const handleEditOffer = (offer) => {
        setSelectedOffer(offer);
        setIsCreating(false);
    };
    const handleNewOffer = () => {
        setSelectedOffer(null);
        setIsCreating(true);
    };
    const handleCancel = () => {
        setSelectedOffer(null);
        setIsCreating(false);
    };
    if (loading) {
        return (<div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>);
    }
    return (<div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Merchant Portal</h1>
          <p className="mt-2 text-gray-600">Manage your offers and track performance</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Dashboard Stats */}
          <div className="lg:col-span-1">
            <MerchantDashboard_1.MerchantDashboard offers={offers}/>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-2">
            {isCreating || selectedOffer ? (<OfferForm_1.OfferForm offer={selectedOffer} onSubmit={selectedOffer ?
                (data) => handleUpdateOffer(selectedOffer.id, data) :
                handleCreateOffer} onCancel={handleCancel}/>) : (<OfferList_1.OfferList offers={offers} onEdit={handleEditOffer} onDelete={handleDeleteOffer} onNewOffer={handleNewOffer}/>)}
          </div>
        </div>
      </div>
    </div>);
}
//# sourceMappingURL=page.js.map