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
exports.default = RedemptionsPage;
const react_1 = __importStar(require("react"));
function RedemptionsPage() {
    const [redemptions, setRedemptions] = (0, react_1.useState)([]);
    const [loading, setLoading] = (0, react_1.useState)(true);
    const [scanning, setScanning] = (0, react_1.useState)(false);
    const [manualCode, setManualCode] = (0, react_1.useState)('');
    const [selectedRedemption, setSelectedRedemption] = (0, react_1.useState)(null);
    const [showScanner, setShowScanner] = (0, react_1.useState)(false);
    const videoRef = (0, react_1.useRef)(null);
    const canvasRef = (0, react_1.useRef)(null);
    const streamRef = (0, react_1.useRef)(null);
    (0, react_1.useEffect)(() => {
        fetchRedemptions();
    }, []);
    const fetchRedemptions = async () => {
        try {
            setLoading(true);
            // Mock data - in real app, this would fetch from API
            const mockRedemptions = [
                {
                    id: 'redemption_1',
                    offerId: 'offer_1',
                    userId: 'user_1',
                    storeId: 'store_1',
                    tokenId: 'token_123',
                    qrData: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==',
                    code: '123456',
                    status: 'ISSUED',
                    ttlExpiresAt: new Date(Date.now() + 5 * 60 * 1000).toISOString(),
                    issuedAt: new Date(Date.now() - 2 * 60 * 1000).toISOString(),
                    deviceHash: 'device_hash_1',
                    offer: {
                        title: 'Free Coffee',
                        description: 'Get a free coffee with any purchase',
                        imageUrls: ['https://picsum.photos/800/600?random=3'],
                    },
                    user: {
                        phoneE164: '+218912345678',
                        name: 'Ahmed Ali',
                    },
                },
                {
                    id: 'redemption_2',
                    offerId: 'offer_2',
                    userId: 'user_2',
                    storeId: 'store_1',
                    tokenId: 'token_456',
                    qrData: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==',
                    code: '789012',
                    status: 'USED',
                    ttlExpiresAt: new Date(Date.now() - 1 * 60 * 1000).toISOString(),
                    issuedAt: new Date(Date.now() - 10 * 60 * 1000).toISOString(),
                    scannedAt: new Date(Date.now() - 5 * 60 * 1000).toISOString(),
                    usedAt: new Date(Date.now() - 3 * 60 * 1000).toISOString(),
                    deviceHash: 'device_hash_2',
                    offer: {
                        title: '20% Off Pizza',
                        description: 'Get 20% off any pizza order',
                        imageUrls: ['https://picsum.photos/800/600?random=4'],
                    },
                    user: {
                        phoneE164: '+218912345679',
                        name: 'Fatima Hassan',
                    },
                },
            ];
            setRedemptions(mockRedemptions);
        }
        catch (error) {
            console.error('Failed to fetch redemptions:', error);
        }
        finally {
            setLoading(false);
        }
    };
    const getStatusColor = (status) => {
        switch (status) {
            case 'ISSUED': return 'bg-blue-100 text-blue-800';
            case 'USED': return 'bg-green-100 text-green-800';
            case 'REVOKED': return 'bg-red-100 text-red-800';
            default: return 'bg-gray-100 text-gray-800';
        }
    };
    const getStatusText = (status) => {
        switch (status) {
            case 'ISSUED': return 'Active';
            case 'USED': return 'Used';
            case 'REVOKED': return 'Revoked';
            default: return status;
        }
    };
    const startScanner = async () => {
        try {
            setShowScanner(true);
            setScanning(true);
            const stream = await navigator.mediaDevices.getUserMedia({
                video: { facingMode: 'environment' }
            });
            if (videoRef.current) {
                videoRef.current.srcObject = stream;
                streamRef.current = stream;
            }
        }
        catch (error) {
            console.error('Error accessing camera:', error);
            setScanning(false);
            setShowScanner(false);
        }
    };
    const stopScanner = () => {
        if (streamRef.current) {
            streamRef.current.getTracks().forEach(track => track.stop());
            streamRef.current = null;
        }
        setScanning(false);
        setShowScanner(false);
    };
    const handleScan = (result) => {
        // In real app, this would process the QR code result
        console.log('QR Code scanned:', result);
        stopScanner();
        // Find redemption by tokenId or code
        const redemption = redemptions.find(r => r.tokenId === result || r.code === result);
        if (redemption) {
            setSelectedRedemption(redemption);
        }
        else {
            alert('Redemption not found');
        }
    };
    const handleManualCodeSubmit = () => {
        if (!manualCode.trim())
            return;
        const redemption = redemptions.find(r => r.code === manualCode.trim());
        if (redemption) {
            setSelectedRedemption(redemption);
            setManualCode('');
        }
        else {
            alert('Redemption not found');
        }
    };
    const handleConfirmRedemption = async (redemptionId) => {
        try {
            // In real app, this would call the API
            setRedemptions(redemptions.map(r => r.id === redemptionId
                ? { ...r, status: 'USED', usedAt: new Date().toISOString() }
                : r));
            if (selectedRedemption?.id === redemptionId) {
                setSelectedRedemption({
                    ...selectedRedemption,
                    status: 'USED',
                    usedAt: new Date().toISOString(),
                });
            }
            alert('Redemption confirmed successfully!');
        }
        catch (error) {
            console.error('Failed to confirm redemption:', error);
            alert('Failed to confirm redemption');
        }
    };
    if (loading) {
        return (<div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading redemptions...</p>
        </div>
      </div>);
    }
    return (<div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Redemptions</h1>
          <p className="mt-2 text-gray-600">Scan QR codes or enter manual codes to process redemptions</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Scanner Section */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Scan Redemption</h2>
              
              {!showScanner ? (<div className="text-center py-12">
                  <div className="mx-auto h-16 w-16 text-gray-400 mb-4">
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z"/>
                    </svg>
                  </div>
                  <h3 className="text-lg font-medium text-gray-900 mb-2">Ready to scan</h3>
                  <p className="text-gray-500 mb-6">Click the button below to start scanning QR codes</p>
                  <button onClick={startScanner} className="bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500">
                    Start Scanner
                  </button>
                </div>) : (<div className="space-y-4">
                  <div className="relative">
                    <video ref={videoRef} autoPlay playsInline className="w-full h-64 bg-gray-900 rounded-lg"/>
                    <canvas ref={canvasRef} className="hidden"/>
                    {scanning && (<div className="absolute inset-0 flex items-center justify-center">
                        <div className="bg-black bg-opacity-50 text-white px-4 py-2 rounded">
                          Scanning...
                        </div>
                      </div>)}
                  </div>
                  
                  <div className="flex space-x-3">
                    <button onClick={stopScanner} className="flex-1 bg-gray-600 text-white px-4 py-2 rounded-md hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-500">
                      Stop Scanner
                    </button>
                  </div>
                </div>)}

              {/* Manual Code Entry */}
              <div className="mt-8 pt-6 border-t border-gray-200">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Or enter code manually</h3>
                <div className="flex space-x-3">
                  <input type="text" value={manualCode} onChange={(e) => setManualCode(e.target.value)} placeholder="Enter 6-digit code" className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" maxLength={6}/>
                  <button onClick={handleManualCodeSubmit} disabled={!manualCode.trim()} className="bg-green-600 text-white px-6 py-2 rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 disabled:opacity-50 disabled:cursor-not-allowed">
                    Submit
                  </button>
                </div>
              </div>
            </div>

            {/* Recent Redemptions */}
            <div className="mt-8 bg-white rounded-lg shadow-sm border border-gray-200">
              <div className="px-6 py-4 border-b border-gray-200">
                <h2 className="text-xl font-semibold text-gray-900">Recent Redemptions</h2>
              </div>
              
              <div className="divide-y divide-gray-200">
                {redemptions.length === 0 ? (<div className="p-12 text-center">
                    <div className="mx-auto h-12 w-12 text-gray-400">
                      <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/>
                      </svg>
                    </div>
                    <h3 className="mt-4 text-lg font-medium text-gray-900">No redemptions yet</h3>
                    <p className="mt-2 text-gray-500">Redemptions will appear here when customers redeem offers.</p>
                  </div>) : (redemptions.map((redemption) => (<div key={redemption.id} className="p-6 hover:bg-gray-50 cursor-pointer" onClick={() => setSelectedRedemption(redemption)}>
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center space-x-3">
                            <h3 className="text-lg font-medium text-gray-900">
                              {redemption.offer?.title || 'Offer'}
                            </h3>
                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(redemption.status)}`}>
                              {getStatusText(redemption.status)}
                            </span>
                          </div>
                          
                          <div className="mt-2 flex items-center space-x-4 text-sm text-gray-500">
                            <span>Customer: {redemption.user?.phoneE164}</span>
                            <span>•</span>
                            <span>Code: {redemption.code}</span>
                          </div>
                          
                          <div className="mt-2 text-xs text-gray-500">
                            Issued {new Date(redemption.issuedAt).toLocaleDateString()} at {new Date(redemption.issuedAt).toLocaleTimeString()}
                            {redemption.usedAt && (<span> • Used {new Date(redemption.usedAt).toLocaleDateString()} at {new Date(redemption.usedAt).toLocaleTimeString()}</span>)}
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

          {/* Redemption Details */}
          <div className="lg:col-span-1">
            {selectedRedemption ? (<div className="bg-white rounded-lg shadow-sm border border-gray-200">
                <div className="px-6 py-4 border-b border-gray-200">
                  <h3 className="text-lg font-semibold text-gray-900">Redemption Details</h3>
                </div>
                
                <div className="p-6 space-y-6">
                  <div>
                    <h4 className="text-sm font-medium text-gray-900 mb-2">Status</h4>
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(selectedRedemption.status)}`}>
                      {getStatusText(selectedRedemption.status)}
                    </span>
                  </div>

                  <div>
                    <h4 className="text-sm font-medium text-gray-900 mb-2">Offer</h4>
                    <p className="text-sm text-gray-600">{selectedRedemption.offer?.title}</p>
                    <p className="text-xs text-gray-500 mt-1">{selectedRedemption.offer?.description}</p>
                  </div>

                  <div>
                    <h4 className="text-sm font-medium text-gray-900 mb-2">Customer</h4>
                    <p className="text-sm text-gray-600">{selectedRedemption.user?.name}</p>
                    <p className="text-sm text-gray-600">{selectedRedemption.user?.phoneE164}</p>
                  </div>

                  <div>
                    <h4 className="text-sm font-medium text-gray-900 mb-2">Redemption Code</h4>
                    <p className="text-sm text-gray-600 font-mono">{selectedRedemption.code}</p>
                  </div>

                  <div>
                    <h4 className="text-sm font-medium text-gray-900 mb-2">Timeline</h4>
                    <div className="space-y-2 text-sm">
                      <div>
                        <span className="text-gray-600">Issued:</span>
                        <span className="ml-2 text-gray-900">
                          {new Date(selectedRedemption.issuedAt).toLocaleString()}
                        </span>
                      </div>
                      {selectedRedemption.scannedAt && (<div>
                          <span className="text-gray-600">Scanned:</span>
                          <span className="ml-2 text-gray-900">
                            {new Date(selectedRedemption.scannedAt).toLocaleString()}
                          </span>
                        </div>)}
                      {selectedRedemption.usedAt && (<div>
                          <span className="text-gray-600">Used:</span>
                          <span className="ml-2 text-gray-900">
                            {new Date(selectedRedemption.usedAt).toLocaleString()}
                          </span>
                        </div>)}
                    </div>
                  </div>

                  {selectedRedemption.status === 'ISSUED' && (<div className="space-y-2">
                      <button onClick={() => handleConfirmRedemption(selectedRedemption.id)} className="w-full bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500">
                        Confirm Redemption
                      </button>
                    </div>)}
                </div>
              </div>) : (<div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 text-center">
                <div className="mx-auto h-12 w-12 text-gray-400">
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/>
                  </svg>
                </div>
                <h3 className="mt-4 text-lg font-medium text-gray-900">Select a redemption</h3>
                <p className="mt-2 text-gray-500">Scan a QR code or click on a redemption to view details.</p>
              </div>)}
          </div>
        </div>
      </div>
    </div>);
}
//# sourceMappingURL=page.js.map