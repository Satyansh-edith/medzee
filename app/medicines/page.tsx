'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Input } from '@/components/ui/Input';
import { ComparisonCard, type Medicine } from '@/components/medicines/ComparisonCard';
import { Search, SlidersHorizontal, ArrowLeftRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';

const MOCK_MEDS: Medicine[] = [
  {
    id: 'm1',
    name: 'Atorvastatin',
    genericName: 'Atorvastatin Calcium',
    isBrand: false,
    brandPrice: 245.50,
    genericPrice: 15.20,
    savingsPercent: 93,
    composition: '10mg Tablets (90 count)',
    rating: 4.8,
    deliveryDays: 2,
    pharmacies: [
      { name: 'CVS Pharmacy', inStock: true, price: 18.50 },
      { name: 'Walgreens', inStock: true, price: 16.00 },
      { name: 'Costco Rx', inStock: true, price: 14.80 }
    ]
  },
  {
    id: 'm2',
    name: 'Lipitor',
    genericName: 'Atorvastatin Calcium',
    isBrand: true,
    brandPrice: 245.50,
    genericPrice: 245.50,
    savingsPercent: 0,
    composition: '10mg Tablets (90 count)',
    rating: 4.6,
    deliveryDays: 1,
    pharmacies: [
      { name: 'CVS Pharmacy', inStock: true, price: 250.00 },
      { name: 'Walgreens', inStock: false, price: 245.50 }
    ]
  },
  {
    id: 'm3',
    name: 'Lisinopril',
    genericName: 'Lisinopril',
    isBrand: false,
    brandPrice: 65.00,
    genericPrice: 8.50,
    savingsPercent: 86,
    composition: '20mg Tablets',
    rating: 4.9,
    deliveryDays: 3,
    pharmacies: [
      { name: 'CVS Pharmacy', inStock: true, price: 10.00 },
      { name: 'Costco Rx', inStock: true, price: 7.50 }
    ]
  }
];

export default function MedicinesPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [showComparisonModal, setShowComparisonModal] = useState(false);

  const toggleCompare = (id: string) => {
    if (compareIds.includes(id)) {
      setCompareIds(compareIds.filter(cId => cId !== id));
    } else {
      if (compareIds.length < 3) {
        setCompareIds([...compareIds, id]);
      } else {
        alert("You can only compare up to 3 medications at a time.");
      }
    }
  };

  const comparingMeds = MOCK_MEDS.filter(m => compareIds.includes(m.id));

  return (
    <div className="container mx-auto px-6 md:px-12 py-12 relative z-10 min-h-screen">
      
      <div className="max-w-4xl mx-auto text-center mt-8 mb-16">
        <h1 className="text-4xl md:text-5xl font-bold font-heading mb-4">
          Compare & <span className="text-primary text-glow">Save</span>
        </h1>
        <p className="text-xl text-slate-500 max-w-2xl mx-auto">
          Search for your medications to uncover massive savings on FDA-approved generic alternatives.
        </p>

        <div className="mt-10 flex flex-col md:flex-row gap-4 max-w-3xl mx-auto">
          <Input 
            icon={<Search />} 
            placeholder="E.g., Lipitor, Adderall, Amoxicillin..."
            className="h-14 text-lg bg-glass dark:bg-black/20"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <Button variant="outline" className="h-14 px-6 rounded-xl border-white/20 shrink-0">
            <SlidersHorizontal className="mr-2" size={20} /> Filters
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-min pb-32">
         {MOCK_MEDS.map(med => (
           <ComparisonCard 
             key={med.id} 
             medicine={med} 
             isExpanded={expandedId === med.id}
             onToggleExpand={() => setExpandedId(expandedId === med.id ? null : med.id)}
             onCompare={toggleCompare}
             isComparing={compareIds.includes(med.id)}
           />
         ))}
      </div>

      {/* Bottom Sticky Comparison Tray */}
      <AnimatePresence>
        {compareIds.length > 0 && !showComparisonModal && (
          <motion.div 
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            className="fixed bottom-0 left-0 right-0 z-40 p-4"
          >
            <div className="container mx-auto max-w-5xl">
              <div className="glass-panel border-t border-white/20 rounded-t-3xl rounded-b-xl shadow-[0_-10px_40px_rgba(0,0,0,0.2)] p-4 flex flex-col md:flex-row items-center justify-between gap-4 bg-white/10 dark:bg-black/40 backdrop-blur-xl">
                
                <div className="flex items-center gap-4">
                  <div className="bg-primary/20 text-primary w-10 h-10 rounded-full flex items-center justify-center font-bold">
                    {compareIds.length}
                  </div>
                  <span className="font-semibold hidden sm:inline">Medicines selected for comparison</span>
                </div>

                <div className="flex flex-1 overflow-x-auto gap-3 px-4 min-w-0 custom-scrollbar">
                  {comparingMeds.map(med => (
                     <div key={med.id} className="px-4 py-2 bg-white/10 border border-white/10 rounded-lg whitespace-nowrap text-sm flex items-center gap-2">
                       {med.name} 
                       <button onClick={() => toggleCompare(med.id)} className="text-slate-400 hover:text-red-400">✕</button>
                     </div>
                  ))}
                </div>

                <div className="flex gap-3 shrink-0">
                  <Button variant="ghost" onClick={() => setCompareIds([])}>Clear All</Button>
                  <Button 
                    variant="gradient" 
                    className="shadow-lg shadow-primary/20"
                    onClick={() => setShowComparisonModal(true)}
                  >
                    Compare Models <ArrowLeftRight size={18} className="ml-2" />
                  </Button>
                </div>

              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Full Modal Comparison */}
      <AnimatePresence>
        {showComparisonModal && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-background/95 backdrop-blur-md p-4"
          >
             <div className="container max-w-6xl mx-auto h-[80vh] flex flex-col glass-panel rounded-3xl border border-white/20 overflow-hidden shadow-2xl">
               <div className="p-6 border-b border-white/10 flex justify-between items-center bg-white/5">
                 <h2 className="text-2xl font-bold font-heading flex items-center">
                   <ArrowLeftRight className="mr-3 text-primary" /> Side-by-Side Comparison
                 </h2>
                 <Button variant="ghost" className="rounded-full w-12 h-12 p-0" onClick={() => setShowComparisonModal(false)}>✕</Button>
               </div>
               
               <div className="flex-1 overflow-auto p-6 flex flex-col md:flex-row gap-6">
                 {comparingMeds.map(med => (
                   <div key={med.id} className="flex-1 min-w-[300px] border border-white/10 rounded-2xl p-6 bg-white/5 flex flex-col relative overflow-hidden">
                     {med.savingsPercent > 50 && (
                       <div className="absolute top-4 right-4 bg-primary/20 text-primary px-3 py-1 rounded-full text-xs font-bold border border-primary/30">
                         Best Value
                       </div>
                     )}
                     
                     <h3 className="text-2xl font-bold mb-1">{med.name}</h3>
                     <p className="text-sm text-slate-500 mb-6">{med.isBrand ? 'Brand Name' : 'Generic equivalent'}</p>
                     
                     <div className="text-4xl font-bold text-primary mb-2">${med.genericPrice.toFixed(2)}</div>
                     <p className="text-xs text-slate-400 mb-8 border-b border-white/10 pb-6">Lowest price across all pharmacies</p>
                     
                     <div className="space-y-4 mb-auto">
                       <div className="flex justify-between text-sm">
                         <span className="text-slate-400">Composition</span>
                         <span className="font-medium text-right max-w-[150px]">{med.composition}</span>
                       </div>
                       <div className="flex justify-between text-sm">
                         <span className="text-slate-400">Rating</span>
                         <span className="font-medium text-amber-500 flex items-center"><Star size={14} className="mr-1 inline fill-amber-500" /> {med.rating}/5.0</span>
                       </div>
                       <div className="flex justify-between text-sm">
                         <span className="text-slate-400">FDA Status</span>
                         <span className="font-medium text-primary">Approved</span>
                       </div>
                     </div>
                     
                     <Button variant="gradient" className="w-full mt-8">View Pharmacies</Button>
                   </div>
                 ))}
               </div>
             </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
