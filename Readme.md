# 🤖 Avtomatik Javob Beruvchi Telegram Bot

## 📋 Bot Nima Qiladi?

Bu bot **siz offline bo'lgan paytingizda** sizga xabar yuborgan biror bir lichga avtomatik javob qaytaradi. Siz 10 ta javob yozasiz va bot ularning birini tasodifiy tanlaydi.

---

## 🚀 O'rnatish va Ishga Tushirish

### 1️⃣ Node.js O'rnatish
Avval [Node.js](https://nodejs.org/) o'rnating (LTS versiyasi)

### 2️⃣ Fayllari Download Qilish
Barcha fayllari download qiling:
- `telegram_bot.js`
- `package.json`

### 3️⃣ Papkada Terminal Oching
```bash
npm install
```

### 4️⃣ Bot'ni Ishga Tushirish
```bash
npm start
```

Yoki development режимида:
```bash
npm run dev
```

---

## ⚙️ Konfiguratsiya

`telegram_bot.js` ni oching va bu qismlarni o'zgarting:

```javascript
const TOKEN = '8860487230:AAEcBCOVu4Ui6_y2xOOmXgt2THpHZDjv800'; // ← Bot tokeni
const ADMIN_ID = 5797845825; // ← Admin ID sini shu yerga yozing
const ADMIN_USERNAME = '@laziz_2015_67'; // ← Admin username
const BOT_USERNAME = '@laziz_auto_yazuv_bot'; // ← Bot username
const PRICE = 15000; // ← Narxi (som)
const ADMIN_PASSWORD = '12345'; // ← Admin parol
```

### Admin ID'sini Qanday Topish?

1. Bot'ni ishga tushiring
2. `/start` buyrug'i yuboring
3. Bot nominingizni ko'ring - bu sizning ID'ni

---

## 📱 Bot Menyu

### 👤 Profilni Ulash
1. Siz javob bermoqchi bo'lgan lichning username'ini yozing (@username yoki t.me/username)
2. 10 ta avtomatik javob yozing
3. Bot ushbu javoblardan birini tasodifiy tanlaydi

### 💳 1 Oylik To'lov
- Narxi: **15,000 som**
- Admin bilan bog'lanish uchun tugma chiqadi
- Admin yuboring va ID raqamini aytib bering

### ❓ Yordam
- Bot haqida ma'lumot
- Qanday ishlashini ko'rsatadi

---

## 🔐 Admin Buyruqlari

### `/laziz.uz`
Admin paneliga kirish

### `/users`
Barcha foydalanuvchilar ro'yxati

### `/tasdiq [ID]`
Foydalanuvchining to'lovini tasdiqlash

**Misol:**
```
/tasdiq 123456789
```

**Bu buyruqni yuborganizdan so'ng:**
- Foydalanuvchiga xabar boriladi
- Bot 30 kun davomida ishlaydi
- Shu vaqt o'tsa yangi to'lov qilishi kerak

---

## 📊 Qanday Ishlaydi?

1. **Foydalanuvchi**:
   - `/start` bosadi
   - "Profilni Ulash" tugmasini bosadi
   - Lichning username'ini yozing (masalan: `@dilshod`)
   - 10 ta javob yozadi

2. **Bot**:
   - Javoblarni saqlaydi
   - @dilshod ga xabar yuborsa avtomatik javob qaytaradi

3. **Admin**:
   - `/tasdiq [ID]` bilan to'lovni tasdiqlaydi
   - 30 kun davomida bot ishlauga tayyor bo'ladi

---

## 💾 Ma'lumotlar Saqlash

Barcha ma'lumotlar `users_data.json` faylida saqlanadi:
- Foydalanuvchi ma'lumotlari
- To'lov statuslari
- Avtomatik javoblar
- Ulangan lichlar

---

## 🐛 Xatolar Hal Qilish

### Bot javob bermayotgan bo'lsa:
1. Token'ni tekshiring
2. Polling'ni qayta boshlang: `npm start`
3. Terminal'dagi xatolarni ko'ring

### Admin buyruqlari ishlamayotgan bo'lsa:
1. Admin ID'ni tekshiring
2. Buyruqni to'g'ri yozing: `/tasdiq 123456789`

### Ma'lumotlar o'chilib ketsa:
- `users_data.json` faylini tekshiring
- Fayl bo'lmasa bot yangi yaratadi

---

## 📞 Bog'lanish

**Admin:** @laziz_2015_67

---

## 📝 Litsenziya

MIT License - Erkin foydalanish uchun

---

## 🎯 Kerakli Urlari

- **Bot Token:** Botfather dan olish (`/newbot`)
- **Admin ID:** Bot'ni ishga tushirganizdan so'ng `/start` buyrug'ini yuboring

---

## ✨ Ammo Esda Tutish

- ✅ Bot faqat Telegram'da ishlaydi
- ✅ Server 24/7 ishlashi kerak (VPS)
- ✅ Har oy to'lov to'lashi kerak
- ✅ Faqat belgilangan lichga javob qaytaradi
- ✅ Admin ham buning barchasi nazorat qiladi

Omad! 🚀