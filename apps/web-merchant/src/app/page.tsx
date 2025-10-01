'use client';

import React, { useState, useEffect } from 'react';
import { OfferForm } from './components/OfferForm';
import { OfferList } from './components/OfferList';
import { MerchantDashboard } from './components/MerchantDashboard';

export interface Offer {
  id: string;
  title: string;
  description: string;
  type: 'product' | 'service';
  price: number;
  originalPrice: number;
  category: string;
  images: string[];
  stock?: number;
  status: 'draft' | 'pending' | 'approved' | 'rejected';
  createdAt: string;
  updatedAt: string;
}

export default function MerchantPortal() {
  const [offers, setOffers] = useState<Offer[]>([]);
  const [selectedOffer, setSelectedOffer] = useState<Offer | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOffers();
  }, []);

  const fetchOffers = async () => {
    try {
      setLoading(true);
      // Mock data - in real app, this would fetch from API
      const mockOffers: Offer[] = [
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
    } catch (error) {
      console.error('Failed to fetch offers:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateOffer = async (offerData: Partial<Offer>) => {
    try {
      const newOffer: Offer = {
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
    } catch (error) {
      console.error('Failed to create offer:', error);
    }
  };

  const handleUpdateOffer = async (id: string, offerData: Partial<Offer>) => {
    try {
      setOffers(prev => prev.map(offer => 
        offer.id === id 
          ? { ...offer, ...offerData, updatedAt: new Date().toISOString() }
          : offer
      ));
      setSelectedOffer(null);
    } catch (error) {
      console.error('Failed to update offer:', error);
    }
  };

  const handleDeleteOffer = async (id: string) => {
    try {
      setOffers(prev => prev.filter(offer => offer.id !== id));
      setSelectedOffer(null);
    } catch (error) {
      console.error('Failed to delete offer:', error);
    }
  };

  const handleEditOffer = (offer: Offer) => {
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
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <div className="flex items-center mb-4">
            <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center mr-3">
              <span className="text-white font-bold text-lg">LY</span>
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">LY Discounts Merchant</h1>
              <p className="text-gray-600">Manage your offers and track performance</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Dashboard Stats */}
          <div className="lg:col-span-1">
            <MerchantDashboard offers={offers} />
          </div>

          {/* Main Content */}
          <div className="lg:col-span-2">
            {isCreating || selectedOffer ? (
              <OfferForm
                offer={selectedOffer}
                onSubmit={selectedOffer ? 
                  (data) => handleUpdateOffer(selectedOffer.id, data) : 
                  handleCreateOffer
                }
                onCancel={handleCancel}
              />
            ) : (
              <OfferList
                offers={offers}
                onEdit={handleEditOffer}
                onDelete={handleDeleteOffer}
                onNewOffer={handleNewOffer}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
