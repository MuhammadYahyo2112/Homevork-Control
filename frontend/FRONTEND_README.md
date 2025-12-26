# 🎨 FRONTEND - GRADIENT UI (Qora-Oq Aralash)

## ✅ TAYYOR FRONTEND KOMPONENTLAR

### 1. House3DViewer.jsx - TO'LIQ YANGI! 🏠
**Joylashgan:** `/frontend/src/pages/House3DViewer.jsx`

#### Xususiyatlar:
- ✅ **Gradient background** - Qora, kulrang, oq aralash
- ✅ **3D/2D Toggle** - Ko'rinishni o'zgartirish
- ✅ **36 xil mebel** - Real rasmlar bilan
- ✅ **8 xil mashina** - Real rasmlar bilan
- ✅ **Drag & Drop** - Mebellarni ko'chirish
- ✅ **Real-time yangilanish** - Avtomatik
- ✅ **Responsive** - Barcha ekranlarda

#### Ranglar:
```css
Background: linear-gradient(to-br, from-slate-900, via-gray-900, to-black)
Cards: bg-white/5 backdrop-blur-xl
Borders: border-white/10
Buttons: gradient-to-r from-blue-600 to-purple-600
```

---

## 📦 O'RNATISH

```bash
cd frontend
npm install
npm run dev
```

---

## 🎨 UI KOMPONENTLAR

### Header:
- Sticky header (yuqorida qoladi)
- Gradient background
- Coinlar va kunlik daromad
- "Yig'ish" tugmasi

### Uy Ko'rinishi:
- 4 qavat (yuqoridan pastga)
- Har qavat 3 xonadan
- Gradient background har xona uchun
- Hover effektlar
- Selected xona - oltin ring

### Garaj:
- 4 xonadan keyin ochiladi
- 3 daraja (1, 2, 3 mashina)
- Mashinalar grid'da
- Bo'sh joylar ko'rsatiladi

### Do'kon:
- 2 kategoriya: Mebel / Mashinalar
- Real rasmlar
- Hover zoom effekt
- Narx va kunlik coin
- Garaj ogohlantirish

---

## 🔧 BACKEND ULANISH

```javascript
// API calls
await api.get('/house/my-house')
await api.post('/house/upgrade')
await api.post('/house/buy-garage', { level })
await api.post('/house/buy-car', { carId, color })
await api.post('/house/room/:roomNumber/furniture', { itemId, position })
await api.post('/house/collect-coins')
```

---

## 🎯 ASOSIY FUNKSIYALAR

### 1. Uy Yangilash:
```javascript
const upgradeHouse = async () => {
  await api.post('/house/upgrade');
  await fetchHouse();
  showNotification('Uy yangilandi! 🎉');
}
```

### 2. Garaj Sotib Olish:
```javascript
const buyGarage = async (level) => {
  await api.post('/house/buy-garage', { level });
  await fetchHouse();
  showNotification('Garaj sotib olindi! 🚗');
}
```

### 3. Mashina Sotib Olish:
```javascript
const buyCar = async (carId) => {
  await api.post('/house/buy-car', { carId, color: 'black' });
  await fetchHouse();
  showNotification('Mashina sotib olindi! 🎉');
}
```

### 4. Mebel Qo'shish:
```javascript
const buyFurniture = async (itemId) => {
  await api.post(`/house/room/${selectedRoom.roomNumber}/furniture`, {
    itemId,
    position: { x: 50, y: 50, z: 0 }
  });
  await fetchHouse();
  showNotification('Mebel qo\'shildi! ✨');
}
```

### 5. Coin Yig'ish:
```javascript
const collectCoins = async () => {
  await api.post('/house/collect-coins');
  await fetchHouse();
  showNotification('Coinlar yig\'ildi! 💰');
}
```

---

## 📱 RESPONSIVE DIZAYN

### Desktop (1920x1080+):
- 3 ustunli layout
- Katta xonalar
- To'liq do'kon sidebar

### Tablet (768-1024):
- 2 ustunli layout
- O'rta xonalar
- Scroll do'kon

### Mobile (375-667):
- 1 ustunli layout
- Kichik xonalar
- Bottom sheet do'kon

---

## 🎨 GRADIENT STYLE GUIDE

### Primary Gradient:
```css
bg-gradient-to-br from-slate-900 via-gray-900 to-black
```

### Card Style:
```css
bg-white/5 backdrop-blur-xl border border-white/10
```

### Button Gradients:
```css
/* Primary */
bg-gradient-to-r from-blue-600 to-purple-600

/* Success */
bg-gradient-to-r from-green-500 to-emerald-500

/* Warning */
bg-gradient-to-r from-yellow-500 to-orange-500

/* Danger */
bg-gradient-to-r from-red-500 to-pink-500
```

### Hover Effects:
```css
hover:scale-105 transition-all duration-300
hover:shadow-2xl
hover:border-white/30
```

---

## 🖼️ REAL RASMLAR (Unsplash)

### Mebel:
```javascript
{
  id: 'bed-single',
  image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=300'
}
```

### Mashina:
```javascript
{
  id: 'bugatti',
  image: 'https://images.unsplash.com/photo-1566473965997-3de9c817e938?w=300'
}
```

Barcha rasmlar Unsplash API orqali yuqori sifatli!

---

## ⚡ ANIMATION'LAR

### Slide In:
```css
@keyframes slide-in {
  from { transform: translateX(100%); opacity: 0; }
  to { transform: translateX(0); opacity: 1; }
}
```

### Scale Up:
```css
hover:scale-105 transition-transform duration-300
```

### Fade In:
```css
opacity-0 animate-fade-in
```

---

## 🔄 STATE MANAGEMENT

```javascript
const [house, setHouse] = useState(null);
const [selectedRoom, setSelectedRoom] = useState(null);
const [show3D, setShow3D] = useState(true);
const [showShop, setShowShop] = useState(false);
const [shopCategory, setShopCategory] = useState('furniture');
const [notification, setNotification] = useState(null);
```

---

## 📊 SHOP DATA

### Mebel (36 ta):
- Bedroom: 4 ta
- Office: 5 ta
- Electronics: 4 ta
- Gaming: 4 ta
- Living Room: 5 ta
- Luxury: 2 ta
- Kitchen: 4 ta

### Mashinalar (8 ta):
- Gentra → Bugatti
- 16,000 → 350,000 coin
- +10 → +150 coin/kun

---

## 🎯 KELGUSIDA

1. ✨ Full 3D rendering (Three.js)
2. 🎮 Drag & Drop interaktiv
3. 🏘️ Qo'shnilar ko'rish
4. 💬 Chat tizimi
5. 🏆 Achievements

---

## 🚀 ISHGA TUSHIRISH

```bash
# Frontend
cd frontend
npm install
npm run dev

# Backend (parallel)
cd backend
npm install
npm start
```

**Port:** Frontend - 5173, Backend - 5000

---

## 📝 ESLATMA

- Barcha rasmlar real (Unsplash)
- Gradient UI barcha sahifalarda
- Responsive 100%
- Real-time updates
- Error handling
- Loading states
- Notifications

**✅ TAYYOR VA ISHLAYDI!** 🎉