// MEBEL VA TEXNIKA - To'liq real rasmlar bilan

export const furniture = [
  // UXLASH XONASI
  {
    id: 'bed-single',
    name: 'Yotoq (1 kishilik)',
    type: 'bed',
    category: 'bedroom',
    price: 150,
    dailyCoins: 2,
    description: 'Shinam bir kishilik yotoq',
    image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80',
    icon: '🛏️',
    dimensions: { width: 1, length: 2, height: 0.5 }
  },
  {
    id: 'bed-double',
    name: 'Yotoq (2 kishilik)',
    type: 'bed',
    category: 'bedroom',
    price: 250,
    dailyCoins: 3,
    description: 'Katta ikki kishilik yotoq',
    image: 'https://images.unsplash.com/photo-1505693314120-0d443867891c?auto=format&fit=crop&w=1200&q=80',
    icon: '🛏️',
    dimensions: { width: 1.6, length: 2, height: 0.5 }
  },
  {
    id: 'wardrobe',
    name: 'Shkaf',
    type: 'wardrobe',
    category: 'bedroom',
    price: 180,
    dailyCoins: 2,
    description: 'Katta kiyim shkafi',
    image: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=1200&q=80',
    icon: '🚪',
    dimensions: { width: 1.2, length: 0.6, height: 2 }
  },
  {
    id: 'nightstand',
    name: 'Tungi stol',
    type: 'table',
    category: 'bedroom',
    price: 80,
    dailyCoins: 1,
    description: 'Yotoq yonidagi kichik stol',
    image: 'https://images.unsplash.com/photo-1557980560-8f8e1e4b1790?auto=format&fit=crop&w=1200&q=80',
    icon: '🪑',
    dimensions: { width: 0.5, length: 0.4, height: 0.6 }
  },

  // ISH XONASI
  {
    id: 'desk-simple',
    name: 'Oddiy ish stoli',
    type: 'desk',
    category: 'office',
    price: 120,
    dailyCoins: 2,
    description: 'O\'qish va ishlash uchun stol',
    image: 'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&w=1200&q=80',
    icon: '🖥️',
    dimensions: { width: 1.2, length: 0.7, height: 0.75 }
  },
  {
    id: 'desk-gaming',
    name: 'Gaming stoli',
    type: 'desk',
    category: 'office',
    price: 280,
    dailyCoins: 4,
    description: 'Keng gaming stoli',
    image: 'https://images.unsplash.com/photo-1593062096033-9a26b09da705?auto=format&fit=crop&w=1200&q=80',
    icon: '🎮',
    dimensions: { width: 1.5, length: 0.8, height: 0.75 }
  },
  {
    id: 'office-chair',
    name: 'Ofis stuli',
    type: 'chair',
    category: 'office',
    price: 130,
    dailyCoins: 2,
    description: 'Qulay ofis stuli',
    image: 'https://images.unsplash.com/photo-1580480055273-228ff5388ef8?auto=format&fit=crop&w=1200&q=80',
    icon: '💺',
    dimensions: { width: 0.6, length: 0.6, height: 1.2 }
  },
  {
    id: 'gaming-chair',
    name: 'Gaming stuli',
    type: 'chair',
    category: 'office',
    price: 220,
    dailyCoins: 3,
    description: 'Professional gaming stuli',
    image: 'https://images.unsplash.com/photo-1598550476439-6847785fcea6?auto=format&fit=crop&w=1200&q=80',
    icon: '🪑',
    dimensions: { width: 0.7, length: 0.7, height: 1.3 }
  },
  {
    id: 'bookshelf',
    name: 'Kitob javoni',
    type: 'shelf',
    category: 'office',
    price: 150,
    dailyCoins: 2,
    description: 'Kitoblar uchun javon',
    image: 'https://images.unsplash.com/photo-1594620302200-9a762244a156?auto=format&fit=crop&w=1200&q=80',
    icon: '📚',
    dimensions: { width: 1, length: 0.3, height: 1.8 }
  },

  // TEXNIKA
  {
    id: 'laptop',
    name: 'Noutbuk',
    type: 'laptop',
    category: 'electronics',
    price: 550,
    dailyCoins: 5,
    description: 'Zamonaviy noutbuk',
    image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=1200&q=80',
    icon: '💻',
    dimensions: { width: 0.35, length: 0.25, height: 0.02 }
  },
  {
    id: 'computer-basic',
    name: 'Oddiy kompyuter',
    type: 'computer',
    category: 'electronics',
    price: 850,
    dailyCoins: 7,
    description: 'Ish uchun kompyuter',
    image: 'https://images.unsplash.com/photo-1587202372634-32705e3bf49c?auto=format&fit=crop&w=1200&q=80',
    icon: '🖥️',
    dimensions: { width: 0.5, length: 0.5, height: 0.5 }
  },
  {
    id: 'computer-gaming',
    name: 'Gaming kompyuter',
    type: 'gaming-computer',
    category: 'electronics',
    price: 1600,
    dailyCoins: 12,
    description: 'Quvvatli gaming PC',
    image: 'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?auto=format&fit=crop&w=1200&q=80',
    icon: '🎮',
    dimensions: { width: 0.5, length: 0.5, height: 0.6 }
  },
  {
    id: 'monitor-24',
    name: 'Monitor 24"',
    type: 'monitor',
    category: 'electronics',
    price: 280,
    dailyCoins: 3,
    description: '24 dyuymli monitor',
    image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=1200&q=80',
    icon: '🖥️',
    dimensions: { width: 0.55, length: 0.2, height: 0.4 }
  },
  {
    id: 'monitor-curved',
    name: 'Curved Monitor 34"',
    type: 'monitor',
    category: 'electronics',
    price: 650,
    dailyCoins: 6,
    description: 'Katta curved monitor',
    image: 'https://images.unsplash.com/photo-1585792180666-f7347c490ee2?auto=format&fit=crop&w=1200&q=80',
    icon: '🖥️',
    dimensions: { width: 0.8, length: 0.25, height: 0.45 }
  },

  // O'YIN XONASI
  {
    id: 'playstation-5',
    name: 'PlayStation 5',
    type: 'playstation',
    category: 'gaming',
    price: 650,
    dailyCoins: 8,
    description: 'PS5 konsol',
    image: 'https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?auto=format&fit=crop&w=1200&q=80',
    icon: '🎮',
    dimensions: { width: 0.39, length: 0.26, height: 0.1 }
  },
  {
    id: 'xbox-series-x',
    name: 'Xbox Series X',
    type: 'xbox',
    category: 'gaming',
    price: 650,
    dailyCoins: 8,
    description: 'Xbox Series X konsol',
    image: 'https://images.unsplash.com/photo-1621259182978-fbf93132d53d?auto=format&fit=crop&w=1200&q=80',
    icon: '🎮',
    dimensions: { width: 0.15, length: 0.15, height: 0.3 }
  },
  {
    id: 'vr-headset',
    name: 'VR Headset',
    type: 'vr',
    category: 'gaming',
    price: 480,
    dailyCoins: 6,
    description: 'Virtual reality headset',
    image: 'https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?auto=format&fit=crop&w=1200&q=80',
    icon: '🥽',
    dimensions: { width: 0.2, length: 0.25, height: 0.15 }
  },
  {
    id: 'gaming-controller',
    name: 'Gaming Controller',
    type: 'controller',
    category: 'gaming',
    price: 85,
    dailyCoins: 1,
    description: 'Wireless controller',
    image: 'https://images.unsplash.com/photo-1606503153255-59d8b8b82176?auto=format&fit=crop&w=1200&q=80',
    icon: '🎮',
    dimensions: { width: 0.15, length: 0.1, height: 0.05 }
  },

  // YASHASH XONASI
  {
    id: 'sofa-2seat',
    name: "Divan (2 o'rinli)",
    type: 'sofa',
    category: 'living_room',
    price: 380,
    dailyCoins: 3,
    description: 'Shinam ikki kishilik divan',
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1200&q=80',
    icon: '🛋️',
    dimensions: { width: 1.6, length: 0.9, height: 0.85 }
  },
  {
    id: 'sofa-3seat',
    name: "Divan (3 o'rinli)",
    type: 'sofa',
    category: 'living_room',
    price: 550,
    dailyCoins: 4,
    description: 'Katta uch kishilik divan',
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1200&q=80',
    icon: '🛋️',
    dimensions: { width: 2.2, length: 0.9, height: 0.85 }
  },
  {
    id: 'tv-43',
    name: 'TV 43 dyuym',
    type: 'tv',
    category: 'electronics',
    price: 420,
    dailyCoins: 5,
    description: '43" Smart TV',
    image: 'https://images.unsplash.com/photo-1593784991095-a205069470b6?auto=format&fit=crop&w=1200&q=80',
    icon: '📺',
    dimensions: { width: 0.97, length: 0.08, height: 0.57 }
  },
  {
    id: 'tv-65',
    name: 'TV 65 dyuym',
    type: 'tv',
    category: 'electronics',
    price: 850,
    dailyCoins: 8,
    description: '65" 4K Smart TV',
    image: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&w=1200&q=80',
    icon: '📺',
    dimensions: { width: 1.45, length: 0.08, height: 0.84 }
  },
  {
    id: 'coffee-table',
    name: 'Kofe stoli',
    type: 'table',
    category: 'living_room',
    price: 160,
    dailyCoins: 2,
    description: 'Zamonaviy kofe stoli',
    image: 'https://images.unsplash.com/photo-1532372576444-dda954194ad0?auto=format&fit=crop&w=1200&q=80',
    icon: '☕',
    dimensions: { width: 1.2, length: 0.6, height: 0.45 }
  },
  {
    id: 'armchair',
    name: 'Kreslo',
    type: 'chair',
    category: 'living_room',
    price: 220,
    dailyCoins: 2,
    description: 'Qulay kreslo',
    image: 'https://images.unsplash.com/photo-1592078615290-033ee584e267?auto=format&fit=crop&w=1200&q=80',
    icon: '🪑',
    dimensions: { width: 0.85, length: 0.9, height: 1 }
  },

  // LUX BUYUMLAR
  {
    id: 'pool-table',
    name: 'Billiard stoli',
    type: 'pool-table',
    category: 'gaming',
    price: 1350,
    dailyCoins: 15,
    description: 'Professional billiard stoli',
    image: 'https://images.unsplash.com/photo-1574068468668-a05a11f871da?auto=format&fit=crop&w=1200&q=80',
    icon: '🎱',
    dimensions: { width: 2.54, length: 1.27, height: 0.8 }
  },
  {
    id: 'piano',
    name: 'Pianino',
    type: 'piano',
    category: 'music',
    price: 2200,
    dailyCoins: 20,
    description: 'Grand pianino',
    image: 'https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?auto=format&fit=crop&w=1200&q=80',
    icon: '🎹',
    dimensions: { width: 1.5, length: 1, height: 1.2 }
  },
  {
    id: 'aquarium',
    name: 'Akvarium',
    type: 'aquarium',
    category: 'decoration',
    price: 880,
    dailyCoins: 10,
    description: 'Katta akvarium',
    image: 'https://images.unsplash.com/photo-1520990783120-6c5092be3111?auto=format&fit=crop&w=1200&q=80',
    icon: '🐠',
    dimensions: { width: 1.5, length: 0.5, height: 0.7 }
  },
  {
    id: 'treadmill',
    name: 'Yugurish trenajyor',
    type: 'fitness',
    category: 'fitness',
    price: 950,
    dailyCoins: 8,
    description: 'Professional trenajyor',
    image: 'https://images.unsplash.com/photo-1576678927484-cc907957088c?auto=format&fit=crop&w=1200&q=80',
    icon: '🏃',
    dimensions: { width: 0.9, length: 1.8, height: 1.4 }
  },

  // OSHXONA
  {
    id: 'refrigerator',
    name: 'Muzlatgich',
    type: 'refrigerator',
    category: 'kitchen',
    price: 750,
    dailyCoins: 5,
    description: 'Zamonaviy muzlatgich',
    image: 'https://images.unsplash.com/photo-1571175443880-49e1d25b2bc5?auto=format&fit=crop&w=1200&q=80',
    icon: '🧊',
    dimensions: { width: 0.7, length: 0.7, height: 1.7 }
  },
  {
    id: 'dining-table',
    name: 'Ovqat stoli',
    type: 'table',
    category: 'kitchen',
    price: 420,
    dailyCoins: 3,
    description: 'Oilaviy ovqat stoli',
    image: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=1200&q=80',
    icon: '🍽️',
    dimensions: { width: 1.8, length: 1, height: 0.75 }
  },
  {
    id: 'dining-chair',
    name: 'Ovqat stuli',
    type: 'chair',
    category: 'kitchen',
    price: 75,
    dailyCoins: 1,
    description: 'Zamonaviy stul',
    image: 'https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=1200&q=80',
    icon: '🪑',
    dimensions: { width: 0.5, length: 0.5, height: 1 }
  },
  {
    id: 'microwave',
    name: 'Mikroto\'lqinli pech',
    type: 'appliance',
    category: 'kitchen',
    price: 180,
    dailyCoins: 2,
    description: 'Mikroto\'lqinli pech',
    image: 'https://images.unsplash.com/photo-1585659722983-3a675dabf23d?auto=format&fit=crop&w=1200&q=80',
    icon: '📻',
    dimensions: { width: 0.5, length: 0.4, height: 0.3 }
  }
  ,
  {
    id: 'floor-lamp-modern',
    name: 'Zamonaviy pollamp',
    type: 'lamp',
    category: 'decoration',
    price: 95,
    dailyCoins: 1,
    description: 'Yorqin va stil pollamp, xonaga issiq ohang beradi',
    image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80',
    icon: '💡',
    dimensions: { width: 0.4, length: 0.4, height: 1.6 }
  },
  {
    id: 'area-rug-large',
    name: 'Katta gilam',
    type: 'rug',
    category: 'decoration',
    price: 140,
    dailyCoins: 1,
    description: 'Issiq va qulay katta gilam',
    image: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1200&q=80',
    icon: '🧶',
    dimensions: { width: 2, length: 3, height: 0.02 }
  },
  {
    id: 'smart-speaker',
    name: 'Smart Speaker',
    type: 'speaker',
    category: 'electronics',
    price: 130,
    dailyCoins: 2,
    description: 'Uyga aqlli ovoz yordamchisi va yaxshi ovoz',
    image: 'https://images.unsplash.com/photo-1580894908361-4b4f9b3049f8?auto=format&fit=crop&w=1200&q=80',
    icon: '🔊',
    dimensions: { width: 0.15, length: 0.15, height: 0.2 }
  },
  {
    id: 'wall-art-large',
    name: 'Devorga osiladigan san\'at asari',
    type: 'art',
    category: 'decoration',
    price: 220,
    dailyCoins: 3,
    description: 'Zamonaviy devor san\'ati, interyerni bezaydi',
    image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1200&q=80',
    icon: '🖼️',
    dimensions: { width: 1.2, length: 0.05, height: 0.8 }
  },
  {
    id: 'indoor-plant-large',
    name: 'Katta xona o\'simligi',
    type: 'plant',
    category: 'decoration',
    price: 60,
    dailyCoins: 1,
    description: 'Havo tozalovchi katta o\'simlik',
    image: 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=1200&q=80',
    icon: '🪴',
    dimensions: { width: 0.6, length: 0.6, height: 1.4 }
  },
  {
    id: 'washer-eco',
    name: 'Eco Yuvish Mashinasi',
    type: 'washer',
    category: 'appliance',
    price: 420,
    dailyCoins: 4,
    description: 'Kam energiya sarflaydigan yuvish mashinasi',
    image: 'https://images.unsplash.com/photo-1581578017428-2d95d5a8f4a9?auto=format&fit=crop&w=1200&q=80',
    icon: '🧺',
    dimensions: { width: 0.7, length: 0.7, height: 0.9 }
  },
  {
    id: 'dryer-pro',
    name: 'Dryer Pro',
    type: 'dryer',
    category: 'appliance',
    price: 380,
    dailyCoins: 3,
    description: 'Tez va samarali kiyim quritish mashinasi',
    image: 'https://images.unsplash.com/photo-1580910051070-3c4a6b2a6b95?auto=format&fit=crop&w=1200&q=80',
    icon: '🧺',
    dimensions: { width: 0.7, length: 0.7, height: 0.9 }
  },
  {
    id: 'soundbar-5.1',
    name: 'Soundbar 5.1',
    type: 'soundbar',
    category: 'electronics',
    price: 320,
    dailyCoins: 4,
    description: 'Kino kabi ovoz uchun soundbar tizimi',
    image: 'https://images.unsplash.com/photo-1518444024825-8b70b36b6f9b?auto=format&fit=crop&w=1200&q=80',
    icon: '🔊',
    dimensions: { width: 1.0, length: 0.2, height: 0.1 }
  },
  {
    id: 'nintendo-switch',
    name: 'Nintendo Switch',
    type: 'console',
    category: 'gaming',
    price: 299,
    dailyCoins: 5,
    description: 'Portativ va uy konsoli birida',
    image: 'https://images.unsplash.com/photo-1585079546110-1e8f3c3a4f2b?auto=format&fit=crop&w=1200&q=80',
    icon: '🎮',
    dimensions: { width: 0.25, length: 0.1, height: 0.05 }
  },
  {
    id: 'projector-4k',
    name: '4K Projector',
    type: 'projector',
    category: 'electronics',
    price: 1200,
    dailyCoins: 12,
    description: 'Uy kinoteatri uchun 4K proyektor',
    image: 'https://images.unsplash.com/photo-1545235617-9465a5a3b50b?auto=format&fit=crop&w=1200&q=80',
    icon: '📽️',
    dimensions: { width: 0.4, length: 0.3, height: 0.15 }
  }
];

