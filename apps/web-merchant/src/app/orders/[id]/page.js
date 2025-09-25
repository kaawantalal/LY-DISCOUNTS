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
exports.default = OrderDetailPage;
const react_1 = __importStar(require("react"));
const navigation_1 = require("next/navigation");
function OrderDetailPage() {
    const params = (0, navigation_1.useParams)();
    const router = (0, navigation_1.useRouter)();
    const orderId = params.id;
    const [order, setOrder] = (0, react_1.useState)(null);
    const [loading, setLoading] = (0, react_1.useState)(true);
    const [updating, setUpdating] = (0, react_1.useState)(false);
    (0, react_1.useEffect)(() => {
        if (orderId) {
            fetchOrder();
        }
    }, [orderId]);
    const fetchOrder = async () => {
        try {
            setLoading(true);
            // Mock data - in real app, this would fetch from API
            const mockOrder = {
                id: orderId,
                userId: 'user_1',
                merchantId: 'merchant_1',
                status: 'PAID',
                fulfillment: {
                    mode: 'delivery',
                    address: {
                        street: '123 Main St',
                        city: 'Tripoli',
                        country: 'Libya',
                        zip: '12345',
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
                            description: 'Classic pizza with tomato sauce, mozzarella, and fresh basil',
                            imageUrls: ['https://picsum.photos/800/600?random=1'],
                        },
                    },
                    {
                        offerId: 'offer_2',
                        qty: 1,
                        price: 8.99,
                        total: 8.99,
                        offer: {
                            title: 'Caesar Salad',
                            description: 'Fresh romaine lettuce with caesar dressing and croutons',
                            imageUrls: ['https://picsum.photos/800/600?random=2'],
                        },
                    },
                ],
                subtotal: 40.97,
                tax: 4.10,
                total: 45.07,
                currency: 'LYD',
                createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
                updatedAt: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(),
                paidAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
                user: {
                    phoneE164: '+218912345678',
                    name: 'Ahmed Ali',
                },
                payments: [
                    {
                        id: 'payment_1',
                        provider: 'STRIPE',
                        status: 'COMPLETED',
                        amount: 45.07,
                        currency: 'LYD',
                        completedAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
                    },
                ],
                fulfillments: [
                    {
                        id: 'fulfillment_1',
                        provider: 'PRESTO',
                        status: 'PENDING',
                        trackingId: 'PRESTO-ABC123',
                        eta: new Date(Date.now() + 1 * 60 * 60 * 1000).toISOString(),
                    },
                ],
            };
            setOrder(mockOrder);
        }
        catch (error) {
            console.error('Failed to fetch order:', error);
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
    const handleUpdateStatus = async (newStatus) => {
        if (!order)
            return;
        try {
            setUpdating(true);
            // In real app, this would call the API
            setOrder({
                ...order,
                status: newStatus,
                updatedAt: new Date().toISOString(),
            });
        }
        catch (error) {
            console.error('Failed to update order status:', error);
        }
        finally {
            setUpdating(false);
        }
    };
    if (loading) {
        return (<div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading order details...</p>
        </div>
      </div>);
    }
    if (!order) {
        return (<div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900">Order not found</h1>
          <p className="mt-2 text-gray-600">The order you're looking for doesn't exist.</p>
          <button onClick={() => router.push('/orders')} className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700">
            Back to Orders
          </button>
        </div>
      </div>);
    }
    return (<div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <button onClick={() => router.push('/orders')} className="flex items-center text-gray-600 hover:text-gray-900 mb-4">
                <svg className="h-5 w-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd"/>
                </svg>
                Back to Orders
              </button>
              <h1 className="text-3xl font-bold text-gray-900">Order #{order.id.slice(-8)}</h1>
              <p className="mt-2 text-gray-600">Ordered on {new Date(order.createdAt).toLocaleDateString()}</p>
            </div>
            <div className="text-right">
              <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(order.status)}`}>
                {getStatusText(order.status)}
              </span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Customer Information */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Customer Information</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Name</label>
                  <p className="mt-1 text-sm text-gray-900">{order.user?.name || 'N/A'}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Phone</label>
                  <p className="mt-1 text-sm text-gray-900">{order.user?.phoneE164}</p>
                </div>
              </div>
            </div>

            {/* Order Items */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Order Items</h2>
              <div className="space-y-4">
                {order.items.map((item, index) => (<div key={index} className="flex items-center space-x-4 p-4 border border-gray-200 rounded-lg">
                    {item.offer?.imageUrls?.[0] && (<img src={item.offer.imageUrls[0]} alt={item.offer.title} className="h-16 w-16 object-cover rounded-lg"/>)}
                    <div className="flex-1">
                      <h3 className="text-sm font-medium text-gray-900">{item.offer?.title || 'Item'}</h3>
                      <p className="text-sm text-gray-500">{item.offer?.description}</p>
                      <p className="text-sm text-gray-600">Quantity: {item.qty}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900">
                        {item.total.toFixed(2)} {order.currency}
                      </p>
                      <p className="text-xs text-gray-500">
                        {item.price.toFixed(2)} {order.currency} each
                      </p>
                    </div>
                  </div>))}
              </div>
            </div>

            {/* Fulfillment Information */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Fulfillment</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Mode</label>
                  <p className="mt-1 text-sm text-gray-900 capitalize">
                    {order.fulfillment.mode === 'delivery' ? 'Delivery' :
            order.fulfillment.mode === 'pickup' ? 'Pickup' : 'In-Store'}
                  </p>
                </div>
                
                {order.fulfillment.address && (<div>
                    <label className="block text-sm font-medium text-gray-700">Delivery Address</label>
                    <p className="mt-1 text-sm text-gray-900">
                      {order.fulfillment.address.street}<br />
                      {order.fulfillment.address.city}, {order.fulfillment.address.country} {order.fulfillment.address.zip}
                    </p>
                  </div>)}

                {order.fulfillments && order.fulfillments.length > 0 && (<div>
                    <label className="block text-sm font-medium text-gray-700">Tracking</label>
                    <div className="mt-1 space-y-2">
                      <p className="text-sm text-gray-900">
                        Provider: {order.fulfillments[0].provider}
                      </p>
                      <p className="text-sm text-gray-900">
                        Status: {order.fulfillments[0].status}
                      </p>
                      {order.fulfillments[0].trackingId && (<p className="text-sm text-gray-900">
                          Tracking ID: {order.fulfillments[0].trackingId}
                        </p>)}
                      {order.fulfillments[0].eta && (<p className="text-sm text-gray-900">
                          ETA: {new Date(order.fulfillments[0].eta).toLocaleString()}
                        </p>)}
                    </div>
                  </div>)}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Order Summary */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Order Summary</h2>
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Subtotal</span>
                  <span className="text-gray-900">{order.subtotal.toFixed(2)} {order.currency}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Tax</span>
                  <span className="text-gray-900">{order.tax.toFixed(2)} {order.currency}</span>
                </div>
                <div className="border-t pt-3">
                  <div className="flex justify-between">
                    <span className="text-base font-medium text-gray-900">Total</span>
                    <span className="text-base font-medium text-gray-900">
                      {order.total.toFixed(2)} {order.currency}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Payment Information */}
            {order.payments && order.payments.length > 0 && (<div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">Payment</h2>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Provider</span>
                    <span className="text-gray-900">{order.payments[0].provider}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Status</span>
                    <span className="text-gray-900">{order.payments[0].status}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Amount</span>
                    <span className="text-gray-900">
                      {order.payments[0].amount.toFixed(2)} {order.payments[0].currency}
                    </span>
                  </div>
                  {order.payments[0].completedAt && (<div className="flex justify-between text-sm">
                      <span className="text-gray-600">Paid At</span>
                      <span className="text-gray-900">
                        {new Date(order.payments[0].completedAt).toLocaleString()}
                      </span>
                    </div>)}
                </div>
              </div>)}

            {/* Order Actions */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Actions</h2>
              <div className="space-y-3">
                {order.status === 'PAID' && (<button onClick={() => handleUpdateStatus('PREPARING')} disabled={updating} className="w-full bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50">
                    {updating ? 'Updating...' : 'Start Preparing'}
                  </button>)}

                {order.status === 'PREPARING' && (<button onClick={() => handleUpdateStatus('OUT_FOR_DELIVERY')} disabled={updating} className="w-full bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 disabled:opacity-50">
                    {updating ? 'Updating...' : 'Mark Ready for Delivery'}
                  </button>)}

                {order.status === 'OUT_FOR_DELIVERY' && (<button onClick={() => handleUpdateStatus('DELIVERED')} disabled={updating} className="w-full bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 disabled:opacity-50">
                    {updating ? 'Updating...' : 'Mark as Delivered'}
                  </button>)}

                {(order.status === 'PENDING' || order.status === 'PAID') && (<button onClick={() => handleUpdateStatus('CANCELLED')} disabled={updating} className="w-full bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 disabled:opacity-50">
                    {updating ? 'Updating...' : 'Cancel Order'}
                  </button>)}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>);
}
//# sourceMappingURL=page.js.map