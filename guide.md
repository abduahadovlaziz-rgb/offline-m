# 🤖 Avtomatik Javob Beruvchi Bot - v2.0

## 📌 **Asosiy Farqi**

✅ **Endi bot OFFLINE bo'lgan paytingizda avtomatik javob beradi!**

---

## 🎯 **Bot Qanday Ishlaydi?**

### **Scenario:**

1. **Siz:** @laziz_2015_67 (admin)
2. **Ulangan Lich:** @john (kimdir boshqa odam)
3. **Ko'rsatma:** "Siz @john'ga javob berish botisiz"

### **Jarayon:**

```
📱 @john sizga xabar yozadi: "Salom, qanday halol?"

😴 Siz OFFLINE bo'lgan paytda:
   ↓
🤖 Bot avtomatik javob beradi: "Salom! Men hozir offline'man. 
                                 Keyin qaytarib yuboraman."
   ↓
👤 @john bu javobni oladi
```

```
💻 Siz ONLINE bo'lgan paytda:
   ↓
🤖 Bot JAVOB BERMAYDI
   ↓
Siz shaxsan @john'ga javob beratasiz
```

---

## 🚀 **Qo'llash Bosqichlari**

### **1️⃣ BOT'NI ISHGA TUSHIRISH**

```bash
npm install
npm start
```

### **2️⃣ FOYDALANUVCHI TARAFIDAN**

**A) `/start` bosing**
```
🤖 Bot sizni ro'yxatga oladi
```

**B) "👤 Profilni Ulash" tugmasini bosing**
```
Bot soraydı: "Kimin o'rniga javob berish botisiz?"
Siz yozasiz: @john
            (yoki https://t.me/john)
```

**C) 10 ta javob yozing**
```
Bot soraydı: "Javob 1:"
Siz yozasiz: "Salom! Men hozir offline'man."

Bot soraydı: "Javob 2:"
Siz yozasiz: "Keyin qaytarib yuboraman."

... (va hokazo 10 ta gacha)
```

**D) "💳 To'lovni Qil" bosing**
```
Bot chiqaradi:
- Sizning ID raqamingiz
- Admin username'i
- Qanday qilish kerakligini
```

**E) Admin'ga xabar yuboring**
```
Admin: @laziz_2015_67

Siz yozasiz:
"Salom, 15,000 som to'lovni qildim.
ID: 123456789"
```

### **3️⃣ ADMIN TARAFIDAN**

**A) To'lovni kutayotganlarni ko'rish**
```
/to_lovlar
```

**B) To'lovni tasdiqlash**
```
/tasdiq 123456789

Bot avtomatik ravishda:
- Foydalanuvchiga xabar beradi ✅
- 30 kunlik obuna qo'shadi 📅
- Bot ishlauga tayyor bo'ladi 🚀
```

---

## 🔐 **ADMIN BUYRUQLARI**

| Buyruq | Nima Qiladi |
|--------|-------------|
| `/admin` | Admin panelini ochadi |
| `/users` | Barcha foydalanuvchilar ro'yxati |
| `/to_lovlar` | To'lovni kutayotganlar |
| `/tasdiq [ID]` | To'lovni tasdiqlash |
| `/offline` | Siz OFFLINE bo'lganingizni bildir |
| `/online` | Siz ONLINE bo'lganingizni bildir |

---

## 💡 **MUHIM NUQTALAR**

### **Siz OFFLINE bo'lganingizda:**
✅ Bot avtomatik javob beradi
✅ @john sizga xabar yozsa, bot javob beradi

### **Siz ONLINE bo'lganingizda:**
❌ Bot javob BERMAYDI
✅ Siz shaxsan @john'ga javob beratasiz

### **To'lov:**
💰 15,000 som oyiga 1 marta
📅 30 kun davomida ishlaydi
🔄 30 kundan so'ng yana to'lov kerak

---

## 📊 **Foydalanuvchi Ma'lumotlari**

### **users_data.json da saqlanadi:**

