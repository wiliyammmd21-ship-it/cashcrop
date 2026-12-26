const express = require('express');
const cors = require('cors');
const http = require('http');
const path = require('path');
const { ExpressPeerServer } = require('peer');
const db = require('./db');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));

// Serve login.html on the root URL so Render doesn't show "Cannot GET /"
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'login.html'));
});

const messages = [];

let adminBalance = 0;

// Fallback/seed list used when MySQL is unavailable or for non-DB endpoints
const seedUsers = [
  { id: 1, name: 'MOHAMMED', role: 'dalala', area: 'masala', phone: '0911000001', password: '123', walletBalance: 0, unpaidAmount: 0, frozen: false },
  { id: 2, name: 'Jamal', role: 'farmer', area: 'hirna', phone: '0911000002', password: '123', walletBalance: 0, unpaidAmount: 0, frozen: false },
  { id: 3, name: '2G', role: 'dalala', area: 'masala', phone: '0911000003', password: '123', walletBalance: 0, unpaidAmount: 0, frozen: false },
  { id: 4, name: 'TUMSA', role: 'farmer', area: 'masala', phone: '0911000004', password: '123', walletBalance: 0, unpaidAmount: 0, frozen: false },
  { id: 5, name: 'HIREE', role: 'farmer', area: 'masala', phone: '0911000005', password: '123', walletBalance: 0, unpaidAmount: 0, frozen: false },
  { id: 6, name: 'YUSRA', role: 'farmer', area: 'masala', phone: '0911000006', password: '123', walletBalance: 0, unpaidAmount: 0, frozen: false },
  { id: 7, name: 'BONI', role: 'dalala', area: 'masala', phone: '0911000007', password: '123', walletBalance: 0, unpaidAmount: 0, frozen: false },
  { id: 8, name: 'JON', role: 'dalala', area: 'masala', phone: '0911000008', password: '123', walletBalance: 0, unpaidAmount: 0, frozen: false },
  { id: 9, name: 'LINA', role: 'dalala', area: 'masala', phone: '0911000009', password: '123', walletBalance: 0, unpaidAmount: 0, frozen: false }
];

let users = [...seedUsers];
let orders = [];
let messagesStore = [];
const otpStore = new Map();
const dealsStore = new Map();

function normalizeLangCode(code) {
  if (!code) return 'auto';
  const clean = String(code).trim().toLowerCase();
  if (clean === 'am' || clean === 'amharic') return 'am';
  if (clean === 'om' || clean === 'orm' || clean === 'oromo' || clean === 'oromic' || clean === 'afaan oromoo') {
    return 'om';
  }
  if (clean === 'en' || clean === 'english') return 'en';
  return 'auto';
}

function detectAmharicOrOromo(text) {
  if (/[\u1200-\u137F]/.test(String(text || ''))) return 'am';
  return 'om';
}

const TRADING_DICTIONARY = [
  // Greetings
  { en: 'hello', am: 'ሰላም', om: 'attam jirtu' },
  { en: 'good morning', am: 'እንደምን አደሩ', om: 'akkam jirtan' },
  { en: 'welcome', am: 'እንኳን ደህና መጡ', om: 'baga nagaan dhuftan' },
  { en: 'how are you', am: 'እንደምን ነዎት', om: 'akkam jirtu' },

  // Pricing & Market
  { en: 'how much is this', am: 'የዚህ ዋጋ ስንት ነው', om: 'kun gatiin meeqa' },
  { en: 'total price', am: 'አጠቃላይ ዋጋ', om: 'gatii waliigalaa' },
  { en: 'final price', am: 'የመጨረሻ ዋጋ', om: 'gatii dhumaa' },
  { en: 'price', am: 'ዋጋ', om: 'gatii' },
  { en: 'expensive', am: 'ውድ ነው', om: 'qaalii' },
  { en: 'cheap', am: 'ርካሽ', om: 'rkaashii' },

  // Quantities & Measurements
  { en: 'quantity', am: 'መጠን', om: "baay'ina" },
  { en: 'amount', am: 'መጠን', om: 'hangii' },
  { en: 'kilogram', am: 'ኪሎ ግራም', om: 'kilograama' },
  { en: 'quintal', am: 'ኩንታል', om: 'kuuntaala' },
  { en: 'sack', am: 'ጆንያ', om: 'bursaa' },
  { en: 'bag', am: 'ቦርሳ', om: 'saqii' },
  { en: 'measurement', am: 'ልኬት', om: 'safartu' },

  // Quality
  { en: 'high quality', am: 'ከፍተኛ ጥራት', om: 'qulqullina olaanaa' },
  { en: 'good quality', am: 'ጥሩ ጥራት', om: 'qulqullina gaarii' },
  { en: 'clean', am: 'ንጹህ', om: 'qulqulluu' },
  { en: 'pure', am: 'ንጹህ', om: 'qulqulleeffame' },
  { en: 'dry', am: 'የደረቀ', om: 'goggogaa' },

  // Deal & Negotiation
  { en: "let's make a deal", am: 'ስምምነት እናድርግ', om: 'walii galleerra' },
  { en: 'agreement', am: 'ስምምነት', om: 'waliigaltee' },
  { en: 'deal', am: 'ስምምነት', om: 'waliigaltee' },
  { en: 'acceptable', am: 'ተስማምተናል', om: "ni danda'ama" },
  { en: 'okay', am: 'እሺ', om: 'tole' },
  { en: 'ok', am: 'እሺ', om: 'tole' },
  { en: 'payment', am: 'ክፍያ', om: 'kaffaltii' },
  { en: 'buy', am: 'መግዛት', om: 'bituu' },
  { en: 'sell', am: 'መሸጥ', om: 'gurguruu' }
];

function translateWithLocalDictionary(text, source, target) {
  const cleanText = String(text || '').trim();
  const lower = cleanText.toLowerCase();

  // 1. Exact phrase match
  for (const entry of TRADING_DICTIONARY) {
    const srcVal = String(entry[source] || '').trim().toLowerCase();
    const tgtVal = String(entry[target] || '').trim();
    if (srcVal && tgtVal && lower === srcVal) {
      return { translatedText: tgtVal, translated: true };
    }
  }

  // 2. Partial phrase/word replacement (longest phrases first)
  let output = cleanText;
  let matched = false;
  const sorted = [...TRADING_DICTIONARY].sort(
    (a, b) => String(b[source] || '').length - String(a[source] || '').length
  );

  for (const entry of sorted) {
    const srcVal = String(entry[source] || '').trim();
    const tgtVal = String(entry[target] || '').trim();
    if (!srcVal || !tgtVal) continue;

    if (output.toLowerCase().includes(srcVal.toLowerCase())) {
      const escaped = srcVal.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      output = output.replace(new RegExp(escaped, 'gi'), tgtVal);
      matched = true;
    }
  }

  return { translatedText: output, translated: matched };
}

async function translateMessageText(text, { sourceLang, targetLang, senderUser, receiverUser } = {}) {
  const cleanText = String(text || '').trim();
  if (!cleanText) {
    return { translatedText: '', sourceLang: 'auto', targetLang: 'auto', translated: false };
  }

  let source = normalizeLangCode(sourceLang);
  if (source === 'auto') {
    source = detectAmharicOrOromo(cleanText);
  }

  let target = normalizeLangCode(targetLang);
  if (target === 'auto') {
    const receiverRole = String(receiverUser?.role || '').toLowerCase();
    const senderRole = String(senderUser?.role || '').toLowerCase();
    if (source === 'om') {
      target = 'am';
    } else if (source === 'am') {
      target = receiverRole === 'farmer' ? 'om' : 'en';
    } else if (senderRole === 'farmer') {
      target = 'am';
    } else {
      target = 'om';
    }
  }

  if (source === target) {
    return { translatedText: cleanText, sourceLang: source, targetLang: target, translated: false };
  }

  const local = translateWithLocalDictionary(cleanText, source, target);
  if (local.translated) {
    return {
      translatedText: local.translatedText,
      sourceLang: source,
      targetLang: target,
      translated: true
    };
  }

  // Safe fallback: return original text instead of null/error
  return {
    translatedText: cleanText,
    sourceLang: source,
    targetLang: target,
    translated: false
  };
}

