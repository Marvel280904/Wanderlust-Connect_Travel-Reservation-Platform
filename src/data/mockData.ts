// Mock data untuk Wanderlust Connect

export interface Flight {
  id: string;
  airline: string;
  logo: string;
  from: string;
  to: string;
  departureTime: string;
  arrivalTime: string;
  duration: string;
  price: number;
  class: 'Economy' | 'Business' | 'First Class';
  stops: number;
  facilities: string[];
  rating: number;
  reviews: number;
  image: string;
}

export interface Train {
  id: string;
  operator: string;
  logo: string;
  from: string;
  to: string;
  departureTime: string;
  arrivalTime: string;
  duration: string;
  price: number;
  class: 'Economy' | 'Executive' | 'Premium';
  facilities: string[];
  rating: number;
  reviews: number;
  image: string;
}

export interface Hotel {
  id: string;
  name: string;
  location: string;
  city: string;
  stars: number;
  price: number;
  priceUnit: 'per malam';
  rating: number;
  reviews: number;
  image: string;
  gallery: string[];
  facilities: string[];
  description: string;
  type: 'Hotel' | 'Vila' | 'Apartemen';
  distance: string;
  roomTypes: {
    name: string;
    price: number;
    capacity: number;
  }[];
}

export interface Promo {
  id: string;
  title: string;
  description: string;
  discount: string;
  code: string;
  image: string;
  validUntil: string;
}

export interface Destination {
  id: string;
  name: string;
  country: string;
  image: string;
  description: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  image: string;
  date: string;
  author: string;
}

export interface Testimonial {
  id: string;
  name: string;
  avatar: string;
  rating: number;
  comment: string;
  location: string;
}

export const flights: Flight[] = [
  {
    id: 'FL001',
    airline: 'Garuda Indonesia',
    logo: '✈️',
    from: 'Jakarta (CGK)',
    to: 'Bali (DPS)',
    departureTime: '08:00',
    arrivalTime: '10:30',
    duration: '2j 30m',
    price: 1250000,
    class: 'Economy',
    stops: 0,
    facilities: ['Bagasi 20kg', 'Makanan', 'WiFi', 'Entertainment'],
    rating: 4.5,
    reviews: 324,
    image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05'
  },
  {
    id: 'FL002',
    airline: 'Lion Air',
    logo: '🦁',
    from: 'Jakarta (CGK)',
    to: 'Bali (DPS)',
    departureTime: '10:15',
    arrivalTime: '12:50',
    duration: '2j 35m',
    price: 850000,
    class: 'Economy',
    stops: 0,
    facilities: ['Bagasi 15kg', 'Snack'],
    rating: 4.0,
    reviews: 189,
    image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05'
  },
  {
    id: 'FL003',
    airline: 'AirAsia',
    logo: '🔴',
    from: 'Jakarta (CGK)',
    to: 'Bali (DPS)',
    departureTime: '14:30',
    arrivalTime: '17:00',
    duration: '2j 30m',
    price: 750000,
    class: 'Economy',
    stops: 0,
    facilities: ['Bagasi 7kg'],
    rating: 3.8,
    reviews: 256,
    image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05'
  },
  {
    id: 'FL004',
    airline: 'Batik Air',
    logo: '🎨',
    from: 'Jakarta (CGK)',
    to: 'Bali (DPS)',
    departureTime: '16:45',
    arrivalTime: '19:20',
    duration: '2j 35m',
    price: 950000,
    class: 'Economy',
    stops: 0,
    facilities: ['Bagasi 20kg', 'Makanan', 'WiFi'],
    rating: 4.3,
    reviews: 412,
    image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05'
  },
  {
    id: 'FL005',
    airline: 'Garuda Indonesia',
    logo: '✈️',
    from: 'Jakarta (CGK)',
    to: 'Bali (DPS)',
    departureTime: '19:00',
    arrivalTime: '21:30',
    duration: '2j 30m',
    price: 1450000,
    class: 'Business',
    stops: 0,
    facilities: ['Bagasi 30kg', 'Makanan Premium', 'WiFi', 'Entertainment', 'Lounge'],
    rating: 4.8,
    reviews: 198,
    image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05'
  },
  {
    id: 'FL006',
    airline: 'Citilink',
    logo: '🟢',
    from: 'Jakarta (CGK)',
    to: 'Bali (DPS)',
    departureTime: '06:30',
    arrivalTime: '09:00',
    duration: '2j 30m',
    price: 800000,
    class: 'Economy',
    stops: 0,
    facilities: ['Bagasi 20kg', 'Snack'],
    rating: 4.1,
    reviews: 287,
    image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05'
  }
];

