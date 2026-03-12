'use client';

import { useAlertStore } from '@/lib/store/alertStore';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldAlert, Bell, X, Info, AlertTriangle } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function AlertWidget() {
  const { alerts, aqi } = useAlertStore();
  const [expanded, setExpanded] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Simulate auto-refresh or slide-in delay
    const timer = setTimeout(() => setVisible(true), 2000);
    return () => clearTimeout(timer);
  }, []);

  const severeAlerts = alerts.filter(a => a.severity === 'Critical' || a.severity === 'High');
  const alertCount = severeAlerts.length > 0 ? severeAlerts.length : alerts.length;

  if (!visible || alerts.length === 0) return null;

  const getSeverityColor = (severity: string) => {
    switch(severity) {
      case 'Critical': return 'text-red-500 bg-red-500/10 border-red-500/20';
      case 'High': return 'text-orange-500 bg-orange-500/10 border-orange-500/20';
      case 'Medium': return 'text-primary bg-primary/10 border-primary/20';
      default: return 'text-blue-500 bg-blue-500/10 border-blue-500/20';
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      <AnimatePresence>
        {expanded && (
          <motion.div 
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
            className="mb-4 w-80 glass-panel rounded-2xl overflow-hidden shadow-2xl shadow-primary/10"
          >
            <div className="p-4 border-b border-white/10 flex justify-between items-center bg-white/5">
              <h3 className="font-semibold text-foreground flex items-center gap-2">
                <ShieldAlert size={18} className="text-primary" />
                Health Alerts
              </h3>
              <div className="flex items-center gap-3">
                <span className={`text-xs px-2 py-1 rounded-full font-medium ${aqi > 100 ? 'bg-orange-500/20 text-orange-500' : 'bg-primary/20 text-primary'}`}>
                  AQI: {aqi}
                </span>
                <button onClick={() => setExpanded(false)} className="text-slate-400 hover:text-foreground transition-colors">
                  <X size={18} />
                </button>
              </div>
            </div>
            
            <div className="p-2 max-h-80 overflow-y-auto custom-scrollbar">
              {alerts.map((alert) => (
                <div key={alert.id} className={`m-2 p-3 rounded-xl border ${getSeverityColor(alert.severity)} transition-colors`}>
                  <div className="flex items-start gap-3">
                    {alert.severity === 'Critical' ? <AlertTriangle size={18} className="mt-0.5" /> : <Info size={18} className="mt-0.5" />}
                    <div>
                      <h4 className="font-medium text-sm">{alert.title}</h4>
                      <p className="text-xs mt-1 opacity-80">{alert.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            <button className="w-full p-3 text-sm text-center border-t border-white/10 hover:bg-white/5 transition-colors text-primary font-medium">
              View All Alerts
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        onClick={() => setExpanded(!expanded)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="relative bg-white/10 backdrop-blur-md p-4 rounded-full border border-white/20 shadow-lg text-foreground flex items-center justify-center hover:bg-white/20 transition-colors"
      >
        <Bell size={24} />
        {alertCount > 0 && (
          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold h-5 w-5 rounded-full flex items-center justify-center border-2 border-background animate-pulse">
            {alertCount}
          </span>
        )}
      </motion.button>
    </div>
  );
}
