const TelegramApi = require('node-telegram-bot-api');
const fs = require('fs');
const path = require('path');

const TOKEN = '8860487230:AAEcBCOVu4Ui6_y2xOOmXgt2THpHZDjv800';
const ADMIN_ID = 5797845825; // @laziz_2015_67
const ADMIN_USERNAME = '@laziz_2015_67';
const BOT_USERNAME = '@laziz_auto_yazuv_bot';
const PRICE = 15000;

// Ma'lumotlar saqlanishi
const dataFile = path.join(__dirname, 'users_data.json');

function loadData() {
    if (fs.existsSync(dataFile)) {
        return JSON.parse(fs.readFileSync(dataFile, 'utf8'));
    }
    return {
        users: {},
        activeUsers: {},
        payments: {},
        linkedProfiles: {},
        adminSessions: {}
    };
}

function saveData(data) {
    fs.writeFileSync(dataFile, JSON.stringify(data, null, 2));
}

let data = loadData();

// Bot yaratish
const bot = new TelegramApi(TOKEN, { polling: true });

// Admin kirish sessiyasi (kutmoqda ID)
let waitingForAdminId = {};

// Keyboard tugmalari
const mainKeyboard = {
    reply_markup: JSON.stringify({
        keyboard: [
            [{ text: '👤 Profilni Ulash' }],
            [{ text: '💳 1 Oylik To\'lov' }],
            [{ text: '❓ Yordam' }]
        ],
        resize_keyboard: true,
        one_time_keyboard: false
    })
};

const backKeyboard = {
    reply_markup: JSON.stringify({
        keyboard: [
            [{ text: '◀️ Orqaga' }]
        ],
        resize_keyboard: true,
        one_time_keyboard: true
    })
};

const adminBackKeyboard = {
    reply_markup: JSON.stringify({
        keyboard: [
            [{ text: '◀️ Admin Paneludan Chiq' }]
        ],
        resize_keyboard: true,
        one_time_keyboard: false
    })
};

// ==================== START KOMANDASI ====================
bot.onText(/\/start/, async (msg) => {
    const chatId = msg.chat.id;
    const userId = msg.from.id;
    const username = msg.from.username || 'noname';

    if (!data.users[userId]) {
        data.users[userId] = {
            id: userId,
            username: username,
            firstName: msg.from.first_name || 'Foydalanuvchi',
            status: 'free',
            subscriptionEnd: null,
            autoReplyActive: false,
            linkedProfile: null,
            autoReplies: [],
            createdAt: new Date().toISOString()
        };
        saveData(data);
    }

    const welcomeText = `
🤖 *Avtomatik Javob Beruvchi Bot*

Salom ${msg.from.first_name}! 👋

Bu bot siz **offline** bo'lgan paytingizda **sizga xabar yuborgan odamlarga** avtomatik javob qaytaradi.

*Qanday ishlaydi:*
1️⃣ Siz profilingizni ulaysiz (@username)
2️⃣ 10 ta avtomatik javob yozasiz
3️⃣ To'lov qilasiz (15,000 som)
4️⃣ Admin tasdiqlaydi
5️⃣ Kimsdir sizga xabar yozsa → Bot avtomatik javob beradi

🔔 *Muhim:* Har oy to'lov bo'lmasa bot ishlamaydi!
    `;

    await bot.sendMessage(chatId, welcomeText, {
        parse_mode: 'Markdown',
        ...mainKeyboard
    });
});