export const trains: Train[] = [
  {
    id: 'TR001',
    operator: 'Argo Bromo Anggrek',
    logo: '🚄',
    from: 'Jakarta (GMR)',
    to: 'Surabaya (SBI)',
    departureTime: '18:00',
    arrivalTime: '05:30',
    duration: '11j 30m',
    price: 350000,
    class: 'Executive',
    facilities: ['AC', 'Reclining Seat', 'Makanan', 'Power Outlet'],
    rating: 4.6,
    reviews: 542,
    image: 'https://images.unsplash.com/photo-1474487548417-781cb71495f3'
  },
  {
    id: 'TR002',
    operator: 'Argo Parahyangan',
    logo: '🚄',
    from: 'Jakarta (GMR)',
    to: 'Bandung (BD)',
    departureTime: '07:00',
    arrivalTime: '10:30',
    duration: '3j 30m',
    price: 150000,
    class: 'Executive',
    facilities: ['AC', 'Reclining Seat', 'Snack', 'Power Outlet'],
    rating: 4.5,
    reviews: 628,
    image: 'https://images.unsplash.com/photo-1474487548417-781cb71495f3'
  },
  {
    id: 'TR003',
    operator: 'Bima',
    logo: '🚂',
    from: 'Jakarta (GMR)',
    to: 'Surabaya (SBI)',
    departureTime: '19:30',
    arrivalTime: '07:00',
    duration: '11j 30m',
    price: 250000,
    class: 'Economy',
    facilities: ['AC', 'Reclining Seat'],
    rating: 4.2,
    reviews: 391,
    image: 'https://images.unsplash.com/photo-1474487548417-781cb71495f3'
  },
  {
    id: 'TR004',
    operator: 'Turangga',
    logo: '🚄',
    from: 'Jakarta (GMR)',
    to: 'Surabaya (SBI)',
    departureTime: '09:00',
    arrivalTime: '20:30',
    duration: '11j 30m',
    price: 320000,
    class: 'Executive',
    facilities: ['AC', 'Reclining Seat', 'Makanan', 'Power Outlet'],
    rating: 4.4,
    reviews: 456,
    image: 'https://images.unsplash.com/photo-1474487548417-781cb71495f3'
  }
];

