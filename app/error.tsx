'use client';

import { useEffect, useRef } from 'react';
import { Button } from '@/components/ui/Button';
import { RefreshCcw, Home } from 'lucide-react';
import Link from 'next/link';

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error(error);
  }, [error]);

  return (
    <div className="h-screen w-full flex flex-col items-center justify-center relative z-20 px-6 text-center bg-background">
      
      {/* Fallback broken DNA animation (CSS only to ensure it runs even on catastrophic TS/Three errors) */}
      <div className="relative mb-12 flex items-center justify-center h-48 w-full max-w-sm">
         <div className="w-1 absolute left-1/3 top-0 bottom-0 bg-gradient-to-b from-transparent via-red-500 to-transparent animate-pulse" />
         <div className="w-1 absolute right-1/3 top-0 bottom-0 bg-gradient-to-b from-transparent via-red-500 to-transparent animate-pulse delay-500" />
         
         {[0, 1, 2, 3, 4].map(i => (
           <div 
             key={i} 
             className="w-1/3 h-1 bg-red-500/50 absolute" 
             style={{ 
               top: `${20 * i + 10}%`,
               transform: `rotate(${i % 2 === 0 ? '-15deg' : '15deg'}) translateX(${i % 2 === 0 ? '-10px' : '10px'})`,
               opacity: 0.5
             }} 
           />
         ))}
      </div>

      <h1 className="text-4xl md:text-5xl font-bold font-heading mb-4 text-foreground">
        Sequence <span className="text-red-500">Interrupted</span>
      </h1>
      <p className="text-lg text-slate-500 mb-10 max-w-md">
        We encountered an unexpected anomaly while processing your request. Our systems have been notified.
      </p>

      <div className="flex gap-4">
        <Button onClick={() => reset()} className="bg-red-500 hover:bg-red-600 shadow-red-500/20 border-0">
          <RefreshCcw size={18} className="mr-2" /> Retry Connection
        </Button>
        <Link href="/">
          <Button variant="outline" className="border-white/20">
            <Home size={18} className="mr-2" /> Return to Base
          </Button>
        </Link>
      </div>
      
      {process.env.NODE_ENV === 'development' && (
        <div className="mt-12 p-4 bg-red-500/10 border border-red-500/20 rounded-xl max-w-2xl text-left overflow-auto">
          <p className="text-red-400 font-mono text-xs">{error.message}</p>
        </div>
      )}
    </div>
  );
}