// ==================== ADMIN PANELGA KIRISH - /laziz ====================
bot.onText(/\/laziz/, async (msg) => {
    const chatId = msg.chat.id;
    const userId = msg.from.id;

    // Admin ID tekshirish
    if (userId !== ADMIN_ID) {
        await bot.sendMessage(chatId, '❌ Siz admin emassiz! Admin ruxsati yo\'q.', mainKeyboard);
        return;
    }

    const adminText = `
🔐 *ADMIN PANELI - LOGIN*

Salom Admin! 👨‍💼

Admin paneliga kirish uchun **ID raqamingizni** yozing.

💡 *Admin ID:*
\`${ADMIN_ID}\`

📝 *Qo'llash:*
Shuning ID'sini yozing va admin paneliga kirasiz.

⚠️ *Dikkat:* Faqat @laziz_2015_67 kirishi mumkin!
    `;

    await bot.sendMessage(chatId, adminText, {
        parse_mode: 'Markdown'
    });

    // ID'ni kutishni o'rnatish
    waitingForAdminId[userId] = true;

    // ID'ni input olish
    bot.once('message', async (nextMsg) => {
        const inputId = nextMsg.text.trim();

        // Admin ID tekshirish
        if (inputId === ADMIN_ID.toString()) {
            // Admin paneliga kirish
            waitingForAdminId[userId] = false;
            showAdminPanel(chatId, userId);
        } else {
            await bot.sendMessage(chatId, '❌ Noto\'g\'ri ID! Admin paneliga kirishning ID\'si:');
            await bot.sendMessage(chatId, `\`${ADMIN_ID}\``, {
                parse_mode: 'Markdown'
            });

            // Qayta admin paneliga kirish
            waitingForAdminId[userId] = true;
        }
    });
});

// Admin Panel ko'rsatish
async function showAdminPanel(chatId, userId) {
    const adminPanelText = `
🔐 *ADMIN PANELI* ✅

Xush kelibsiz, Admin! 👨‍💼

📋 *Barcha Buyruqlar:*

/users - 👥 Barcha foydalanuvchilar
/tolovlar - 💳 To'lovni kutayotganlar
/tasdiq [ID] - ✅ To'lovni tasdiqlash

*Misol:*
\`/tasdiq 123456789\`

/stats - 📊 Statistika
/delete [ID] - ❌ Foydalanuvchini o'chirish

*Yoki tugmalardan:*
    `;

    const keyboard = {
        reply_markup: JSON.stringify({
            keyboard: [
                [{ text: '👥 Foydalanuvchilar' }],
                [{ text: '💳 To\'lovni Kutayotganlar' }],
                [{ text: '📊 Statistika' }],
                [{ text: '◀️ Admin Paneludan Chiq' }]
            ],
            resize_keyboard: true,
            one_time_keyboard: false
        })
    };

    await bot.sendMessage(chatId, adminPanelText, {
        parse_mode: 'Markdown',
        ...keyboard
    });
}

// ==================== ADMIN TUGMALARI ====================

// Foydalanuvchilar tugmasi
bot.onText(/👥\s*Foydalanuvchilar/, async (msg) => {
    const chatId = msg.chat.id;
    const userId = msg.from.id;

    if (userId !== ADMIN_ID) {
        await bot.sendMessage(chatId, '❌ Admin ruxsati yo\'q!');
        return;
    }

    let usersList = `
📋 *FOYDALANUVCHILAR RO'YXATI (${Object.keys(data.users).length} ta)*\n\n`;

    if (Object.keys(data.users).length === 0) {
        usersList += 'Hali foydalanuvchilar yo\'q';
    } else {
        let index = 1;
        Object.values(data.users).forEach((user) => {
            const status = user.subscriptionEnd && new Date(user.subscriptionEnd) > new Date() ? '✅' : '❌';
            const subEnd = user.subscriptionEnd
                ? new Date(user.subscriptionEnd).toLocaleDateString('uz-UZ')
                : 'To\'lov qilmagan';

            usersList += `${index}. ${user.firstName}
   @${user.username}
   ID: \`${user.id}\`
   Status: ${status} ${subEnd}
   Ulanish: ${user.linkedProfile || '❌'}
   Javoblar: ${user.autoReplies ? user.autoReplies.length : 0}/10

`;
            index++;
        });
    }

    // Uzunligini tekshir va bo'l
    if (usersList.length > 4000) {
        const parts = usersList.split('\n\n');
        let current = `📋 *FOYDALANUVCHILAR RO'YXATI (${Object.keys(data.users).length} ta)*\n\n`;

        for (let part of parts) {
            if ((current + part).length > 3900) {
                await bot.sendMessage(chatId, current, {
                    parse_mode: 'Markdown'
                });
                current = part + '\n\n';
            } else {
                current += part + '\n\n';
            }
        }
        if (current.trim()) {
            await bot.sendMessage(chatId, current, {
                parse_mode: 'Markdown'
            });
        }
    } else {
        await bot.sendMessage(chatId, usersList, {
            parse_mode: 'Markdown'
        });
    }
});

