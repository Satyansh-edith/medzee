'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Pill, ChevronDown, ChevronUp, ShoppingBag, Truck, Info, Star, ShieldCheck } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';

export interface Medicine {
  id: string;
  name: string;
  genericName: string;
  isBrand: boolean;
  brandPrice: number;
  genericPrice: number;
  savingsPercent: number;
  composition: string;
  rating: number;
  pharmacies: { name: string; inStock: boolean; price: number }[];
  deliveryDays: number;
}

interface ComparisonCardProps {
  medicine: Medicine;
  isExpanded?: boolean;
  onToggleExpand: () => void;
  onCompare: (id: string) => void;
  isComparing: boolean;
}

export const ComparisonCard: React.FC<ComparisonCardProps> = ({ 
  medicine, isExpanded = false, onToggleExpand, onCompare, isComparing 
}) => {
  return (
    <Card className={`transition-all duration-300 ${isExpanded ? 'col-span-1 md:col-span-2 lg:col-span-3 border-primary/50 shadow-2xl shadow-primary/20' : 'border-white/10 hover:border-white/40'}`}>
      <div className="flex flex-col md:flex-row gap-6 items-start">
        
        {/* Core Info - Always Visible */}
        <div className="flex-1 w-full">
           <div className="flex items-start justify-between">
             <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shrink-0 shadow-lg">
                  <Pill className="text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold font-heading text-foreground">{medicine.name}</h3>
                  <p className="text-slate-500 text-sm mb-2">{medicine.composition} • {medicine.isBrand ? 'Brand' : 'Generic'}</p>
                  <div className="flex items-center gap-1 text-sm font-medium text-amber-500">
                     <Star fill="currentColor" size={14} /> {medicine.rating}
                  </div>
                </div>
             </div>
             
             <button onClick={onToggleExpand} className="p-2 bg-white/5 hover:bg-white/10 rounded-full transition-colors text-slate-400 hover:text-foreground">
               {isExpanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
             </button>
           </div>
           
           <div className="mt-6 flex items-end gap-4">
             <div>
               <p className="text-xs text-slate-500 uppercase font-semibold tracking-wider mb-1">Generic Price</p>
               <div className="text-3xl font-bold text-primary">${medicine.genericPrice.toFixed(2)}</div>
             </div>
             {medicine.brandPrice > medicine.genericPrice && (
               <div className="mb-1">
                 <p className="text-xs text-slate-500 uppercase font-semibold tracking-wider mb-1">Brand Price</p>
                 <div className="text-lg text-slate-400 line-through decoration-red-500/50 decoration-2">${medicine.brandPrice.toFixed(2)}</div>
               </div>
             )}
             
             <div className="hidden sm:flex ml-auto items-center">
               <div className="bg-primary/20 text-primary border border-primary/30 px-3 py-1 rounded-full text-sm font-bold flex items-center animate-pulse">
                 Save {medicine.savingsPercent}%
               </div>
             </div>
           </div>
        </div>

        {/* Action Buttons - Always visible but layout might change if expanded */}
        <div className={`flex flex-col gap-3 w-full md:w-auto shrink-0 ${isExpanded ? 'md:mt-0 mt-4' : 'mt-4 md:mt-0'}`}>
           <Button 
             variant={isComparing ? "secondary" : "outline"} 
             className={isComparing ? "bg-secondary border-secondary" : "border-white/20"}
             onClick={() => onCompare(medicine.id)}
           >
             {isComparing ? "Added to Compare" : "Compare"}
           </Button>
           <Button variant="gradient" className="shadow-lg shadow-primary/20">
             Buy Now
           </Button>
        </div>
      </div>

      {/* Expanded Content View */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="pt-6 mt-6 border-t border-white/10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
               
               {/* Pharmacies */}
               <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                 <h4 className="flex items-center font-bold mb-4 text-sm uppercase tracking-wider text-slate-400">
                   <ShoppingBag size={16} className="mr-2" /> Pharmacy Availability
                 </h4>
                 <div className="space-y-3">
                   {medicine.pharmacies.map((pharm, i) => (
                     <div key={i} className="flex justify-between items-center text-sm">
                       <span className="font-medium">{pharm.name}</span>
                       <div className="flex items-center gap-3">
                         <span className={pharm.inStock ? "text-primary" : "text-red-500"}>
                           {pharm.inStock ? 'In Stock' : 'Out of Stock'}
                         </span>
                         <span className="font-bold text-foreground">
                           ${pharm.price.toFixed(2)}
                         </span>
                       </div>
                     </div>
                   ))}
                 </div>
               </div>

               {/* Logistics & Alternatives */}
               <div className="bg-white/5 rounded-xl p-4 border border-white/10 flex flex-col justify-between">
                 <div>
                   <h4 className="flex items-center font-bold mb-4 text-sm uppercase tracking-wider text-slate-400">
                     <Truck size={16} className="mr-2" /> Delivery
                   </h4>
                   <p className="text-sm text-slate-300">
                     Estimated delivery to your location in <strong className="text-foreground">{medicine.deliveryDays} days</strong> via Standard Shipping. Next-day available at checkout.
                   </p>
                 </div>
                 
                 <div className="mt-4 pt-4 border-t border-white/10">
                   <h4 className="flex items-center font-bold mb-2 text-sm uppercase tracking-wider text-slate-400">
                     <ShieldCheck size={16} className="mr-2" /> FDA Approved
                   </h4>
                   <p className="text-xs text-slate-400">Bioequivalent to brand name drug.</p>
                 </div>
               </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </Card>
  );
};