export const hotels: Hotel[] = [
  {
    id: 'HT001',
    name: 'The Laguna Resort & Spa',
    location: 'Nusa Dua',
    city: 'Bali',
    stars: 5,
    price: 2500000,
    priceUnit: 'per malam',
    rating: 4.8,
    reviews: 1234,
    image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b',
    gallery: [
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b',
      'https://images.unsplash.com/photo-1566073771259-6a8506099945',
      'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9'
    ],
    facilities: ['Kolam Renang', 'WiFi Gratis', 'Spa', 'Restaurant', 'Gym', 'Beach Access', 'Room Service'],
    description: 'Resort mewah dengan pemandangan pantai yang menakjubkan, dilengkapi dengan fasilitas spa world-class dan restoran fine dining.',
    type: 'Hotel',
    distance: '15 km dari pusat kota',
    roomTypes: [
      { name: 'Deluxe Room', price: 2500000, capacity: 2 },
      { name: 'Ocean View Suite', price: 4500000, capacity: 3 },
      { name: 'Presidential Suite', price: 8500000, capacity: 4 }
    ]
  },
  {
    id: 'HT002',
    name: 'Villa Serene Paradise',
    location: 'Ubud',
    city: 'Bali',
    stars: 4,
    price: 1800000,
    priceUnit: 'per malam',
    rating: 4.7,
    reviews: 856,
    image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811',
    gallery: [
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811',
      'https://images.unsplash.com/photo-1602002418082-a4443e081dd1',
      'https://images.unsplash.com/photo-1615873968403-89e068629265'
    ],
    facilities: ['Private Pool', 'WiFi Gratis', 'Kitchen', 'Garden View', 'BBQ Area'],
    description: 'Vila private dengan kolam renang pribadi di tengah sawah Ubud yang hijau, sempurna untuk liburan romantis atau keluarga.',
    type: 'Vila',
    distance: '5 km dari pusat kota',
    roomTypes: [
      { name: '2 Bedroom Villa', price: 1800000, capacity: 4 },
      { name: '3 Bedroom Villa', price: 2800000, capacity: 6 }
    ]
  },
  {
    id: 'HT003',
    name: 'Grand Hyatt Jakarta',
    location: 'Sudirman',
    city: 'Jakarta',
    stars: 5,
    price: 2200000,
    priceUnit: 'per malam',
    rating: 4.6,
    reviews: 2103,
    image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb',
    gallery: [
      'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb',
      'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa',
      'https://images.unsplash.com/photo-1578683010236-d716f9a3f461'
    ],
    facilities: ['Kolam Renang', 'WiFi Gratis', 'Spa', 'Restaurant', 'Gym', 'Meeting Rooms', 'Concierge'],
    description: 'Hotel bintang lima di jantung Jakarta dengan akses mudah ke pusat bisnis dan hiburan.',
    type: 'Hotel',
    distance: '1 km dari pusat kota',
    roomTypes: [
      { name: 'Grand Room', price: 2200000, capacity: 2 },
      { name: 'Club Room', price: 3500000, capacity: 2 },
      { name: 'Presidential Suite', price: 12000000, capacity: 4 }
    ]
  },
  {
    id: 'HT004',
    name: 'Beachfront Apartment Ancol',
    location: 'Ancol',
    city: 'Jakarta',
    stars: 3,
    price: 850000,
    priceUnit: 'per malam',
    rating: 4.3,
    reviews: 487,
    image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267',
    gallery: [
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267',
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2',
      'https://images.unsplash.com/photo-1574362848149-11496d93a7c7'
    ],
    facilities: ['WiFi Gratis', 'Kitchen', 'Sea View', 'Parking', 'Security 24/7'],
    description: 'Apartemen modern dengan pemandangan laut, dilengkapi dapur lengkap untuk kenyamanan seperti di rumah.',
    type: 'Apartemen',
    distance: '8 km dari pusat kota',
    roomTypes: [
      { name: '1 Bedroom', price: 850000, capacity: 2 },
      { name: '2 Bedroom', price: 1350000, capacity: 4 }
    ]
  },
  {
    id: 'HT005',
    name: 'Mountain View Resort',
    location: 'Lembang',
    city: 'Bandung',
    stars: 4,
    price: 1500000,
    priceUnit: 'per malam',
    rating: 4.5,
    reviews: 672,
    image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4',
    gallery: [
      'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4',
      'https://images.unsplash.com/photo-1587985064135-0366536eab42',
      'https://images.unsplash.com/photo-1596436889106-be35e843f974'
    ],
    facilities: ['Kolam Renang', 'WiFi Gratis', 'Restaurant', 'Mountain View', 'Hot Spring', 'Kids Club'],
    description: 'Resort pegunungan yang sejuk dengan pemandangan indah dan fasilitas hot spring alami.',
    type: 'Hotel',
    distance: '12 km dari pusat kota',
    roomTypes: [
      { name: 'Superior Room', price: 1500000, capacity: 2 },
      { name: 'Family Suite', price: 2500000, capacity: 4 }
    ]
  },
  {
    id: 'HT006',
    name: 'The Ritz-Carlton Bali',
    location: 'Nusa Dua',
    city: 'Bali',
    stars: 5,
    price: 5500000,
    priceUnit: 'per malam',
    rating: 4.9,
    reviews: 1876,
    image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d',
    gallery: [
      'https://images.unsplash.com/photo-1571896349842-33c89424de2d',
      'https://images.unsplash.com/photo-1584132967334-10e028bd69f7',
      'https://images.unsplash.com/photo-1590490360182-c33d57733427'
    ],
    facilities: ['Kolam Renang Infinity', 'WiFi Gratis', 'Spa', 'Fine Dining', 'Gym', 'Beach Club', 'Butler Service'],
    description: 'Luxury resort dengan layanan butler pribadi dan pemandangan samudra yang spektakuler.',
    type: 'Hotel',
    distance: '18 km dari pusat kota',
    roomTypes: [
      { name: 'Deluxe Ocean View', price: 5500000, capacity: 2 },
      { name: 'The Ritz-Carlton Suite', price: 12000000, capacity: 3 },
      { name: 'Villa with Private Pool', price: 25000000, capacity: 4 }
    ]
  }
];

