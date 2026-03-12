'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mic, Navigation, Activity } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { DoctorCard, type Doctor } from '@/components/symptoms/DoctorCard';
import { useLocation } from '@/lib/hooks/useLocation';

// Mock data
const MOCK_DOCTORS: Doctor[] = [
  { id: '1', name: 'Alisha Gomez', specialty: 'General Practitioner', hospital: 'City Health Clinic', rating: 4.8, reviews: 124, distance: 2.3, fee: 90, availableToday: true, avatarInitials: 'AG' },
  { id: '2', name: 'Marcus Jin', specialty: 'Neurologist', hospital: 'Metro General Hospital', rating: 4.9, reviews: 312, distance: 5.1, fee: 150, availableToday: false, avatarInitials: 'MJ' }
];

export default function SymptomsPage() {
  const [symptomText, setSymptomText] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [resultsOpen, setResultsOpen] = useState(false);
  const location = useLocation();

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!symptomText.trim()) return;
    
    setIsAnalyzing(true);
    // Simulate API call
    setTimeout(() => {
      setIsAnalyzing(false);
      setResultsOpen(true);
    }, 2500);
  };

  return (
    <div className="container mx-auto px-6 md:px-12 py-12 relative z-10 min-h-screen">
      
      {!resultsOpen ? (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="max-w-3xl mx-auto flex flex-col items-center justify-center pt-20"
        >
          <div className="w-20 h-20 bg-gradient-to-tr from-primary to-secondary rounded-full flex items-center justify-center mb-8 shadow-xl shadow-primary/30 relative">
            <Activity className="text-white" size={32} />
            {isAnalyzing && (
              <svg className="absolute inset-0 w-full h-full animate-spin-slow text-white origin-center" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="48" stroke="currentColor" strokeWidth="2" fill="none" strokeDasharray="150" strokeDashoffset="50" />
              </svg>
            )}
          </div>
          
          <h1 className="text-4xl md:text-5xl font-bold font-heading text-center mb-4">
            How are you feeling?
          </h1>
          <p className="text-slate-500 text-center mb-10 text-lg max-w-xl">
            Describe your symptoms in detail or simply tap the microphone to speak. Our AI will guide you to the right care.
          </p>
          
          <form className="w-full relative" onSubmit={handleAnalyze}>
            <textarea
              value={symptomText}
              onChange={(e) => setSymptomText(e.target.value)}
              disabled={isAnalyzing}
              placeholder="e.g. I have a severe headache, nausea, and my vision is slightly blurred since this morning..."
              className="w-full h-48 glass-panel resize-none rounded-2xl p-6 text-lg focus:outline-none focus:ring-2 focus:ring-primary/50 text-foreground transition-all disabled:opacity-50"
            />
            
            <div className="absolute bottom-4 right-4 flex gap-3">
              <Button 
                type="button" 
                variant="ghost" 
                className={`rounded-full w-12 h-12 p-0 ${isRecording ? 'text-red-500 hover:text-red-600 bg-red-500/10' : 'text-slate-400'}`}
                onClick={() => setIsRecording(!isRecording)}
              >
                <Mic size={20} />
              </Button>
            </div>
            
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-6">
              <Button 
                type="button" 
                variant="outline" 
                className={`rounded-xl border-white/20 hover:border-primary/50 text-slate-500 font-medium ${location.loading ? 'opacity-50' : ''}`}
                leftIcon={<Navigation size={18} className={location.coordinates ? 'text-primary' : ''} />}
              >
                {location.coordinates ? 'Location Detected' : 'Detect Location'}
              </Button>
              
              <Button 
                type="submit" 
                variant="gradient" 
                size="lg" 
                className="w-full sm:w-auto px-10"
                isLoading={isAnalyzing}
                disabled={!symptomText.trim()}
              >
                Analyze Symptoms
              </Button>
            </div>
          </form>
        </motion.div>
      ) : (
        <motion.div
           initial={{ opacity: 0, scale: 0.95 }}
           animate={{ opacity: 1, scale: 1 }}
           className="w-full max-w-6xl mx-auto"
        >
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold font-heading">Analysis Results</h2>
            <Button variant="ghost" onClick={() => setResultsOpen(false)} className="text-primary hover:bg-primary/10">
              Start Over
            </Button>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
            {/* Overview Card */}
            <Card className="col-span-1 lg:col-span-2 flex flex-col justify-center p-8 bg-gradient-to-br from-white/10 to-transparent border-t border-l border-white/20">
              <div className="flex flex-col md:flex-row items-center gap-8 mb-6">
                <div className="relative w-32 h-32 flex items-center justify-center shrink-0">
                   <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                     <path className="text-white/10" strokeWidth="3" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                     <path className="text-primary tracking-tighter" strokeDasharray="85, 100" strokeWidth="3" strokeLinecap="round" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                   </svg>
                   <div className="absolute inset-0 flex flex-col items-center justify-center">
                     <span className="text-3xl font-bold text-foreground">85%</span>
                     <span className="text-xs text-slate-500">Match</span>
                   </div>
                </div>
                
                <div>
                   <h3 className="text-2xl font-bold text-foreground mb-2">Migraine with Aura</h3>
                   <p className="text-slate-500 mb-4 leading-relaxed">
                     Based on your reported symptoms of severe headache, nausea, and blurred vision, it is highly likely you are experiencing a migraine.
                   </p>
                   <div className="flex gap-2 flex-wrap">
                      <span className="px-3 py-1 bg-primary/10 text-primary text-sm font-medium rounded-full border border-primary/20">Headache</span>
                      <span className="px-3 py-1 bg-primary/10 text-primary text-sm font-medium rounded-full border border-primary/20">Nausea</span>
                      <span className="px-3 py-1 bg-yellow-500/10 text-yellow-600 dark:text-yellow-500 text-sm font-medium rounded-full border border-yellow-500/20">Aura</span>
                   </div>
                </div>
              </div>
            </Card>

            {/* Recommendation & Urgency */}
            <Card className="p-8 flex flex-col items-start bg-secondary/30 border-secondary/20">
              <div className="uppercase tracking-widest text-xs font-bold text-secondary mb-4 bg-secondary/10 px-3 py-1 rounded-full border border-secondary/20">
                Recommended Action
              </div>
              <h4 className="text-xl font-bold text-foreground mb-4">Consult a Neurologist</h4>
              <p className="text-slate-400 mb-6 text-sm flex-1">
                While a general practitioner can prescribe basic relief, a neurologist specializes in managing severe, recurring migraines and can rule out other conditions.
              </p>
              
              <div className="w-full bg-orange-500/10 border border-orange-500/20 rounded-xl p-4 flex items-center gap-3">
                <div className="w-3 h-3 rounded-full bg-orange-500 animate-pulse" />
                <span className="font-semibold text-orange-600 dark:text-orange-500">Medium Urgency</span>
              </div>
            </Card>
          </div>

          <h3 className="text-2xl font-bold font-heading mb-6 pl-2">Recommended Specialists Near You</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {MOCK_DOCTORS.map(doc => (
              <DoctorCard key={doc.id} doctor={doc} onBook={(id) => console.log('Booking', id)} />
            ))}
          </div>

        </motion.div>
      )}
    </div>
  );
}
