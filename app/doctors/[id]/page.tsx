'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, MapPin, Calendar as CalendarIcon, Clock, Award, Shield, ThumbsUp, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { DoctorCard } from '@/components/symptoms/DoctorCard';
import Link from 'next/link';

// Mock detailed data
const DOCTOR = {
  id: '1',
  name: 'Alisha Gomez',
  specialty: 'Neurologist',
  hospital: 'Metro General Hospital',
  rating: 4.9,
  reviews: 312,
  distance: 2.3,
  fee: 150,
  availableToday: true,
  avatarInitials: 'AG',
  about: "Dr. Alisha Gomez is a board-certified Neurologist with over 15 years of experience treating complex migraine patterns, epilepsy, and neurodegenerative disorders. She is known for her compassionate approach and utilization of advanced neuroimaging techniques.",
  credentials: [
    "MD, Harvard Medical School",
    "Fellowship in Headache Medicine, Mayo Clinic",
    "American Board of Psychiatry and Neurology Certified"
  ],
  languages: ["English", "Spanish"]
};

export default function DoctorProfilePage({ params }: { params: { id: string } }) {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState<number | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);

  const dates = [
    { day: 'Mon', date: 14, available: true },
    { day: 'Tue', date: 15, available: true },
    { day: 'Wed', date: 16, available: false },
    { day: 'Thu', date: 17, available: true },
    { day: 'Fri', date: 18, available: true },
  ];

  const times = ['09:00 AM', '10:30 AM', '01:00 PM', '02:30 PM', '04:00 PM'];

  return (
    <div className="container mx-auto px-6 md:px-12 py-12 relative z-10 min-h-screen">
      
      {/* Back Button */}
      <Link href="/symptoms">
        <Button variant="ghost" className="mb-8 text-slate-500 hover:text-foreground">
          <ChevronLeft className="mr-2" size={20} /> Back to Results
        </Button>
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Profile Info */}
        <div className="lg:col-span-2 space-y-8">
          <Card className="p-8 border-white/10 bg-gradient-to-br from-white/10 to-transparent">
            <div className="flex flex-col md:flex-row gap-8 items-start">
              <div className="w-32 h-32 rounded-3xl bg-gradient-to-tr from-primary to-secondary flex items-center justify-center shadow-xl text-white text-4xl font-bold font-heading shrink-0">
                {DOCTOR.avatarInitials}
              </div>
              <div className="flex-1">
                <div className="flex flex-wrap justify-between items-start gap-4 mb-2">
                  <div>
                    <h1 className="text-3xl font-bold font-heading text-foreground mb-1">
                      Dr. {DOCTOR.name}
                    </h1>
                    <p className="text-lg text-primary font-medium">{DOCTOR.specialty}</p>
                  </div>
                  <div className="bg-amber-500/10 text-amber-500 px-4 py-2 rounded-xl flex items-center font-bold">
                    <Star fill="currentColor" size={18} className="mr-2" />
                    {DOCTOR.rating} <span className="text-amber-500/60 font-medium ml-1 text-sm">({DOCTOR.reviews} reviews)</span>
                  </div>
                </div>

                <div className="flex flex-col gap-2 text-slate-500 mt-4 mb-6">
                  <span className="flex items-center"><MapPin size={18} className="mr-2 text-foreground/50" /> {DOCTOR.hospital} ({DOCTOR.distance} mi away)</span>
                  <span className="flex items-center"><Award size={18} className="mr-2 text-foreground/50" /> 15+ Years Experience</span>
                  <span className="flex items-center"><Shield size={18} className="mr-2 text-foreground/50" /> Highly Recommended</span>
                </div>

                <p className="text-slate-400 leading-relaxed mb-6">
                  {DOCTOR.about}
                </p>

                <div className="flex flex-wrap gap-2">
                  {DOCTOR.credentials.map((cred, i) => (
                    <span key={i} className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs text-slate-400">
                      {cred}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Card>

          {/* Simulated Map */}
          <Card className="p-0 overflow-hidden border-white/10 relative h-64 bg-slate-900 flex items-center justify-center">
             {/* Map Placeholder - Normally a Google Map would be instantiated here */}
             <div className="absolute inset-0 bg-[url('https://maps.googleapis.com/maps/api/staticmap?center=New+York,NY&zoom=13&size=800x400&maptype=roadmap&style=feature:all|element:labels.text.fill|color:0x8ec3b9&style=feature:all|element:labels.text.stroke|color:0x1a3646&style=feature:administrative.country|element:geometry.stroke|color:0x4b6878&style=feature:administrative.land_parcel|element:labels.text.fill|color:0x64779e&style=feature:landscape.man_made|element:geometry.stroke|color:0x334e87&style=feature:landscape.natural|element:geometry|color:0x023e58&style=feature:poi|element:geometry|color:0x283d6a&style=feature:poi|element:labels.text.fill|color:0x6f9ba5&style=feature:poi|element:labels.text.stroke|color:0x1d2c4d&style=feature:road|element:geometry|color:0x304a7d&style=feature:road|element:labels.text.fill|color:0x98a5be&style=feature:road|element:labels.text.stroke|color:0x1d2c4d&style=feature:road.highway|element:geometry|color:0x2c6675&style=feature:road.highway|element:geometry.stroke|color:0x255763&style=feature:road.highway|element:labels.text.fill|color:0xb0d5ce&style=feature:road.highway|element:labels.text.stroke|color:0x023e58&style=feature:transit|element:labels.text.fill|color:0x98a5be&style=feature:transit|element:labels.text.stroke|color:0x1d2c4d&style=feature:transit.line|element:geometry.fill|color:0x283d6a&style=feature:transit.station|element:geometry|color:0x3a4762&style=feature:water|element:geometry|color:0x0e1626&style=feature:water|element:labels.text.fill|color:0x4e6d70&key=YOUR_API_KEY')] bg-cover bg-center opacity-30 mix-blend-luminosity"></div>
             
             <div className="z-10 flex flex-col items-center">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center shadow-lg shadow-primary/40 animate-bounce mb-2">
                  <MapPin className="text-white" />
                </div>
                <div className="glass-panel px-4 py-2 rounded-xl text-sm font-semibold">
                  {DOCTOR.hospital}
                </div>
             </div>
          </Card>
          
          {/* Reviews Analysis */}
          <Card className="p-8 border-white/10">
            <h3 className="text-xl font-bold font-heading mb-6 flex items-center">
              <ThumbsUp className="mr-3 text-primary" /> Sentiment Analysis
            </h3>
            
            <div className="space-y-4">
               <div>
                 <div className="flex justify-between text-sm mb-1">
                   <span>Bedside Manner</span>
                   <span className="font-bold text-primary">98% Positive</span>
                 </div>
                 <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                   <div className="h-full bg-primary w-[98%]" />
                 </div>
               </div>
               <div>
                 <div className="flex justify-between text-sm mb-1">
                   <span>Wait Time</span>
                   <span className="font-bold text-yellow-500">82% Positive</span>
                 </div>
                 <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                   <div className="h-full bg-yellow-500 w-[82%]" />
                 </div>
               </div>
               <div>
                 <div className="flex justify-between text-sm mb-1">
                   <span>Treatment Efficacy</span>
                   <span className="font-bold text-primary">95% Positive</span>
                 </div>
                 <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                   <div className="h-full bg-primary w-[95%]" />
                 </div>
               </div>
            </div>
          </Card>
        </div>

        {/* Booking Sidebar */}
        <div className="lg:col-span-1 border-l border-white/10 pl-0 lg:pl-8">
          <div className="sticky top-32">
            <Card className="p-6 border-white/20 bg-gradient-to-b from-white/5 to-transparent relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
              
              <h3 className="text-xl font-bold font-heading mb-6">Book Appointment</h3>
              
              <div className="mb-6 flex items-center justify-between text-lg font-medium">
                <span>Consultation Fee</span>
                <span className="text-2xl font-bold text-primary">${DOCTOR.fee}</span>
              </div>

              <Button 
                variant="gradient" 
                size="lg" 
                className="w-full shadow-lg shadow-primary/20 mb-4"
                onClick={() => setModalOpen(true)}
              >
                Schedule Now
              </Button>
              <p className="text-center text-xs text-slate-500">No credit card required to book.</p>
            </Card>
          </div>
        </div>
      </div>

      {/* Booking Modal */}
      <AnimatePresence>
        {modalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }} 
              className="absolute inset-0 bg-background/80 backdrop-blur-sm"
              onClick={() => setModalOpen(false)}
            />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="w-full max-w-md relative z-10"
            >
              <Card className="p-0 border-white/20 shadow-2xl overflow-hidden">
                <div className="p-6 border-b border-white/10 bg-white/5 flex justify-between items-center">
                  <h3 className="text-xl font-bold font-heading">Select Date & Time</h3>
                  <button onClick={() => setModalOpen(false)} className="text-slate-400 hover:text-white transition-colors">
                    <X size={24} />
                  </button>
                </div>
                
                <div className="p-6">
                  <div className="mb-6">
                    <h4 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-3">Available Dates</h4>
                    <div className="flex gap-2 overflow-x-auto pb-2 custom-scrollbar">
                      {dates.map((d) => (
                        <button
                          key={d.date}
                          disabled={!d.available}
                          onClick={() => setSelectedDate(d.date)}
                          className={`min-w-[4rem] p-3 rounded-xl flex flex-col items-center justify-center border transition-all ${!d.available ? 'opacity-30 cursor-not-allowed border-white/10 bg-white/5' : selectedDate === d.date ? 'border-primary bg-primary/20 text-primary scale-105' : 'border-white/20 bg-white/5 hover:border-primary/50'}`}
                        >
                          <span className="text-xs mb-1">{d.day}</span>
                          <span className="font-bold text-lg">{d.date}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="mb-8">
                    <h4 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-3">Available Times</h4>
                    <div className="grid grid-cols-3 gap-2">
                      {times.map((t) => (
                        <button
                          key={t}
                          disabled={!selectedDate}
                          onClick={() => setSelectedTime(t)}
                          className={`py-2 rounded-lg border text-sm font-medium transition-all ${!selectedDate ? 'opacity-30 cursor-not-allowed border-white/10' : selectedTime === t ? 'border-primary bg-primary text-white' : 'border-white/20 hover:border-primary/50 text-slate-300'}`}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                  </div>

                  <Button 
                    variant="gradient" 
                    className="w-full" 
                    disabled={!selectedDate || !selectedTime}
                    onClick={() => {
                      alert('Appointment booked successfully!');
                      setModalOpen(false);
                    }}
                  >
                    Confirm Appointment
                  </Button>
                </div>
              </Card>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
