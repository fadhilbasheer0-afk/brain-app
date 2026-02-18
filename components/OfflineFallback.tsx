"use client";

import { useState, useEffect } from 'react';
import { WifiOff, AlertCircle, RefreshCw, Smartphone } from 'lucide-react';

export default function OfflineFallback() {
  const [isRetrying, setIsRetrying] = useState(false);
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    // Auto-retry every 10 seconds
    const interval = setInterval(() => {
      if (retryCount < 5) {
        handleRetry();
      }
    }, 10000);

    return () => clearInterval(interval);
  }, [retryCount]);

  const handleRetry = async () => {
    setIsRetrying(true);
    setRetryCount(prev => prev + 1);
    
    try {
      // Try to connect to the server
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 5000);
      
      const response = await fetch('http://192.168.20.5:3000/api/health', {
        method: 'GET',
        signal: controller.signal
      });
      
      clearTimeout(timeoutId);
      
      if (response.ok) {
        // If successful, reload the page
        window.location.reload();
      }
    } catch (error) {
      console.log('Server still unavailable');
    }
    
    setIsRetrying(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full text-center">
        <div className="mb-6">
          <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <WifiOff size={40} className="text-red-500" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            Connection Error
          </h1>
          <p className="text-gray-600">
            Unable to connect to the BRAIN server. Please check your internet connection.
          </p>
        </div>

        <div className="space-y-4">
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <div className="flex items-start gap-3">
              <AlertCircle size={20} className="text-yellow-600 mt-0.5" />
              <div className="text-left">
                <p className="text-sm font-medium text-yellow-800">
                  Make sure:
                </p>
                <ul className="text-sm text-yellow-700 mt-1 space-y-1">
                  <li>• You're connected to the same WiFi network</li>
                  <li>• The server is running on your computer</li>
                  <li>• Your computer's firewall allows connections</li>
                </ul>
              </div>
            </div>
          </div>

          <button
            onClick={handleRetry}
            disabled={isRetrying}
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            <RefreshCw size={18} className={isRetrying ? 'animate-spin' : ''} />
            {isRetrying ? 'Connecting...' : 'Retry Connection'}
          </button>

          {retryCount > 0 && (
            <p className="text-sm text-gray-500">
              Retry attempts: {retryCount}/5
            </p>
          )}

          <div className="pt-4 border-t border-gray-200">
            <div className="flex items-center justify-center gap-2 text-sm text-gray-500">
              <Smartphone size={16} />
              <span>BRAIN Mobile App v1.0</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