// UYLAR - 1 xona = 4kv metr (2m x 2m)
export const houses = [
  { rooms: 1, price: 0, dailyCoins: 2, name: '1 xonali uy', description: 'Boshlang\'ich uy - 1 katta xona (4kv.m)', sqm: 4 },
  { rooms: 2, price: 350, dailyCoins: 4, name: '2 xonali uy', description: '2 xona (8kv.m)', sqm: 8 },
  { rooms: 3, price: 700, dailyCoins: 6, name: '3 xonali uy', description: '3 xona (12kv.m)', sqm: 12 },
  { rooms: 4, price: 1100, dailyCoins: 8, name: '4 xonali uy', description: '4 xona (16kv.m) - Garaj ochiladi', sqm: 16 },
  { rooms: 5, price: 1650, dailyCoins: 10, name: '5 xonali uy', description: '5 xona (20kv.m)', sqm: 20 },
  { rooms: 6, price: 2300, dailyCoins: 12, name: '6 xonali uy', description: '6 xona (24kv.m)', sqm: 24 },
  { rooms: 7, price: 3100, dailyCoins: 14, name: '7 xonali uy', description: '7 xona (28kv.m)', sqm: 28 },
  { rooms: 8, price: 4000, dailyCoins: 16, name: '8 xonali uy', description: '8 xona (32kv.m)', sqm: 32 },
  { rooms: 9, price: 5000, dailyCoins: 18, name: '9 xonali uy', description: '9 xona (36kv.m)', sqm: 36 },
  { rooms: 10, price: 6200, dailyCoins: 20, name: '10 xonali uy', description: '10 xona (40kv.m)', sqm: 40 },
  { rooms: 11, price: 7500, dailyCoins: 22, name: '11 xonali uy', description: '11 xona (44kv.m)', sqm: 44 },
  { rooms: 12, price: 9000, dailyCoins: 25, name: '12 xonali uy', description: '12 xona (48kv.m) - Maksimal', sqm: 48 }
];

