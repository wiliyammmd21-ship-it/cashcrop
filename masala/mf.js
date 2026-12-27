(() => {
  const translations = {
    en: {
      pageTitle: 'Maslala Farmer Dashboard - Cash Crop!',
      announcementLabel: 'Admin Announcement:',
      navHome: 'Home',
      navContact: 'Contact',
      navLogout: 'Logout',
      walletTitle: 'Click to Deposit ETB',
      tabDashboard: 'Dashboard',
      tabStock: 'Stock',
      tabPartners: 'Partners',
      tabHistory: 'History',
      pendingMoneyLabel: 'Pending Money',
      btnShowDetails: 'Show Dealers',
      btnHideDetails: 'Hide Dealers',
      payoutCountdown: '24h payout left:',
      headingHistory: 'Trade History & Records',
      historyDesc: 'Review your past deals by date, dealer, and status.',
      placeholderHistorySearch: 'Search dealer or order ID...',
      filterAll: 'All Statuses',
      filterCompleted: 'Completed',
      filterPending: 'Pending / Active',
      filterCancelled: 'Cancelled',
      loadingHistory: 'Loading trade history...',
      noHistoryYet: 'No trade history found yet.',
      statusCompleted: 'Completed',
      statusPending: 'Pending',
      statusCancelled: 'Cancelled',
      subTabDealers: 'Available Maslala Dealers',
      subTabOrders: 'Available Orders',
      headingDealers: 'Available Maslala Dealers',
      loadingDealers: 'Loading Masala dealers...',
      headingOrders: 'Available Orders',
      headingMyStockOrders: 'My Available Orders',
      loadingOrders: 'Loading orders...',
      headingStock: 'My Maslala Khat Stock',
      stockDesc: 'Post your current harvest quantity and asking price for dealers to see.',
      labelStockAmount: 'Available Stock (hq):',
      placeholderStockAmount: 'e.g., 400',
      labelAskingPrice: 'Price per hq (ETB):',
      placeholderAskingPrice: 'e.g., 500',
      labelHarvestDate: 'Date:',
      btnUpdateStock: 'Update Stock',
      btnBack: '← Back',
      placeholderMsg: 'Message...',
      btnSend: 'Send',
      labelPhone: 'Phone:',
      labelArea: 'Area:',
      labelStatus: 'Status:',
      verifiedDealer: 'Verified Dealer',
      btnContactDalala: 'Contact Dalala',
      noDealers: 'No Masala dealers available right now.',
      errLoadDealers: 'Could not load dealers from server.',
      labelCrop: 'Crop:',
      labelStock: 'Available Stock:',
      labelPrice: 'Price:',
      labelTotal: 'Total:',
      statusAvailable: 'Available',
      btnAccept: 'Accept',
      noOrders: 'No orders available right now.',
      noMyStockOrders: 'You have no available orders in stock right now.',
      errLoadOrders: 'Could not load orders from server.',
      acceptFailed: 'Could not accept order.',
      noPartners: 'No partners yet.',
      noPartnersInitial: 'No partners yet. Click Contact Dalala on a dealer card to start chatting.',
      noPartnersHint: 'No partners yet. Contact someone to start chatting.',
      activeSuffix: 'active',
      timerActive: 'Timer Active',
      invalidStock: 'Enter a valid stock quantity and price.',
      insufficientBalance: 'Your balance is insufficient. Fee required: {fee} ETB ({perHq} ETB per hq), available: {bal} ETB.',
      stockPosted: '{fee} ETB fee deducted from your balance ({perHq} ETB/hq). Order is now posted to Available Orders!',
      stockFailed: 'Failed to update stock. Check server.'
    },
    am: {
      pageTitle: 'የማስላላ ገበሬ ዳሽቦርድ - Cash Crop!',
      announcementLabel: 'የአስተዳደር ማስታወቂያ:',
      navHome: 'መነሻ',
      navContact: 'አግኙን',
      navLogout: 'ውጣ',
      walletTitle: 'ETB ለማስገባት ይጫኑ',
      tabDashboard: 'ዳሽቦርድ',
      tabStock: 'ምርት',
      tabPartners: 'አጋሮች',
      tabHistory: 'ታሪክ',
      pendingMoneyLabel: 'በመጠባበቅ ላይ ያለ ገንዘብ (ኤስክሮ)',
      btnShowDetails: 'ነጋዴዎችን አሳይ',
      btnHideDetails: 'ነጋዴዎችን ደብቅ',
      payoutCountdown: '24ሰዓት ክፍያ ቀርቷል:',
      headingHistory: 'የግብይት ታሪክ እና መረጃ',
      historyDesc: 'ያለፉ ግብይቶችዎን በቀን፣ በነጋዴ እና በሁኔታ ይመልከቱ።',
      placeholderHistorySearch: 'ነጋዴ ወይም የትዕዛዝ ቁጥር ፈልግ...',
      filterAll: 'ሁሉም ሁኔታዎች',
      filterCompleted: 'የተጠናቀቀ',
      filterPending: 'በመጠባበቅ ላይ',
      filterCancelled: 'የተሰረዘ',
      loadingHistory: 'የግብይት ታሪክ በመጫን ላይ...',
      noHistoryYet: 'እስካሁን ምንም የግብይት ታሪክ የለም።',
      statusCompleted: 'የተጠናቀቀ',
      statusPending: 'በመጠባበቅ ላይ',
      statusCancelled: 'የተሰረዘ',
      subTabDealers: 'ያሉ የማስላላ ነጋዴዎች',
      subTabOrders: 'ያሉ ትዕዛዞች',
      headingDealers: 'ያሉ የማስላላ ነጋዴዎች',
      loadingDealers: 'የማሳላ ነጋዴዎችን በመጫን ላይ...',
      headingOrders: 'ያሉ ትዕዛዞች',
      headingMyStockOrders: 'የእኔ ያሉ ትዕዛዞች',
      loadingOrders: 'ትዕዛዞችን በመጫን ላይ...',
      headingStock: 'የእኔ የማስላላ ጫት ምርት',
      stockDesc: 'ነጋዴዎች እንዲያዩት ያለዎትን የምርት መጠን እና የመሸጫ ዋጋ ያስገቡ።',
      labelStockAmount: 'ያለ መጠን (hq):',
      placeholderStockAmount: 'ለምሳሌ 400',
      labelAskingPrice: 'የአንድ hq ዋጋ (ETB):',
      placeholderAskingPrice: 'ለምሳሌ 500',
      labelHarvestDate: 'ቀን:',
      btnUpdateStock: 'ምርት አዘምን',
      btnBack: '← ተመለስ',
      placeholderMsg: 'መልዕክት...',
      btnSend: 'ላክ',
      labelPhone: 'ስልክ:',
      labelArea: 'አካባቢ:',
      labelStatus: 'ሁኔታ:',
      verifiedDealer: 'የተረጋገጠ ነጋዴ',
      btnContactDalala: 'ደላላውን አግኝ',
      noDealers: 'አሁን ምንም የማስላላ ነጋዴዎች የሉም።',
      errLoadDealers: 'ነጋዴዎችን ከሰርቨር መጫን አልተቻለም።',
      labelCrop: 'ምርት:',
      labelStock: 'ያለ መጠን:',
      labelPrice: 'ዋጋ:',
      labelTotal: 'ጠቅላላ:',
      statusAvailable: 'ዝግጁ',
      btnAccept: 'ተቀበል',
      noOrders: 'አሁን ምንም ትዕዛዞች የሉም።',
      noMyStockOrders: 'በአሁኑ ጊዜ በክምችት ውስጥ ያለ ትዕዛዝ የለዎትም።',
      errLoadOrders: 'ትዕዛዞችን ከሰርቨር መጫን አልተቻለም።',
      acceptFailed: 'ትዕዛዙን መቀበል አልተቻለም።',
      noPartners: 'እስካሁን ምንም አጋሮች የሉም።',
      noPartnersInitial: 'እስካሁን ምንም አጋሮች የሉም። ለመወያየት በነጋዴ ካርድ ላይ "ደላላውን አግኝ" ይጫኑ።',
      noPartnersHint: 'እስካሁን ምንም አጋሮች የሉም። ለመወያየት አንድ ሰው ያግኙ።',
      activeSuffix: 'ንቁ',
      timerActive: 'ሰዓት ቆጣሪ ንቁ ነው',
      invalidStock: 'ትክክለኛ የምርት መጠን እና ዋጋ ያስገቡ።',
      insufficientBalance: 'ቀሪ ሂሳብዎ በቂ አይደለም። የሚያስፈልግ ክፍያ: {fee} ETB ({qty} hq × {perHq} ETB)፣ ያለዎት: {bal} ETB።',
      stockPosted: '{fee} ETB ክፍያ ከቀሪ ሂሳብዎ ተቀንሷል ({perHq} ETB/hq)። ትዕዛዝዎ በ"ያሉ ትዕዛዞች" ውስጥ ተለጥፏል!',
      stockFailed: 'ምርት ማዘመን አልተቻለም። ሰርቨሩን ያረጋግጡ።'
    },
    om: {
      pageTitle: 'Daashboordii Qonnaa Bulaa Maslaalaa - Cash Crop!',
      announcementLabel: 'Beeksisa Bulchiinsaa:',
      navHome: 'Mana',
      navContact: 'Nu Quunnamaa',
      navLogout: 'Ba\'i',
      walletTitle: 'ETB galchuuf cuqaasi',
      tabDashboard: 'Daashboordii',
      tabStock: 'Oomisha',
      tabPartners: 'Hiriyaa Daldalaa',
      tabHistory: 'Seenaa',
      pendingMoneyLabel: 'Maallaqa Eegamaa (Iskiroo)',
      btnShowDetails: 'Daldaltoota Agarsiisi',
      btnHideDetails: 'Daldaltoota Dhoksi',
      payoutCountdown: 'Kaffaltii 24h hafe:',
      headingHistory: 'Seenaa Daldalaa fi Ragaalee',
      historyDesc: 'Daldalawwan darban guyyaa, daldalaa fi haalaan ilaalaa.',
      placeholderHistorySearch: 'Daldalaa ykn lakkoofsa ajajaa barbaadi...',
      filterAll: 'Haalawwan Hunda',
      filterCompleted: 'Xumurame',
      filterPending: 'Eegamaa',
      filterCancelled: 'Haqame',
      loadingHistory: 'Seenaa daldalaa fe\'aa jira...',
      noHistoryYet: 'Ammatti seenaan daldalaa hin jiru.',
      statusCompleted: 'Xumurame',
      statusPending: 'Eegamaa',
      statusCancelled: 'Haqame',
      subTabDealers: 'Daldaltoota Maslaalaa Jiran',
      subTabOrders: 'Ajajawwan Jiran',
      headingDealers: 'Daldaltoota Maslaalaa Jiran',
      loadingDealers: 'Daldaltoota Masalaa fe\'aa jira...',
      headingOrders: 'Ajajawwan Jiran',
      headingMyStockOrders: 'Ajajawwan Kuusaa Koo Jiran',
      loadingOrders: 'Ajajawwan fe\'aa jira...',
      headingStock: 'Oomisha Caatii Maslaalaa Koo',
      stockDesc: 'Daldaltoonni akka arganiif hanga oomishaa fi gatii keessan maxxansaa.',
      labelStockAmount: 'Qabeenya Jiru (hq):',
      placeholderStockAmount: 'fkn. 400',
      labelAskingPrice: 'Gatii hq tokkootiif (ETB):',
      placeholderAskingPrice: 'fkn. 500',
      labelHarvestDate: 'Guyyaa:',
      btnUpdateStock: 'Oomisha Haaromsi',
      btnBack: '← Duubatti',
      placeholderMsg: 'Ergaa...',
      btnSend: 'Ergi',
      labelPhone: 'Bilbila:',
      labelArea: 'Naannoo:',
      labelStatus: 'Haala:',
      verifiedDealer: 'Daldalaa Mirkanaa\'e',
      btnContactDalala: 'Dallaala Quunnami',
      noDealers: 'Yeroo ammaa daldaltoonni Masalaa hin jiran.',
      errLoadDealers: 'Daldaltoota sarvarii irraa fe\'uun hin danda\'amne.',
      labelCrop: 'Oomisha:',
      labelStock: 'Qabeenya Jiru:',
      labelPrice: 'Gatii:',
      labelTotal: 'Ida\'ama:',
      statusAvailable: 'Jira',
      btnAccept: 'Fudhadhu',
      noOrders: 'Yeroo ammaa ajajawwan hin jiran.',
      noMyStockOrders: 'Yeroo ammaa kuusaa keessatti ajajni jiru hin jiru.',
      errLoadOrders: 'Ajajawwan sarvarii irraa fe\'uun hin danda\'amne.',
      acceptFailed: 'Ajaja fudhachuun hin danda\'amne.',
      noPartners: 'Ammatti hiriyaan daldalaa hin jiru.',
      noPartnersInitial: 'Ammatti hiriyaan daldalaa hin jiru. Haasa\'uuf kaardii daldalaa irratti Dallaala Quunnami cuqaasaa.',
      noPartnersHint: 'Ammatti hiriyaan daldalaa hin jiru. Haasa\'uu jalqabuuf nama tokko quunnamaa.',
      activeSuffix: 'sochii irra',
      timerActive: 'Lakkooftuun Yeroo Hojjechaa Jira',
      invalidStock: 'Hanga oomishaa fi gatii sirrii galchaa.',
      insufficientBalance: 'Herregni keessan gahaa miti. Kaffaltiin barbaachisu: {fee} ETB ({qty} hq × {perHq} ETB), kan qabdan: {bal} ETB.',
      stockPosted: '{fee} ETB kaffaltiin herrega keessan irraa hir\'ateera ({perHq} ETB/hq). Ajajni keessan Ajajawwan Jiran keessatti maxxanfameera!',
      stockFailed: 'Oomisha haaromsuun hin danda\'amne. Sarvarii mirkaneessaa.'
    }
  };

  const DISMISSED_ANNOUNCEMENT_KEY = 'cashCropDismissedAnnouncement';
  const API_BASE = window.location.origin.startsWith('http')
    ? window.location.origin
    : 'http://localhost:3000';
  const FEE_PER_HQ = 2;
  const PAYOUT_WINDOW_MS = 24 * 60 * 60 * 1000;
  const TERMINAL_STATUSES = new Set([
    'completed', 'paid', 'settled', 'done', 'sent',
    'cancelled', 'canceled', 'rejected', 'disputed', 'expired'
  ]);

  let currentAnnouncementText = '';
  let announcementPollId = null;
  let pendingCountdownIntervalId = null;
  let cachedHistoryOrders = [];
  let cachedPendingOrders = [];

  function parseJson(raw, fallback) {
    if (typeof window.safeParseJson === 'function') {
      return window.safeParseJson(raw, fallback);
    }
    try {
      return raw ? JSON.parse(raw) : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function parseUnitPrice(rawPrice) {
    if (typeof rawPrice === 'number') return Number.isFinite(rawPrice) ? rawPrice : 0;
    const match = String(rawPrice || '').replace(/,/g, '').match(/(\d+(?:\.\d+)?)/);
    return match ? Number(match[1]) : 0;
  }

  function getOrderQty(order, dealState) {
    const candidates = [
      order?.acceptedQuantity,
      order?.quantity,
      order?.stock,
      order?.qty,
      order?.hq,
      dealState?.acceptedQuantity,
      dealState?.quantity,
      dealState?.stock
    ];
    for (const val of candidates) {
      if (val === undefined || val === null || val === '') continue;
      const match = String(val).replace(/,/g, '').match(/(\d+(?:\.\d+)?)/);
      const n = match ? Number(match[1]) : Number(val);
      if (Number.isFinite(n) && n > 0) return n;
    }
    const total = Number(order?.amount ?? order?.totalAmount ?? dealState?.amount);
    const unitPrice = parseUnitPrice(order?.price ?? order?.unitPrice ?? dealState?.unitPrice);
    if (Number.isFinite(total) && total > 0 && unitPrice > 0) {
      return Math.round((total / unitPrice) * 100) / 100;
    }
    return 0;
  }

  function computeOrderTotalETB(order, dealState) {
    const qty = getOrderQty(order, dealState);
    const unitPrice = parseUnitPrice(order?.price ?? order?.unitPrice ?? dealState?.unitPrice);
    if (qty > 0 && unitPrice > 0) return qty * unitPrice;
    const explicitAmount = Number(order?.amount ?? order?.totalAmount ?? order?.payoutAmount ?? dealState?.amount);
    if (Number.isFinite(explicitAmount) && explicitAmount > 0) return explicitAmount;
    return 0;
  }

  function parseTimestampMs(raw) {
    if (typeof raw === 'number' && Number.isFinite(raw) && raw > 0) return raw;
    if (typeof raw === 'string' && raw.trim()) {
      const asNum = Number(raw);
      if (Number.isFinite(asNum) && asNum > 0) return asNum;
      const parsed = Date.parse(raw);
      if (!Number.isNaN(parsed) && parsed > 0) return parsed;
    }
    return 0;
  }

  function getRecordRecencyMs(record) {
    if (!record || typeof record !== 'object') return 0;
    return Math.max(
      parseTimestampMs(record.updatedAt),
      parseTimestampMs(record.receivedAt),
      parseTimestampMs(record.acceptedAt),
      parseTimestampMs(record.createdAt),
      parseTimestampMs(record.date),
      parseTimestampMs(record.time)
    );
  }

  function formatCountdownHMS(deadlineMs) {
    const target = Number(deadlineMs) || 0;
    if (!target) return '';
    const diff = Math.max(0, target - Date.now());
    const h = Math.floor(diff / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);
    return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  function getOrderStageDeadline(order, dealState) {
    const receivedAt =
      parseTimestampMs(order?.receivedAt) ||
      parseTimestampMs(dealState?.receivedAt) ||
      parseTimestampMs(order?.updatedAt) ||
      Date.now();
    const target =
      parseTimestampMs(dealState?.payoutDeadlineAt) ||
      parseTimestampMs(order?.deadlineAt) ||
      parseTimestampMs(dealState?.deadline) ||
      (receivedAt + PAYOUT_WINDOW_MS);
    return { stage: 'payout', deadlineMs: target };
  }

  function getCurrentLang() {
    return localStorage.getItem('cashCropLang') || 'en';
  }

  function getCurrentDict() {
    return translations[getCurrentLang()] || translations.en;
  }

  function parseDateValue(rawValue) {
    if (rawValue === undefined || rawValue === null || rawValue === '') return null;
    const asNum = Number(rawValue);
    const dateObj = (!Number.isNaN(asNum) && String(rawValue).trim() !== '' && !String(rawValue).includes('-'))
      ? new Date(asNum)
      : new Date(rawValue);
    return Number.isNaN(dateObj.getTime()) ? null : dateObj;
  }

  function toIsoDateKey(rawValue) {
    const dateObj = parseDateValue(rawValue);
    if (!dateObj) return '';
    const year = dateObj.getFullYear();
    const month = String(dateObj.getMonth() + 1).padStart(2, '0');
    const day = String(dateObj.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  function formatTradeDate(rawValue) {
    const dateObj = parseDateValue(rawValue);
    if (!dateObj) return rawValue ? String(rawValue) : '—';

    const locale = getCurrentLang() === 'am' ? 'am-ET' : getCurrentLang() === 'om' ? 'en-ET' : 'en-US';
    return dateObj.toLocaleDateString(locale, {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  }

  function applyLanguage(lang) {
    const dict = translations[lang] || translations.en;
    document.documentElement.lang = lang;
    document.title = dict.pageTitle;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) el.textContent = dict[key];
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (dict[key]) el.setAttribute('placeholder', dict[key]);
    });

    const badge = document.getElementById('walletBadge');
    if (badge) badge.title = dict.walletTitle;

    localStorage.setItem('cashCropLang', lang);
  }

  function showSection(sectionName, btn) {
    const validSections = ['dashboard', 'stock', 'partners', 'history'];
    const targetName = validSections.includes(sectionName) ? sectionName : 'dashboard';

    document.querySelectorAll('.tab-section').forEach((sec) => {
      sec.style.display = 'none';
    });
    const target = document.getElementById(`${targetName}-section`);
    if (target) target.style.display = 'block';

    document.querySelectorAll('.app-sidebar .nav-item, .bottom-nav .nav-item, .tab-btn').forEach((b) => {
      b.classList.remove('active');
    });
    if (btn) btn.classList.add('active');

    const matchLabel =
      targetName === 'partners' ? 'partner' :
      targetName === 'stock' ? 'stock' :
      targetName === 'history' ? 'history' :
      'dashboard';

    document.querySelectorAll('.app-sidebar .nav-item, .bottom-nav .nav-item').forEach((item) => {
      if (item.textContent.trim().toLowerCase().startsWith(matchLabel)) {
        item.classList.add('active');
      }
    });
  }

  function openDefaultDashboardView() {
    showSection('dashboard');
    loadPendingMoneySummary();
    loadMasalaDealers();
    loadMyStockOrders();
  }

  function getDashCurrentUser() {
    return parseJson(
      sessionStorage.getItem('currentUser') || localStorage.getItem('currentUser'),
      {}
    );
  }

  function getFarmerIdentityLower() {
    const dashUser = getDashCurrentUser();
    return String(
      dashUser.name ||
      dashUser.fullName ||
      dashUser.username ||
      localStorage.getItem('userName') ||
      localStorage.getItem('username') ||
      ''
    ).trim().toLowerCase();
  }

  function renderNavbarAvatar() {
    const avatarEl = document.getElementById('userAvatar');
    if (!avatarEl) return;
    const user = getDashCurrentUser();
    const name = String(user.name || user.username || 'Farmer').trim();
    const savedAvatar = localStorage.getItem('profileAvatar') || user.profilePic || '';
    if (savedAvatar) {
      avatarEl.innerHTML = `<img src="${savedAvatar}" alt="${name}">`;
    } else {
      const initials = name.split(/\s+/).filter(Boolean).slice(0, 2).map((p) => p[0].toUpperCase()).join('');
      avatarEl.textContent = initials || 'MF';
    }
  }

  function getUserBalanceKey() {
    const user = getDashCurrentUser();
    const id = String(user.phone || user.id || user.name || 'default').trim().toLowerCase();
    return `userBalance_${id}`;
  }

  function getWalletBalanceETB() {
    const badge = document.getElementById('walletBadge');
    const user = getDashCurrentUser();
    const userKey = getUserBalanceKey();
    const rawCandidates = [
      localStorage.getItem(userKey),
      localStorage.getItem('walletBalance'),
      localStorage.getItem('userBalance'),
      user.walletBalance,
      user.balance,
      badge ? badge.textContent : ''
    ];

    for (const candidate of rawCandidates) {
      if (candidate === undefined || candidate === null) continue;
      const cleaned = String(candidate).replace(/[^0-9.-]/g, '');
      if (cleaned !== '' && !Number.isNaN(Number(cleaned))) {
        return Number(cleaned);
      }
    }
    return 0;
  }

  function updateWalletBalanceETB(newBalance) {
    const safeBalance = Math.max(0, Number(newBalance) || 0);
    const userKey = getUserBalanceKey();
    const badge = document.getElementById('walletBadge');
    if (badge) {
      badge.textContent = `${safeBalance.toLocaleString('en-US')} ETB`;
    }

    localStorage.setItem(userKey, String(safeBalance));
    localStorage.setItem('walletBalance', String(safeBalance));
    localStorage.setItem('userBalance', String(safeBalance));

    const user = getDashCurrentUser();
    if (user && typeof user === 'object') {
      user.walletBalance = safeBalance;
      user.balance = safeBalance;
      sessionStorage.setItem('currentUser', JSON.stringify(user));
      localStorage.setItem('currentUser', JSON.stringify(user));
    }
  }

  async function syncWalletBadge() {
    const badge = document.getElementById('walletBadge');
    if (!badge) return;

    let balance = getWalletBalanceETB();

    const dashUser = getDashCurrentUser();
    const userId = dashUser.id || dashUser._id || localStorage.getItem('userId');
    if (userId) {
      try {
        const res = await fetch(`${API_BASE}/api/users/${encodeURIComponent(userId)}`, {
          cache: 'no-store'
        });
        if (res.ok) {
          const data = await res.json();
          const serverUser = data.user || data;
          const serverBal = Number(serverUser?.walletBalance ?? serverUser?.balance);
          if (!Number.isNaN(serverBal)) {
            balance = serverBal;
          }
        }
      } catch (_) {}
    }

    updateWalletBalanceETB(balance);
  }

  function dismissAdminAnnouncement() {
    const banner = document.getElementById('adminAnnouncementBanner');
    const textEl = document.getElementById('announcementText');
    const msgKey = String(currentAnnouncementText || textEl?.textContent || '').trim();
    if (msgKey) {
      try {
        sessionStorage.setItem(DISMISSED_ANNOUNCEMENT_KEY, msgKey);
      } catch (_) {}
    }
    if (textEl) textEl.textContent = '';
    if (banner) banner.style.display = 'none';
  }

  async function checkAdminAnnouncements() {
    const banner = document.getElementById('adminAnnouncementBanner');
    const textEl = document.getElementById('announcementText');
    if (!banner || !textEl) return;

    try {
      const res = await fetch(`${API_BASE}/api/admin/broadcasts/latest`, {
        cache: 'no-store'
      });
      const data = await res.json();
      const latestMsg = String(data?.message || '').trim();

      let dismissedMsg = '';
      try {
        dismissedMsg = String(sessionStorage.getItem(DISMISSED_ANNOUNCEMENT_KEY) || '').trim();
      } catch (_) {}

      if (data.active && latestMsg && latestMsg !== dismissedMsg) {
        currentAnnouncementText = latestMsg;
        textEl.textContent = ` ${latestMsg}`;
        banner.style.display = 'flex';
      } else {
        currentAnnouncementText = '';
        banner.style.display = 'none';
      }
    } catch (_) {
      banner.style.display = 'none';
    }
  }

  function switchDashTab(viewId, btn) {
    const dashSec = document.getElementById('dashboard-section');
    if (dashSec) dashSec.style.display = 'block';

    document.querySelectorAll('.dash-sub-view').forEach((v) => {
      v.style.display = 'none';
    });

    const target = document.getElementById(viewId);
    if (target) target.style.display = 'block';

    document.querySelectorAll('.sub-tab').forEach((b) => b.classList.remove('active'));
    if (btn) btn.classList.add('active');
  }

  function buildSortedPair(meName, partnerName) {
    const meKey = String(meName || 'farmer').trim().toLowerCase();
    const themKey = String(partnerName || 'partner').trim().toLowerCase();
    return [meKey, themKey].sort().join('__');
  }

  function getDealStateForPairAndOrder(sortedPair, orderId) {
    const keysToCheck = orderId
      ? [`cashCropDealState_${sortedPair}_${orderId}`, `cashCropDealState_${sortedPair}`]
      : [`cashCropDealState_${sortedPair}`];

    for (const k of keysToCheck) {
      const raw = localStorage.getItem(k);
      if (!raw) continue;
      const parsed = parseJson(raw, null);
      if (parsed && typeof parsed === 'object') return parsed;
    }
    return null;
  }

  function isDealCompletedOrTerminal(order, dealState) {
    const orderStatus = String(order?.status || '').trim().toLowerCase();
    const dealStatus = String(dealState?.status || '').trim().toLowerCase();
    if (TERMINAL_STATUSES.has(orderStatus) || TERMINAL_STATUSES.has(dealStatus)) return true;
    if (dealState && dealState.completed === true) return true;
    return false;
  }

  function resolveLatestPartnerDeal(meLower, partnerName, ordersList) {
    const partnerLower = String(partnerName || '').trim().toLowerCase();
    const sortedPair = buildSortedPair(meLower, partnerLower);
    const pointerOrderId = String(localStorage.getItem(`cashCropActiveOrder_${sortedPair}`) || '').trim();

    const matchingOrders = (Array.isArray(ordersList) ? ordersList : [])
      .filter((o) => {
        const farmer = String(o.farmerName || o.farmer || '').trim().toLowerCase();
        const dealer = String(o.dealerName || o.dalalaName || o.acceptedBy || o.dealer || o.buyer || '').trim().toLowerCase();
        const status = String(o.status || '').trim().toLowerCase();
        return farmer === meLower && dealer === partnerLower && status !== 'available';
      })
      .sort((a, b) => getRecordRecencyMs(b) - getRecordRecencyMs(a));

    const latestOrder = matchingOrders[0] || null;
    const latestOrderId = latestOrder ? String(latestOrder.id || latestOrder._id || '').trim() : '';

    // Always prefer the newest server deal for this pair over a stale local pointer
    const chosenOrderId = latestOrderId || pointerOrderId;
    const dealState = getDealStateForPairAndOrder(sortedPair, chosenOrderId);

    if (latestOrderId && latestOrderId !== pointerOrderId) {
      localStorage.setItem(`cashCropActiveOrder_${sortedPair}`, latestOrderId);
    }

    const orderRecency = getRecordRecencyMs(latestOrder);
    const dealRecency = getRecordRecencyMs(dealState);
    const useDealState = dealState && (!latestOrder || dealRecency >= orderRecency);
    const effectiveDeal = useDealState ? dealState : null;

    if (isDealCompletedOrTerminal(latestOrder, effectiveDeal)) {
      return { orderId: chosenOrderId, hasActiveDeal: false, deadlineMs: 0 };
    }

    const { deadlineMs } = getOrderStageDeadline(latestOrder, effectiveDeal);
    const statusLower = String(effectiveDeal?.status || latestOrder?.status || '').trim().toLowerCase();
    const isActiveStatus = ['pending', 'accepted', 'escrow', 'in_progress', 'awaiting_payment', 'awaiting_delivery', 'received', 'delivered'].includes(statusLower);
    const hasActiveDeal = Boolean(
      (effectiveDeal?.accepted || isActiveStatus) &&
      deadlineMs > Date.now()
    );

    return { orderId: chosenOrderId, hasActiveDeal, deadlineMs };
  }

  function openPartnerFromList(partnerName, orderId = '') {
    const dashUser = getDashCurrentUser();
    const me = String(dashUser.name || localStorage.getItem('userName') || localStorage.getItem('username') || 'Farmer').trim();
    const sortedPair = buildSortedPair(me, partnerName);
    const chosenOrderId = String(orderId || localStorage.getItem(`cashCropActiveOrder_${sortedPair}`) || '').trim();

    localStorage.setItem('chatPartner', partnerName);
    localStorage.setItem('chatOrder', chosenOrderId ? `Order ${chosenOrderId}` : 'Partner Chat');

    if (chosenOrderId) {
      localStorage.setItem('chatOrderId', chosenOrderId);
      localStorage.setItem(`cashCropActiveOrder_${sortedPair}`, chosenOrderId);
    } else {
      localStorage.removeItem('chatOrderId');
    }

    window.location.href = '../chat.html';
  }

  function closePartnerChat() {
    const dict = getCurrentDict();
    const chatView = document.getElementById('partner-chat-view');
    const listView = document.getElementById('partners-list-view');
    const backBtn = document.getElementById('back-to-partners-btn');
    const titleEl = document.getElementById('partners-header-title');
    if (chatView) chatView.style.display = 'none';
    if (listView) listView.style.display = 'flex';
    if (backBtn) backBtn.style.display = 'none';
    if (titleEl) titleEl.textContent = dict.tabPartners;
  }

  async function fetchMyAllOrders() {
    const meName = getFarmerIdentityLower();

    const res = await fetch(`${API_BASE}/api/orders`, { cache: 'no-store' });
    if (!res.ok) throw new Error('Failed to load orders');
    const data = await res.json();
    const allOrders = Array.isArray(data) ? data : (data.orders || []);

    return allOrders.filter((o) => {
      const farmer = String(o.farmerName || o.farmer || '').trim().toLowerCase();
      return meName ? farmer === meName : true;
    });
  }

  function updatePendingCountdownLabels() {
    const dict = getCurrentDict();
    const dashUser = getDashCurrentUser();
    const me = String(dashUser.name || localStorage.getItem('userName') || localStorage.getItem('username') || 'Farmer').trim();

    cachedPendingOrders.forEach((o) => {
      const orderId = String(o.id || o._id || '').trim();
      const el = document.querySelector(`[data-farmer-countdown-for="${orderId}"]`);
      if (!el) return;
      const dealerName = o.dealerName || o.dalalaName || o.buyer || 'Dealer';
      const sortedPair = buildSortedPair(me, dealerName);
      const dealState = getDealStateForPairAndOrder(sortedPair, orderId);
      const { deadlineMs } = getOrderStageDeadline(o, dealState);
      if (deadlineMs > 0) {
        el.textContent = ` • ${dict.payoutCountdown} ${formatCountdownHMS(deadlineMs)}`;
      }
    });
  }

  async function loadPendingMoneySummary() {
    const card = document.getElementById('pending-money-card');
    const totalEl = document.getElementById('pending-total-amount');
    const listEl = document.getElementById('pending-breakdown-list');
    const toggleBtn = document.getElementById('toggle-pending-btn');
    if (!card || !totalEl || !listEl) return;

    const dict = getCurrentDict();
    const dashUser = getDashCurrentUser();
    const me = String(dashUser.name || localStorage.getItem('userName') || localStorage.getItem('username') || 'Farmer').trim();

    if (toggleBtn && !toggleBtn.dataset.wired) {
      toggleBtn.dataset.wired = 'true';
      toggleBtn.addEventListener('click', () => {
        const isHidden = listEl.style.display === 'none';
        listEl.style.display = isHidden ? 'flex' : 'none';
        toggleBtn.textContent = isHidden ? getCurrentDict().btnHideDetails : getCurrentDict().btnShowDetails;
      });
    }

    try {
      const myOrders = await fetchMyAllOrders();
      const pendingOrders = myOrders.filter((o) => {
        const status = String(o.status || '').trim().toLowerCase();
        return ['pending', 'accepted', 'escrow', 'in_progress', 'awaiting_payment', 'received', 'delivered'].includes(status);
      });

      cachedPendingOrders = pendingOrders;

      if (pendingOrders.length === 0) {
        totalEl.textContent = '0 ETB';
        listEl.innerHTML = '';
        listEl.style.display = 'none';
        if (toggleBtn) toggleBtn.textContent = dict.btnShowDetails;
        card.style.display = 'block';
        return;
      }

      const totalPending = pendingOrders.reduce((sum, o) => {
        const orderId = String(o.id || o._id || '').trim();
        const dealerName = o.dealerName || o.dalalaName || o.buyer || 'Dealer';
        const dealState = getDealStateForPairAndOrder(buildSortedPair(me, dealerName), orderId);
        return sum + computeOrderTotalETB(o, dealState);
      }, 0);
      totalEl.textContent = `${totalPending.toLocaleString('en-US')} ETB`;

      listEl.innerHTML = '';
      pendingOrders.forEach((o) => {
        const orderId = String(o.id || o._id || '').trim();
        const dealerName = o.dealerName || o.dalalaName || o.buyer || 'Dealer';
        const dateLabel = formatTradeDate(o.harvestDate || o.createdAt || o.updatedAt || o.date);
        const sortedPair = buildSortedPair(me, dealerName);
        const dealState = getDealStateForPairAndOrder(sortedPair, orderId);
        const qty = getOrderQty(o, dealState);
        const rowTotal = computeOrderTotalETB(o, dealState);
        const { deadlineMs } = getOrderStageDeadline(o, dealState);
        const timerText = deadlineMs > 0
          ? ` • ${dict.payoutCountdown} ${formatCountdownHMS(deadlineMs)}`
          : '';

        const row = document.createElement('div');
        row.className = 'pending-row';

        row.innerHTML = `
          <div class="pending-row-info">
            <span class="pending-row-dealer">${dealerName}</span>
            <span class="pending-row-meta">${dateLabel} • ${o.item || 'Maslala Khat'} • ${qty} hq • ${orderId}<span data-farmer-countdown-for="${orderId}">${timerText}</span></span>
          </div>
          <div class="pending-row-amount">${rowTotal.toLocaleString('en-US')} ETB</div>
        `;
        listEl.appendChild(row);
      });

      card.style.display = 'block';
      if (toggleBtn) {
        const isOpen = listEl.style.display !== 'none';
        toggleBtn.textContent = isOpen ? dict.btnHideDetails : dict.btnShowDetails;
      }
    } catch (err) {
      console.error('Error loading pending money:', err);
      totalEl.textContent = '0 ETB';
      listEl.innerHTML = '';
      listEl.style.display = 'none';
      if (toggleBtn) toggleBtn.textContent = dict.btnShowDetails;
      card.style.display = 'block';
    }
  }

  function renderHistoryList() {
    const dict = getCurrentDict();
    const container = document.getElementById('history-list-container');
    if (!container) return;

    const searchVal = String(document.getElementById('history-search')?.value || '').trim().toLowerCase();
    const statusFilter = String(document.getElementById('history-status-filter')?.value || 'all').toLowerCase();
    const dateFilter = String(document.getElementById('history-date-filter')?.value || '').trim();

    const filtered = cachedHistoryOrders.filter((o) => {
      const dealerName = String(o.dealerName || o.dalalaName || o.buyer || '').toLowerCase();
      const orderId = String(o.id || '').toLowerCase();
      const statusRaw = String(o.status || '').trim().toLowerCase();
      const orderDateKey = toIsoDateKey(o.harvestDate || o.createdAt || o.updatedAt || o.date);

      const matchesSearch = !searchVal || dealerName.includes(searchVal) || orderId.includes(searchVal);

      let normalizedStatus = 'pending';
      if (['completed', 'paid', 'settled', 'done'].includes(statusRaw)) normalizedStatus = 'completed';
      else if (['cancelled', 'canceled', 'rejected', 'disputed'].includes(statusRaw)) normalizedStatus = 'cancelled';

      const matchesStatus = statusFilter === 'all' || normalizedStatus === statusFilter;
      const matchesDate = !dateFilter || orderDateKey === dateFilter;
      return matchesSearch && matchesStatus && matchesDate;
    });

    if (filtered.length === 0) {
      container.innerHTML = `<p style="color: #888;">${dict.noHistoryYet}</p>`;
      return;
    }

    container.innerHTML = '';
    filtered.forEach((o) => {
      const dealerName = o.dealerName || o.dalalaName || o.buyer || '—';
      const dateStr = formatTradeDate(o.harvestDate || o.createdAt || o.updatedAt || o.date);
      const statusRaw = String(o.status || 'pending').trim().toLowerCase();
      const rowTotal = computeOrderTotalETB(o);

      let badgeClass = 'status-pending';
      let badgeText = dict.statusPending;
      if (['completed', 'paid', 'settled', 'done'].includes(statusRaw)) {
        badgeClass = 'status-completed';
        badgeText = dict.statusCompleted;
      } else if (['cancelled', 'canceled', 'rejected', 'disputed'].includes(statusRaw)) {
        badgeClass = 'status-cancelled';
        badgeText = dict.statusCancelled;
      }

      const card = document.createElement('div');
      card.className = 'history-card';
      card.innerHTML = `
        <div>
          <p class="history-card-title">${o.id || 'Deal'} • ${dealerName}</p>
          <p class="history-card-meta">${dateStr} • ${o.item || 'Maslala Khat'} • ${getOrderQty(o)} hq</p>
        </div>
        <div class="history-card-right">
          <div class="history-card-amount">${rowTotal.toLocaleString('en-US')} ETB</div>
          <span class="status-badge ${badgeClass}">${badgeText}</span>
        </div>
      `;
      container.appendChild(card);
    });
  }

  async function loadTradeHistory() {
    const dict = getCurrentDict();
    const container = document.getElementById('history-list-container');
    if (container) container.innerHTML = `<p style="color: #888;">${dict.loadingHistory}</p>`;

    try {
      const myOrders = await fetchMyAllOrders();
      cachedHistoryOrders = myOrders.filter((o) => String(o.status || '').trim().toLowerCase() !== 'available');
      renderHistoryList();
    } catch (err) {
      console.error('Error loading trade history:', err);
      if (container) container.innerHTML = `<p style="color: #888;">${dict.errLoadOrders}</p>`;
    }
  }

  async function loadMasalaDealers() {
    const dict = getCurrentDict();
    const container = document.getElementById('dealers-container');
    if (!container) return;

    try {
      const res = await fetch(`${API_BASE}/api/users`, { cache: 'no-store' });
      const data = await res.json();
      const users = Array.isArray(data) ? data : (data.users || []);

      const dealers = users.filter((u) => {
        const role = String(u.role || '').toLowerCase();
        const area = String(u.area || '').toLowerCase();
        return (role === 'dalala' || role === 'dealer') && (area === 'masala' || area === 'mesala' || area === 'maslala');
      });

      if (dealers.length === 0) {
        container.innerHTML = `<p>${dict.noDealers}</p>`;
        return;
      }

      container.innerHTML = '';
      dealers.forEach((dealer) => {
        const details = document.createElement('details');
        details.className = 'dealer-card';

        const summary = document.createElement('summary');
        summary.textContent = dealer.name || 'Dealer';

        const body = document.createElement('div');
        body.className = 'dealer-details';

        const info = document.createElement('p');
        info.innerHTML = `<strong>${dict.labelPhone}</strong> ${dealer.phone || 'N/A'} • <strong>${dict.labelArea}</strong> ${dealer.area || 'masala'}`;

        const statusP = document.createElement('p');
        statusP.innerHTML = `<strong>${dict.labelStatus}</strong> ${dict.verifiedDealer}`;

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'sell-to';
        btn.textContent = dict.btnContactDalala;
        btn.addEventListener('click', () => openPartnerFromList(String(dealer.name || 'Dealer')));

        body.append(info, statusP, btn);
        details.append(summary, body);
        container.appendChild(details);
      });
    } catch (err) {
      console.error('Error loading dealers:', err);
      container.innerHTML = `<p>${dict.errLoadDealers}</p>`;
    }
  }

  async function loadMyStockOrders() {
    const dict = getCurrentDict();
    const stockOrdersContainer = document.getElementById('stock-orders-container');
    if (!stockOrdersContainer) return;

    stockOrdersContainer.innerHTML = `<p>${dict.loadingOrders}</p>`;

    const meName = getFarmerIdentityLower();

    try {
      const res = await fetch(`${API_BASE}/api/orders`, { cache: 'no-store' });
      if (!res.ok) throw new Error('Failed to load orders');
      const data = await res.json();
      const allOrders = Array.isArray(data) ? data : (data.orders || []);

      const myOrders = allOrders.filter((o) => {
        const farmer = String(o.farmerName || o.farmer || '').trim().toLowerCase();
        const area = String(o.area || '').trim().toLowerCase();
        const qty = getOrderQty(o);
        const status = String(o.status || 'available').trim().toLowerCase();
        const isMasala = area === 'masala' || area === 'mesala' || area === 'maslala' || !area;
        const matchesMe = meName ? farmer === meName : true;
        return matchesMe && isMasala && qty > 0 && status === 'available';
      });

      if (myOrders.length === 0) {
        stockOrdersContainer.innerHTML = `<p>${dict.noMyStockOrders}</p>`;
        return;
      }

      stockOrdersContainer.innerHTML = '';
      myOrders.forEach((order) => {
        const card = document.createElement('div');
        card.className = 'dealer-card';
        const rowTotal = computeOrderTotalETB(order);

        const title = document.createElement('h3');
        title.textContent = order.id || 'Order';

        const cropP = document.createElement('p');
        cropP.innerHTML = `<strong>${dict.labelCrop}</strong> ${order.item || 'Maslala Khat'}`;

        const qtyP = document.createElement('p');
        qtyP.innerHTML = `<strong>${dict.labelStock}</strong> ${getOrderQty(order)} hq`;

        const priceP = document.createElement('p');
        priceP.innerHTML = `<strong>${dict.labelPrice}</strong> ${order.price || 'N/A'}`;

        const totalP = document.createElement('p');
        totalP.innerHTML = `<strong>${dict.labelTotal}</strong> ${rowTotal.toLocaleString('en-US')} ETB`;

        const statusP = document.createElement('p');
        statusP.innerHTML = `<strong>${dict.labelStatus}</strong> ${dict.statusAvailable}`;

        card.append(title, cropP, qtyP, priceP, totalP, statusP);
        stockOrdersContainer.appendChild(card);
      });
    } catch (err) {
      console.error('Error loading my stock orders:', err);
      stockOrdersContainer.innerHTML = `<p>${dict.errLoadOrders}</p>`;
    }
  }

  async function loadPartnersList() {
    const dict = getCurrentDict();
    const listEl = document.getElementById('partners-list-view');
    const countEl = document.getElementById('partners-count-badge');
    if (!listEl) return;

    const dashUser = getDashCurrentUser();
    const me = String(dashUser.name || localStorage.getItem('userName') || localStorage.getItem('username') || '').trim();
    if (!me) {
      listEl.innerHTML = `<p style="padding: 24px; text-align: center; color: #888; margin: 0;">${dict.noPartners}</p>`;
      if (countEl) countEl.textContent = `0 ${dict.activeSuffix}`;
      return;
    }

    try {
      const [msgRes, ordersRes] = await Promise.all([
        fetch(`${API_BASE}/api/messages?user=${encodeURIComponent(me)}`, { cache: 'no-store' }),
        fetch(`${API_BASE}/api/orders`, { cache: 'no-store' }).catch(() => null)
      ]);
      if (!msgRes.ok) return;

      const msgData = await msgRes.json();
      const msgs = Array.isArray(msgData) ? msgData : (msgData.messages || []);

      let allOrders = [];
      if (ordersRes && ordersRes.ok) {
        const orderData = await ordersRes.json().catch(() => ({}));
        allOrders = Array.isArray(orderData) ? orderData : (orderData.orders || []);
      }

      const meLower = me.toLowerCase();
      const partnersMap = new Map();

      msgs.forEach((m) => {
        const from = String(m.from ?? m.sender_id ?? m.sender ?? '').trim();
        const to = String(m.to ?? m.receiver_id ?? m.receiver ?? '').trim();
        if (!from || !to) return;

        const fromLower = from.toLowerCase();
        const toLower = to.toLowerCase();
        if (fromLower !== meLower && toLower !== meLower) return;

        const otherName = fromLower === meLower ? to : from;
        const otherKey = otherName.toLowerCase();

        const rawTime = m.time || m.created_at || m.createdAt || '';
        const msgTs = parseTimestampMs(rawTime);
        const existing = partnersMap.get(otherKey);
        if (existing && (existing.lastTs || 0) > msgTs) return;

        const formattedTime = rawTime && String(rawTime).includes(':')
          ? (String(rawTime).length >= 16 ? String(rawTime).slice(11, 16) : String(rawTime))
          : String(rawTime);

        const previewText = fromLower === meLower
          ? (m.text ?? m.message ?? '')
          : (m.translatedText ?? m.translated_message ?? m.text ?? m.message ?? '');

        const latestDeal = resolveLatestPartnerDeal(meLower, otherName, allOrders);

        partnersMap.set(otherKey, {
          name: otherName,
          initials: otherName.split(/\s+/).filter(Boolean).slice(0, 2).map((part) => part[0].toUpperCase()).join('') || 'P',
          lastText: String(previewText),
          lastTime: formattedTime,
          lastTs: msgTs,
          orderId: latestDeal.orderId,
          hasActiveDeal: latestDeal.hasActiveDeal
        });
      });

      const partners = Array.from(partnersMap.values());
      partners.sort((a, b) => (b.lastTs || 0) - (a.lastTs || 0));
      if (countEl) countEl.textContent = `${partners.length} ${dict.activeSuffix}`;

      if (partners.length === 0) {
        listEl.innerHTML = `<p style="padding: 24px; text-align: center; color: #888; margin: 0;">${dict.noPartnersHint}</p>`;
        return;
      }

      listEl.innerHTML = '';
      partners.forEach((p) => {
        const row = document.createElement('div');
        row.style.cssText = 'display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 12px 16px; border-bottom: 1px solid #222; cursor: pointer;';
        row.addEventListener('click', () => openPartnerFromList(p.name, p.orderId));

        const left = document.createElement('div');
        left.style.cssText = 'display: flex; align-items: center; gap: 12px; min-width: 0;';

        const avatar = document.createElement('div');
        avatar.style.cssText = 'width: 42px; height: 42px; border-radius: 50%; background: #00ffff22; border: 1px solid aqua; color: aqua; display: flex; align-items: center; justify-content: center; font-weight: bold; flex-shrink: 0;';
        avatar.textContent = p.initials;

        const textWrap = document.createElement('div');
        textWrap.style.minWidth = '0';

        const nameDiv = document.createElement('div');
        nameDiv.style.cssText = 'font-weight: bold; color: #fff; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;';
        nameDiv.textContent = p.hasActiveDeal ? `${p.name} • ${dict.timerActive}` : p.name;

        const msgDiv = document.createElement('div');
        msgDiv.style.cssText = 'color: #aaa; font-size: 0.9rem; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;';
        msgDiv.textContent = p.lastText;

        textWrap.append(nameDiv, msgDiv);
        left.append(avatar, textWrap);

        const timeSpan = document.createElement('span');
        timeSpan.style.cssText = 'color: aqua; font-size: 0.8rem; flex-shrink: 0;';
        timeSpan.textContent = p.lastTime;

        row.append(left, timeSpan);
        listEl.appendChild(row);
      });
    } catch (err) {
      console.error('Failed to load partners list:', err);
    }
  }

  function applyHashSection() {
    const hash = (window.location.hash || '').replace(/^#/, '').toLowerCase();
    if (!hash) return;

    if (hash === 'partners' || hash === 'partner') {
      const btn = document.querySelector('[onclick*="partners"], [data-section="partners"]');
      showSection('partners', btn || null);
      loadPartnersList();
      if (window.history && typeof window.history.replaceState === 'function') {
        window.history.replaceState(null, '', window.location.pathname + window.location.search);
      }
    } else if (hash === 'history') {
      const btn = document.querySelector('[onclick*="history"], [data-section="history"]');
      showSection('history', btn || null);
      loadTradeHistory();
      if (window.history && typeof window.history.replaceState === 'function') {
        window.history.replaceState(null, '', window.location.pathname + window.location.search);
      }
    } else if (hash === 'dashboard') {
      const btn = document.querySelector('[onclick*="dashboard"], [data-section="dashboard"]');
      showSection('dashboard', btn || null);
      openDefaultDashboardView();
      if (window.history && typeof window.history.replaceState === 'function') {
        window.history.replaceState(null, '', window.location.pathname + window.location.search);
      }
    }
  }

  function wireBannerDismiss() {
    const dismissBtn = document.getElementById('dismissAnnouncementBtn');
    if (!dismissBtn) return;

    dismissBtn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      dismissAdminAnnouncement();
    });
  }

  function refreshAllDashboardState() {
    const langSelect = document.getElementById('languageSelect');
    const savedLang = getCurrentLang();
    if (langSelect) {
      langSelect.value = savedLang;
      applyLanguage(savedLang);
      langSelect.addEventListener('change', (e) => {
        applyLanguage(e.target.value);
        loadPendingMoneySummary();
        loadMasalaDealers();
        loadMyStockOrders();
        loadPartnersList();
        renderHistoryList();
      });
    }

    renderNavbarAvatar();
    syncWalletBadge();
    checkAdminAnnouncements();
    loadPendingMoneySummary();
    loadMasalaDealers();
    loadMyStockOrders();
    loadPartnersList();
  }

  window.showSection = showSection;
  window.openDefaultDashboardView = openDefaultDashboardView;
  window.switchDashTab = switchDashTab;
  window.closePartnerChat = closePartnerChat;
  window.loadPendingMoneySummary = loadPendingMoneySummary;
  window.loadTradeHistory = loadTradeHistory;
  window.loadMyStockOrders = loadMyStockOrders;
  window.loadPartnersList = loadPartnersList;

  const userStr = sessionStorage.getItem('currentUser') || localStorage.getItem('currentUser');
  if (!userStr) {
    window.location.href = '../login.html';
  } else {
    const currentUser = parseJson(userStr, null);
    if (currentUser) {
      if (!sessionStorage.getItem('currentUser')) {
        sessionStorage.setItem('currentUser', JSON.stringify(currentUser));
      }
      const welcomeEl = document.getElementById('welcome-user');
      if (welcomeEl) {
        welcomeEl.textContent = `Welcome, ${currentUser.name || 'Farmer'}`;
      }
    }
  }

  window.addEventListener('hashchange', applyHashSection);

  const stockForm = document.getElementById('stock-form');
  if (stockForm) {
    stockForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const dict = getCurrentDict();
      const quantity = Number(document.getElementById('stock-amount')?.value) || 0;
      const priceNum = Number(document.getElementById('asking-price')?.value) || 0;
      const harvestDate = document.getElementById('harvest-date')?.value;
      const dashUser = getDashCurrentUser();

      if (quantity <= 0 || priceNum <= 0) {
        alert(dict.invalidStock);
        return;
      }

      const fee = quantity * FEE_PER_HQ;
      const currentBalance = getWalletBalanceETB();

      if (currentBalance < fee) {
        alert(
          dict.insufficientBalance
            .replace(/{fee}/g, fee.toLocaleString('en-US'))
            .replace(/{perHq}/g, FEE_PER_HQ)
            .replace(/{bal}/g, currentBalance.toLocaleString('en-US'))
        );
        return;
      }

      const estimatedTotal = quantity * priceNum;

      try {
        const res = await fetch(`${API_BASE}/api/orders`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            userId: dashUser.id || dashUser._id || localStorage.getItem('userId') || '',
            phone: dashUser.phone || '',
            farmerName: dashUser.name || dashUser.fullName || 'Maslala Farmer',
            area: dashUser.area || 'masala',
            item: 'Maslala Khat',
            quantity,
            unitPrice: priceNum,
            price: `${priceNum} ETB / hq`,
            amount: estimatedTotal,
            fee,
            feePaid: true,
            status: 'available',
            harvestDate
          })
        });

        const data = await res.json().catch(() => ({}));
        if (res.ok) {
          const serverBal = Number(data?.user?.walletBalance ?? data?.walletBalance);
          const nextBalance = !Number.isNaN(serverBal)
            ? serverBal
            : Math.max(0, currentBalance - fee);
          updateWalletBalanceETB(nextBalance);
          stockForm.reset();
          await loadMyStockOrders();
          await loadPendingMoneySummary();
          alert(
            dict.stockPosted
              .replace(/{fee}/g, fee.toLocaleString('en-US'))
              .replace(/{perHq}/g, FEE_PER_HQ)
          );
        } else {
          alert(data.error || data.message || dict.stockFailed);
        }
      } catch (err) {
        console.error('Stock submit error:', err);
        alert(dict.stockFailed);
      }
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    wireBannerDismiss();
    applyHashSection();
    refreshAllDashboardState();
    document.getElementById('history-search')?.addEventListener('input', renderHistoryList);
    document.getElementById('history-status-filter')?.addEventListener('change', renderHistoryList);
    document.getElementById('history-date-filter')?.addEventListener('change', renderHistoryList);
    if (!announcementPollId) {
      announcementPollId = setInterval(() => {
        checkAdminAnnouncements();
        loadPendingMoneySummary();
        loadPartnersList();
      }, 15000);
    }
    if (!pendingCountdownIntervalId) {
      pendingCountdownIntervalId = setInterval(() => {
        if (!document.hidden) updatePendingCountdownLabels();
      }, 1000);
    }
  });

  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) {
      syncWalletBadge();
      loadPendingMoneySummary();
      loadMyStockOrders();
      loadPartnersList();
    }
  });

  window.addEventListener('pageshow', () => {
    renderNavbarAvatar();
    syncWalletBadge();
    checkAdminAnnouncements();
    loadPendingMoneySummary();
    loadMyStockOrders();
    loadPartnersList();
  });

  window.addEventListener('storage', (e) => {
    if (e.key === getUserBalanceKey()) {
      const badge = document.getElementById('walletBadge');
      const bal = Math.max(0, Number(e.newValue) || 0);
      if (badge) {
        badge.textContent = `${bal.toLocaleString('en-US')} ETB`;
      }
    }
    if (e.key === 'profileAvatar') {
      renderNavbarAvatar();
    }
    if (e.key && (e.key.startsWith('cashCropDealState_') || e.key.startsWith('cashCropActiveOrder_'))) {
      loadPendingMoneySummary();
      loadPartnersList();
    }
  });
})();
