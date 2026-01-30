import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

export type CounterShape = 'nano-pulse' | 'banana-slide' | 'pro-orb' | 'digital-beads' | 'zen-void' | 'mandala' | 'slider' | 'ethereal' | 'tap' | 'stones' | 'beads' | 'cosmic-wheel' | 'holo-wave' | 'liquid-mercury' | 'galaxy-spiral' | 'quantum-cloud' | 'ornate-sphere';

export interface Dhikr {
  id: string;
  arabic: string;
  transliteration: string;
  meaning: string;
  count: number;
  target: number;
  isFavorite: boolean;
}

export interface SessionHistory {
  id: string;
  dhikrId: string;
  count: number;
  timestamp: number;
}

interface TasbeehState {
  // Counter State
  currentCount: number;
  sessionTotal: number;
  lifetimeTotal: number;
  targetCount: number;
  activeDhikrId: string;
  
  // Customization
  activeTheme: string;
  counterShape: CounterShape;
  accentColor: string;
  glowIntensity: number;
  motionIntensity: 'low' | 'medium' | 'high';
  fontSize: number;
  
  // Feedback
  soundEnabled: boolean;
  hapticEnabled: boolean;
  
  // Data
  dhikrs: Dhikr[];
  history: SessionHistory[];
  
  // Actions
  increment: () => void;
  decrement: () => void;
  undo: () => void;
  reset: () => void;
  setActiveDhikr: (id: string) => void;
  setCounterShape: (shape: CounterShape) => void;
  setTheme: (theme: string) => void;
  addDhikr: (dhikr: Omit<Dhikr, 'id' | 'count'>) => void;
  updateDhikr: (id: string, updates: Partial<Dhikr>) => void;
}

const DEFAULT_DHIKRS: Dhikr[] = [
  { id: '1', arabic: 'سبحان الله', transliteration: 'SubhanAllah', meaning: 'Glory be to Allah', count: 0, target: 33, isFavorite: true },
  { id: '2', arabic: 'الحمد لله', transliteration: 'Alhamdulillah', meaning: 'Praise be to Allah', count: 0, target: 33, isFavorite: true },
  { id: '3', arabic: 'الله أكبر', transliteration: 'Allahu Akbar', meaning: 'Allah is the Greatest', count: 0, target: 33, isFavorite: true },
  { id: '4', arabic: 'لا إله إلا الله', transliteration: 'La ilaha illa Allah', meaning: 'There is no god but Allah', count: 0, target: 100, isFavorite: false },
  { id: '5', arabic: 'أستغفر الله', transliteration: 'Astaghfirullah', meaning: 'I seek forgiveness from Allah', count: 0, target: 100, isFavorite: false },
];

export const useTasbeehStore = create<TasbeehState>()(
  persist(
    (set) => ({
      currentCount: 0,
      sessionTotal: 0,
      lifetimeTotal: 0,
      targetCount: 33,
      activeDhikrId: '1',
      
      activeTheme: 'nano-banana-pro',
      counterShape: 'nano-pulse',
      accentColor: '#d4af37',
      glowIntensity: 0.8,
      motionIntensity: 'medium',
      fontSize: 24,
      
      soundEnabled: true,
      hapticEnabled: true,
      
      dhikrs: DEFAULT_DHIKRS,
      history: [],
      
      increment: () => set((state) => {
        const newCount = state.currentCount + 1;
        const newHistoryEntry: SessionHistory = {
          id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
          dhikrId: state.activeDhikrId,
          count: newCount,
          timestamp: Date.now(),
        };
        
        return { 
          currentCount: newCount,
          sessionTotal: state.sessionTotal + 1,
          lifetimeTotal: state.lifetimeTotal + 1,
          history: [newHistoryEntry, ...state.history].slice(0, 1000)
        };
      }),
      
      decrement: () => set((state) => ({
        currentCount: Math.max(0, state.currentCount - 1),
      })),
      
      undo: () => {
        // Simple undo for now
        set((state) => ({
          currentCount: Math.max(0, state.currentCount - 1),
          sessionTotal: Math.max(0, state.sessionTotal - 1),
          lifetimeTotal: Math.max(0, state.lifetimeTotal - 1),
        }));
      },
      
      reset: () => set({ currentCount: 0 }),
      
      setActiveDhikr: (id) => set((state) => {
        const dhikr = state.dhikrs.find(d => d.id === id);
        return {
          activeDhikrId: id,
          currentCount: dhikr ? dhikr.count : 0,
          targetCount: dhikr ? dhikr.target : 33
        };
      }),
      
      setCounterShape: (counterShape) => set({ counterShape }),
      setTheme: (activeTheme) => set({ activeTheme }),
      
      addDhikr: (dhikr) => set((state) => ({
        dhikrs: [...state.dhikrs, { ...dhikr, id: Date.now().toString(), count: 0 }]
      })),
      
      updateDhikr: (id, updates) => set((state) => ({
        dhikrs: state.dhikrs.map(d => d.id === id ? { ...d, ...updates } : d)
      })),
    }),
    {
      name: 'tasbeeh-storage',
      storage: createJSONStorage(() => localStorage),
    }
  )
);