app.post('/api/admin/broadcast', async (req, res) => {
  const rawTarget = String(req.body?.target || 'all').trim().toLowerCase();
  const messageText = String(req.body?.message ?? req.body?.text ?? '').trim();
  const sender = String(req.body?.from || 'Admin').trim() || 'Admin';

  if (!messageText) {
    return res.status(400).json({ error: 'Broadcast message text is required.' });
  }

  const validTargets = new Set(['farmers', 'farmer', 'dealers', 'dealer', 'dalala', 'both', 'all']);
  if (!validTargets.has(rawTarget)) {
    return res.status(400).json({ error: 'Invalid target. Use "farmers", "dealers", or "all".' });
  }

  const sendToFarmers =
    rawTarget === 'farmers' ||
    rawTarget === 'farmer' ||
    rawTarget === 'both' ||
    rawTarget === 'all';
  const sendToDealers =
    rawTarget === 'dealers' ||
    rawTarget === 'dealer' ||
    rawTarget === 'dalala' ||
    rawTarget === 'both' ||
    rawTarget === 'all';

  let allUsers = Array.isArray(users) ? users : [];
  try {
    if (typeof db !== 'undefined' && db?.query) {
      const [rows] = await db.query('SELECT id, name, role, area FROM users');
      if (Array.isArray(rows) && rows.length > 0) {
        allUsers = rows;
      }
    }
  } catch (err) {
    console.warn('Broadcast DB user lookup fallback:', err.message);
  }

  const recipients = allUsers.filter((u) => {
    const role = String(u.role || '').trim().toLowerCase();
    const isFarmer = role === 'farmer';
    const isDealer = role === 'dealer' || role === 'dalala' || role === 'addis_dealer';
    return (sendToFarmers && isFarmer) || (sendToDealers && isDealer);
  });

  if (recipients.length === 0) {
    return res.status(404).json({ error: 'No matching recipients found for that target.' });
  }

  const nowIso = new Date().toISOString();
  const timeLabel = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  const created = [];

  for (const recipient of recipients) {
    const toName = String(recipient.name || recipient.username || recipient.id || '').trim();
    if (!toName) continue;

    const entry = {
      id: `bcast_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
      from: sender,
      to: toName,
      text: messageText,
      time: timeLabel,
      createdAt: nowIso,
      isBroadcast: true,
      target: rawTarget
    };

    if (Array.isArray(messages)) {
      messages.push(entry);
    }

    try {
      if (typeof db !== 'undefined' && db?.query) {
        const mysqlNow = new Date().toISOString().slice(0, 19).replace('T', ' ');
        await db.query(
          'INSERT INTO messages (sender_id, receiver_id, message, created_at) VALUES (?, ?, ?, ?)',
          [sender, toName, messageText, mysqlNow]
        );
      }
    } catch (err) {
      console.warn('Broadcast DB insert fallback:', err.message);
    }

    created.push(entry);
  }

  return res.status(201).json({
    ok: true,
    target: rawTarget,
    sentCount: created.length,
    recipients: created.map((m) => m.to)
  });
});

async function ensureAdminBalanceTable() {
  try {
    await db.query(`
      CREATE TABLE IF NOT EXISTS admin_state (
        id INT PRIMARY KEY,
        adminBalance DECIMAL(14,2) NOT NULL DEFAULT 0
      )
    `);
    await db.query('INSERT IGNORE INTO admin_state (id, adminBalance) VALUES (1, 0)');
    const [rows] = await db.query('SELECT adminBalance FROM admin_state WHERE id = 1 LIMIT 1');
    if (Array.isArray(rows) && rows[0]) {
      adminBalance = Number(rows[0].adminBalance) || 0;
    }
  } catch (err) {
    console.error('[MYSQL ADMIN_STATE INIT ERROR]', err.message);
  }
}

async function ensureDealsTable() {
  try {
    await db.query(`
      CREATE TABLE IF NOT EXISTS deals (
        deal_key VARCHAR(255) PRIMARY KEY,
        pair VARCHAR(255) NOT NULL,
        order_id VARCHAR(120) NOT NULL,
        from_user VARCHAR(120) NULL,
        to_user VARCHAR(120) NULL,
        accepted TINYINT(1) NOT NULL DEFAULT 1,
        status VARCHAR(40) NOT NULL DEFAULT 'active',
        deadline BIGINT NULL,
        order_summary TEXT NULL,
        updated_at DATETIME NULL
      )
    `);
  } catch (err) {
    console.error('[MYSQL DEALS INIT ERROR]', err.message);
  }
}

async function ensureMessagesTable() {
  try {
    await db.query(`
      CREATE TABLE IF NOT EXISTS messages (
        id INT AUTO_INCREMENT PRIMARY KEY,
        sender_id VARCHAR(120) NOT NULL,
        receiver_id VARCHAR(120) NOT NULL,
        order_id VARCHAR(120) NULL,
        message TEXT NOT NULL,
        translated_message TEXT NULL,
        source_lang VARCHAR(16) NULL,
        target_lang VARCHAR(16) NULL,
        created_at DATETIME NULL
      )
    `);
  } catch (err) {
    console.error('[MYSQL MESSAGES INIT ERROR]', err.message);
  }

  const extraCols = [
    { name: 'translated_message', sql: 'ALTER TABLE messages ADD COLUMN translated_message TEXT NULL' },
    { name: 'source_lang', sql: 'ALTER TABLE messages ADD COLUMN source_lang VARCHAR(16) NULL' },
    { name: 'target_lang', sql: 'ALTER TABLE messages ADD COLUMN target_lang VARCHAR(16) NULL' }
  ];

  for (const col of extraCols) {
    try {
      await db.query(col.sql);
    } catch (err) {
      if (err.code !== 'ER_DUP_FIELDNAME' && !String(err.message || '').includes('Duplicate column')) {
        console.error(`[MYSQL ALTER messages ${col.name} ERROR]`, err.message);
      }
    }
  }
}

async function addAdminBalance(delta) {
  const safeDelta = Number(delta) || 0;
  adminBalance = Math.max(0, adminBalance + safeDelta);
  try {
    await db.execute(
      'UPDATE admin_state SET adminBalance = ? WHERE id = 1',
      [adminBalance]
    );
  } catch (err) {
    console.error('[MYSQL ADMIN_BALANCE SAVE ERROR]', err.message);
  }
  return adminBalance;
}

async function ensureDealerColumn() {
  const columns = [
    { name: 'dealerName', sql: 'ALTER TABLE orders ADD COLUMN dealerName VARCHAR(120) NULL' },
    { name: 'dealerRole', sql: 'ALTER TABLE orders ADD COLUMN dealerRole VARCHAR(60) NULL' },
    { name: 'createdAt', sql: 'ALTER TABLE orders ADD COLUMN createdAt DATETIME NULL' }
  ];

  for (const col of columns) {
    try {
      await db.query(col.sql);
      console.log(`[MYSQL] Added ${col.name} column to orders table`);
    } catch (err) {
      if (err.code !== 'ER_DUP_FIELDNAME' && !String(err.message || '').includes('Duplicate column')) {
        console.error(`[MYSQL ALTER orders ${col.name} ERROR]`, err.message);
      }
    }
  }
}

async function ensureWalletColumns() {
  try {
    await db.query('ALTER TABLE users ADD COLUMN walletBalance DECIMAL(12,2) NOT NULL DEFAULT 0');
    console.log('[MYSQL] Added walletBalance column to users table');
  } catch (err) {
    if (err.code !== 'ER_DUP_FIELDNAME' && !String(err.message || '').includes('Duplicate column')) {
      console.error('[MYSQL ALTER users walletBalance ERROR]', err.message);
    }
  }
}

async function ensureBrokerColumns() {
  const columns = [
    { name: 'referralCode', sql: 'ALTER TABLE users ADD COLUMN referralCode VARCHAR(40) NULL' },
    { name: 'referredBy', sql: 'ALTER TABLE users ADD COLUMN referredBy VARCHAR(40) NULL' },
    { name: 'frozen', sql: 'ALTER TABLE users ADD COLUMN frozen TINYINT(1) NOT NULL DEFAULT 0' },
    { name: 'unpaidAmount', sql: 'ALTER TABLE users ADD COLUMN unpaidAmount DECIMAL(12,2) NOT NULL DEFAULT 0' }
  ];

  for (const col of columns) {
    try {
      await db.query(col.sql);
      console.log(`[MYSQL] Added ${col.name} column to users table`);
    } catch (err) {
      if (err.code !== 'ER_DUP_FIELDNAME' && !String(err.message || '').includes('Duplicate column')) {
        console.error(`[MYSQL ALTER users ${col.name} ERROR]`, err.message);
      }
    }
  }
}

function buildSortedPair(a, b) {
  const left = String(a || '').trim().toLowerCase();
  const right = String(b || '').trim().toLowerCase();
  return [left, right].filter(Boolean).sort().join('__');
}

function normalizePairParam(rawPair, from = '', to = '') {
  const cleaned = String(rawPair || '').trim().toLowerCase();
  if (cleaned.includes('__')) {
    return cleaned.split('__').filter(Boolean).sort().join('__');
  }
  if (cleaned.includes('_')) {
    const parts = cleaned.split('_').filter(Boolean);
    if (parts.length === 2) return parts.sort().join('__');
  }
  if (from || to) return buildSortedPair(from, to);
  return cleaned;
}

function findUserByPayload(body = {}) {
  const targetId = String(body.userId || body.id || '').trim();
  const targetPhone = String(body.phone || '').trim();
  const targetName = String(body.name || body.farmerName || body.dealerName || '').trim().toLowerCase();

  return users.find((u) => {
    const matchId = targetId && String(u.id) === targetId;
    const matchPhone = targetPhone && u.phone && String(u.phone).trim() === targetPhone;
    const matchName = targetName && u.name && String(u.name).trim().toLowerCase() === targetName;
    return matchId || matchPhone || matchName;
  });
}

async function findDbUserByName(name) {
  const clean = String(name || '').trim();
  if (!clean) return null;
  try {
    const [rows] = await db.query(
      'SELECT * FROM users WHERE LOWER(name) = LOWER(?) OR LOWER(username) = LOWER(?) LIMIT 1',
      [clean, clean]
    );
    if (Array.isArray(rows) && rows.length > 0) return rows[0];
  } catch (_) {}
  return users.find((u) => String(u.name || '').trim().toLowerCase() === clean.toLowerCase()) || null;
}

async function findDbUserByIdentifier(identifier) {
  const clean = String(identifier || '').trim();
  if (!clean) return null;
  try {
    const [rows] = await db.query(
      'SELECT * FROM users WHERE phone = ? OR LOWER(name) = LOWER(?) OR LOWER(username) = LOWER(?) LIMIT 1',
      [clean, clean, clean]
    );
    if (Array.isArray(rows) && rows.length > 0) return rows[0];
  } catch (_) {}
  return (
    users.find(
      (u) =>
        String(u.phone || '').trim() === clean ||
        String(u.name || '').trim().toLowerCase() === clean.toLowerCase()
    ) || null
  );
}

function extractDealerName(body = {}, matchedUser = null) {
  const raw =
    body.dealerName ||
    body.dealer ||
    body.buyerName ||
    body.acceptedBy ||
    body.counterparty ||
    body.name ||
    matchedUser?.name ||
    '';
  return String(raw).trim();
}

function isAddisDealer(userOrRoleArea = {}) {
  const role = String(userOrRoleArea.role || userOrRoleArea.dealerRole || '').toLowerCase();
  const area = String(userOrRoleArea.area || userOrRoleArea.dealerArea || '').toLowerCase();
  return (
    role === 'addis_dealer' ||
    role === 'mhd' ||
    area === 'both' ||
    area === 'dual' ||
    area.includes('addis')
  );
}

function isDealerRole(role) {
  const normalized = String(role || '').toLowerCase().trim();
  return normalized === 'dealer' || normalized === 'dalala' || normalized === 'addis_dealer' || normalized === 'broker';
}

async function isUserFrozen(pool, { userId, phone, name }) {
  if (!pool) return false;
  if (userId) {
    try {
      const [rows] = await pool.query('SELECT frozen FROM users WHERE id = ? LIMIT 1', [userId]);
      if (rows[0]?.frozen) return true;
    } catch (_) {}
  }
  if (phone) {
    try {
      const [rows] = await pool.query('SELECT frozen FROM users WHERE phone = ? LIMIT 1', [String(phone).trim()]);
      if (rows[0]?.frozen) return true;
    } catch (_) {}
  }
  if (name) {
    try {
      const [rows] = await pool.query('SELECT frozen FROM users WHERE LOWER(name) = LOWER(?) LIMIT 1', [String(name).trim()]);
      if (rows[0]?.frozen) return true;
    } catch (_) {}
  }
  return false;
}

function toMySqlDateTime(isoOrDate = new Date()) {
  const d = isoOrDate instanceof Date ? isoOrDate : new Date(isoOrDate);
  if (Number.isNaN(d.getTime())) return new Date().toISOString().slice(0, 19).replace('T', ' ');
  return d.toISOString().slice(0, 19).replace('T', ' ');
}

async function appendTransferChatMessage({ senderName, recipientName, amount, note }) {
  const safeSender = String(senderName || 'Dealer').trim();
  const safeRecipient = String(recipientName || 'Farmer').trim();
  const noteSuffix = note ? ` (${note})` : '';
  const text = `${safeSender} sent you ${amount} ETB${noteSuffix}.`;
  const createdAt = toMySqlDateTime(new Date());

  let insertId = Date.now() + Math.floor(Math.random() * 1000);
  try {
    const [result] = await db.execute(
      'INSERT INTO messages (sender_id, receiver_id, order_id, message, created_at) VALUES (?, ?, NULL, ?, ?)',
      [safeSender, safeRecipient, text, createdAt]
    );
    if (result?.insertId) insertId = Number(result.insertId);
  } catch (err) {
    console.error('[MYSQL TRANSFER CHAT INSERT ERROR]', err.message);
  }

  const msg = {
    id: insertId,
    sender_id: safeSender,
    receiver_id: safeRecipient,
    from: safeSender,
    to: safeRecipient,
    message: text,
    text,
    time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    created_at: createdAt,
    type: 'transfer_notification'
  };
  messagesStore.push(msg);
  return msg;
}

async function completeOrderInStoreAndDb(orderId) {
  const id = String(orderId || '').trim();
  if (!id || id === 'default_deal') return null;

  let order = orders.find((o) => String(o.id) === id) || null;

  try {
    const [rows] = await db.query('SELECT * FROM orders WHERE id = ? LIMIT 1', [id]);
    if (Array.isArray(rows) && rows.length > 0) {
      order = rows[0];
    }
  } catch (err) {
    console.error('[MYSQL ORDER FETCH ERROR]', err);
  }

  if (!order) return null;

  if (order.status !== 'completed') {
    const feeCut = Number(order.fee) || 0;
    order.status = 'completed';
    order.feePaid = 1;

    try {
      await db.execute(
        'UPDATE orders SET status = ?, fee = ?, feePaid = 1 WHERE id = ?',
        ['completed', feeCut, id]
      );
    } catch (err) {
      console.error('[MYSQL ORDER COMPLETE UPDATE ERROR]', err);
    }
  }

  return order;
}

async function handleStopDeal(req, res) {
  const from = String(req.body?.from || '').trim();
  const to = String(req.body?.to || '').trim();
  const orderId = String(req.params?.id || req.body?.orderId || req.body?.id || '').trim();
  const pair = normalizePairParam(req.body?.pair, from, to);

  if (!orderId && !pair) {
    return res.status(400).json({ error: 'orderId or pair (from/to) is required' });
  }

  const stoppedAt = new Date().toISOString();
  const stoppedAtSql = toMySqlDateTime(stoppedAt);
  let stoppedDeal = null;

  if (pair && orderId) {
    const key = `${pair}__${orderId}`;
    const existing = dealsStore.get(key) || { pair, orderId };
    stoppedDeal = {
      ...existing,
      accepted: false,
      status: 'completed',
      deadline: 0,
      moneyReceivedAt: stoppedAt,
      endedAt: stoppedAt,
      updatedAt: stoppedAt
    };
    dealsStore.set(key, stoppedDeal);
    try {
      await db.execute(
        'UPDATE deals SET accepted = 0, status = ?, deadline = 0, updated_at = ? WHERE deal_key = ? OR (pair = ? AND order_id = ?)',
        ['completed', stoppedAtSql, key, pair, orderId]
      );
    } catch (err) {
      console.error('[MYSQL STOP DEAL UPDATE ERROR]', err.message);
    }
  } else if (pair) {
    for (const [key, val] of dealsStore.entries()) {
      if (normalizePairParam(val.pair) === pair) {
        const updated = {
          ...val,
          accepted: false,
          status: 'completed',
          deadline: 0,
          moneyReceivedAt: stoppedAt,
          endedAt: stoppedAt,
          updatedAt: stoppedAt
        };
        dealsStore.set(key, updated);
        stoppedDeal = updated;
      }
    }
    try {
      await db.execute(
        'UPDATE deals SET accepted = 0, status = ?, deadline = 0, updated_at = ? WHERE pair = ?',
        ['completed', stoppedAtSql, pair]
      );
    } catch (err) {
      console.error('[MYSQL STOP DEAL BY PAIR ERROR]', err.message);
    }
  } else if (orderId) {
    for (const [key, val] of dealsStore.entries()) {
      if (String(val.orderId) === orderId) {
        const updated = {
          ...val,
          accepted: false,
          status: 'completed',
          deadline: 0,
          moneyReceivedAt: stoppedAt,
          endedAt: stoppedAt,
          updatedAt: stoppedAt
        };
        dealsStore.set(key, updated);
        stoppedDeal = updated;
      }
    }
    try {
      await db.execute(
        'UPDATE deals SET accepted = 0, status = ?, deadline = 0, updated_at = ? WHERE order_id = ?',
        ['completed', stoppedAtSql, orderId]
      );
    } catch (err) {
      console.error('[MYSQL STOP DEAL BY ORDER ERROR]', err.message);
    }
  }

  const updatedOrder = orderId ? await completeOrderInStoreAndDb(orderId) : null;

  return res.status(200).json({
    ok: true,
    status: 'completed',
    deal: stoppedDeal,
    order: updatedOrder,
    adminBalance
  });
}

async function handleSignup(req, res) {
  const { name, username, role, area, phone, password, referralCode } = req.body || {};

  if (!name || !phone || !password) {
    return res.status(400).json({ error: 'Name, phone, and password are required' });
  }

  const cleanRole = role ? String(role).toLowerCase().trim() : 'farmer';

  if (cleanRole === 'broker') {
    return res.status(403).json({ error: 'Broker accounts can only be created by the admin.' });
  }

  const cleanName = String(name).trim();
  const cleanUsername = String(username || name).trim();
  const cleanPhone = String(phone).trim();
  const cleanArea = area ? String(area).toLowerCase() : 'hirna';
  const cleanPassword = String(password);
  const cleanReferredBy = referralCode ? String(referralCode).trim().toUpperCase() : null;

  try {
    const [existingRows] = await db.execute(
      'SELECT id FROM users WHERE phone = ? LIMIT 1',
      [cleanPhone]
    );

    if (Array.isArray(existingRows) && existingRows.length > 0) {
      return res.status(409).json({ error: 'Phone number already registered' });
    }

    let insertResult;
    try {
      [insertResult] = await db.execute(
        'INSERT INTO users (username, name, phone, password, role, area, walletBalance, referredBy) VALUES (?, ?, ?, ?, ?, ?, 0, ?)',
        [cleanUsername, cleanName, cleanPhone, cleanPassword, cleanRole, cleanArea, cleanReferredBy]
      );
    } catch (colErr) {
      [insertResult] = await db.execute(
        'INSERT INTO users (username, name, phone, password) VALUES (?, ?, ?, ?)',
        [cleanUsername, cleanName, cleanPhone, cleanPassword]
      );
    }

    const newUser = {
      id: insertResult?.insertId || Date.now(),
      username: cleanUsername,
      name: cleanName,
      role: cleanRole,
      area: cleanArea,
      phone: cleanPhone,
      password: cleanPassword,
      referredBy: cleanReferredBy,
      walletBalance: 0,
      unpaidAmount: 0,
      frozen: false
    };

    users.push(newUser);
    return res.status(201).json({ message: 'User registered!', user: newUser });
  } catch (err) {
    console.error('[MYSQL SIGNUP ERROR]', err);
    return res.status(500).json({ error: err.sqlMessage || 'Database error while registering user' });
  }
}

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Server is running' });
});

app.get('/api/admin/balance', (req, res) => {
  res.json({ adminBalance });
});

app.post('/api/admin/brokers', async (req, res) => {
  const { name, phone, password, area } = req.body || {};
  const cleanName = String(name || '').trim();
  const cleanPhone = String(phone || '').trim();
  const cleanPassword = String(password || '');
  const cleanArea = String(area || 'both').toLowerCase().trim();

  if (!cleanName || !cleanPhone || !cleanPassword) {
    return res.status(400).json({ error: 'Name, phone, and password are required.' });
  }

  const refCode = `BRK-${Math.floor(1000 + Math.random() * 9000)}`;
  const role = cleanArea === 'both' || cleanArea.includes('addis') ? 'addis_dealer' : 'broker';

  try {
    const [existing] = await db.execute('SELECT id FROM users WHERE phone = ? LIMIT 1', [cleanPhone]);
    if (Array.isArray(existing) && existing.length > 0) {
      return res.status(409).json({ error: 'Phone number already registered.' });
    }

    const [insertResult] = await db.execute(
      'INSERT INTO users (username, name, phone, password, role, area, walletBalance, unpaidAmount, frozen, referralCode) VALUES (?, ?, ?, ?, ?, ?, 0, 0, 0, ?)',
      [cleanName, cleanName, cleanPhone, cleanPassword, role, cleanArea, refCode]
    );

    const broker = {
      id: insertResult?.insertId || Date.now(),
      username: cleanName,
      name: cleanName,
      phone: cleanPhone,
      role,
      area: cleanArea,
      walletBalance: 0,
      unpaidAmount: 0,
      frozen: false,
      referralCode: refCode
    };
    users.push(broker);
    return res.status(201).json({ ok: true, broker, referralCode: refCode });
  } catch (err) {
    console.error('[ADMIN CREATE BROKER ERROR]', err.message);
    return res.status(500).json({ error: err.sqlMessage || 'Failed to create broker.' });
  }
});

app.post('/api/admin/users/:id/freeze', async (req, res) => {
  const userId = String(req.params.id || '').trim();
  const nextFrozen = Boolean(req.body?.frozen);
  const frozenInt = nextFrozen ? 1 : 0;

  let updated = false;
  try {
    const [result] = await db.execute('UPDATE users SET frozen = ? WHERE id = ?', [frozenInt, userId]);
    if (result?.affectedRows > 0) updated = true;
  } catch (err) {
    console.error('[ADMIN FREEZE ERROR]', err.message);
  }

  const memUser = users.find((u) => String(u.id) === userId);
  if (memUser) {
    memUser.frozen = nextFrozen;
    updated = true;
  }

  if (!updated) {
    return res.status(404).json({ error: 'User not found.' });
  }
  return res.status(200).json({ ok: true, id: userId, frozen: nextFrozen });
});

app.post('/api/admin/users/:id/collect-due', async (req, res) => {
  const userId = String(req.params.id || '').trim();
  const bodyAmount = Number(req.body?.amount) || 0;

  let collected = bodyAmount;
  try {
    const [rows] = await db.query('SELECT unpaidAmount FROM users WHERE id = ? LIMIT 1', [userId]);
    if (Array.isArray(rows) && rows[0]) {
      collected = Number(rows[0].unpaidAmount) || bodyAmount;
    }
    await db.execute('UPDATE users SET unpaidAmount = 0 WHERE id = ?', [userId]);
  } catch (err) {
    console.error('[ADMIN COLLECT DUE ERROR]', err.message);
  }

  const memUser = users.find((u) => String(u.id) === userId);
  if (memUser) {
    if (!collected) collected = Number(memUser.unpaidAmount) || 0;
    memUser.unpaidAmount = 0;
  }

  if (collected > 0) {
    await addAdminBalance(collected);
  }

  return res.status(200).json({ ok: true, id: userId, collected, adminBalance });
});

app.get('/api/users', async (req, res) => {
  try {
    const [rows] = await db.execute(
      'SELECT id, username, name, phone, role, area, frozen, unpaidAmount, walletBalance, referralCode, referredBy FROM users ORDER BY id DESC'
    );
    if (Array.isArray(rows) && rows.length > 0) {
      return res.json(rows.map((r) => ({
        ...r,
        walletBalance: Number(r.walletBalance) || 0,
        unpaidAmount: Number(r.unpaidAmount) || 0,
        frozen: Boolean(r.frozen)
      })));
    }
    return res.json(users);
  } catch (err) {
    try {
      const [fallbackRows] = await db.execute('SELECT id, username, name, phone FROM users ORDER BY id DESC');
      if (Array.isArray(fallbackRows) && fallbackRows.length > 0) {
        return res.json(fallbackRows);
      }
    } catch (_) {}
    console.error('[MYSQL GET USERS ERROR]', err);
    return res.json(users);
  }
});

app.get('/api/users/:id', async (req, res) => {
  const idParam = String(req.params.id).trim();
  try {
    const [rows] = await db.query('SELECT * FROM users WHERE id = ? LIMIT 1', [idParam]);
    if (Array.isArray(rows) && rows.length > 0) {
      const dbUser = { ...rows[0], walletBalance: Number(rows[0].walletBalance) || 0 };
      return res.json({ user: dbUser });
    }
  } catch (err) {
    console.error('[MYSQL GET USER BY ID ERROR]', err.message);
  }

  const user = users.find((u) => String(u.id) === idParam);
  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }
  return res.json({ user });
});

app.put('/api/users', (req, res) => {
  const { name, phone, role, area, bio } = req.body || {};

  const index = users.findIndex((u) => {
    const samePhone = phone && u.phone && String(u.phone).trim() === String(phone).trim();
    const sameName = name && u.name && String(u.name).trim().toLowerCase() === String(name).trim().toLowerCase();
    return samePhone || sameName;
  });

  if (index === -1) {
    const newUser = {
      id: Date.now(),
      name: name || 'User',
      phone: phone || '',
      role: role || 'farmer',
      area: area || 'hirna',
      bio: bio || '',
      walletBalance: 0,
      unpaidAmount: 0,
      frozen: false
    };
    users.push(newUser);
    return res.status(200).json({ user: newUser });
  }

  users[index] = {
    ...users[index],
    ...(name !== undefined ? { name } : {}),
    ...(phone !== undefined ? { phone } : {}),
    ...(role !== undefined ? { role } : {}),
    ...(area !== undefined ? { area } : {}),
    ...(bio !== undefined ? { bio } : {})
  };

  return res.status(200).json({ user: users[index] });
});

app.post('/api/deposit', async (req, res) => {
  try {
    const frozen = await isUserFrozen(db, {
      userId: req.body?.userId || req.body?.id,
      phone: req.body?.phone,
      name: req.body?.name || req.body?.farmerName
    });
    if (frozen) {
      return res.status(403).json({ error: 'Account is frozen. You cannot deposit or move money.' });
    }
  } catch (err) {
    console.error('[FREEZE CHECK ERROR]', err);
  }

  const amount = Number(req.body?.amount) || 0;
  if (amount < 10) {
    return res.status(400).json({ error: 'Minimum deposit is 10 ETB.' });
  }

  const dbUser = await findDbUserByIdentifier(req.body?.phone || req.body?.name || req.body?.userId);
  let memUser = findUserByPayload(req.body);

  if (!memUser) {
    memUser = {
      id: dbUser?.id || Date.now(),
      name: String(dbUser?.name || req.body?.name || req.body?.userId || 'User').trim(),
      phone: String(dbUser?.phone || req.body?.phone || '').trim(),
      role: dbUser?.role || 'farmer',
      area: dbUser?.area || 'hirna',
      password: '123',
      walletBalance: Number(dbUser?.walletBalance) || 0,
      unpaidAmount: Number(dbUser?.unpaidAmount) || 0,
      frozen: Boolean(dbUser?.frozen)
    };
    users.push(memUser);
  }

  let nextBalance = (Number(dbUser?.walletBalance ?? memUser.walletBalance) || 0) + amount;

  if (dbUser?.id) {
    try {
      await db.execute(
        'UPDATE users SET walletBalance = COALESCE(walletBalance, 0) + ? WHERE id = ?',
        [amount, dbUser.id]
      );
      const [rows] = await db.query('SELECT walletBalance FROM users WHERE id = ? LIMIT 1', [dbUser.id]);
      if (rows[0]) nextBalance = Number(rows[0].walletBalance) || nextBalance;
    } catch (err) {
      console.error('[MYSQL DEPOSIT UPDATE ERROR]', err.message);
    }
  }

  memUser.walletBalance = nextBalance;
  return res.status(200).json({
    ok: true,
    walletBalance: nextBalance,
    user: { ...(dbUser || memUser), walletBalance: nextBalance }
  });
});

app.post('/api/send-money', async (req, res) => {
  const amount = Number(req.body?.amount) || 0;
  const recipientIdentifier = String(req.body?.recipient || '').trim();
  const note = String(req.body?.note || '').trim();

  if (!recipientIdentifier) {
    return res.status(400).json({ error: 'Recipient phone number or name is required.' });
  }
  if (amount < 10) {
    return res.status(400).json({ error: 'Minimum transfer amount is 10 ETB.' });
  }

  const senderDb = await findDbUserByIdentifier(req.body?.senderPhone || req.body?.senderName || req.body?.senderId);
  const senderMem = findUserByPayload({
    userId: req.body?.senderId,
    phone: req.body?.senderPhone,
    name: req.body?.senderName
  });
  const senderRole = senderDb?.role || senderMem?.role || req.body?.senderRole || '';

  if (!isDealerRole(senderRole)) {
    return res.status(403).json({ error: 'Only dealers can send money from the wallet.' });
  }

  try {
    const senderFrozen = await isUserFrozen(db, {
      userId: senderDb?.id || req.body?.senderId,
      phone: senderDb?.phone || req.body?.senderPhone,
      name: senderDb?.name || req.body?.senderName
    });
    if (senderFrozen || senderMem?.frozen) {
      return res.status(403).json({ error: 'Sender account is frozen.' });
    }
  } catch (err) {
    console.error('[SEND MONEY FREEZE CHECK ERROR]', err);
  }

  const recipientDb = await findDbUserByIdentifier(recipientIdentifier);
  const recipientMem = findUserByPayload({
    phone: recipientIdentifier,
    name: recipientIdentifier
  });

  if (!recipientDb && !recipientMem) {
    return res.status(404).json({ error: 'Recipient user not found.' });
  }

  try {
    const recipientFrozen = await isUserFrozen(db, {
      userId: recipientDb?.id,
      phone: recipientDb?.phone || recipientMem?.phone,
      name: recipientDb?.name || recipientMem?.name
    });
    if (recipientFrozen || recipientMem?.frozen) {
      return res.status(403).json({ error: 'Recipient account is frozen.' });
    }
  } catch (err) {
    console.error('[SEND MONEY RECIPIENT FREEZE ERROR]', err);
  }

  const senderCurrentBal = Number(senderDb?.walletBalance ?? senderMem?.walletBalance ?? 0);
  if (senderCurrentBal < amount) {
    return res.status(400).json({
      error: `Insufficient balance. Required: ${amount} ETB, available: ${senderCurrentBal} ETB.`
    });
  }

  let nextSenderBal = senderCurrentBal - amount;
  const recipientCurrentBal = Number(recipientDb?.walletBalance ?? recipientMem?.walletBalance ?? 0);
  let nextRecipientBal = recipientCurrentBal + amount;

  let conn = null;
  try {
    if (senderDb?.id && recipientDb?.id && typeof db.getConnection === 'function') {
      conn = await db.getConnection();
      await conn.beginTransaction();
      const [sRows] = await conn.query('SELECT walletBalance FROM users WHERE id = ? FOR UPDATE', [senderDb.id]);
      const [rRows] = await conn.query('SELECT walletBalance FROM users WHERE id = ? FOR UPDATE', [recipientDb.id]);
      const sBal = Number(sRows[0]?.walletBalance) || 0;
      const rBal = Number(rRows[0]?.walletBalance) || 0;
      if (sBal < amount) {
        await conn.rollback();
        return res.status(400).json({
          error: `Insufficient balance. Required: ${amount} ETB, available: ${sBal} ETB.`
        });
      }
      nextSenderBal = sBal - amount;
      nextRecipientBal = rBal + amount;
      await conn.execute('UPDATE users SET walletBalance = ? WHERE id = ?', [nextSenderBal, senderDb.id]);
      await conn.execute('UPDATE users SET walletBalance = ? WHERE id = ?', [nextRecipientBal, recipientDb.id]);
      await conn.commit();
    } else {
      if (senderDb?.id) {
        await db.execute('UPDATE users SET walletBalance = ? WHERE id = ?', [nextSenderBal, senderDb.id]);
      }
      if (recipientDb?.id) {
        await db.execute('UPDATE users SET walletBalance = ? WHERE id = ?', [nextRecipientBal, recipientDb.id]);
      }
    }
  } catch (err) {
    if (conn) {
      try { await conn.rollback(); } catch (_) {}
    }
    console.error('[MYSQL SEND MONEY UPDATE ERROR]', err.message);
  } finally {
    if (conn) conn.release();
  }

  if (senderMem) senderMem.walletBalance = nextSenderBal;
  if (recipientMem) recipientMem.walletBalance = nextRecipientBal;

  const senderName = senderDb?.name || senderMem?.name || req.body?.senderName || 'Dealer';
  const recipientName = recipientDb?.name || recipientMem?.name || recipientIdentifier;
  const notificationMessage = await appendTransferChatMessage({
    senderName,
    recipientName,
    amount,
    note
  });

  return res.status(200).json({
    ok: true,
    amount,
    note,
    notificationMessage,
    sender: {
      id: senderDb?.id || senderMem?.id,
      name: senderName,
      phone: senderDb?.phone || senderMem?.phone,
      walletBalance: nextSenderBal
    },
    recipient: {
      id: recipientDb?.id || recipientMem?.id,
      name: recipientName,
      phone: recipientDb?.phone || recipientMem?.phone,
      walletBalance: nextRecipientBal
    }
  });
});

app.post('/api/login', async (req, res) => {
  const { identifier, password } = req.body || {};

  try {
    const [rows] = await db.execute(
      'SELECT * FROM users WHERE (phone = ? OR LOWER(name) = LOWER(?) OR LOWER(username) = LOWER(?)) AND password = ? LIMIT 1',
      [String(identifier || '').trim(), String(identifier || '').trim(), String(identifier || '').trim(), String(password || '')]
    );
    if (Array.isArray(rows) && rows.length > 0) {
      const dbUser = { ...rows[0], walletBalance: Number(rows[0].walletBalance) || 0 };
      if (Boolean(dbUser.frozen)) {
        return res.status(403).json({ error: 'Account is frozen' });
      }
      return res.json({ user: dbUser });
    }
  } catch (err) {
    console.error('[MYSQL LOGIN ERROR]', err);
  }

  const user = users.find(
    (u) =>
      (u.phone === identifier || String(u.name).toLowerCase() === String(identifier).toLowerCase()) &&
      u.password === password
  );

  if (!user) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }

  if (user.frozen) {
    return res.status(403).json({ error: 'Account is frozen' });
  }

  return res.json({ user });
});

app.post('/api/signup', handleSignup);
app.post('/register', handleSignup);

app.post('/api/otp/send', (req, res) => {
  const nationalId = String(req.body?.nationalId || '').replace(/[^0-9]/g, '');
  const phone = String(req.body?.phone || '').replace(/[^0-9]/g, '');

  if (!nationalId || !phone) {
    return res.status(400).json({ error: 'National ID and phone number are required' });
  }

  const code = String(Math.floor(100000 + Math.random() * 900000));
  otpStore.set(phone, {
    code,
    nationalId,
    expiresAt: Date.now() + 5 * 60 * 1000
  });

  console.log(`[DEV OTP] Phone: ${phone} | National ID: ${nationalId} | Code: ${code}`);
  return res.status(200).json({ ok: true, message: 'OTP sent (check server terminal in dev)' });
});

app.post('/api/auth/verify-otp', (req, res) => {
  const phone = String(req.body?.phone || '').replace(/[^0-9]/g, '');
  const code = String(req.body?.otp || '').trim();

  const record = otpStore.get(phone);
  if (!record || Date.now() > record.expiresAt || record.code !== code) {
    return res.status(400).json({ error: 'Invalid or expired OTP' });
  }

  otpStore.delete(phone);

  const userIndex = users.findIndex((u) => String(u.phone).trim() === phone);
  if (userIndex !== -1) {
    users[userIndex] = {
      ...users[userIndex],
      nationalId: record.nationalId,
      verified: true
    };
    return res.status(200).json({ user: users[userIndex] });
  }

  return res.status(200).json({
    verified: true,
    phone,
    nationalId: record.nationalId
  });
});

app.get('/api/deal', async (req, res) => {
  const from = String(req.query.from || '').trim();
  const to = String(req.query.to || '').trim();
  const orderId = String(req.query.orderId || '').trim();
  const pair = normalizePairParam(req.query.pair, from, to);

  try {
    if (pair && orderId) {
      const key = `${pair}__${orderId}`;
      const [rows] = await db.execute('SELECT * FROM deals WHERE deal_key = ? LIMIT 1', [key]);
      if (rows[0]) {
        const r = rows[0];
        return res.json({
          deal: {
            pair: normalizePairParam(r.pair, r.from_user, r.to_user),
            orderId: r.order_id,
            from: r.from_user,
            to: r.to_user,
            accepted: Boolean(r.accepted),
            status: r.status || 'accepted',
            deadline: Number(r.deadline) || 0,
            orderSummary: r.order_summary || '',
            updatedAt: r.updated_at
          }
        });
      }
    } else if (pair) {
      const [rows] = await db.execute('SELECT * FROM deals ORDER BY updated_at ASC');
      const mapped = (Array.isArray(rows) ? rows : [])
        .filter((r) => normalizePairParam(r.pair, r.from_user, r.to_user) === pair)
        .map((r) => ({
          pair,
          orderId: r.order_id,
          from: r.from_user,
          to: r.to_user,
          accepted: Boolean(r.accepted),
          status: r.status || 'accepted',
          deadline: Number(r.deadline) || 0,
          orderSummary: r.order_summary || '',
          updatedAt: r.updated_at
        }));
      return res.json({ deals: mapped, deal: mapped[mapped.length - 1] || null });
    } else {
      const [rows] = await db.execute('SELECT * FROM deals ORDER BY updated_at DESC');
      if (Array.isArray(rows) && rows.length > 0) {
        const mapped = rows.map((r) => ({
          pair: normalizePairParam(r.pair, r.from_user, r.to_user),
          orderId: r.order_id,
          from: r.from_user,
          to: r.to_user,
          accepted: Boolean(r.accepted),
          status: r.status || 'accepted',
          deadline: Number(r.deadline) || 0,
          orderSummary: r.order_summary || '',
          updatedAt: r.updated_at
        }));
        return res.json({ deals: mapped });
      }
    }
  } catch (err) {
    console.error('[MYSQL GET DEAL ERROR]', err.message);
  }

  if (pair && orderId) {
    const deal = dealsStore.get(`${pair}__${orderId}`) || null;
    if (deal) return res.json({ deal });
  }

  if (pair) {
    const matching = Array.from(dealsStore.values()).filter(
      (d) => normalizePairParam(d.pair, d.from, d.to) === pair
    );
    return res.json({ deals: matching, deal: matching[matching.length - 1] || null });
  }

  return res.json({ deals: Array.from(dealsStore.values()) });
});

app.post('/api/deal', async (req, res) => {
  const from = String(req.body?.from || '').trim();
  const to = String(req.body?.to || '').trim();
  const orderId = String(req.body?.orderId || req.body?.state?.orderId || 'default_deal').trim();
  const pair = normalizePairParam(req.body?.pair, from, to);

  if (!pair || !orderId) {
    return res.status(400).json({ error: 'pair (or from and to) and orderId are required' });
  }

  const incomingState = req.body?.state && typeof req.body.state === 'object' ? req.body.state : req.body;
  const dealKey = `${pair}__${orderId}`;
  const existing = dealsStore.get(dealKey) || {};

  const status = String(
    req.body?.status ||
    incomingState.status ||
    existing.status ||
    'accepted'
  ).toLowerCase().trim();

  const record = {
    pair,
    orderId,
    from: from || existing.from || '',
    to: to || existing.to || '',
    accepted:
      status === 'completed' || status === 'money_received'
        ? false
        : (incomingState.accepted !== undefined ? Boolean(incomingState.accepted) : true),
    status,
    deadline:
      status === 'completed' || status === 'money_received'
        ? 0
        : (Number(incomingState.deadline ?? req.body?.deadline ?? existing.deadline) || (Date.now() + 12 * 60 * 60 * 1000)),
    orderSummary: String(incomingState.orderSummary ?? req.body?.orderSummary ?? existing.orderSummary ?? ''),
    kahatReceivedAt:
      incomingState.kahatReceivedAt ||
      req.body?.kahatReceivedAt ||
      (status === 'kahat_received' ? (existing.kahatReceivedAt || new Date().toISOString()) : (existing.kahatReceivedAt || null)),
    moneyReceivedAt:
      incomingState.moneyReceivedAt ||
      req.body?.moneyReceivedAt ||
      (status === 'completed' || status === 'money_received' ? new Date().toISOString() : (existing.moneyReceivedAt || null)),
    updatedAt: new Date().toISOString()
  };

  dealsStore.set(dealKey, record);

  try {
    await db.execute(
      `INSERT INTO deals (deal_key, pair, order_id, from_user, to_user, accepted, status, deadline, order_summary, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
       ON DUPLICATE KEY UPDATE
         from_user = VALUES(from_user),
         to_user = VALUES(to_user),
         accepted = VALUES(accepted),
         status = VALUES(status),
         deadline = VALUES(deadline),
         order_summary = VALUES(order_summary),
         updated_at = VALUES(updated_at)`,
      [
        dealKey,
        pair,
        orderId,
        record.from,
        record.to,
        record.accepted ? 1 : 0,
        record.status,
        record.deadline,
        record.orderSummary,
        toMySqlDateTime(record.updatedAt)
      ]
    );
  } catch (err) {
    console.error('[MYSQL UPSERT DEAL ERROR]', err.message);
  }

  const dealerName = extractDealerName(incomingState) || extractDealerName(req.body) || to || from;
  const dealerUser = await findDbUserByName(dealerName);
  const dealerRole = incomingState.dealerRole || req.body?.dealerRole || (isAddisDealer(dealerUser) ? 'addis_dealer' : dealerUser?.role || '');

  if (dealerName && orderId && orderId !== 'default_deal') {
    const memOrder = orders.find((o) => String(o.id) === orderId);
    if (memOrder) {
      if (!memOrder.dealerName) memOrder.dealerName = dealerName;
      if (dealerRole) memOrder.dealerRole = dealerRole;
    }
    try {
      await db.execute(
        `UPDATE orders
         SET dealerName = COALESCE(NULLIF(dealerName, ''), ?),
             dealerRole = COALESCE(NULLIF(?, ''), dealerRole)
         WHERE id = ?`,
        [dealerName, dealerRole, orderId]
      );
    } catch (err) {
      console.error('[MYSQL DEAL UPDATE dealerName/dealerRole ERROR]', err.message);
    }
  }

  return res.status(200).json({ ok: true, deal: record });
});

app.post('/api/deal/stop', handleStopDeal);
app.post('/api/orders/:id/stop', handleStopDeal);
app.post('/stop', handleStopDeal);

app.get('/api/orders', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM orders ORDER BY createdAt DESC');
    return res.json(rows);
  } catch (err) {
    try {
      const [rows] = await db.query('SELECT * FROM orders');
      return res.json(rows);
    } catch (fallbackErr) {
      console.error('[MYSQL GET ORDERS ERROR]', fallbackErr.message || err.message);
      return res.json(orders);
    }
  }
});

app.post('/api/orders', async (req, res) => {
  try {
    const frozen = await isUserFrozen(db, {
      userId: req.body?.userId || req.body?.id,
      phone: req.body?.phone,
      name: req.body?.farmerName || req.body?.name
    });
    if (frozen) {
      return res.status(403).json({ error: 'Account is frozen. You cannot post stock or orders.' });
    }
  } catch (err) {
    console.error('[FREEZE CHECK ERROR]', err);
  }

  const quantity = Number(req.body.quantity) || 0;
  const priceNum = parseFloat(String(req.body.price ?? '').replace(/[^0-9.]/g, '')) || 0;
  const amount = Number(req.body.amount) || priceNum * quantity || priceNum;
  const fee = Number(req.body.fee);
  const feePaid = Boolean(req.body.feePaid) && !Number.isNaN(fee) && fee > 0;

  if (quantity <= 0 || !feePaid) {
    return res.status(400).json({
      error: 'Valid quantity and fee payment are required before posting an order to Available Orders.'
    });
  }

  const dbUser = await findDbUserByIdentifier(req.body?.phone || req.body?.farmerName || req.body?.name || req.body?.userId);
  const user = findUserByPayload(req.body);
  const currentBal = Number(dbUser?.walletBalance ?? user?.walletBalance ?? 0);
  if (currentBal < fee) {
    return res.status(400).json({
      error: `Insufficient wallet balance. Required: ${fee} ETB, available: ${currentBal} ETB.`
    });
  }
  const nextBal = currentBal - fee;
  if (user) user.walletBalance = nextBal;
  if (dbUser?.id) {
    try {
      await db.execute('UPDATE users SET walletBalance = ? WHERE id = ?', [nextBal, dbUser.id]);
    } catch (err) {
      console.error('[MYSQL ORDER FEE DEDUCT ERROR]', err.message);
    }
  }

  await addAdminBalance(fee);

  const createdAtIso = new Date().toISOString();
  const newOrder = {
    id: `ORD-${Date.now()}`,
    farmerName: req.body.farmerName || dbUser?.name || user?.name || 'Farmer',
    dealerName: req.body.dealerName || null,
    dealerRole: req.body.dealerRole || null,
    details: req.body.details || `${req.body.item || 'Crop'} • ${quantity} hq`,
    area: String(req.body.area || dbUser?.area || user?.area || 'masala').toLowerCase(),
    item: req.body.item || 'Masala Crop',
    quantity,
    price: req.body.price || `${priceNum} ETB / hq`,
    amount,
    fee,
    feePaid: true,
    status: 'available',
    createdAt: createdAtIso
  };

  try {
    await db.execute(
      `INSERT INTO orders
        (id, farmerName, dealerName, dealerRole, details, area, item, quantity, price, amount, fee, feePaid, status, createdAt)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        newOrder.id,
        newOrder.farmerName,
        newOrder.dealerName,
        newOrder.dealerRole,
        newOrder.details,
        newOrder.area,
        newOrder.item,
        newOrder.quantity,
        String(newOrder.price),
        newOrder.amount,
        newOrder.fee,
        1,
        newOrder.status,
        toMySqlDateTime(createdAtIso)
      ]
    );
    console.log('[MYSQL ORDER SAVED]', { id: newOrder.id, farmerName: newOrder.farmerName, amount: newOrder.amount });
  } catch (err) {
    console.error('[MYSQL ORDER INSERT ERROR]', err);
  }

  orders.push(newOrder);
  res.status(201).json({
    order: newOrder,
    walletBalance: nextBal,
    user: user || dbUser || undefined,
    adminBalance
  });
});

