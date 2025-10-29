import React, { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';
import type { Flight, Train, Hotel } from '../data/mockData';

interface BookingItem {
  id: string;
  type: 'flight' | 'train' | 'hotel';
  data: Flight | Train | Hotel;
  quantity?: number;
  checkIn?: string;
  checkOut?: string;
  guests?: number;
  rooms?: number;
  selectedRoomType?: string;
}

interface BookingContextType {
  bookings: BookingItem[];
  addBooking: (item: BookingItem) => void;
  removeBooking: (id: string) => void;
  updateBooking: (id: string, updates: Partial<BookingItem>) => void;
  clearBookings: () => void;
  getTotalPrice: () => number;
}

const BookingContext = createContext<BookingContextType | undefined>(undefined);

export const BookingProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [bookings, setBookings] = useState<BookingItem[]>([]);

  const addBooking = (item: BookingItem) => {
    setBookings((prev) => {
      const existingIndex = prev.findIndex((b) => b.id === item.id);
      if (existingIndex !== -1) {
        const updated = [...prev];
        updated[existingIndex] = item;
        return updated;
      }
      return [...prev, item];
    });
  };

  const removeBooking = (id: string) => {
    setBookings((prev) => prev.filter((item) => item.id !== id));
  };

  const updateBooking = (id: string, updates: Partial<BookingItem>) => {
    setBookings((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...updates } : item))
    );
  };

  const clearBookings = () => {
    setBookings([]);
  };

  const getTotalPrice = () => {
    return bookings.reduce((total, item) => {
      const basePrice = item.data.price;
      const quantity = item.quantity || 1;
      const nights = item.checkIn && item.checkOut 
        ? Math.ceil((new Date(item.checkOut).getTime() - new Date(item.checkIn).getTime()) / (1000 * 60 * 60 * 24))
        : 1;
      
      if (item.type === 'hotel') {
        return total + (basePrice * nights * (item.rooms || 1));
      }
      return total + (basePrice * quantity);
    }, 0);
  };

  return (
    <BookingContext.Provider
      value={{
        bookings,
        addBooking,
        removeBooking,
        updateBooking,
        clearBookings,
        getTotalPrice,
      }}
    >
      {children}
    </BookingContext.Provider>
  );
};

export const useBooking = () => {
  const context = useContext(BookingContext);
  if (!context) {
    throw new Error('useBooking must be used within BookingProvider');
  }
  return context;
};