// To'lovni kutayotganlar tugmasi
bot.onText(/💳\s*To\'lovni Kutayotganlar/, async (msg) => {
    const chatId = msg.chat.id;
    const userId = msg.from.id;

    if (userId !== ADMIN_ID) {
        await bot.sendMessage(chatId, '❌ Admin ruxsati yo\'q!');
        return;
    }

    let paymentsList = `
💳 *TO'LOVNI KUTAYOTGANLAR (${Object.keys(data.payments).length} ta)*\n\n`;

    if (Object.keys(data.payments).length === 0) {
        paymentsList += 'To\'lovni kutayotgan foydalanuvchilar yo\'q';
    } else {
        let index = 1;
        Object.values(data.payments).forEach((payment) => {
            const user = data.users[payment.userId];
            paymentsList += `${index}. ${user.firstName} (@${user.username})
   ID: \`${payment.userId}\`
   Narx: ${payment.amount} som
   Ulanish: ${payment.linkedProfile}
   Vaqt: ${new Date(payment.createdAt).toLocaleDateString('uz-UZ')}

Tasdiqlash: /tasdiq ${payment.userId}

`;
            index++;
        });
    }

    await bot.sendMessage(chatId, paymentsList, {
        parse_mode: 'Markdown'
    });
});

// Statistika tugmasi
bot.onText(/📊\s*Statistika/, async (msg) => {
    const chatId = msg.chat.id;
    const userId = msg.from.id;

    if (userId !== ADMIN_ID) {
        await bot.sendMessage(chatId, '❌ Admin ruxsati yo\'q!');
        return;
    }

    const totalUsers = Object.keys(data.users).length;
    const activeUsers = Object.values(data.users).filter(u =>
        u.subscriptionEnd && new Date(u.subscriptionEnd) > new Date()
    ).length;
    const waitingPayments = Object.keys(data.payments).length;
    const totalRevenue = Object.values(data.payments).length * PRICE;

    const statsText = `
📊 *BOT STATISTIKASI*

👥 *Foydalanuvchilar:*
   Jami: ${totalUsers} ta
   Aktiv: ${activeUsers} ta
   Faol emas: ${totalUsers - activeUsers} ta

💳 *To'lovlar:*
   Kutayotgan: ${waitingPayments} ta
   Jami Daromad: ${totalRevenue.toLocaleString('uz-UZ')} som

📅 *Sana:*
   ${new Date().toLocaleDateString('uz-UZ')}
   ${new Date().toLocaleTimeString('uz-UZ')}

🔄 *Obuna Holati:*
   Faol: ${activeUsers}/${totalUsers} (${Math.round(activeUsers / totalUsers * 100 || 0)}%)
    `;

    await bot.sendMessage(chatId, statsText, {
        parse_mode: 'Markdown'
    });
});

