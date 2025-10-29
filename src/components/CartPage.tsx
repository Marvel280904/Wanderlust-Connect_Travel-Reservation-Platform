import React from 'react';
import { motion } from 'framer-motion';
import { Trash2, ShoppingBag, ChevronRight } from 'lucide-react';
import { useBooking } from '../contexts/BookingContext';
import type { Flight, Train, Hotel } from '../data/mockData';

interface CartPageProps {
  onNavigate: (page: string) => void;
}

export const CartPage: React.FC<CartPageProps> = ({ onNavigate }) => {
  const { bookings, removeBooking, getTotalPrice } = useBooking();

  const getItemDetails = (booking: any) => {
    const { type, data } = booking;
    
    if (type === 'flight') {
      const flight = data as Flight;
      return {
        title: flight.airline,
        subtitle: `${flight.from} → ${flight.to}`,
        detail: `${flight.departureTime} - ${flight.arrivalTime} • ${flight.class}`,
        price: flight.price,
        image: flight.image
      };
    }
    
    if (type === 'train') {
      const train = data as Train;
      return {
        title: train.operator,
        subtitle: `${train.from} → ${train.to}`,
        detail: `${train.departureTime} - ${train.arrivalTime} • ${train.class}`,
        price: train.price,
        image: train.image
      };
    }
    
    if (type === 'hotel') {
      const hotel = data as Hotel;
      const nights = booking.checkIn && booking.checkOut
        ? Math.ceil((new Date(booking.checkOut).getTime() - new Date(booking.checkIn).getTime()) / (1000 * 60 * 60 * 24))
        : 1;
      return {
        title: hotel.name,
        subtitle: `${hotel.location}, ${hotel.city}`,
        detail: booking.selectedRoomType ? `${booking.selectedRoomType} • ${nights} malam • ${booking.rooms} kamar` : '',
        price: hotel.price,
        image: hotel.image,
        totalPrice: booking.selectedRoomType
          ? hotel.roomTypes.find(rt => rt.name === booking.selectedRoomType)!.price * nights * (booking.rooms || 1)
          : hotel.price
      };
    }

    return {
      title: '',
      subtitle: '',
      detail: '',
      price: 0,
      image: ''
    };
  };

  if (bookings.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <div className="w-24 h-24 bg-gradient-to-br from-blue-100 to-pink-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <ShoppingBag className="w-12 h-12 text-gray-400" />
          </div>
          <h2 className="text-gray-800 mb-2">Keranjang Kosong</h2>
          <p className="text-gray-600 mb-6">Belum ada pemesanan dalam keranjang Anda</p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onNavigate('home')}
            className="bg-gradient-to-r from-blue-500 to-pink-500 text-white px-8 py-3 rounded-lg hover:shadow-xl transition-shadow"
          >
            Mulai Memesan
          </motion.button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-500 to-pink-500 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="mb-2">Keranjang Pemesanan</h1>
          <p className="text-white/90">{bookings.length} item dalam keranjang</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {bookings.map((booking, index) => {
              const details = getItemDetails(booking);
              return (
                <motion.div
                  key={`${booking.id}-${index}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-xl shadow-lg overflow-hidden"
                >
                  <div className="flex flex-col sm:flex-row">
                    <div className="sm:w-48 h-32 sm:h-auto">
                      <img
                        src={details.image}
                        alt={details.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 p-6">
                      <div className="flex justify-between items-start mb-3">
                        <div className="flex-1">
                          <h3 className="text-gray-800 mb-1">{details.title}</h3>
                          <p className="text-gray-600 text-sm mb-2">{details.subtitle}</p>
                          <p className="text-gray-500 text-sm">{details.detail}</p>
                          {booking.checkIn && booking.checkOut && (
                            <p className="text-gray-500 text-sm mt-1">
                              Check-in: {new Date(booking.checkIn).toLocaleDateString('id-ID')} | 
                              Check-out: {new Date(booking.checkOut).toLocaleDateString('id-ID')}
                            </p>
                          )}
                        </div>
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={() => removeBooking(booking.id)}
                          className="ml-4 p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                        >
                          <Trash2 className="w-5 h-5" />
                        </motion.button>
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          {booking.quantity && booking.quantity > 1 && (
                            <span className="text-sm text-gray-600">
                              {booking.quantity} × Rp {details.price.toLocaleString('id-ID')}
                            </span>
                          )}
                        </div>
                        <div className="text-blue-600">
                          Rp {(details.totalPrice || details.price * (booking.quantity || 1)).toLocaleString('id-ID')}
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Summary */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white rounded-xl shadow-lg p-6 sticky top-24"
            >
              <h2 className="text-gray-800 mb-6">Ringkasan Pesanan</h2>

              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span>Rp {getTotalPrice().toLocaleString('id-ID')}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Biaya Layanan</span>
                  <span>Rp 0</span>
                </div>
                <div className="border-t border-gray-200 pt-3">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-800">Total</span>
                    <span className="text-blue-600">
                      Rp {getTotalPrice().toLocaleString('id-ID')}
                    </span>
                  </div>
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onNavigate('checkout')}
                className="w-full bg-gradient-to-r from-blue-500 to-pink-500 text-white py-3 rounded-lg hover:shadow-xl transition-shadow flex items-center justify-center space-x-2"
              >
                <span>Lanjut ke Pembayaran</span>
                <ChevronRight className="w-5 h-5" />
              </motion.button>

              <button
                onClick={() => onNavigate('home')}
                className="w-full mt-3 border border-gray-300 text-gray-700 py-3 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Lanjut Belanja
              </button>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};