app.post('/api/orders/:id/accept', async (req, res) => {
  const orderId = String(req.params.id || '').trim();
  const body = req.body || {};

  try {
    const frozen = await isUserFrozen(db, {
      userId: body.userId || body.id,
      phone: body.phone,
      name: body.name || body.dealerName
    });
    if (frozen) {
      return res.status(403).json({ error: 'Account is frozen. You cannot accept orders.' });
    }
  } catch (err) {
    console.error('[FREEZE CHECK ERROR]', err);
  }

  let order = null;
  try {
    const [rows] = await db.query('SELECT * FROM orders WHERE id = ? LIMIT 1', [orderId]);
    if (Array.isArray(rows) && rows.length > 0) {
      order = rows[0];
    }
  } catch (err) {
    console.error('[MYSQL ORDER FETCH ERROR]', err.message);
  }

  if (!order) {
    order = orders.find((o) => String(o.id) === orderId) || null;
  }

  if (!order) {
    return res.status(404).json({ error: 'Order not found.' });
  }

  const totalQty = Number(order.quantity) || 0;
  const totalAmount = Number(order.amount) || 0;
  const totalFee = Number(order.fee) || 0;

  const qtyToAccept = Number(body.quantity) || totalQty;
  if (qtyToAccept <= 0 || qtyToAccept > totalQty) {
    return res.status(400).json({
      error: `Invalid quantity. Available stock: ${totalQty} hq`
    });
  }

  const remainingStock = totalQty - qtyToAccept;
  const partialAmount = totalQty > 0 ? Math.round((totalAmount / totalQty) * qtyToAccept) : totalAmount;
  const partialFee =
    Number(body.fee) > 0
      ? Number(body.fee)
      : totalQty > 0
        ? Math.round((totalFee / totalQty) * qtyToAccept)
        : 0;

  const dbUser = await findDbUserByIdentifier(body.phone || body.name || body.userId);
  const memUser = findUserByPayload(body);
  const currentBal = Number(dbUser?.walletBalance ?? memUser?.walletBalance ?? 0);

  if (partialFee > 0 && currentBal < partialFee) {
    return res.status(400).json({
      error: `Insufficient balance. Required: ${partialFee} ETB, available: ${currentBal} ETB.`
    });
  }

  const nextBal = Math.max(0, currentBal - partialFee);
  if (memUser) memUser.walletBalance = nextBal;
  if (dbUser?.id) {
    try {
      await db.execute('UPDATE users SET walletBalance = ? WHERE id = ?', [nextBal, dbUser.id]);
    } catch (err) {
      console.error('[MYSQL ACCEPT FEE DEDUCT ERROR]', err.message);
    }
  }
  await addAdminBalance(partialFee);

  const dealerName = extractDealerName(body, dbUser || memUser);
  const dealerRole = body.dealerRole || (isAddisDealer(dbUser || memUser) ? 'addis_dealer' : dbUser?.role || memUser?.role || 'dalala');

  const memOrder = orders.find((o) => String(o.id) === orderId);

  if (remainingStock > 0) {
    const remainingAmount = Math.max(0, totalAmount - partialAmount);
    const updatedDetails = `${order.item || 'Crop'} • ${remainingStock} hq`;

    if (memOrder) {
      memOrder.quantity = remainingStock;
      memOrder.amount = remainingAmount;
      memOrder.details = updatedDetails;
      memOrder.status = 'available';
      if (dealerName) memOrder.dealerName = dealerName;
      if (dealerRole) memOrder.dealerRole = dealerRole;
    }

    try {
      await db.execute(
        'UPDATE orders SET quantity = ?, amount = ?, details = ?, status = ?, dealerName = COALESCE(?, dealerName), dealerRole = COALESCE(?, dealerRole) WHERE id = ?',
        [remainingStock, remainingAmount, updatedDetails, 'available', dealerName || null, dealerRole || null, order.id]
      );
    } catch (err) {
      console.error('[MYSQL PARTIAL ORDER UPDATE ERROR]', err.message);
    }
  } else {
    if (memOrder) {
      memOrder.quantity = 0;
      memOrder.status = 'accepted';
      memOrder.dealerName = dealerName;
      memOrder.dealerRole = dealerRole;
    }

    try {
      await db.execute(
        'UPDATE orders SET quantity = 0, status = ?, dealerName = ?, dealerRole = ? WHERE id = ?',
        ['accepted', dealerName, dealerRole, order.id]
      );
    } catch (err) {
      console.error('[MYSQL FULL ORDER ACCEPT ERROR]', err.message);
    }
  }

  return res.status(200).json({
    ok: true,
    orderId: order.id,
    acceptedQuantity: qtyToAccept,
    remainingStock,
    status: remainingStock > 0 ? 'available' : 'accepted',
    feeCharged: partialFee,
    walletBalance: nextBal,
    user: { ...(dbUser || memUser || {}), walletBalance: nextBal },
    adminBalance
  });
});

