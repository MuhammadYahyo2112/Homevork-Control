# 📚 Homework Control System - To'liq Loyiha

O'qituvchilar, o'quvchilar, ota-onalar, admin va registrator uchun to'liq uyga vazifalarni boshqarish tizimi.

## 🚀 Tez Boshlash

### 1️⃣ Backend ishga tushirish:

```bash
cd backend
npm install
npm run dev
```

**Backend ishga tushadi:** `http://localhost:5000`

### 2️⃣ Frontend ishga tushirish:

```bash
cd frontend
npm install
npm run dev
```

**Frontend ishga tushadi:** `http://localhost:3000`

### 🔑 Default Admin:
- **Login:** `admin123`
- **Parol:** `admin123`

---

## 🎯 Xususiyatlar

### 👥 5 ta Rol:
1. **Admin** - Barcha tizimni boshqaradi
2. **O'qituvchi** - Vazifalar beradi, tekshiradi, coin beradi
3. **O'quvchi** - Vazifa topshiradi, YoYo o'yini, Shop, Uy tizimi
4. **Ota-ona** - Farzandining natijalarini ko'radi
5. **Registrator** - Yangi foydalanuvchilarni ro'yxatdan o'tkazadi

### 🎮 O'quvchi Paneli:
- **Uy tizimi**: 1-12 xonali uy, kunlik coin daromadi
- **Shop**: Mashinalar (Gentra, BMW, Mercedes, Bugatti, Rolls-Royce)
- **Mebel**: Kompyuter (77 coin), Stol (50 coin), Stul (25 coin), PlayStation (150 coin)
- **YoYo O'yini**: Kahoot kabi test o'yini (HTML, CSS, JS, React, va boshqalar)
- **Coin tizimi**: Har bir faoliyat uchun coin olish

### 💰 Coin Tizimi:
- Uydan kunlik daromad (1 xona = 2 coin, 12 xona = 240 coin)
- Mashinadan daromad (Gentra = 10 coin/kun, Bugatti = 100 coin/kun)
- Mebel va texnikadan daromad (3-5 coin/kun)
- O'qituvchi coin berishi mumkin (har oy 1500 coin limit)
- YoYo o'yinida coin yutish (kuniga 1 marta)

### 🎯 YoYo O'yini:
- 8 ta mavzu: HTML, CSS, JS, Java, React, Redux, Tailwind, C++
- Har bir mavzuda 25 ta savol
- To'g'ri javob uchun 1 coin
- Kuniga 1 marta coin bilan o'ynash
- Cheksiz o'ynash mumkin (lekin coin berilmaydi)

---

## ⚙️ Konfiguratsiya

### Backend `.env`:
```env
JWT_SECRET=your_jwt_secret_key_here_change_this_in_production
MONGODB_URI=mongodb+srv://Yahyo:Yahyo0121@cluster0.ryjbhss.mongodb.net/homework-control?retryWrites=true&w=majority
FRONTEND_URL=http://localhost:3000
PORT=5000

# Telegram Bot (ixtiyoriy)
TELEGRAM_BOT_TOKEN=8067824971:AAEsmLqLFe13HihoH45rnUg5w8jq8mAfjy4
TELEGRAM_USER_ID=1091525532
```

### Frontend `.env`:
```env
VITE_API_URL=http://localhost:5000/api
```

---

## 🏗️ Texnologiyalar

### Backend:
- Node.js + Express.js
- MongoDB + Mongoose
- JWT Authentication
- Axios (Telegram Bot)
- bcryptjs
- CORS

### Frontend:
- React 18
- Redux Toolkit
- React Router 6.30.2
- Tailwind CSS
- Vite
- Axios
- Lucide React (icons)

---

## 📋 API Endpoints

### Auth:
- `POST /api/auth/login` - Login
- `POST /api/auth/register` - Register

### Users:
- `GET /api/users/me` - Joriy foydalanuvchi
- `GET /api/users` - Barcha foydalanuvchilar
- `POST /api/users` - Yangi foydalanuvchi
- `POST /api/users/:id/add-coins` - Coin berish
- `GET /api/users/ranking` - Reyting

### Groups:
- `GET /api/groups` - Guruhlar
- `POST /api/groups` - Guruh yaratish
- `PUT /api/groups/:id` - Guruhni yangilash
- `DELETE /api/groups/:id` - Guruhni o'chirish

### Assignments:
- `GET /api/assignments` - Vazifalar
- `POST /api/assignments` - Vazifa yaratish
- `PUT /api/assignments/:id` - Vazifani yangilash

### Submissions:
- `GET /api/submissions` - Topshiriqlar
- `POST /api/submissions` - Vazifa topshirish
- `PUT /api/submissions/:id/review` - Tekshirish

### Attendance:
- `GET /api/attendance` - Davomat
- `POST /api/attendance` - Davomat belgilash

### House:
- `GET /api/house` - Uy ma'lumotlari
- `POST /api/house/upgrade` - Uyni yangilash

### Shop:
- `GET /api/shop/items` - Shop narsalari
- `POST /api/shop/buy` - Sotib olish

### Cars:
- `GET /api/cars` - Mashinalar
- `POST /api/cars/buy` - Mashina sotib olish

### YoYo:
- `GET /api/yoyo/questions/:subject` - Savollar
- `POST /api/yoyo/play` - O'yinni yakunlash

### Telegram:
- `POST /api/telegram/register` - Telegram orqali ro'yxatdan o'tish

---

## 🎨 Dizayn

**Ranglar:**
- **Qora** (#000000): Asosiy rang
- **Oq** (#FFFFFF): Ikkilamchi rang
- **Qizil** (#DC2626): Urg'u rang

Barcha sahifalar responsive va mobil qurilmalarda ham yaxshi ishlaydi.

---

## 🔒 Xavfsizlik

- JWT token autentifikatsiyasi
- Parollar bcrypt bilan hash qilingan
- CORS himoyasi
- Input validation
- XSS himoyasi

---

## 📝 Muammolarni Hal Qilish

### Frontend backendga ulanolmayapti?
1. Backend ishga tushganini tekshiring: `http://localhost:5000`
2. `.env` fayllarni to'g'ri sozlang
3. `npm install` bajaring
4. Brauzer cache ni tozalang

### MongoDB ulanmayapti?
1. MongoDB Atlas login va parolni tekshiring
2. IP Address whitelist ga qo'shing
3. Internet aloqani tekshiring

### Port band?
```bash
# Port 5000 ni bo'shatish (Linux/Mac)
lsof -ti:5000 | xargs kill -9

# Port 3000 ni bo'shatish
lsof -ti:3000 | xargs kill -9
```

---

## 📞 Yordam

Savollar yoki muammolar bo'lsa:
- GitHub Issues
- Telegram: @support_bot
- Email: support@homeworkcontrol.uz

---

## 📄 Litsenziya

MIT License

---

**Ishlab chiquvchi:** Claude AI  
**Versiya:** 2.0.0  
**Sana:** Dekabr 2024

---

## ✅ Tekshirish ro'yxati

- [x] Backend MongoDB ga ulandi
- [x] Frontend backend ga ulandi
- [x] Barcha API endpoints ishlaydi
- [x] CORS to'g'ri sozlangan
- [x] JWT authentication ishlaydi
- [x] Admin account yaratilgan
- [x] Barcha sahifalar render bo'lyapti
- [x] Redux store to'g'ri sozlangan
- [x] Routing ishlayapti

**Hammasi tayyor! 🎉**
