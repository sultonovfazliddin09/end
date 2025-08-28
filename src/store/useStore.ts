import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { User, Tour, Booking } from '@/types';

interface Store {
  // Theme
  theme: 'light' | 'dark';
  setTheme: (theme: 'light' | 'dark') => void;
  
  // Language
  language: string;
  setLanguage: (language: string) => void;
  
  // User
  user: User | null;
  setUser: (user: User | null) => void;
  
  // Tours
  tours: Tour[];
  setTours: (tours: Tour[]) => void;
  
  // Bookings
  bookings: Booking[];
  addBooking: (booking: Booking) => void;
  
  // UI State
  isLoading: boolean;
  setLoading: (loading: boolean) => void;
}

export const useStore = create<Store>()(
  persist(
    (set) => ({
      // Theme
      theme: 'light',
      setTheme: (theme) => set({ theme }),
      
      // Language
      language: 'en',
      setLanguage: (language) => set({ language }),
      
      // User
      user: null,
      setUser: (user) => set({ user }),
      
      // Tours
      tours: [],
      setTours: (tours) => set({ tours }),
      
      // Bookings
      bookings: [],
      addBooking: (booking) => 
        set((state) => ({ bookings: [...state.bookings, booking] })),
      
      // UI State
      isLoading: false,
      setLoading: (isLoading) => set({ isLoading }),
    }),
    {
      name: 'wow-travels-store',
      partialize: (state) => ({
        theme: state.theme,
        language: state.language,
        bookings: state.bookings,
      }),
    }
  )
);