// ==================== /users BUYRUQ ====================
bot.onText(/\/users/, async (msg) => {
    const chatId = msg.chat.id;
    const userId = msg.from.id;

    if (userId !== ADMIN_ID) {
        await bot.sendMessage(chatId, '❌ Admin ruxsati yo\'q!');
        return;
    }

    let usersList = `
📋 *FOYDALANUVCHILAR RO'YXATI (${Object.keys(data.users).length} ta)*\n\n`;

    if (Object.keys(data.users).length === 0) {
        usersList += 'Hali foydalanuvchilar yo\'q';
    } else {
        let index = 1;
        Object.values(data.users).forEach((user) => {
            const status = user.subscriptionEnd && new Date(user.subscriptionEnd) > new Date() ? '✅' : '❌';
            const subEnd = user.subscriptionEnd
                ? new Date(user.subscriptionEnd).toLocaleDateString('uz-UZ')
                : 'To\'lov qilmagan';

            usersList += `${index}. ${user.firstName}
   @${user.username}
   ID: \`${user.id}\`
   Status: ${status} ${subEnd}
   Ulanish: ${user.linkedProfile || '❌'}
   Javoblar: ${user.autoReplies ? user.autoReplies.length : 0}/10

`;
            index++;
        });
    }

    await bot.sendMessage(chatId, usersList, {
        parse_mode: 'Markdown'
    });
});

// ==================== /tolovlar BUYRUQ ====================
bot.onText(/\/tolovlar/, async (msg) => {
    const chatId = msg.chat.id;
    const userId = msg.from.id;

    if (userId !== ADMIN_ID) {
        await bot.sendMessage(chatId, '❌ Admin ruxsati yo\'q!');
        return;
    }

    let paymentsList = `
💳 *TO'LOVNI KUTAYOTGANLAR (${Object.keys(data.payments).length} ta)*\n\n`;

    if (Object.keys(data.payments).length === 0) {
        paymentsList += 'To\'lovni kutayotgan foydalanuvchilar yo\'q';
    } else {
        let index = 1;
        Object.values(data.payments).forEach((payment) => {
            const user = data.users[payment.userId];
            paymentsList += `${index}. ${user.firstName} (@${user.username})
   ID: \`${payment.userId}\`
   Narx: ${payment.amount} som
   Ulanish: ${payment.linkedProfile}
   Vaqt: ${new Date(payment.createdAt).toLocaleDateString('uz-UZ')}

Tasdiqlash: /tasdiq ${payment.userId}

`;
            index++;
        });
    }

    await bot.sendMessage(chatId, paymentsList, {
        parse_mode: 'Markdown'
    });
});

// ==================== /tasdiq [ID] - TO'LOVNI TASDIQLASH ====================
bot.onText(/\/tasdiq\s+(\d+)/, async (msg, match) => {
    const chatId = msg.chat.id;
    const adminId = msg.from.id;
    const userIdToConfirm = match[1];

    if (adminId !== ADMIN_ID) {
        await bot.sendMessage(chatId, '❌ Admin ruxsati yo\'q!');
        return;
    }

    if (!data.users[userIdToConfirm]) {
        await bot.sendMessage(chatId, '❌ Bunday foydalanuvchi topilmadi!');
        return;
    }

    // 30 kun qo'shish
    const now = new Date();
    const endDate = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000);

    // Foydalanuvchini update qilish
    data.users[userIdToConfirm].status = 'active';
    data.users[userIdToConfirm].subscriptionEnd = endDate.toISOString();
    data.activeUsers[userIdToConfirm] = true;

    // To'lovni o'chirish
    delete data.payments[userIdToConfirm];
    saveData(data);

    // Admin'ga xabar
    const adminMsg = `
✅ *TO'LOV TASDIQLANDI*

Foydalanuvchi: ${data.users[userIdToConfirm].firstName}
@${data.users[userIdToConfirm].username}
ID: \`${userIdToConfirm}\`

Ulangan Profil: ${data.users[userIdToConfirm].linkedProfile}

📅 *Tugaydi:* ${endDate.toLocaleDateString('uz-UZ')}

✨ Bot endi 30 kun davomida ishlaydi!
    `;

    await bot.sendMessage(chatId, adminMsg, {
        parse_mode: 'Markdown'
    });

    // Foydalanuvchiga xabar
    const userMsg = `
✅ *TABRIKLAYMIZ!*

Sizning to'lovingiz ADMIN TOMONIDAN TASDIQLANDI! 🎉

🤖 *Bot Endi Faol!*

📅 *Tugaydi:* ${endDate.toLocaleDateString('uz-UZ')}

*Qanday Ishlaydi:*
• Siz OFFLINE bo'lganingizda
• ${data.users[userIdToConfirm].linkedProfile} o'rniga kimsdir xabar yozsa
• Bot avtomatik javob beradi

*Siz online bo'lganingizda:*
• Bot javob bermaydi
• Siz shaxsan javob beratasiz

📝 *Siz Yozgan Javoblar:*

${data.users[userIdToConfirm].autoReplies.map((r, i) => `${i + 1}. ${r}`).join('\n\n')}

⚠️ *30 kundan so'ng:*
Yana to'lov qilish kerak bo'ladi!

Omad bo'lsin! 🚀
    `;

    try {
        await bot.sendMessage(userIdToConfirm, userMsg, {
            parse_mode: 'Markdown',
            ...mainKeyboard
        });
    } catch (error) {
        console.log('Foydalanuvchiga xabar yuborish xatosi:', error);
        await bot.sendMessage(chatId, '⚠️ Foydalanuvchiga xabar yuborish xatosi!');
    }
});

