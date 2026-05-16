# 🚀 VPS'GA BOT'NI JOY LASHTIRISH

Bot 24/7 ishlashi uchun VPS'da o'rnatish kerak.

---

## 📍 Tavsiya Etiladigan VPS Xizmatlar

- **DigitalOcean** - $5/oy
- **Linode** - $5/oy  
- **Hetzner** - €3/oy
- **Timeweb** (Uzbekistan) - 15,000 som/oy
- **Dars Cloud** (Uzbekistan)

---

## 🔧 O'rnatish Bosqiclari

### 1️⃣ VPS'ga SSH orqali Ulanish

```bash
ssh root@your_vps_ip
```

### 2️⃣ Node.js O'rnatish

```bash
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs npm
```

Tekshirish:
```bash
node --version
npm --version
```

### 3️⃣ Papka Yaratish va Fayllari Yuklash

```bash
mkdir -p /home/auto_bot
cd /home/auto_bot
```

Fayllari shu yerga yuklang:
- `telegram_bot.js`
- `package.json`
- `config.js`

### 4️⃣ Paketlar O'rnatish

```bash
npm install
```

### 5️⃣ PM2 O'rnatish (Bot 24/7 ishlashi uchun)

```bash
npm install -g pm2
```

Bot'ni ishga tushirish:
```bash
pm2 start telegram_bot.js --name auto_bot
```

Qayta ishga tushirish uchun qo'l qo'yish:
```bash
pm2 startup
pm2 save
```

---

## 📋 Amaliy Buyruqlar

### Bot'ni Ko'rish
```bash
pm2 list
```

### Log'larni Ko'rish
```bash
pm2 logs auto_bot
```

### Bot'ni To'xtating
```bash
pm2 stop auto_bot
```

### Bot'ni Restart Qilish
```bash
pm2 restart auto_bot
```

### Bot'ni O'chirish
```bash
pm2 delete auto_bot
```

---

## 🔐 Xavfsizlik

### Fayrval Sozlash (Ubuntu)

```bash
sudo ufw allow 22
sudo ufw allow 80
sudo ufw allow 443
sudo ufw enable
```

### SSH Kaliti Bilan Ulanish

```bash
# Local kompyuteringizda
ssh-keygen -t rsa -b 4096

# VPS'ga yuklash
ssh-copy-id -i ~/.ssh/id_rsa.pub root@your_vps_ip
```

---

## 📊 Monitoring va Logs

### Real-time Log'larni Ko'rish

```bash
pm2 monit
```

### Log Fayli

```bash
pm2 logs auto_bot > /var/log/auto_bot.log
```

---

## 🔄 Bot'ni Update Qilish

Yangi kodni joylashtirganizdan so'ng:

```bash
cd /home/auto_bot
git pull  # Agar git'dan foydalanmoqchi bo'lsangiz

# Yoki fayllari qo'l bilan o'zgarting

pm2 restart auto_bot
```

---

## 💰 Xarajatlar

| Xizmat | Narxi | CPU | RAM |
|--------|-------|-----|-----|
| DigitalOcean | $5/oy | 1 Core | 512 MB |
| Linode | $5/oy | 1 Core | 1 GB |
| Hetzner | €3/oy | 2 Core | 1 GB |
| Timeweb | 15,000 | 1 Core | 512 MB |

---

## ⚡ Telegram Bot'ni Webhooks Orqali Ishlash (ixtiyori)

Polling o'rniga webhooks ishlatish uchun:

```javascript
const express = require('express');
const app = express();

app.post('/webhook', async (req, res) => {
    const msg = req.body.message;
    // Bot logikasi...
    res.json({ ok: true });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Webhook: ${PORT}`);
});
```

Telegram'da webhook'ni ro'yxatga olish:

```bash
curl -X POST https://api.telegram.org/botTOKEN/setWebhook \
    -d url=https://yoursite.com/webhook
```

---

## 🆘 Muammolar Hal Qilish

### Bot Ishlamayotgan Bo'lsa

```bash
# Logs ko'ring
pm2 logs auto_bot

# Bot holatini tekshiring
pm2 status

# Restart qiling
pm2 restart auto_bot
```

### Memory Masalasi

```bash
# Ram'ni ko'rish
free -h

# Node process'ni aniqlash
top -p $(pgrep -f node)
```

### Network Masalasi

```bash
# Internet tezligini tekshiring
ping 8.8.8.8

# Telegram API'ga ulanish
curl -I https://api.telegram.org
```

---

## 📞 Yordam

Muammo bo'lsa: **@laziz_2015_67**

---

## ✨ Tayyor!

Bot endi 24/7 ishlaydi! 🎉