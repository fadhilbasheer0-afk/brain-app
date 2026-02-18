"use client";

import { useState, useEffect } from 'react';
import { Wifi, WifiOff, RefreshCw } from 'lucide-react';

export function NetworkStatus() {
  const [isOnline, setIsOnline] = useState(true);
  const [isRetrying, setIsRetrying] = useState(false);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    // Check initial status
    setIsOnline(navigator.onLine);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const handleRetry = async () => {
    setIsRetrying(true);
    // Wait a moment and check again
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsOnline(navigator.onLine);
    setIsRetrying(false);
  };

  if (isOnline) return null;

  return (
    <div className="fixed top-0 left-0 right-0 bg-red-500 text-white p-4 z-50 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <WifiOff size={20} />
        <span className="font-medium">No Internet Connection</span>
      </div>
      <button
        onClick={handleRetry}
        disabled={isRetrying}
        className="flex items-center gap-2 bg-white text-red-500 px-3 py-1 rounded-md text-sm font-medium hover:bg-red-50 disabled:opacity-50"
      >
        <RefreshCw size={16} className={isRetrying ? 'animate-spin' : ''} />
        {isRetrying ? 'Retrying...' : 'Retry'}
      </button>
    </div>
  );
}