// ==================== /stats BUYRUQ ====================
bot.onText(/\/stats/, async (msg) => {
    const chatId = msg.chat.id;
    const userId = msg.from.id;

    if (userId !== ADMIN_ID) {
        await bot.sendMessage(chatId, '❌ Admin ruxsati yo\'q!');
        return;
    }

    const totalUsers = Object.keys(data.users).length;
    const activeUsers = Object.values(data.users).filter(u =>
        u.subscriptionEnd && new Date(u.subscriptionEnd) > new Date()
    ).length;
    const waitingPayments = Object.keys(data.payments).length;
    const totalRevenue = Object.values(data.payments).length * PRICE;

    const statsText = `
📊 *BOT STATISTIKASI*

👥 *Foydalanuvchilar:*
   Jami: ${totalUsers} ta
   Aktiv: ${activeUsers} ta
   Faol emas: ${totalUsers - activeUsers} ta

💳 *To'lovlar:*
   Kutayotgan: ${waitingPayments} ta
   Jami Daromad: ${totalRevenue.toLocaleString('uz-UZ')} som

📅 *Sana:*
   ${new Date().toLocaleDateString('uz-UZ')}
   ${new Date().toLocaleTimeString('uz-UZ')}

🔄 *Obuna Holati:*
   Faol: ${activeUsers}/${totalUsers} (${Math.round(activeUsers / totalUsers * 100 || 0)}%)
    `;

    await bot.sendMessage(chatId, statsText, {
        parse_mode: 'Markdown'
    });
});

// ==================== PROFILNI ULASH ====================
bot.onText(/👤\s*Profilni Ulash/, async (msg) => {
    const chatId = msg.chat.id;
    const userId = msg.from.id;

    const profileText = `
👤 *Profilni Ulash*

Siz online bo'lganingizda kimsdir xabar yozsa, bot unga javob bermaydi.
Siz **OFFLINE** bo'lganingizda esa bot avtomatik javob beradi.

Siz javob bermoqchi bo'lgan *BOSHQA* odamning profilini yozing.

*Masalan:*
• @username
• https://t.me/username

⚠️ *DIQQAT!* O'z profilingizni emas, boshqa odamning profilini yozing!
    `;

    await bot.sendMessage(chatId, profileText, {
        parse_mode: 'Markdown'
    });

    // Username'ni input olish
    bot.once('message', async (nextMsg) => {
        const linkedProfile = nextMsg.text.trim();

        if (linkedProfile.toLowerCase() === '◀️ orqaga') {
            await bot.sendMessage(chatId, '🤖 *Asosiy Menyu*', {
                parse_mode: 'Markdown',
                ...mainKeyboard
            });
            return;
        }

        // Normalize username
        let normalizedUsername = linkedProfile;
        if (linkedProfile.includes('t.me/')) {
            normalizedUsername = '@' + linkedProfile.split('t.me/')[1].replace('@', '');
        }
        if (!normalizedUsername.startsWith('@')) {
            normalizedUsername = '@' + normalizedUsername;
        }

        // Saqlash
        data.users[userId].linkedProfile = normalizedUsername;
        saveData(data);

        const step2Text = `
✅ Qabul qilindi: ${normalizedUsername}

📝 Endi siz 10 ta avtomatik javob yozing.

Kimsdir ${normalizedUsername} o'rniga sizga xabar yozsa, bot ushbu javoblardan birini **tasodifiy** tanlaydi va yuboradi.

👉 *10 ta javobni bir-bir yozing:*
(Har bir javobni yozip ENTER bosing)

*Javob 1:*
    `;

        await bot.sendMessage(chatId, step2Text, {
            parse_mode: 'Markdown'
        });

        // 10 ta javob yig'ish
        collectResponses(chatId, userId, normalizedUsername, 1, []);
    });
});

