'use client';

import React from 'react';
import { Offer } from '../page';

interface MerchantDashboardProps {
  offers: Offer[];
}

export const MerchantDashboard: React.FC<MerchantDashboardProps> = ({ offers }) => {
  const stats = {
    totalOffers: offers.length,
    activeOffers: offers.filter(offer => offer.status === 'approved').length,
    pendingOffers: offers.filter(offer => offer.status === 'pending').length,
    draftOffers: offers.filter(offer => offer.status === 'draft').length,
    totalProducts: offers.filter(offer => offer.type === 'product').length,
    totalServices: offers.filter(offer => offer.type === 'service').length,
  };

  const recentOffers = offers
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 3);

  const StatCard = ({ title, value, icon, color }: {
    title: string;
    value: number;
    icon: string;
    color: string;
  }) => (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
      <div className="flex items-center">
        <div className={`p-2 rounded-lg ${color}`}>
          <span className="text-lg">{icon}</span>
        </div>
        <div className="ml-3">
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <p className="text-2xl font-semibold text-gray-900">{value}</p>
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-4">
        <StatCard
          title="Total Offers"
          value={stats.totalOffers}
          icon="📊"
          color="bg-blue-100"
        />
        <StatCard
          title="Active Offers"
          value={stats.activeOffers}
          icon="✅"
          color="bg-green-100"
        />
        <StatCard
          title="Pending Review"
          value={stats.pendingOffers}
          icon="⏳"
          color="bg-yellow-100"
        />
        <StatCard
          title="Draft Offers"
          value={stats.draftOffers}
          icon="📝"
          color="bg-gray-100"
        />
      </div>

      {/* Type Breakdown */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Offer Types</h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <span className="text-lg mr-2">📦</span>
              <span className="text-sm font-medium text-gray-700">Products</span>
            </div>
            <span className="text-sm font-semibold text-gray-900">{stats.totalProducts}</span>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <span className="text-lg mr-2">🔧</span>
              <span className="text-sm font-medium text-gray-700">Services</span>
            </div>
            <span className="text-sm font-semibold text-gray-900">{stats.totalServices}</span>
          </div>
        </div>
      </div>

      {/* Recent Offers */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Recent Offers</h3>
        {recentOffers.length === 0 ? (
          <p className="text-sm text-gray-500">No offers yet</p>
        ) : (
          <div className="space-y-3">
            {recentOffers.map((offer) => (
              <div key={offer.id} className="flex items-center space-x-3">
                <div className="flex-shrink-0">
                  {offer.images.length > 0 ? (
                    <img
                      src={offer.images[0]}
                      alt={offer.title}
                      className="w-8 h-8 object-cover rounded"
                    />
                  ) : (
                    <div className="w-8 h-8 bg-gray-200 rounded flex items-center justify-center">
                      <span className="text-sm">{offer.type === 'product' ? '📦' : '🔧'}</span>
                    </div>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate">
                    {offer.title}
                  </p>
                  <p className="text-xs text-gray-500">
                    {new Date(offer.createdAt).toLocaleDateString()}
                  </p>
                </div>
                <div className="flex-shrink-0">
                  <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                    offer.status === 'approved' ? 'bg-green-100 text-green-800' :
                    offer.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                    offer.status === 'draft' ? 'bg-gray-100 text-gray-800' :
                    'bg-red-100 text-red-800'
                  }`}>
                    {offer.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Quick Actions</h3>
        <div className="space-y-2">
          <button className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-md">
            📊 View Analytics
          </button>
          <button className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-md">
            📧 Manage Notifications
          </button>
          <button className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-md">
            ⚙️ Account Settings
          </button>
        </div>
      </div>
    </div>
  );
};
