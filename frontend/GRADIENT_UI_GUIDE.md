# 🎨 GRADIENT UI - BARCHA SAHIFALAR UCHUN QO'LLANMA

## 📦 O'RNATISH

### 1. Gradient CSS ni import qiling:

```javascript
// main.jsx yoki index.jsx da
import './styles/gradient-theme.css';
```

### 2. Har bir sahifada ishlatish:

```jsx
import React from 'react';

export default function MyPage() {
  return (
    <div className="gradient-bg">
      {/* Sizning kontentingiz */}
    </div>
  );
}
```

---

## 🎯 ASOSIY KLASSLAR

### 1. BACKGROUND
```jsx
<div className="gradient-bg">
  {/* Qora-kulrang-oq gradient + animated circles */}
</div>
```

### 2. HEADER
```jsx
<div className="gradient-header">
  {/* Sticky header with blur */}
</div>
```

### 3. CARDS
```jsx
<div className="gradient-card">
  {/* Glassmorphism card */}
</div>
```

### 4. BUTTONS
```jsx
<button className="btn-gradient-primary">Primary Button</button>
<button className="btn-gradient-success">Success Button</button>
<button className="btn-gradient-warning">Warning Button</button>
<button className="btn-gradient-danger">Danger Button</button>
```

### 5. STAT CARDS
```jsx
<div className="stat-card-blue">Blue Stat</div>
<div className="stat-card-green">Green Stat</div>
<div className="stat-card-purple">Purple Stat</div>
<div className="stat-card-orange">Orange Stat</div>
```

### 6. INPUTS
```jsx
<input className="gradient-input" placeholder="Enter text..." />
<select className="gradient-select">
  <option>Option 1</option>
</select>
```

### 7. BADGES
```jsx
<span className="badge-gradient badge-success">Success</span>
<span className="badge-gradient badge-warning">Warning</span>
<span className="badge-gradient badge-danger">Danger</span>
<span className="badge-gradient badge-info">Info</span>
```

---

## 📄 SAHIFA SHABLON

```jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { LogOut, Home, Menu } from 'lucide-react';

export default function MyPage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  if (loading) {
    return (
      <div className="gradient-bg min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="gradient-spinner mx-auto mb-4"></div>
          <p className="text-white text-xl font-bold">Yuklanmoqda...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="gradient-bg min-h-screen text-white">
      {/* Header */}
      <div className="gradient-header">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-3xl font-black">My Page</h1>
            <button className="btn-gradient-danger flex items-center gap-2">
              <LogOut className="w-5 h-5" />
              Chiqish
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="stat-card-blue">
            <div className="flex items-center justify-between mb-4">
              <div className="bg-blue-500/30 p-3 rounded-2xl">
                <Home className="w-8 h-8" />
              </div>
            </div>
            <p className="text-3xl font-black mb-1">100</p>
            <p className="text-sm text-blue-200 font-semibold">Total Items</p>
          </div>

          <div className="stat-card-green">
            <div className="flex items-center justify-between mb-4">
              <div className="bg-green-500/30 p-3 rounded-2xl">
                <Home className="w-8 h-8" />
              </div>
            </div>
            <p className="text-3xl font-black mb-1">50</p>
            <p className="text-sm text-green-200 font-semibold">Active</p>
          </div>

          <div className="stat-card-purple">
            <div className="flex items-center justify-between mb-4">
              <div className="bg-purple-500/30 p-3 rounded-2xl">
                <Home className="w-8 h-8" />
              </div>
            </div>
            <p className="text-3xl font-black mb-1">25</p>
            <p className="text-sm text-purple-200 font-semibold">Pending</p>
          </div>

          <div className="stat-card-orange">
            <div className="flex items-center justify-between mb-4">
              <div className="bg-orange-500/30 p-3 rounded-2xl">
                <Home className="w-8 h-8" />
              </div>
            </div>
            <p className="text-3xl font-black mb-1">75%</p>
            <p className="text-sm text-orange-200 font-semibold">Success Rate</p>
          </div>
        </div>

        {/* Content Cards */}
        <div className="grid lg:grid-cols-2 gap-6">
          <div className="gradient-card p-6">
            <h2 className="text-2xl font-black mb-4">Card Title</h2>
            <p className="text-gray-300">Card content goes here...</p>
          </div>

          <div className="gradient-card p-6">
            <h2 className="text-2xl font-black mb-4">Another Card</h2>
            <p className="text-gray-300">More content...</p>
          </div>
        </div>
      </div>
    </div>
  );
}
```

