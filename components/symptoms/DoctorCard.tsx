'use client';

import { motion } from 'framer-motion';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Star, MapPin, CalendarClock, Stethoscope } from 'lucide-react';
import React, { useRef, useState } from 'react';

export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  hospital: string;
  rating: number;
  reviews: number;
  distance: number;
  fee: number;
  availableToday: boolean;
  avatarInitials: string;
}

interface DoctorCardProps {
  doctor: Doctor;
  onBook: (id: string) => void;
}

export const DoctorCard: React.FC<DoctorCardProps> = ({ doctor, onBook }) => {
  const cardRef = useRef<HTMLDivElement>(null);

  return (
    <motion.div
      ref={cardRef}
      whileHover={{ y: -5, scale: 1.02 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className="group perspective-1000 h-full"
    >
      <Card
        className="h-full flex flex-col justify-between hover:shadow-2xl hover:shadow-primary/20 transition-all p-6 border-white/10 overflow-visible"
        style={{
          transformStyle: 'preserve-3d',
        }}
      >
        <div className="flex items-start gap-4 mb-4">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-primary to-secondary flex items-center justify-center shadow-lg transform -translate-y-2 group-hover:-translate-y-4 transition-transform z-10 text-white text-xl font-bold font-heading shrink-0">
            {doctor.avatarInitials}
          </div>
          
          <div className="flex-1">
            <h3 className="font-bold text-lg text-foreground mb-1 flex items-center justify-between">
              Dr. {doctor.name}
              {doctor.availableToday && (
                <span className="flex h-3 w-3 shrink-0">
                  <span className="animate-ping absolute inline-flex h-3 w-3 rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
                </span>
              )}
            </h3>
            
            <p className="text-secondary dark:text-accent-2 text-sm font-medium mb-1 flex items-center gap-1">
              <Stethoscope size={14} />
              {doctor.specialty}
            </p>
            
            <div className="flex items-center text-sm font-medium text-amber-500 mb-2">
              <Star fill="currentColor" size={14} className="mr-1" />
              {doctor.rating} <span className="text-slate-400 ml-1 font-normal">({doctor.reviews})</span>
            </div>
          </div>
        </div>

        <div className="space-y-3 mb-6 text-sm">
          <div className="flex items-center text-slate-500">
            <MapPin size={16} className="mr-2 text-primary" />
            <span className="truncate">{doctor.hospital}</span>
            <span className="ml-auto font-medium bg-white/10 px-2 py-0.5 rounded text-primary border border-primary/20">
              {doctor.distance} mi
            </span>
          </div>
          <div className="flex items-center text-slate-500">
             <CalendarClock size={16} className="mr-2 text-primary" />
             Consultation Fee: <span className="ml-1 font-semibold text-foreground">${doctor.fee}</span>
          </div>
        </div>

        <Button 
          className="w-full mt-auto group-hover:bg-primary-hover group-hover:scale-[1.02] shadow-[0_0_15px_rgba(34,197,94,0)] group-hover:shadow-[0_0_15px_rgba(34,197,94,0.4)] transition-all"
          onClick={() => onBook(doctor.id)}
        >
          Book Appointment
        </Button>
      </Card>
    </motion.div>
  );
};