// 10 ta javob yig'ish funksiyasi
function collectResponses(chatId, userId, linkedProfile, responseNum, responses) {
    if (responseNum > 10) {
        showResponsesConfirm(chatId, userId, linkedProfile, responses);
        return;
    }

    bot.once('message', async (msg) => {
        const text = msg.text.trim();

        if (!text || text === '') {
            await bot.sendMessage(chatId, '⚠️ Bo\'sh javob bo\'lmasligi kerak!');
            collectResponses(chatId, userId, linkedProfile, responseNum, responses);
            return;
        }

        responses.push(text);
        const nextNum = responseNum + 1;

        if (nextNum <= 10) {
            const prompt = `✅ Javob ${responseNum}/10 qabul qilindi

*Javob ${nextNum}:*`;
            await bot.sendMessage(chatId, prompt);
            collectResponses(chatId, userId, linkedProfile, nextNum, responses);
        } else {
            showResponsesConfirm(chatId, userId, linkedProfile, responses);
        }
    });
}

// Javoblarni tasdiqlash
async function showResponsesConfirm(chatId, userId, linkedProfile, responses) {
    let listText = `
📝 *Sizning 10 ta Javoblaringiz:*\n\n`;

    responses.forEach((resp, index) => {
        listText += `${index + 1}. ${resp}\n`;
    });

    listText += `
\n✅ Bu javoblar saqlandi!

Endi **TO'LOV** qilishingiz kerak.
(Har oy 15,000 som)

Tulov qilganizdan so'ng, admin tasdiqlaydi.
Keyin bot **OFFLINE** bo'lganingizda ishlaydi.
    `;

    // Saqlash
    data.users[userId].autoReplies = responses;
    data.linkedProfiles[userId] = linkedProfile;
    saveData(data);

    const keyboard = {
        reply_markup: JSON.stringify({
            keyboard: [
                [{ text: '💳 To\'lovni Qil' }],
                [{ text: '◀️ Orqaga' }]
            ],
            resize_keyboard: true,
            one_time_keyboard: false
        })
    };

    await bot.sendMessage(chatId, listText, {
        parse_mode: 'Markdown',
        ...keyboard
    });
}

