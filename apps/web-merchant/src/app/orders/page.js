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
exports.default = OrdersPage;
const react_1 = __importStar(require("react"));
const navigation_1 = require("next/navigation");
function OrdersPage() {
    const router = (0, navigation_1.useRouter)();
    const [orders, setOrders] = (0, react_1.useState)([]);
    const [loading, setLoading] = (0, react_1.useState)(true);
    const [selectedStatus, setSelectedStatus] = (0, react_1.useState)('all');
    const [selectedOrder, setSelectedOrder] = (0, react_1.useState)(null);
    (0, react_1.useEffect)(() => {
        fetchOrders();
    }, [selectedStatus]);
    const fetchOrders = async () => {
        try {
            setLoading(true);
            // Mock data - in real app, this would fetch from API
            const mockOrders = [
                {
                    id: 'order_1',
                    userId: 'user_1',
                    merchantId: 'merchant_1',
                    status: 'PAID',
                    fulfillment: {
                        mode: 'delivery',
                        address: {
                            street: '123 Main St',
                            city: 'Tripoli',
                            country: 'Libya',
                        },
                    },
                    items: [
                        {
                            offerId: 'offer_1',
                            qty: 2,
                            price: 15.99,
                            total: 31.98,
                            offer: {
                                title: 'Margherita Pizza',
                                imageUrls: ['https://picsum.photos/800/600?random=1'],
                            },
                        },
                    ],
                    subtotal: 31.98,
                    tax: 3.20,
                    total: 35.18,
                    currency: 'LYD',
                    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
                    updatedAt: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(),
                    paidAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
                    user: {
                        phoneE164: '+218912345678',
                    },
                },
                {
                    id: 'order_2',
                    userId: 'user_2',
                    merchantId: 'merchant_1',
                    status: 'PREPARING',
                    fulfillment: {
                        mode: 'pickup',
                        storeId: 'store_1',
                    },
                    items: [
                        {
                            offerId: 'offer_2',
                            qty: 1,
                            price: 8.99,
                            total: 8.99,
                            offer: {
                                title: 'Caesar Salad',
                                imageUrls: ['https://picsum.photos/800/600?random=2'],
                            },
                        },
                    ],
                    subtotal: 8.99,
                    tax: 0.90,
                    total: 9.89,
                    currency: 'LYD',
                    createdAt: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
                    updatedAt: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
                    paidAt: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
                    user: {
                        phoneE164: '+218912345679',
                    },
                },
            ];
            const filteredOrders = selectedStatus === 'all'
                ? mockOrders
                : mockOrders.filter(order => order.status === selectedStatus);
            setOrders(filteredOrders);
        }
        catch (error) {
            console.error('Failed to fetch orders:', error);
        }
        finally {
            setLoading(false);
        }
    };
    const getStatusColor = (status) => {
        switch (status) {
            case 'PENDING': return 'bg-yellow-100 text-yellow-800';
            case 'PAID': return 'bg-blue-100 text-blue-800';
            case 'PREPARING': return 'bg-orange-100 text-orange-800';
            case 'OUT_FOR_DELIVERY': return 'bg-purple-100 text-purple-800';
            case 'DELIVERED': return 'bg-green-100 text-green-800';
            case 'CANCELLED': return 'bg-red-100 text-red-800';
            case 'REFUNDED': return 'bg-gray-100 text-gray-800';
            default: return 'bg-gray-100 text-gray-800';
        }
    };
    const getStatusText = (status) => {
        switch (status) {
            case 'PENDING': return 'Pending Payment';
            case 'PAID': return 'Paid';
            case 'PREPARING': return 'Preparing';
            case 'OUT_FOR_DELIVERY': return 'Out for Delivery';
            case 'DELIVERED': return 'Delivered';
            case 'CANCELLED': return 'Cancelled';
            case 'REFUNDED': return 'Refunded';
            default: return status;
        }
    };
    const handleOrderClick = (order) => {
        setSelectedOrder(order);
    };
    const handleUpdateStatus = async (orderId, newStatus) => {
        try {
            // In real app, this would call the API
            setOrders(orders.map(order => order.id === orderId
                ? { ...order, status: newStatus, updatedAt: new Date().toISOString() }
                : order));
            if (selectedOrder?.id === orderId) {
                setSelectedOrder({
                    ...selectedOrder,
                    status: newStatus,
                    updatedAt: new Date().toISOString(),
                });
            }
        }
        catch (error) {
            console.error('Failed to update order status:', error);
        }
    };
    if (loading) {
        return (<div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading orders...</p>
        </div>
      </div>);
    }
    return (<div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Orders</h1>
          <p className="mt-2 text-gray-600">Manage your orders and track fulfillment</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Orders List */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200">
              <div className="px-6 py-4 border-b border-gray-200">
                <div className="flex justify-between items-center">
                  <h2 className="text-xl font-semibold text-gray-900">All Orders</h2>
                  <div className="flex space-x-2">
                    <select value={selectedStatus} onChange={(e) => setSelectedStatus(e.target.value)} className="px-3 py-1 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                      <option value="all">All Status</option>
                      <option value="PENDING">Pending</option>
                      <option value="PAID">Paid</option>
                      <option value="PREPARING">Preparing</option>
                      <option value="OUT_FOR_DELIVERY">Out for Delivery</option>
                      <option value="DELIVERED">Delivered</option>
                      <option value="CANCELLED">Cancelled</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="divide-y divide-gray-200">
                {orders.length === 0 ? (<div className="p-12 text-center">
                    <div className="mx-auto h-12 w-12 text-gray-400">
                      <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/>
                      </svg>
                    </div>
                    <h3 className="mt-4 text-lg font-medium text-gray-900">No orders yet</h3>
                    <p className="mt-2 text-gray-500">Orders will appear here when customers place them.</p>
                  </div>) : (orders.map((order) => (<div key={order.id} className="p-6 hover:bg-gray-50 cursor-pointer" onClick={() => handleOrderClick(order)}>
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center space-x-3">
                            <h3 className="text-lg font-medium text-gray-900">
                              Order #{order.id.slice(-8)}
                            </h3>
                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(order.status)}`}>
                              {getStatusText(order.status)}
                            </span>
                          </div>
                          
                          <div className="mt-2 flex items-center space-x-4 text-sm text-gray-500">
                            <span>Customer: {order.user?.phoneE164}</span>
                            <span>•</span>
                            <span>{order.items.length} item{order.items.length !== 1 ? 's' : ''}</span>
                            <span>•</span>
                            <span>{order.total.toFixed(2)} {order.currency}</span>
                          </div>
                          
                          <div className="mt-2 text-xs text-gray-500">
                            Ordered {new Date(order.createdAt).toLocaleDateString()} at {new Date(order.createdAt).toLocaleTimeString()}
                          </div>
                        </div>
                        
                        <div className="ml-4 flex-shrink-0">
                          <svg className="h-5 w-5 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd"/>
                          </svg>
                        </div>
                      </div>
                    </div>)))}
              </div>
            </div>
          </div>

          {/* Order Details */}
          <div className="lg:col-span-1">
            {selectedOrder ? (<div className="bg-white rounded-lg shadow-sm border border-gray-200">
                <div className="px-6 py-4 border-b border-gray-200">
                  <h3 className="text-lg font-semibold text-gray-900">Order Details</h3>
                </div>
                
                <div className="p-6 space-y-6">
                  <div>
                    <h4 className="text-sm font-medium text-gray-900 mb-2">Status</h4>
                    <div className="flex items-center space-x-2">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(selectedOrder.status)}`}>
                        {getStatusText(selectedOrder.status)}
                      </span>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-sm font-medium text-gray-900 mb-2">Customer</h4>
                    <p className="text-sm text-gray-600">{selectedOrder.user?.phoneE164}</p>
                  </div>

                  <div>
                    <h4 className="text-sm font-medium text-gray-900 mb-2">Items</h4>
                    <div className="space-y-2">
                      {selectedOrder.items.map((item, index) => (<div key={index} className="flex justify-between text-sm">
                          <span className="text-gray-600">
                            {item.offer?.title || 'Item'} × {item.qty}
                          </span>
                          <span className="font-medium">{item.total.toFixed(2)} {selectedOrder.currency}</span>
                        </div>))}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-sm font-medium text-gray-900 mb-2">Total</h4>
                    <div className="space-y-1 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Subtotal</span>
                        <span>{selectedOrder.subtotal.toFixed(2)} {selectedOrder.currency}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Tax</span>
                        <span>{selectedOrder.tax.toFixed(2)} {selectedOrder.currency}</span>
                      </div>
                      <div className="flex justify-between font-medium text-base border-t pt-1">
                        <span>Total</span>
                        <span>{selectedOrder.total.toFixed(2)} {selectedOrder.currency}</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-sm font-medium text-gray-900 mb-2">Fulfillment</h4>
                    <p className="text-sm text-gray-600">
                      Mode: {selectedOrder.fulfillment.mode === 'delivery' ? 'Delivery' :
                selectedOrder.fulfillment.mode === 'pickup' ? 'Pickup' : 'In-Store'}
                    </p>
                    {selectedOrder.fulfillment.address && (<p className="text-sm text-gray-600 mt-1">
                        {selectedOrder.fulfillment.address.street}, {selectedOrder.fulfillment.address.city}
                      </p>)}
                  </div>

                  {selectedOrder.status === 'PAID' && (<div className="space-y-2">
                      <button onClick={() => handleUpdateStatus(selectedOrder.id, 'PREPARING')} className="w-full bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500">
                        Start Preparing
                      </button>
                    </div>)}

                  {selectedOrder.status === 'PREPARING' && (<div className="space-y-2">
                      <button onClick={() => handleUpdateStatus(selectedOrder.id, 'OUT_FOR_DELIVERY')} className="w-full bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500">
                        Mark Ready for Delivery
                      </button>
                    </div>)}

                  {selectedOrder.status === 'OUT_FOR_DELIVERY' && (<div className="space-y-2">
                      <button onClick={() => handleUpdateStatus(selectedOrder.id, 'DELIVERED')} className="w-full bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500">
                        Mark as Delivered
                      </button>
                    </div>)}
                </div>
              </div>) : (<div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 text-center">
                <div className="mx-auto h-12 w-12 text-gray-400">
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/>
                  </svg>
                </div>
                <h3 className="mt-4 text-lg font-medium text-gray-900">Select an order</h3>
                <p className="mt-2 text-gray-500">Click on an order to view details and manage status.</p>
              </div>)}
          </div>
        </div>
      </div>
    </div>);
}
//# sourceMappingURL=page.js.map