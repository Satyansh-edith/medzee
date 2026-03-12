'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, Droplets, CloudLightning, ShieldAlert, Navigation, Info, BellRing } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { useAlertStore } from '@/lib/store/alertStore';
import { Button } from '@/components/ui/Button';
import { useLocation } from '@/lib/hooks/useLocation';

export default function AlertsPage() {
  const { alerts, aqi } = useAlertStore();
  const location = useLocation();

  const getAqiColor = (val: number) => {
    if (val <= 50) return 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20';
    if (val <= 100) return 'text-yellow-500 bg-yellow-500/10 border-yellow-500/20';
    if (val <= 150) return 'text-orange-500 bg-orange-500/10 border-orange-500/20';
    if (val <= 200) return 'text-red-500 bg-red-500/10 border-red-500/20';
    return 'text-purple-500 bg-purple-500/10 border-purple-500/20';
  };

  const getAqiLabel = (val: number) => {
    if (val <= 50) return 'Good';
    if (val <= 100) return 'Moderate';
    if (val <= 150) return 'Unhealthy for Sensitive Groups';
    if (val <= 200) return 'Unhealthy';
    return 'Very Unhealthy';
  };

  const getSeverityIcon = (type: string) => {
    switch(type) {
      case 'Weather': return <CloudLightning size={20} className="text-blue-500" />;
      case 'Water': return <Droplets size={20} className="text-cyan-500" />;
      case 'Disease': return <AlertTriangle size={20} className="text-red-500" />;
      default: return <ShieldAlert size={20} className="text-primary" />;
    }
  };

  const aqiStyle = getAqiColor(aqi);

  return (
    <div className="container mx-auto px-6 md:px-12 py-12 relative z-10 min-h-screen">
      
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
        <div>
          <h1 className="text-4xl md:text-5xl font-bold font-heading mb-4 flex items-center">
            Environmental <span className="text-primary ml-3">Alerts</span>
          </h1>
          <p className="text-lg text-slate-500 flex items-center gap-2">
            <Navigation size={18} className="text-primary" /> 
            {location.coordinates ? 'Based on your current location' : 'Global Overview (Location Disabled)'}
          </p>
        </div>
        
        <Button variant="outline" className="shrink-0 border-white/20">
           <BellRing size={18} className="mr-2" /> Subscribe to Push Notifications
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column - Map & AQI */}
        <div className="lg:col-span-2 flex flex-col gap-8">
          
          <Card className="p-0 border-white/20 overflow-hidden relative h-96 group">
             {/* Simulated Map Background */}
             <div className="absolute inset-0 bg-slate-900">
                <div className="absolute inset-0 bg-[url('https://maps.googleapis.com/maps/api/staticmap?center=New+York,NY&zoom=11&size=800x400&maptype=roadmap&style=feature:all|element:labels.text.fill|color:0x8ec3b9&style=feature:all|element:labels.text.stroke|color:0x1a3646&style=feature:administrative.country|element:geometry.stroke|color:0x4b6878&style=feature:administrative.land_parcel|element:labels.text.fill|color:0x64779e&style=feature:landscape.man_made|element:geometry.stroke|color:0x334e87&style=feature:landscape.natural|element:geometry|color:0x023e58&style=feature:poi|element:geometry|color:0x283d6a&style=feature:poi|element:labels.text.fill|color:0x6f9ba5&style=feature:poi|element:labels.text.stroke|color:0x1d2c4d&style=feature:road|element:geometry|color:0x304a7d&style=feature:road|element:labels.text.fill|color:0x98a5be&style=feature:road|element:labels.text.stroke|color:0x1d2c4d&style=feature:road.highway|element:geometry|color:0x2c6675&style=feature:road.highway|element:geometry.stroke|color:0x255763&style=feature:road.highway|element:labels.text.fill|color:0xb0d5ce&style=feature:road.highway|element:labels.text.stroke|color:0x023e58&style=feature:transit|element:labels.text.fill|color:0x98a5be&style=feature:transit|element:labels.text.stroke|color:0x1d2c4d&style=feature:transit.line|element:geometry.fill|color:0x283d6a&style=feature:transit.station|element:geometry|color:0x3a4762&style=feature:water|element:geometry|color:0x0e1626&style=feature:water|element:labels.text.fill|color:0x4e6d70&key=YOUR_API_KEY')] bg-cover bg-center opacity-40 mix-blend-screen transition-transform duration-1000 group-hover:scale-105" />
                
                {/* Heat layers (simulated) */}
                <div className="absolute top-1/4 left-1/4 w-48 h-48 bg-red-500/20 rounded-full blur-3xl animate-pulse-slow" />
                <div className="absolute bottom-1/3 right-1/4 w-64 h-64 bg-yellow-500/20 rounded-full blur-3xl animate-pulse-slow delay-1000" />
             </div>
             
             <div className="absolute bottom-6 left-6 right-6">
                <div className="glass-panel backdrop-blur-xl border-white/20 p-4 rounded-2xl flex items-center justify-between">
                  <div>
                    <h3 className="font-bold text-lg">Local Heatmap</h3>
                    <p className="text-sm text-slate-300">Showing areas with active environmental hazards.</p>
                  </div>
                  <Button variant="ghost" className="bg-white/10 hover:bg-white/20">View Full Map</Button>
                </div>
             </div>
          </Card>

          <Card className={`p-8 border-white/20 bg-gradient-to-br from-white/5 to-transparent flex items-center justify-between`}>
             <div>
               <h3 className="text-lg font-bold font-heading mb-2 text-slate-400">Current Air Quality Index</h3>
               <div className="flex items-end gap-3">
                 <span className={`text-6xl font-bold ${aqiStyle.split(' ')[0]}`}>{aqi}</span>
                 <span className="text-xl font-medium text-slate-300 mb-1">USA EPA</span>
               </div>
               <p className={`mt-3 font-semibold px-4 py-1.5 rounded-full inline-block border ${aqiStyle}`}>
                 {getAqiLabel(aqi)}
               </p>
             </div>
             
             {/* Simple visual gauge */}
             <div className="w-32 h-32 relative flex items-center justify-center">
                 <svg viewBox="0 0 36 36" className="w-full h-full rotate-180 transform -scale-x-100">
                    <path
                      className="text-white/10"
                      strokeWidth="3"
                      stroke="currentColor"
                      fill="none"
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    />
                    <path
                      className={aqiStyle.split(' ')[0]}
                      strokeDasharray={`${(aqi / 300) * 100}, 100`}
                      strokeWidth="3"
                      strokeLinecap="round"
                      stroke="currentColor"
                      fill="none"
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    />
                 </svg>
             </div>
          </Card>
        </div>

        {/* Right Column - Alert Feed */}
        <div className="lg:col-span-1">
          <Card className="p-6 border-white/20 h-full flex flex-col relative overflow-hidden bg-gradient-to-b from-white/5 to-transparent">
             <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-red-500 via-orange-500 to-primary" />
             
             <h3 className="text-xl font-bold font-heading mb-6 flex items-center">
               <ShieldAlert className="mr-2 text-primary" size={24} /> 
               Active Advisories
             </h3>

             <div className="flex flex-col gap-4 flex-1 overflow-y-auto pr-2 custom-scrollbar">
               <AnimatePresence>
                 {alerts.map((alert, index) => (
                   <motion.div 
                     key={alert.id}
                     initial={{ opacity: 0, x: 20 }}
                     animate={{ opacity: 1, x: 0 }}
                     transition={{ delay: index * 0.1 }}
                     className="bg-white/5 border border-white/10 rounded-2xl p-5 hover:bg-white/10 transition-colors"
                   >
                      <div className="flex justify-between items-start mb-3">
                         <div className="flex items-center gap-2">
                           {getSeverityIcon(alert.title.includes('Weather') ? 'Weather' : alert.title.includes('Water') ? 'Water' : alert.title.includes('Air') ? 'Air' : 'Disease')}
                           <span className={`text-xs font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                             alert.severity === 'Critical' ? 'bg-red-500/20 text-red-500' :
                             alert.severity === 'High' ? 'bg-orange-500/20 text-orange-500' :
                             alert.severity === 'Medium' ? 'bg-yellow-500/20 text-yellow-500' :
                             'bg-primary/20 text-primary'
                           }`}>
                             {alert.severity}
                           </span>
                         </div>
                         <span className="text-xs text-slate-500">{new Date(alert.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                      </div>
                      
                      <h4 className="font-bold text-foreground mb-2">{alert.title}</h4>
                      <p className="text-sm text-slate-400 mb-4">{alert.description}</p>
                      
                      {alert.tips && alert.tips.length > 0 && (
                        <div className="bg-background/50 rounded-xl p-3 border border-white/5">
                          <h5 className="flex items-center text-xs font-semibold text-slate-300 mb-2 uppercase tracking-wide">
                            <Info size={12} className="mr-1" /> Preventive Measures
                          </h5>
                          <ul className="list-disc list-inside text-xs text-slate-400 space-y-1">
                            {alert.tips.map((tip, i) => (
                              <li key={i}>{tip}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                   </motion.div>
                 ))}
                 
                 {alerts.length === 0 && (
                   <div className="flex flex-col items-center justify-center flex-1 text-slate-500 py-12">
                     <ShieldAlert size={48} className="mb-4 opacity-20" />
                     <p>No active alerts in your area.</p>
                   </div>
                 )}
               </AnimatePresence>
             </div>
          </Card>
        </div>

      </div>
    </div>
  );
}
