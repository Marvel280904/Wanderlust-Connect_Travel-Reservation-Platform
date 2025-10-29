import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Star, MapPin, Wifi, Coffee, Dumbbell, Wind, Clock, Plane, ChevronLeft, ChevronRight, Calendar, Users } from 'lucide-react';
import type { Flight, Train, Hotel } from '../data/mockData';
import { useBooking } from '../contexts/BookingContext';
import { toast } from 'sonner';

interface DetailPageProps {
  type: 'flights' | 'trains' | 'hotels';
  item: Flight | Train | Hotel;
  onNavigate: (page: string) => void;
}

export const DetailPage: React.FC<DetailPageProps> = ({ type, item, onNavigate }) => {
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState(2);
  const [rooms, setRooms] = useState(1);
  const [selectedRoomType, setSelectedRoomType] = useState<string>('');
  
  const { addBooking } = useBooking();

  const hotel = type === 'hotels' ? (item as Hotel) : null;
  const flight = type === 'flights' ? (item as Flight) : null;
  const train = type === 'trains' ? (item as Train) : null;

  const gallery = hotel?.gallery || [item.image];

  const facilityIcons: Record<string, any> = {
    'WiFi Gratis': Wifi,
    'WiFi': Wifi,
    'Kolam Renang': null,
    'Spa': null,
    'Restaurant': Coffee,
    'Gym': Dumbbell,
    'AC': Wind,
    'Bagasi 20kg': null,
    'Makanan': Coffee,
    'Entertainment': null
  };

  const handleBook = () => {
    if (type === 'hotels' && (!checkIn || !checkOut || !selectedRoomType)) {
      toast.error('Lengkapi tanggal check-in, check-out, dan pilih tipe kamar');
      return;
    }

    addBooking({
      id: item.id,
      type: type === 'flights' ? 'flight' : type === 'trains' ? 'train' : 'hotel',
      data: item,
      quantity,
      checkIn,
      checkOut,
      guests,
      rooms,
      selectedRoomType
    });

    toast.success('Berhasil ditambahkan ke keranjang!');
    setTimeout(() => onNavigate('cart'), 1000);
  };

  const calculatePrice = () => {
    if (type === 'hotels' && checkIn && checkOut && selectedRoomType) {
      const nights = Math.ceil((new Date(checkOut).getTime() - new Date(checkIn).getTime()) / (1000 * 60 * 60 * 24));
      const roomType = hotel?.roomTypes.find(rt => rt.name === selectedRoomType);
      if (roomType) {
        return roomType.price * nights * rooms;
      }
    }
    return item.price * quantity;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <button
            onClick={() => onNavigate(type)}
            className="flex items-center text-gray-600 hover:text-blue-500 transition-colors"
          >
            <ChevronLeft className="w-5 h-5 mr-1" />
            Kembali ke hasil pencarian
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Images & Details */}
          <div className="lg:col-span-2">
            {/* Image Gallery */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-xl overflow-hidden shadow-lg mb-6"
            >
              <div className="relative h-96">
                <img
                  src={gallery[selectedImageIndex]}
                  alt=""
                  className="w-full h-full object-cover"
                />
                {gallery.length > 1 && (
                  <>
                    <button
                      onClick={() => setSelectedImageIndex(prev => prev === 0 ? gallery.length - 1 : prev - 1)}
                      className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 backdrop-blur-sm p-2 rounded-full hover:bg-white transition-colors"
                    >
                      <ChevronLeft className="w-6 h-6" />
                    </button>
                    <button
                      onClick={() => setSelectedImageIndex(prev => prev === gallery.length - 1 ? 0 : prev + 1)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 backdrop-blur-sm p-2 rounded-full hover:bg-white transition-colors"
                    >
                      <ChevronRight className="w-6 h-6" />
                    </button>
                  </>
                )}
              </div>
              {gallery.length > 1 && (
                <div className="flex space-x-2 p-4 overflow-x-auto">
                  {gallery.map((img, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedImageIndex(index)}
                      className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-all ${
                        selectedImageIndex === index ? 'border-blue-500' : 'border-transparent'
                      }`}
                    >
                      <img src={img} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </motion.div>

            {/* Details */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-xl shadow-lg p-6"
            >
              {/* Flight Details */}
              {flight && (
                <>
                  <div className="flex items-center mb-4">
                    <span className="text-3xl mr-3">{flight.logo}</span>
                    <div>
                      <h1 className="text-gray-800 mb-1">{flight.airline}</h1>
                      <div className="flex items-center">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400 mr-1" />
                        <span className="text-sm text-gray-700">{flight.rating}</span>
                        <span className="text-sm text-gray-500 ml-1">({flight.reviews} ulasan)</span>
                      </div>
                    </div>
                  </div>

                  <div className="border-t border-gray-200 pt-6 mb-6">
                    <h2 className="text-gray-800 mb-4">Detail Penerbangan</h2>
                    <div className="flex items-center justify-between mb-6">
                      <div className="text-center">
                        <div className="text-gray-800 mb-1">{flight.departureTime}</div>
                        <div className="text-sm text-gray-600">{flight.from}</div>
                      </div>
                      <div className="flex-1 flex flex-col items-center mx-8">
                        <div className="flex items-center w-full">
                          <div className="h-px bg-gray-300 flex-1"></div>
                          <Plane className="w-5 h-5 mx-3 text-blue-500" />
                          <div className="h-px bg-gray-300 flex-1"></div>
                        </div>
                        <div className="flex items-center text-sm text-gray-600 mt-2">
                          <Clock className="w-4 h-4 mr-1" />
                          <span>{flight.duration}</span>
                        </div>
                        <div className="text-sm text-gray-600 mt-1">
                          {flight.stops === 0 ? 'Langsung' : `${flight.stops} Transit`}
                        </div>
                      </div>
                      <div className="text-center">
                        <div className="text-gray-800 mb-1">{flight.arrivalTime}</div>
                        <div className="text-sm text-gray-600">{flight.to}</div>
                      </div>
                    </div>
                    <div className="bg-blue-50 rounded-lg p-4">
                      <div className="text-sm text-gray-700 mb-1">Kelas: {flight.class}</div>
                    </div>
                  </div>

                  <div className="border-t border-gray-200 pt-6">
                    <h2 className="text-gray-800 mb-4">Fasilitas</h2>
                    <div className="grid grid-cols-2 gap-3">
                      {flight.facilities.map((facility, index) => {
                        const Icon = facilityIcons[facility];
                        return (
                          <div key={index} className="flex items-center text-sm text-gray-700">
                            {Icon ? <Icon className="w-4 h-4 mr-2 text-blue-500" /> : <span className="w-4 h-4 mr-2">✓</span>}
                            {facility}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </>
              )}

              {/* Train Details */}
              {train && (
                <>
                  <div className="mb-4">
                    <h1 className="text-gray-800 mb-2">{train.operator}</h1>
                    <div className="flex items-center">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400 mr-1" />
                      <span className="text-sm text-gray-700">{train.rating}</span>
                      <span className="text-sm text-gray-500 ml-1">({train.reviews} ulasan)</span>
                    </div>
                  </div>

                  <div className="border-t border-gray-200 pt-6 mb-6">
                    <h2 className="text-gray-800 mb-4">Detail Perjalanan</h2>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="text-sm text-gray-500 mb-1">Keberangkatan</div>
                          <div className="text-gray-800">{train.departureTime}</div>
                          <div className="text-sm text-gray-600">{train.from}</div>
                        </div>
                        <div className="text-center">
                          <div className="text-sm text-gray-500 mb-1">Durasi</div>
                          <div className="text-gray-800">{train.duration}</div>
                        </div>
                        <div className="text-right">
                          <div className="text-sm text-gray-500 mb-1">Kedatangan</div>
                          <div className="text-gray-800">{train.arrivalTime}</div>
                          <div className="text-sm text-gray-600">{train.to}</div>
                        </div>
                      </div>
                      <div className="bg-green-50 rounded-lg p-4">
                        <div className="text-sm text-gray-700">Kelas: {train.class}</div>
                      </div>
                    </div>
                  </div>

                  <div className="border-t border-gray-200 pt-6">
                    <h2 className="text-gray-800 mb-4">Fasilitas</h2>
                    <div className="grid grid-cols-2 gap-3">
                      {train.facilities.map((facility, index) => {
                        const Icon = facilityIcons[facility];
                        return (
                          <div key={index} className="flex items-center text-sm text-gray-700">
                            {Icon ? <Icon className="w-4 h-4 mr-2 text-green-500" /> : <span className="w-4 h-4 mr-2">✓</span>}
                            {facility}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </>
              )}

              {/* Hotel Details */}
              {hotel && (
                <>
                  <div className="mb-4">
                    <h1 className="text-gray-800 mb-2">{hotel.name}</h1>
                    <div className="flex items-center mb-2">
                      {[...Array(hotel.stars)].map((_, i) => (
                        <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                    <div className="flex items-center text-gray-600 mb-2">
                      <MapPin className="w-4 h-4 mr-1" />
                      <span className="text-sm">{hotel.location}, {hotel.city}</span>
                    </div>
                    <div className="flex items-center">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400 mr-1" />
                      <span className="text-sm text-gray-700">{hotel.rating}</span>
                      <span className="text-sm text-gray-500 ml-1">({hotel.reviews} ulasan)</span>
                    </div>
                  </div>

                  <div className="border-t border-gray-200 pt-6 mb-6">
                    <h2 className="text-gray-800 mb-3">Tentang Properti</h2>
                    <p className="text-gray-600 mb-4">{hotel.description}</p>
                    <div className="text-sm text-gray-600">
                      <span className="inline-flex items-center">
                        <MapPin className="w-4 h-4 mr-1" />
                        {hotel.distance}
                      </span>
                    </div>
                  </div>

                  <div className="border-t border-gray-200 pt-6 mb-6">
                    <h2 className="text-gray-800 mb-4">Fasilitas</h2>
                    <div className="grid grid-cols-2 gap-3">
                      {hotel.facilities.map((facility, index) => {
                        const Icon = facilityIcons[facility];
                        return (
                          <div key={index} className="flex items-center text-sm text-gray-700">
                            {Icon ? <Icon className="w-4 h-4 mr-2 text-pink-500" /> : <span className="w-4 h-4 mr-2">✓</span>}
                            {facility}
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div className="border-t border-gray-200 pt-6">
                    <h2 className="text-gray-800 mb-4">Tipe Kamar</h2>
                    <div className="space-y-3">
                      {hotel.roomTypes.map((roomType) => (
                        <label
                          key={roomType.name}
                          className={`flex items-center justify-between p-4 border-2 rounded-lg cursor-pointer transition-all ${
                            selectedRoomType === roomType.name
                              ? 'border-pink-500 bg-pink-50'
                              : 'border-gray-200 hover:border-pink-300'
                          }`}
                        >
                          <div className="flex items-center">
                            <input
                              type="radio"
                              name="roomType"
                              value={roomType.name}
                              checked={selectedRoomType === roomType.name}
                              onChange={(e) => setSelectedRoomType(e.target.value)}
                              className="mr-3"
                            />
                            <div>
                              <div className="text-gray-800">{roomType.name}</div>
                              <div className="text-sm text-gray-600">Kapasitas: {roomType.capacity} orang</div>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-pink-600">
                              Rp {roomType.price.toLocaleString('id-ID')}
                            </div>
                            <div className="text-xs text-gray-500">per malam</div>
                          </div>
                        </label>
                      ))}
                    </div>
                  </div>
                </>
              )}
            </motion.div>
          </div>

          {/* Right Column - Booking Form */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white rounded-xl shadow-lg p-6 sticky top-24"
            >
              <h2 className="text-gray-800 mb-6">Detail Pemesanan</h2>

              <div className="space-y-4 mb-6">
                {(type === 'flights' || type === 'trains') && (
                  <div>
                    <label className="block text-sm text-gray-700 mb-2">Jumlah Penumpang</label>
                    <div className="flex items-center space-x-3">
                      <button
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        className="w-10 h-10 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                      >
                        -
                      </button>
                      <input
                        type="number"
                        value={quantity}
                        onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                        className="flex-1 text-center border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        min="1"
                      />
                      <button
                        onClick={() => setQuantity(quantity + 1)}
                        className="w-10 h-10 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                      >
                        +
                      </button>
                    </div>
                  </div>
                )}

                {type === 'hotels' && (
                  <>
                    <div>
                      <label className="block text-sm text-gray-700 mb-2">
                        <Calendar className="w-4 h-4 inline mr-1" />
                        Check-in
                      </label>
                      <input
                        type="date"
                        value={checkIn}
                        onChange={(e) => setCheckIn(e.target.value)}
                        className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-pink-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-gray-700 mb-2">
                        <Calendar className="w-4 h-4 inline mr-1" />
                        Check-out
                      </label>
                      <input
                        type="date"
                        value={checkOut}
                        onChange={(e) => setCheckOut(e.target.value)}
                        className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-pink-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-gray-700 mb-2">
                        <Users className="w-4 h-4 inline mr-1" />
                        Jumlah Tamu
                      </label>
                      <input
                        type="number"
                        value={guests}
                        onChange={(e) => setGuests(Math.max(1, parseInt(e.target.value) || 1))}
                        min="1"
                        className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-pink-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-gray-700 mb-2">Jumlah Kamar</label>
                      <input
                        type="number"
                        value={rooms}
                        onChange={(e) => setRooms(Math.max(1, parseInt(e.target.value) || 1))}
                        min="1"
                        className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-pink-500"
                      />
                    </div>
                  </>
                )}
              </div>

              <div className="border-t border-gray-200 pt-4 mb-6">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-gray-600">Total Harga</span>
                  <span className="text-blue-600">
                    Rp {calculatePrice().toLocaleString('id-ID')}
                  </span>
                </div>
                {type === 'hotels' && checkIn && checkOut && (
                  <div className="text-xs text-gray-500 text-right">
                    {Math.ceil((new Date(checkOut).getTime() - new Date(checkIn).getTime()) / (1000 * 60 * 60 * 24))} malam × {rooms} kamar
                  </div>
                )}
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleBook}
                className="w-full bg-gradient-to-r from-blue-500 to-pink-500 text-white py-3 rounded-lg hover:shadow-xl transition-shadow"
              >
                Tambah ke Keranjang
              </motion.button>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};