// ==================== TO'LOV ====================
bot.onText(/💳\s*To\'lovni Qil|💳\s*1 Oylik To\'lov/, async (msg) => {
    const chatId = msg.chat.id;
    const userId = msg.from.id;

    const user = data.users[userId];

    if (!user.autoReplies || user.autoReplies.length === 0) {
        await bot.sendMessage(chatId, '⚠️ Avval profilni ulashing va javoblarni yozing!', mainKeyboard);
        return;
    }

    const paymentText = `
💳 *1 OYLIK TO'LOV*

💰 *Narxi:* 15,000 som

📅 *Tulov Muddati:* 30 kun

🔐 *Sizning ID:*
\`${userId}\`

📋 *Ulangan Profil:*
${user.linkedProfile}

📝 *Javoblar Soni:* ${user.autoReplies.length} ta

*QO'LLASH TARTIBI:*

1️⃣ Admin'ga xabar yuboring: ${ADMIN_USERNAME}
2️⃣ Aytib bering: "15,000 som to'lovni qildim"
3️⃣ Shunga yubording: \`${userId}\`
4️⃣ Admin tasdiqlaydi (/tasdiq [ID])
5️⃣ Bot 30 kun ishlaydi

⚠️ *ESLATMA:*
• To'lov qilmasangiz bot ishlamaydi
• 30 kundan so'ng yana to'lov qilish kerak
• Admin tasdiqlasigunacha bot offline bo'ladi
    `;

    const keyboard = {
        reply_markup: JSON.stringify({
            inline_keyboard: [
                [{ text: '👨‍💼 Admin Bilan Bog\'lan', url: `https://t.me/${ADMIN_USERNAME.replace('@', '')}` }],
                [{ text: '◀️ Orqaga', callback_data: `back_menu_${userId}` }]
            ]
        })
    };

    await bot.sendMessage(chatId, paymentText, {
        parse_mode: 'Markdown',
        ...keyboard
    });

    // Mark as waiting payment
    if (!data.payments) data.payments = {};
    data.payments[userId] = {
        userId: userId,
        username: data.users[userId].username,
        linkedProfile: data.users[userId].linkedProfile,
        amount: PRICE,
        status: 'waiting',
        createdAt: new Date().toISOString()
    };
    saveData(data);

    bot.on('callback_query', async (query) => {
        if (query.data === `back_menu_${userId}`) {
            await bot.answerCallbackQuery(query.id);
            await bot.sendMessage(chatId, '🤖 *Asosiy Menyu*', {
                parse_mode: 'Markdown',
                ...mainKeyboard
            });
        }
    });
});

// ==================== YORDAM ====================
bot.onText(/❓\s*Yordam/, async (msg) => {
    const chatId = msg.chat.id;

    const helpText = `
❓ *BOT HAQIDA*

🤖 *Qanday Ishlaydi?*

Siz online bo'lganingizda bot javob bermaydi.
Siz **OFFLINE** bo'lganingizda kimsdir sizga xabar yozsa, bot avtomatik javob beradi.

*Misol:*
• Siz offline
• @john sizga xabar yozadi
• Bot @john'ga avtomatik javob beradi
• Siz online bo'lganizda esa bot javob bermaydi

📝 *Qo'llash Bosqichlari:*

1️⃣ "Profilni Ulash" ni bosing
2️⃣ Boshqa odamning username'ini yozing (@username)
3️⃣ 10 ta javob yozing
4️⃣ "To'lovni Qil" bosing (15,000 som)
5️⃣ Admin (@laziz_2015_67) bilan bog'laning
6️⃣ ID yuborib, to'lov qilganingizni aytib bering
7️⃣ Admin tasdiqlaydi - bot ishlauga tayyor!

💰 *To'lov Tizimi:*

• Oylik: 15,000 som
• Muddati: 30 kun
• Qachon: oyning shu sanasidan keyin 30 kun
• Yangilash: Har oy yangi to'lov qilish kerak

❌ *To'lov Qilmasangiz:*
Bot ishlamaydi!

👨‍💼 *Admin:* ${ADMIN_USERNAME}
    `;

    await bot.sendMessage(chatId, helpText, {
        parse_mode: 'Markdown',
        ...backKeyboard
    });
});

// ==================== ORQAGA ====================
bot.onText(/◀️\s*Orqaga|◀️\s*Admin Paneludan Chiq/, async (msg) => {
    const chatId = msg.chat.id;
    const userId = msg.from.id;

    if (userId === ADMIN_ID) {
        const mainText = `🔐 *ADMIN PANELI YOPILDI*

Bosh menyuga qaytdingiz.
Yana kirish uchun: /laziz`;
        await bot.sendMessage(chatId, mainText, {
            parse_mode: 'Markdown',
            ...mainKeyboard
        });
    } else {
        const text = `🤖 *Asosiy Menyu*`;
        await bot.sendMessage(chatId, text, {
            parse_mode: 'Markdown',
            ...mainKeyboard
        });
    }
});