app.get('/api/messages', async (req, res) => {
  const user = String(req.query.user || '').trim().toLowerCase();
  try {
    const rows = !user
      ? (await db.execute('SELECT * FROM messages ORDER BY id ASC'))[0]
      : (await db.execute(
          'SELECT * FROM messages WHERE LOWER(sender_id) = LOWER(?) OR LOWER(receiver_id) = LOWER(?) ORDER BY id ASC',
          [user, user]
        ))[0];

    const mapped = (Array.isArray(rows) ? rows : []).map((r) => ({
      ...r,
      text: r.message,
      translatedText: r.translated_message || r.message,
      sourceLang: r.source_lang || null,
      targetLang: r.target_lang || null
    }));
    return res.json(mapped);
  } catch (err) {
    console.error('[MYSQL GET MESSAGES ERROR]', err.message);
    res.status(500).json({ error: 'Failed to fetch messages' });
  }
});

app.post('/api/messages', async (req, res) => {
  const from = String(req.body?.from || req.body?.sender_id || '').trim();
  const to = String(req.body?.to || req.body?.receiver_id || '').trim();
  const text = String(req.body?.text || req.body?.message || '').trim();

  if (!from || !to || !text) {
    return res.status(400).json({ error: 'from, to, and text are required' });
  }

  try {
    const timeStr = req.body?.time || new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const createdAt = new Date().toISOString().slice(0, 19).replace('T', ' ');

    const senderUser = await findDbUserByName(from);
    const receiverUser = await findDbUserByName(to);
    const translation = await translateMessageText(text, {
      sourceLang: req.body?.sourceLang,
      targetLang: req.body?.targetLang,
      senderUser,
      receiverUser
    });

    let insertResult;
    try {
      [insertResult] = await db.execute(
        'INSERT INTO messages (sender_id, receiver_id, order_id, message, translated_message, source_lang, target_lang, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
        [
          from,
          to,
          req.body?.orderId || null,
          text,
          translation.translatedText,
          translation.sourceLang,
          translation.targetLang,
          createdAt
        ]
      );
    } catch (_) {
      [insertResult] = await db.execute(
        'INSERT INTO messages (sender_id, receiver_id, order_id, message, created_at) VALUES (?, ?, ?, ?, ?)',
        [from, to, req.body?.orderId || null, text, createdAt]
      );
    }

    const msg = {
      id: Number(insertResult?.insertId) || Date.now(),
      sender_id: from,
      receiver_id: to,
      order_id: req.body?.orderId || null,
      message: text,
      text,
      translated_message: translation.translatedText,
      translatedText: translation.translatedText,
      source_lang: translation.sourceLang,
      sourceLang: translation.sourceLang,
      target_lang: translation.targetLang,
      targetLang: translation.targetLang,
      from,
      to,
      time: timeStr,
      created_at: createdAt
    };

    return res.status(201).json({ ok: true, message: msg });
  } catch (err) {
    console.error('[MYSQL POST MESSAGE ERROR]', err.message);
    res.status(500).json({ error: 'Failed to save message' });
  }
});

