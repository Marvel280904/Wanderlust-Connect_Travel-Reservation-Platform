import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SlidersHorizontal, X, Star, Plane, Clock, ChevronDown, ChevronUp } from 'lucide-react';
import type { Flight, Train, Hotel } from '../data/mockData';
import { flights, trains, hotels } from '../data/mockData';
import { useBooking } from '../contexts/BookingContext';
import { toast } from 'sonner';

interface SearchResultsPageProps {
  type: 'flights' | 'trains' | 'hotels';
  onNavigate: (page: string, data?: any) => void;
  searchParams?: any;
}

export const SearchResultsPage: React.FC<SearchResultsPageProps> = ({ type, onNavigate, searchParams }) => {
  const [showFilters, setShowFilters] = useState(false);
  const [sortBy, setSortBy] = useState<'price-low' | 'price-high' | 'rating' | 'duration'>('price-low');
  const { addBooking } = useBooking();
  
  const [filters, setFilters] = useState({
    priceRange: [0, 10000000],
    airlines: [] as string[],
    stops: [] as number[],
    class: [] as string[],
    rating: 0,
    facilities: [] as string[],
    stars: [] as number[]
  });

  const allItems = type === 'flights' ? flights : type === 'trains' ? trains : hotels;

  const filteredAndSortedItems = useMemo(() => {
    let items = [...allItems];

    // Apply filters
    items = items.filter(item => {
      const price = item.price;
      if (price < filters.priceRange[0] || price > filters.priceRange[1]) return false;

      if (filters.rating > 0 && item.rating < filters.rating) return false;

      if (type === 'flights') {
        const flight = item as Flight;
        if (filters.airlines.length > 0 && !filters.airlines.includes(flight.airline)) return false;
        if (filters.stops.length > 0 && !filters.stops.includes(flight.stops)) return false;
        if (filters.class.length > 0 && !filters.class.includes(flight.class)) return false;
      }

      if (type === 'trains') {
        const train = item as Train;
        if (filters.class.length > 0 && !filters.class.includes(train.class)) return false;
      }

      if (type === 'hotels') {
        const hotel = item as Hotel;
        if (filters.stars.length > 0 && !filters.stars.includes(hotel.stars)) return false;
        if (filters.facilities.length > 0) {
          const hasAllFacilities = filters.facilities.every(f => hotel.facilities.includes(f));
          if (!hasAllFacilities) return false;
        }
      }

      return true;
    });

    // Apply sorting
    items.sort((a, b) => {
      switch (sortBy) {
        case 'price-low':
          return a.price - b.price;
        case 'price-high':
          return b.price - a.price;
        case 'rating':
          return b.rating - a.rating;
        case 'duration':
          if (type !== 'hotels') {
            const durationA = parseInt((a as Flight | Train).duration);
            const durationB = parseInt((b as Flight | Train).duration);
            return durationA - durationB;
          }
          return 0;
        default:
          return 0;
      }
    });

    return items;
  }, [allItems, filters, sortBy, type]);

  const handleBookNow = (item: Flight | Train | Hotel) => {
    addBooking({
      id: item.id,
      type: type === 'flights' ? 'flight' : type === 'trains' ? 'train' : 'hotel',
      data: item,
      quantity: 1
    });
    toast.success('Ditambahkan ke keranjang!');
  };

  const toggleFilter = (filterType: string, value: any) => {
    setFilters(prev => {
      const currentArray = prev[filterType as keyof typeof prev] as any[];
      const newArray = currentArray.includes(value)
        ? currentArray.filter(item => item !== value)
        : [...currentArray, value];
      return { ...prev, [filterType]: newArray };
    });
  };

  const FilterSection: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => {
    const [isOpen, setIsOpen] = useState(true);
    return (
      <div className="border-b border-gray-200 pb-4 mb-4">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center justify-between w-full text-left mb-3"
        >
          <span className="text-gray-800">{title}</span>
          {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
            >
              {children}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-500 to-pink-500 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="mb-2">
            {type === 'flights' ? 'Penerbangan' : type === 'trains' ? 'Kereta Api' : 'Hotel & Akomodasi'}
          </h1>
          <p className="text-white/90">
            {filteredAndSortedItems.length} hasil ditemukan
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Mobile Filter Button */}
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="lg:hidden flex items-center justify-center space-x-2 bg-white px-4 py-3 rounded-lg shadow-md"
          >
            <SlidersHorizontal className="w-5 h-5" />
            <span>Filter</span>
          </button>

          {/* Filters Sidebar */}
          <AnimatePresence>
            {(showFilters || window.innerWidth >= 1024) && (
              <motion.div
                initial={{ x: -300, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: -300, opacity: 0 }}
                className="lg:w-80 bg-white rounded-lg shadow-md p-6 h-fit lg:sticky lg:top-24"
              >
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-gray-800">Filter</h2>
                  <button
                    onClick={() => setShowFilters(false)}
                    className="lg:hidden"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Price Range */}
                <FilterSection title="Harga">
                  <div className="space-y-3">
                    <input
                      type="range"
                      min="0"
                      max="10000000"
                      step="100000"
                      value={filters.priceRange[1]}
                      onChange={(e) => setFilters(prev => ({ ...prev, priceRange: [0, parseInt(e.target.value)] }))}
                      className="w-full"
                    />
                    <div className="text-sm text-gray-600">
                      Rp 0 - Rp {filters.priceRange[1].toLocaleString('id-ID')}
                    </div>
                  </div>
                </FilterSection>

                {/* Flight Filters */}
                {type === 'flights' && (
                  <>
                    <FilterSection title="Maskapai">
                      <div className="space-y-2">
                        {['Garuda Indonesia', 'Lion Air', 'AirAsia', 'Batik Air', 'Citilink'].map(airline => (
                          <label key={airline} className="flex items-center cursor-pointer">
                            <input
                              type="checkbox"
                              checked={filters.airlines.includes(airline)}
                              onChange={() => toggleFilter('airlines', airline)}
                              className="mr-2"
                            />
                            <span className="text-sm text-gray-700">{airline}</span>
                          </label>
                        ))}
                      </div>
                    </FilterSection>

                    <FilterSection title="Transit">
                      <div className="space-y-2">
                        {[0, 1, 2].map(stops => (
                          <label key={stops} className="flex items-center cursor-pointer">
                            <input
                              type="checkbox"
                              checked={filters.stops.includes(stops)}
                              onChange={() => toggleFilter('stops', stops)}
                              className="mr-2"
                            />
                            <span className="text-sm text-gray-700">
                              {stops === 0 ? 'Langsung' : `${stops} Transit`}
                            </span>
                          </label>
                        ))}
                      </div>
                    </FilterSection>
                  </>
                )}

                {/* Hotel Filters */}
                {type === 'hotels' && (
                  <>
                    <FilterSection title="Bintang">
                      <div className="space-y-2">
                        {[5, 4, 3].map(star => (
                          <label key={star} className="flex items-center cursor-pointer">
                            <input
                              type="checkbox"
                              checked={filters.stars.includes(star)}
                              onChange={() => toggleFilter('stars', star)}
                              className="mr-2"
                            />
                            <span className="text-sm text-gray-700 flex items-center">
                              {star} <Star className="w-3 h-3 fill-yellow-400 text-yellow-400 ml-1" />
                            </span>
                          </label>
                        ))}
                      </div>
                    </FilterSection>

                    <FilterSection title="Fasilitas">
                      <div className="space-y-2">
                        {['WiFi Gratis', 'Kolam Renang', 'Spa', 'Restaurant', 'Gym'].map(facility => (
                          <label key={facility} className="flex items-center cursor-pointer">
                            <input
                              type="checkbox"
                              checked={filters.facilities.includes(facility)}
                              onChange={() => toggleFilter('facilities', facility)}
                              className="mr-2"
                            />
                            <span className="text-sm text-gray-700">{facility}</span>
                          </label>
                        ))}
                      </div>
                    </FilterSection>
                  </>
                )}

                {/* Rating */}
                <FilterSection title="Rating Minimum">
                  <div className="space-y-2">
                    {[4.5, 4.0, 3.5].map(rating => (
                      <label key={rating} className="flex items-center cursor-pointer">
                        <input
                          type="radio"
                          name="rating"
                          checked={filters.rating === rating}
                          onChange={() => setFilters(prev => ({ ...prev, rating }))}
                          className="mr-2"
                        />
                        <span className="text-sm text-gray-700 flex items-center">
                          {rating} <Star className="w-3 h-3 fill-yellow-400 text-yellow-400 ml-1" /> ke atas
                        </span>
                      </label>
                    ))}
                  </div>
                </FilterSection>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Results */}
          <div className="flex-1">
            {/* Sort */}
            <div className="bg-white rounded-lg shadow-md p-4 mb-6 flex items-center justify-between">
              <span className="text-gray-700">Urutkan:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="price-low">Harga Terendah</option>
                <option value="price-high">Harga Tertinggi</option>
                <option value="rating">Rating Tertinggi</option>
                {type !== 'hotels' && <option value="duration">Durasi Terpendek</option>}
              </select>
            </div>

            {/* Results List */}
            <div className="space-y-4">
              {filteredAndSortedItems.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  whileHover={{ y: -4 }}
                  className="bg-white rounded-lg shadow-md overflow-hidden cursor-pointer"
                  onClick={() => onNavigate('detail', { type, item })}
                >
                  <div className="flex flex-col md:flex-row">
                    {/* Image */}
                    <div className="md:w-64 h-48 md:h-auto">
                      <img src={item.image} alt="" className="w-full h-full object-cover" />
                    </div>

                    {/* Content */}
                    <div className="flex-1 p-6">
                      <div className="flex flex-col md:flex-row md:items-start md:justify-between">
                        <div className="flex-1">
                          {type === 'flights' && (
                            <>
                              <div className="flex items-center mb-2">
                                <span className="text-2xl mr-2">{(item as Flight).logo}</span>
                                <h3 className="text-gray-800">{(item as Flight).airline}</h3>
                              </div>
                              <div className="flex items-center space-x-4 mb-3">
                                <div>
                                  <div className="text-gray-800">{(item as Flight).departureTime}</div>
                                  <div className="text-sm text-gray-500">{(item as Flight).from}</div>
                                </div>
                                <div className="flex-1 flex items-center">
                                  <div className="h-px bg-gray-300 flex-1"></div>
                                  <Plane className="w-4 h-4 mx-2 text-gray-400" />
                                  <div className="h-px bg-gray-300 flex-1"></div>
                                </div>
                                <div>
                                  <div className="text-gray-800">{(item as Flight).arrivalTime}</div>
                                  <div className="text-sm text-gray-500">{(item as Flight).to}</div>
                                </div>
                              </div>
                              <div className="flex items-center text-sm text-gray-600 mb-2">
                                <Clock className="w-4 h-4 mr-1" />
                                <span>{(item as Flight).duration}</span>
                                <span className="mx-2">•</span>
                                <span>{(item as Flight).stops === 0 ? 'Langsung' : `${(item as Flight).stops} Transit`}</span>
                                <span className="mx-2">•</span>
                                <span>{(item as Flight).class}</span>
                              </div>
                            </>
                          )}

                          {type === 'trains' && (
                            <>
                              <h3 className="text-gray-800 mb-2">{(item as Train).operator}</h3>
                              <div className="flex items-center space-x-4 mb-3">
                                <div>
                                  <div className="text-gray-800">{(item as Train).departureTime}</div>
                                  <div className="text-sm text-gray-500">{(item as Train).from}</div>
                                </div>
                                <div className="flex-1 h-px bg-gray-300"></div>
                                <div>
                                  <div className="text-gray-800">{(item as Train).arrivalTime}</div>
                                  <div className="text-sm text-gray-500">{(item as Train).to}</div>
                                </div>
                              </div>
                              <div className="text-sm text-gray-600 mb-2">
                                {(item as Train).duration} • {(item as Train).class}
                              </div>
                            </>
                          )}

                          {type === 'hotels' && (
                            <>
                              <h3 className="text-gray-800 mb-1">{(item as Hotel).name}</h3>
                              <div className="flex items-center mb-2">
                                {[...Array((item as Hotel).stars)].map((_, i) => (
                                  <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                                ))}
                                <span className="ml-2 text-sm text-gray-600">{(item as Hotel).location}, {(item as Hotel).city}</span>
                              </div>
                              <p className="text-sm text-gray-600 mb-2">{(item as Hotel).description}</p>
                            </>
                          )}

                          <div className="flex items-center">
                            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400 mr-1" />
                            <span className="text-sm text-gray-700">{item.rating}</span>
                            <span className="text-sm text-gray-500 ml-1">({item.reviews} ulasan)</span>
                          </div>
                        </div>

                        <div className="mt-4 md:mt-0 md:ml-6 flex flex-col items-end">
                          <div className="text-right mb-3">
                            <div className="text-sm text-gray-500 mb-1">Mulai dari</div>
                            <div className="text-blue-600 mb-1">
                              Rp {item.price.toLocaleString('id-ID')}
                            </div>
                            {type === 'hotels' && (
                              <div className="text-xs text-gray-500">per malam</div>
                            )}
                          </div>
                          <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={(e) => {
                              e.stopPropagation();
                              handleBookNow(item);
                            }}
                            className="bg-gradient-to-r from-blue-500 to-pink-500 text-white px-6 py-2 rounded-lg hover:shadow-lg transition-shadow"
                          >
                            Pesan
                          </motion.button>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {filteredAndSortedItems.length === 0 && (
              <div className="text-center py-12">
                <p className="text-gray-500">Tidak ada hasil yang sesuai dengan filter Anda.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