---

## 🎨 TAILWIND KLASSLAR (Qo'shimcha)

```jsx
// Background
className="bg-gradient-to-br from-slate-900 via-gray-900 to-black"

// Card
className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-6"

// Button
className="bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-3 rounded-xl font-bold hover:scale-105 transition-all"

// Input
className="bg-white/5 border-2 border-white/10 rounded-xl px-4 py-3 text-white focus:border-blue-500/50 focus:outline-none"

// Badge
className="bg-green-500/20 text-green-300 px-3 py-1 rounded-full text-xs font-semibold"
```

---

## 📱 RESPONSIVE EXAMPLE

```jsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
  {/* Desktop: 4 ustun, Tablet: 2 ustun, Mobile: 1 ustun */}
  <div className="stat-card-blue">...</div>
  <div className="stat-card-green">...</div>
  <div className="stat-card-purple">...</div>
  <div className="stat-card-orange">...</div>
</div>
```

---

## ⚡ ANIMATION EXAMPLE

```jsx
<div className="gradient-card animate-fade-in">
  {/* Card with fade-in animation */}
</div>

<div className="gradient-card animate-slide-down">
  {/* Card with slide-down animation */}
</div>

<div className="gradient-card animate-scale-in">
  {/* Card with scale-in animation */}
</div>
```

---

## 🔔 NOTIFICATION EXAMPLE

```jsx
<div className="gradient-notification notification-success">
  ✓ Success message
</div>

<div className="gradient-notification notification-error">
  ✗ Error message
</div>

<div className="gradient-notification notification-warning">
  ⚠ Warning message
</div>

<div className="gradient-notification notification-info">
  ℹ Info message
</div>
```

---

## 📊 TABLE EXAMPLE

```jsx
<table className="gradient-table w-full">
  <thead>
    <tr>
      <th>Name</th>
      <th>Status</th>
      <th>Action</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Item 1</td>
      <td><span className="badge-gradient badge-success">Active</span></td>
      <td><button className="btn-gradient-primary">Edit</button></td>
    </tr>
  </tbody>
</table>
```

---

## 🎯 LOADING STATE

```jsx
{loading ? (
  <div className="gradient-bg min-h-screen flex items-center justify-center">
    <div className="text-center">
      <div className="gradient-spinner mx-auto mb-4"></div>
      <p className="text-white text-xl font-bold">Yuklanmoqda...</p>
    </div>
  </div>
) : (
  // Your content
)}
```

---

## 💡 TIPS

1. **Har doim `gradient-bg` dan boshlang** - Bu asosiy background
2. **Cards uchun `gradient-card` ishlatiladi** - Glassmorphism effekt
3. **Buttons uchun `btn-gradient-*` ishlatiladi** - To'rt xil variant
4. **Stats uchun `stat-card-*` ishlatiladi** - To'rt xil rang
5. **Animations avtomatik** - Faqat klassni qo'shing

---

## 🚀 BARCHA SAHIFALAR

Bu classlarni ishlatish mumkin bo'lgan sahifalar:
- ✅ Login
- ✅ StudentDashboard
- ✅ TeacherDashboard
- ✅ AdminDashboard
- ✅ ParentDashboard
- ✅ RegistrarDashboard
- ✅ HousePage
- ✅ ShopPage
- ✅ YoYoGame

Har bir sahifada faqat `gradient-bg` va `gradient-card` dan foydalaning!

---

**✨ SHU CSS BILAN BARCHA SAHIFALAR BIR XIL GRADIENT UI DA BO'LADI! ✨**