```json
{
  "users": {
    "123456789": {
      "id": 123456789,
      "username": "aziz",
      "firstName": "Aziz",
      "status": "active",
      "subscriptionEnd": "2024-06-15T10:00:00.000Z",
      "linkedProfile": "@john",
      "autoReplies": [
        "Javob 1",
        "Javob 2",
        "...",
        "Javob 10"
      ]
    }
  },
  "activeUsers": {
    "123456789": false  // OFFLINE bo'lgan paytda: false
  },
  "payments": {
    "987654321": {
      "userId": 987654321,
      "username": "user",
      "linkedProfile": "@john",
      "amount": 15000,
      "status": "waiting",
      "createdAt": "2024-05-16T10:00:00.000Z"
    }
  }
}
```

---

## 🎮 **TEST QILISH**

### **Local Kompyuteringizda:**

```bash
# Terminal 1: Bot'ni ishga tushiring
npm start

# Terminal 2: Telegram'da testni boshlang
/start
```

### **Telegram'da:**

1. `/start` → "👤 Profilni Ulash" bosing
2. @john yozing (boshqa odamning username'i)
3. 10 ta javob yozing
4. "💳 To'lovni Qil" bosing
5. `/offline` yubording (OFFLINE holati)
6. Boshqa akkaunt bilan @john'dan xabar yuboring
7. Bot avtomatik javob beradi! ✅

---

## 🔧 **KONFIGURATSIYA**

`telegram_bot_v2.js` ni oching:

```javascript
const TOKEN = '8860487230:AAEcBCOVu4Ui6_y2xOOmXgt2THpHZDjv800'; // ← Bot tokeni
const ADMIN_ID = 5797845825; // ← Admin ID (siz)
const ADMIN_USERNAME = '@laziz_2015_67'; // ← Admin username
const BOT_USERNAME = '@laziz_auto_yazuv_bot'; // ← Bot username
const PRICE = 15000; // ← Narxi
```

---

## 📱 **MENYU TASNIFI**

### **Bosh Menyu:**
```
/start
├─ 👤 Profilni Ulash
│  └─ @username yozing
│     └─ 10 ta javob yozish
│
├─ 💳 To'lovni Qil
│  └─ Admin bilan bog'lanish
│
└─ ❓ Yordam
   └─ Bot haqida ma'lumot
```

### **Admin Menyu:**
```
/admin
├─ /users → Barcha foydalanuvchilar
├─ /to_lovlar → To'lovni kutayotganlar
├─ /tasdiq [ID] → To'lovni tasdiqlash
├─ /offline → Offline holati
└─ /online → Online holati
```

---

## ⚠️ **XATOLAR VA YECHIMLAR**

### **Bot Javob Bermayotgan Bo'lsa:**

```bash
# 1. Log'larni ko'ring
pm2 logs auto_bot

# 2. Bot holatini tekshiring
pm2 status

# 3. Restart qiling
pm2 restart auto_bot
```

### **Avtomatik Javob Yuborish Ishlamayotgan Bo'lsa:**

✅ `/offline` yubordingizmi?
✅ To'lov tasdiqlandi mi?
✅ Subscriptionn sroq tugmadimi?
✅ Ulangan profile to'g\'rimi (@username)?

### **Ma'lumotlar O'chilib Ketsa:**

`users_data.json` fayli tekshiring.
Yo\'q bo\'lsa, bot yangi yaratadi.

---

## 📞 **ADMIN UCHUN CHECKLIST**

- [ ] Bot ishga tushdi
- [ ] `/users` buyrug'i ishlaydi
- [ ] `/to_lovlar` buyrug'i ishlaydi
- [ ] `/tasdiq [ID]` buyrug'i ishlaydi
- [ ] Foydalanuvchi xabar oladi
- [ ] 30 kun muddati ko'rsat iladi

---

## 🚀 **KEYINGI QADAMLAR**

1. VPS'ga joylashtiring (DEPLOY_VPS.md ga qarang)
2. PM2 o'rnating: `pm2 start telegram_bot_v2.js`
3. 24/7 ishlasa tayyor! ✅

---

## 📝 **VERSIYA TARIXI**

**v1.0:** Boshlang'ich bot
**v2.0:** OFFLINE holati + Admin Panel

---

**Omad bo'lsin!** 🚀