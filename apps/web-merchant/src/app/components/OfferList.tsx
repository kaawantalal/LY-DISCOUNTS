'use client';

import React from 'react';
import { Offer } from '../page';

interface OfferListProps {
  offers: Offer[];
  onEdit: (offer: Offer) => void;
  onDelete: (id: string) => void;
  onNewOffer: () => void;
}

export const OfferList: React.FC<OfferListProps> = ({ offers, onEdit, onDelete, onNewOffer }) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'rejected':
        return 'bg-red-100 text-red-800';
      case 'draft':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getTypeIcon = (type: string) => {
    return type === 'product' ? '📦' : '🔧';
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-LY', {
      style: 'currency',
      currency: 'LYD',
    }).format(price);
  };

  const calculateDiscount = (originalPrice: number, price: number) => {
    if (originalPrice <= 0) return 0;
    return Math.round(((originalPrice - price) / originalPrice) * 100);
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200">
      <div className="px-6 py-4 border-b border-gray-200">
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-semibold text-gray-900">Your Offers</h2>
          <button
            onClick={onNewOffer}
            className="px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            + New Offer
          </button>
        </div>
      </div>

      {offers.length === 0 ? (
        <div className="p-12 text-center">
          <div className="mx-auto h-12 w-12 text-gray-400">
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
            </svg>
          </div>
          <h3 className="mt-4 text-lg font-medium text-gray-900">No offers yet</h3>
          <p className="mt-2 text-gray-500">Get started by creating your first offer.</p>
          <button
            onClick={onNewOffer}
            className="mt-4 px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            Create Your First Offer
          </button>
        </div>
      ) : (
        <div className="divide-y divide-gray-200">
          {offers.map((offer) => (
            <div key={offer.id} className="p-6 hover:bg-gray-50">
              <div className="flex items-start space-x-4">
                {/* Image */}
                <div className="flex-shrink-0">
                  {offer.images.length > 0 ? (
                    <img
                      src={offer.images[0]}
                      alt={offer.title}
                      className="w-16 h-16 object-cover rounded-lg"
                    />
                  ) : (
                    <div className="w-16 h-16 bg-gray-200 rounded-lg flex items-center justify-center">
                      <span className="text-2xl">{getTypeIcon(offer.type)}</span>
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <h3 className="text-lg font-medium text-gray-900 truncate">
                        {offer.title}
                      </h3>
                      <span className="text-lg">{getTypeIcon(offer.type)}</span>
                    </div>
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(offer.status)}`}>
                      {offer.status}
                    </span>
                  </div>

                  <p className="mt-1 text-sm text-gray-600 line-clamp-2">
                    {offer.description}
                  </p>

                  <div className="mt-2 flex items-center space-x-4 text-sm text-gray-500">
                    <span className="font-medium text-gray-900">
                      {formatPrice(offer.price)}
                    </span>
                    {offer.originalPrice > offer.price && (
                      <>
                        <span className="line-through">
                          {formatPrice(offer.originalPrice)}
                        </span>
                        <span className="text-green-600 font-medium">
                          {calculateDiscount(offer.originalPrice, offer.price)}% off
                        </span>
                      </>
                    )}
                    <span>•</span>
                    <span>{offer.category}</span>
                    {offer.type === 'product' && offer.stock !== undefined && (
                      <>
                        <span>•</span>
                        <span>{offer.stock} in stock</span>
                      </>
                    )}
                  </div>

                  <div className="mt-3 flex items-center justify-between">
                    <div className="text-xs text-gray-500">
                      Created {new Date(offer.createdAt).toLocaleDateString()}
                      {offer.updatedAt !== offer.createdAt && (
                        <span> • Updated {new Date(offer.updatedAt).toLocaleDateString()}</span>
                      )}
                    </div>

                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => onEdit(offer)}
                        className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => onDelete(offer.id)}
                        className="text-red-600 hover:text-red-800 text-sm font-medium"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
