import { create } from 'zustand';

export type AlertSeverity = 'Low' | 'Medium' | 'High' | 'Critical';

export interface Alert {
  id: string;
  title: string;
  description: string;
  severity: AlertSeverity;
  timestamp: string;
  tips: string[];
}

interface AlertState {
  alerts: Alert[];
  aqi: number;
  addAlert: (alert: Alert) => void;
  dismissAlert: (id: string) => void;
  setAqi: (val: number) => void;
}

export const useAlertStore = create<AlertState>((set) => ({
  alerts: [
    {
      id: '1',
      title: 'High Pollen Count',
      description: 'Pollen levels are exceptionally high in your area today.',
      severity: 'Medium',
      timestamp: new Date().toISOString(),
      tips: ['Keep windows closed', 'Use air purifiers'],
    },
    {
      id: '2',
      title: 'Air Quality Warning',
      description: 'AQI is above 150. Unhealthy for sensitive groups.',
      severity: 'High',
      timestamp: new Date().toISOString(),
      tips: ['Avoid outdoor exercise', 'Wear an N95 mask outdoors'],
    }
  ],
  aqi: 120,
  addAlert: (alert) => set((state) => ({ alerts: [alert, ...state.alerts] })),
  dismissAlert: (id) => set((state) => ({ alerts: state.alerts.filter(a => a.id !== id) })),
  setAqi: (aqi) => set({ aqi }),
}));