// ==================== AVTOMATIK JAVOB BERISH ====================
bot.on('message', async (msg) => {
    // Komandalarni skip
    if (msg.text && msg.text.startsWith('/')) {
        return;
    }

    // Menu tugmalarni skip
    if (msg.text && (
        msg.text.includes('👤') ||
        msg.text.includes('💳') ||
        msg.text.includes('❓') ||
        msg.text.includes('◀️') ||
        msg.text.includes('👥') ||
        msg.text.includes('📊')
    )) {
        return;
    }

    const fromUserId = msg.from.id;
    const fromUsername = msg.from.username;
    const messageText = msg.text || '';

    if (!fromUsername || !messageText) return;

    // Barcha faol foydalanuvchilarni tekshir
    Object.values(data.users).forEach(async (user) => {
        // Bo'sh tekshiruvlar
        if (!user.linkedProfile || !user.autoReplies || user.autoReplies.length === 0) {
            return;
        }

        // Obuna tekshirish
        if (!user.subscriptionEnd || new Date(user.subscriptionEnd) < new Date()) {
            return;
        }

        // Aktiv bo'lsa skip (online)
        if (!data.activeUsers[user.id]) {
            return;
        }

        // Linked profile'ga xabar yuborsa javob ber
        const linkedProfile = user.linkedProfile.replace('@', '');
        if (fromUsername && fromUsername === linkedProfile) {
            const randomResponse = user.autoReplies[
                Math.floor(Math.random() * user.autoReplies.length)
            ];

            try {
                await bot.sendMessage(fromUserId, `
🤖 *Avtomatik Javob*

${randomResponse}

_(${user.firstName} OFFLINE, bot tomonidan avtomatik javob)_
                `, {
                    parse_mode: 'Markdown'
                });

                console.log(`✅ Xabar yuborildi: ${fromUsername} → ${user.firstName}`);
            } catch (error) {
                console.log('Avtomatik javob yuborish xatosi:', error);
            }
        }
    });
});

// ==================== STATUS ALMASHTIRISH ====================
bot.onText(/\/offline/, async (msg) => {
    const chatId = msg.chat.id;
    const userId = msg.from.id;

    if (!data.users[userId]) {
        await bot.sendMessage(chatId, '❌ Avval /start bosing!');
        return;
    }

    data.activeUsers[userId] = false;
    saveData(data);

    await bot.sendMessage(chatId, `
🔴 *OFFLINE HOLATI*

Siz OFFLINE bo'lgan holati:
- Bot sizga kelgan xabarlarga avtomatik javob beradi
- Foydalanuvchi sizning javobni ko'radi

Bot endi avtomatik javob yuboradi!
    `, {
        parse_mode: 'Markdown'
    });
});

bot.onText(/\/online/, async (msg) => {
    const chatId = msg.chat.id;
    const userId = msg.from.id;

    if (!data.users[userId]) {
        await bot.sendMessage(chatId, '❌ Avval /start bosing!');
        return;
    }

    data.activeUsers[userId] = true;
    saveData(data);

    await bot.sendMessage(chatId, `
🟢 *ONLINE HOLATI*

Siz ONLINE bo'lgan holati:
- Bot javob bermaydi
- Siz shaxsan javob beratasiz

Bot endi javob bermaydi!
    `, {
        parse_mode: 'Markdown'
    });
});

// ==================== ERROR HANDLING ====================
bot.on('polling_error', (error) => {
    console.log('Polling xatosi:', error);
});

process.on('unhandledRejection', (reason, promise) => {
    console.log('Unhandled Rejection:', reason);
});

console.log('✅ Bot ishlamoqda...');
console.log('Bot: ' + BOT_USERNAME);
console.log('Admin: ' + ADMIN_USERNAME);
console.log('Admin ID: ' + ADMIN_ID);