export const promos: Promo[] = [
  {
    id: 'PR001',
    title: 'Flash Sale Bali!',
    description: 'Diskon hingga 50% untuk penerbangan ke Bali',
    discount: '50%',
    code: 'BALI50',
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4',
    validUntil: '31 Desember 2025'
  },
  {
    id: 'PR002',
    title: 'Hotel Spesial Lebaran',
    description: 'Potongan 30% untuk booking hotel',
    discount: '30%',
    code: 'LEBARAN30',
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945',
    validUntil: '15 November 2025'
  },
  {
    id: 'PR003',
    title: 'Kereta Hemat',
    description: 'Cashback 100rb untuk perjalanan kereta',
    discount: 'Rp 100.000',
    code: 'KERETA100',
    image: 'https://images.unsplash.com/photo-1474487548417-781cb71495f3',
    validUntil: '30 November 2025'
  }
];

export const destinations: Destination[] = [
  {
    id: 'DS001',
    name: 'Bali',
    country: 'Indonesia',
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4',
    description: 'Pulau dewata dengan pantai eksotis dan budaya yang kaya'
  },
  {
    id: 'DS002',
    name: 'Yogyakarta',
    country: 'Indonesia',
    image: 'https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b',
    description: 'Kota budaya dengan candi megah dan kuliner legendaris'
  },
  {
    id: 'DS003',
    name: 'Raja Ampat',
    country: 'Indonesia',
    image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19',
    description: 'Surga diving dengan keindahan bawah laut terbaik di dunia'
  },
  {
    id: 'DS004',
    name: 'Lombok',
    country: 'Indonesia',
    image: 'https://images.unsplash.com/photo-1523731407965-2430cd12f5e4',
    description: 'Pantai-pantai tersembunyi dan Gunung Rinjani yang menawan'
  },
  {
    id: 'DS005',
    name: 'Bandung',
    country: 'Indonesia',
    image: 'https://images.unsplash.com/photo-1587474260584-136574528ed5',
    description: 'Kota kembang dengan udara sejuk dan factory outlet'
  },
  {
    id: 'DS006',
    name: 'Labuan Bajo',
    country: 'Indonesia',
    image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5',
    description: 'Gerbang menuju Komodo dan pulau-pulau eksotis'
  }
];

export const blogPosts: BlogPost[] = [
  {
    id: 'BL001',
    title: 'Top 10 Pantai Tersembunyi di Indonesia',
    excerpt: 'Jelajahi pantai-pantai indah yang belum banyak dikunjungi wisatawan',
    image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19',
    date: '15 Oktober 2025',
    author: 'Travel Writer'
  },
  {
    id: 'BL002',
    title: 'Tips Liburan Hemat tapi Tetap Mewah',
    excerpt: 'Cara pintar berlibur dengan budget terbatas',
    image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05',
    date: '20 Oktober 2025',
    author: 'Budget Traveler'
  },
  {
    id: 'BL003',
    title: 'Panduan Lengkap Wisata Kuliner Bali',
    excerpt: 'Dari warung lokal hingga fine dining terbaik',
    image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1',
    date: '25 Oktober 2025',
    author: 'Food Explorer'
  }
];

export const testimonials: Testimonial[] = [
  {
    id: 'TS001',
    name: 'Sarah Johnson',
    avatar: '👩🏻',
    rating: 5,
    comment: 'Pengalaman booking yang sangat mudah! Saya menemukan penerbangan termurah dalam hitungan menit.',
    location: 'Jakarta'
  },
  {
    id: 'TS002',
    name: 'Budi Santoso',
    avatar: '👨🏻',
    rating: 5,
    comment: 'Hotel yang saya pesan melalui platform ini luar biasa! Sesuai dengan foto dan deskripsi.',
    location: 'Surabaya'
  },
  {
    id: 'TS003',
    name: 'Maya Putri',
    avatar: '👩🏻',
    rating: 4,
    comment: 'Pelayanan customer service sangat responsif. Recommended!',
    location: 'Bandung'
  }
];