// GARAJLAR - 4 xonadan keyin
export const garages = [
  { 
    level: 1, 
    price: 1200, 
    capacity: 1, 
    name: 'Oddiy garaj', 
    description: '1 ta mashina uchun garaj', 
    dailyCoins: 5,
    image: 'https://images.unsplash.com/photo-1590674899484-d5640e854abe?w=500&q=80'
  },
  { 
    level: 2, 
    price: 2800, 
    capacity: 2, 
    name: "O'rta garaj", 
    description: '2 ta mashina uchun garaj', 
    dailyCoins: 12,
    image: 'https://images.unsplash.com/photo-1593932245811-0dc56ab1f0d8?w=500&q=80'
  },
  { 
    level: 3, 
    price: 5500, 
    capacity: 3, 
    name: 'Katta garaj', 
    description: '3 ta mashina uchun garaj', 
    dailyCoins: 25,
    image: 'https://images.unsplash.com/photo-1581092795360-fd1ca04f0952?w=500&q=80'
  }
];

// MASHINALAR - To'liq real rasmlar
export const cars = [
  {
    id: 'gentra',
    name: 'Chevrolet Gentra',
    brand: 'Chevrolet',
    price: 16000,
    dailyCoins: 10,
    description: 'Ishonchli va tejamkor avtomobil',
    image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=500&q=80',
    icon: '🚗',
    colors: ['white', 'black', 'silver', 'blue']
  },
  {
    id: 'malibu',
    name: 'Chevrolet Malibu',
    brand: 'Chevrolet',
    price: 30000,
    dailyCoins: 15,
    description: 'Zamonaviy va shinam sedan',
    image: 'https://images.unsplash.com/photo-1617531653332-bd46c24f2068?w=500&q=80',
    icon: '🚗',
    colors: ['white', 'black', 'red', 'blue']
  },
  {
    id: 'mercedes',
    name: 'Mercedes-Benz E-Class',
    brand: 'Mercedes-Benz',
    price: 60000,
    dailyCoins: 25,
    description: 'Premium klassa avtomobil',
    image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=500&q=80',
    icon: '🚙',
    colors: ['black', 'white', 'silver', 'blue']
  },
  {
    id: 'bmw-m5',
    name: 'BMW M5',
    brand: 'BMW',
    price: 100000,
    dailyCoins: 40,
    description: 'Sport sedan, yuqori quvvat',
    image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=500&q=80',
    icon: '🏎️',
    colors: ['black', 'blue', 'white', 'red']
  },
  {
    id: 'porsche',
    name: 'Porsche 911',
    brand: 'Porsche',
    price: 130000,
    dailyCoins: 55,
    description: 'Ikonali sport avtomobil',
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=500&q=80',
    icon: '🏎️',
    colors: ['red', 'black', 'white', 'yellow']
  },
  {
    id: 'rolls-royce',
    name: 'Rolls-Royce Ghost',
    brand: 'Rolls-Royce',
    price: 200000,
    dailyCoins: 80,
    description: 'Hashamatli lux avtomobil',
    image: 'https://images.unsplash.com/photo-1563720360172-67b8f3dce741?w=500&q=80',
    icon: '🚐',
    colors: ['black', 'white', 'silver']
  },
  {
    id: 'lamborghini',
    name: 'Lamborghini Huracán',
    brand: 'Lamborghini',
    price: 250000,
    dailyCoins: 100,
    description: 'Ekzotik super sport avtomobil',
    image: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=500&q=80',
    icon: '🏎️',
    colors: ['yellow', 'orange', 'green', 'black']
  },
  {
    id: 'bugatti',
    name: 'Bugatti Chiron',
    brand: 'Bugatti',
    price: 350000,
    dailyCoins: 150,
    description: 'Dunyodagi eng tez va qimmat avtomobil',
    image: 'https://images.unsplash.com/photo-1566473965997-3de9c817e938?w=500&q=80',
    icon: '🏎️',
    colors: ['black', 'blue', 'red']
  }
];

// Kunlik coinlarni hisoblash
export function calculateDailyCoins(house) {
  if (!house) return 2;
  
  let total = 2;
  
  // Uy darajasiga qarab
  const houseData = houses.find(h => h.rooms === house.roomCount);
  if (houseData) {
    total += houseData.dailyCoins;
  }
  
  // Garaj uchun
  if (house.hasGarage && house.garageLevel > 0) {
    const garageData = garages.find(g => g.level === house.garageLevel);
    if (garageData) {
      total += garageData.dailyCoins;
    }
  }
  
  // Mebellar uchun
  if (house.rooms && house.rooms.length > 0) {
    house.rooms.forEach(room => {
      if (room.furniture && room.furniture.length > 0) {
        room.furniture.forEach(item => {
          const furnitureData = furniture.find(f => f.id === item.itemId);
          if (furnitureData) {
            total += furnitureData.dailyCoins;
          }
        });
      }
    });
  }
  
  // Mashinalar uchun
  if (house.cars && house.cars.length > 0) {
    house.cars.forEach(car => {
      const carData = cars.find(c => c.id === car.carId);
      if (carData) {
        total += carData.dailyCoins;
      }
    });
  }
  
  return total;
}
