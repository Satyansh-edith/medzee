'use client';

import { Activity } from 'lucide-react';
import { useEffect, useState } from 'react';

const facts = [
  "More than 50% of the human body is water.",
  "Your blood vessels could circle the globe 2.5 times.",
  "The human heart beats around 100,000 times a day.",
  "Your brain uses 20% of your body's oxygen and blood.",
];

export default function Loading() {
  const [factIndex, setFactIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setFactIndex(prev => (prev + 1) % facts.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="h-[80vh] w-full flex flex-col items-center justify-center relative z-10 text-center">
      <div className="relative mb-12">
        <Activity size={48} className="text-primary animate-pulse relative z-10" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 border-4 border-dashed border-primary/30 rounded-full animate-[spin_4s_linear_infinite]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 border-4 border-dotted border-secondary/20 rounded-full animate-[spin_8s_linear_infinite_reverse]" />
      </div>

      <h2 className="text-2xl font-bold font-heading mb-4 text-foreground">Parsing Medical Data...</h2>
      
      <div className="max-w-sm h-16">
        <p className="text-slate-500 italic flex animate-fade-in transition-opacity duration-300">
          "{facts[factIndex]}"
        </p>
      </div>
    </div>
  );
}