app.get('/api/admin/broadcasts/latest', async (req, res) => {
  try {
    const [rows] = await db.query(
      'SELECT message, created_at FROM messages WHERE sender_id = ? ORDER BY created_at DESC LIMIT 1',
      ['Admin']
    );

    if (rows.length > 0) {
      res.json({ active: true, message: rows[0].message });
    } else {
      res.json({ active: false, message: '' });
    }
  } catch (err) {
    res.status(500).json({ active: false, message: 'Error' });
  }
});

// In-memory fallback store (swap for your DB table later if you want persistence)
const pendingPayouts = new Map();

function payoutKey(entry) {
  return String(
    entry.orderId ||
      entry.payoutId ||
      `${entry.dealerName || entry.dealer || ''}__${entry.farmerName || entry.farmer || ''}`
  ).trim().toLowerCase();
}

app.get('/api/payouts/pending', (req, res) => {
  const dealerFilter = String(req.query.dealer || '').trim().toLowerCase();
  const userIdFilter = String(req.query.userId || '').trim().toLowerCase();

  const payouts = Array.from(pendingPayouts.values()).filter((p) => {
    if (p.status === 'sent') return false;
    const dMatch = !dealerFilter || String(p.dealerName || '').toLowerCase() === dealerFilter;
    const uMatch = !userIdFilter || String(p.userId || '').toLowerCase() === userIdFilter;
    return dMatch && uMatch;
  });

  res.json({ payouts });
});

app.post('/api/payouts/pending', (req, res) => {
  const body = req.body || {};
  const key = payoutKey(body);
  if (!key) return res.status(400).json({ error: 'Missing orderId or payoutId' });

  const existing = pendingPayouts.get(key) || {};
  const record = {
    ...existing,
    id: body.payoutId || existing.id || `payout_${key}`,
    orderId: String(body.orderId || existing.orderId || '').trim(),
    userId: String(body.userId || existing.userId || '').trim(),
    dealerName: String(body.dealerName || body.dealer || existing.dealerName || '').trim(),
    farmerName: String(body.farmerName || body.farmer || existing.farmerName || '').trim(),
    crop: body.crop || existing.crop || 'Khat',
    quantity: Number(body.quantity ?? existing.quantity) || 1,
    amount: Number(body.amount ?? existing.amount) || 0,
    status: 'received_pending_payout',
    receivedAt: Number(body.receivedAt || existing.receivedAt) || Date.now(),
    deadlineAt: Number(body.deadlineAt || existing.deadlineAt) || 0,
    deadline: body.deadline || existing.deadline || ''
  };

  pendingPayouts.set(key, record);
  res.json({ ok: true, payout: record });
});

app.post('/api/payouts/send', (req, res) => {
  const body = req.body || {};
  const key = payoutKey(body);
  if (key && pendingPayouts.has(key)) {
    const current = pendingPayouts.get(key);
    pendingPayouts.set(key, { ...current, status: 'sent', sentAt: Date.now() });
  }
  res.json({ ok: true });
});

// Create HTTP server so Express and the PeerJS WebSocket signaling server share PORT
const server = http.createServer(app);

const peerServer = ExpressPeerServer(server, {
  path: '/',
  allow_discovery: false
});

peerServer.on('connection', (client) => {
  console.log(`[PEER] Connected: ${client.getId()}`);
});

peerServer.on('disconnect', (client) => {
  console.log(`[PEER] Disconnected: ${client.getId()}`);
});

app.use('/peerjs', peerServer);

server.listen(PORT, async () => {
  await ensureWalletColumns();
  await ensureBrokerColumns();
  await ensureDealerColumn();
  await ensureAdminBalanceTable();
  await ensureDealsTable();
  await ensureMessagesTable();
  console.log(`Cash Crop! server running on http://localhost:${PORT}`);
  console.log(`PeerJS signaling active at ws://localhost:${PORT}/peerjs`);
});