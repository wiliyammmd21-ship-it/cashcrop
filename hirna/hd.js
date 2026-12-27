(() => {
  const translations = {
    en: {
      pageTitle: 'Hirna Dealer Dashboard - Cash Crop!',
      announcementLabel: 'Admin Announcement:',
      navHome: 'Home',
      navContact: 'Contact',
      navLogout: 'Logout',
      walletTitle: 'Click to Deposit ETB',
      tabDashboard: 'Dashboard',
      tabPartners: 'Partners',
      tabHistory: 'History',
      pendingPayoutsLabel: 'Pending Payouts',
      pendingMoneyLabel: 'Pending Payouts',
      noPendingMoney: 'No pending farmer payouts right now.',
      btnSendMoney: 'Send Money',
      payoutDeadline: 'Deadline:',
      payoutCountdown: '24h left:',
      payoutCrop: 'Crop:',
      payoutQty: 'Qty:',
      insufficientPayoutBal: 'Insufficient available balance to send {amt} ETB to {farmer}.',
      payoutSentToast: 'Sent {amt} ETB to {farmer}.',
      headingHistory: 'Trade History',
      filterDateLabel: 'Date:',
      btnClearDate: 'All Dates',
      noHistory: 'No trade history for this selection.',
      subTabFarmers: 'Available Hirna Farmers',
      subTabOrders: 'Available Orders',
      headingFarmers: 'Available Hirna Farmers',
      headingOrders: 'Available Orders',
      btnBack: '← Back',
      placeholderMsg: 'Message...',
      btnSend: 'Send',
      labelPhone: 'Phone:',
      labelArea: 'Area:',
      labelRole: 'Role:',
      hirnaFarmerRole: 'Hirna Farmer',
      btnContactFarmer: 'Contact Farmer',
      noFarmers: 'No Hirna farmers available right now.',
      errLoadFarmers: 'Could not load farmers from server.',
      defaultCrop: 'Hirna Khat',
      labelCrop: 'Crop:',
      labelStock: 'Available Stock:',
      labelPrice: 'Price:',
      btnAccept: 'Accept',
      noOrders: 'No orders available right now.',
      errLoadOrders: 'Could not load orders from server.',
      noPartnersInitial: 'No partners yet. Click Contact Farmer on a farmer card to start chatting.',
      noPartnersHint: 'No partners yet. Contact someone to start chatting.',
      activeSuffix: 'active',
      timerActive: 'Timer Active',
      insufficientBalance: 'Your balance is insufficient. Acceptance fee required: {fee} ETB ({perHq} ETB per hq for {qty} hq), available: {bal} ETB.',
      confirmAccept: 'Accept order for {qty} hq?\nAcceptance fee: {fee} ETB ({perHq} ETB / hq)\nYour balance: {bal} ETB\n\nClick OK to pay {fee} ETB and accept.',
      acceptFailed: 'Could not accept order.'
    },
    am: {
      pageTitle: 'የሂርና ነጋዴ ዳሽቦርድ - Cash Crop!',
      announcementLabel: 'የአስተዳደር ማስታወቂያ:',
      navHome: 'መነሻ',
      navContact: 'አግኙን',
      navLogout: 'ውጣ',
      walletTitle: 'ETB ለማስገባት ይጫኑ',
      tabDashboard: 'ዳሽቦርድ',
      tabPartners: 'አጋሮች',
      tabHistory: 'ታሪክ',
      pendingPayoutsLabel: 'በመጠባበቅ ላይ ያሉ ክፍያዎች',
      pendingMoneyLabel: 'በመጠባበቅ ላይ ያሉ ክፍያዎች',
      noPendingMoney: 'አሁን የሚከፈል የገበሬ ክፍያ የለም።',
      btnSendMoney: 'ገንዘብ ላክ',
      payoutDeadline: 'የመጨረሻ ቀን:',
      payoutCountdown: '24ሰዓት ቀርቷል:',
      payoutCrop: 'ምርት:',
      payoutQty: 'መጠን:',
      insufficientPayoutBal: 'ለ{farmer} {amt} ETB ለመላክ በቂ ቀሪ ሂሳብ የለም።',
      payoutSentToast: '{amt} ETB ወደ {farmer} ተልኳል።',
      headingHistory: 'የንግድ ታሪክ',
      filterDateLabel: 'ቀን:',
      btnClearDate: 'ሁሉም ቀናት',
      noHistory: 'ለዚህ ምርጫ የንግድ ታሪክ የለም።',
      subTabFarmers: 'ያሉ የሂርና ገበሬዎች',
      subTabOrders: 'ያሉ ትዕዛዞች',
      headingFarmers: 'ያሉ የሂርና ገበሬዎች',
      headingOrders: 'ያሉ ትዕዛዞች',
      btnBack: '← ተመለስ',
      placeholderMsg: 'መልዕክት...',
      btnSend: 'ላክ',
      labelPhone: 'ስልክ:',
      labelArea: 'አካባቢ:',
      labelRole: 'ሚና:',
      hirnaFarmerRole: 'የሂርና ገበሬ',
      btnContactFarmer: 'ገበሬውን አግኝ',
      noFarmers: 'አሁን ምንም የሂርና ገበሬዎች የሉም።',
      errLoadFarmers: 'ገበሬዎችን ከሰርቨር መጫን አልተቻለም።',
      defaultCrop: 'የሂርና ጫት',
      labelCrop: 'ምርት:',
      labelStock: 'ያለ መጠን:',
      labelPrice: 'ዋጋ:',
      btnAccept: 'ተቀበል',
      noOrders: 'አሁን ምንም ትዕዛዞች የሉም።',
      errLoadOrders: 'ትዕዛዞችን ከሰርቨር መጫን አልተቻለም።',
      noPartnersInitial: 'እስካሁን ምንም አጋሮች የሉም። ለመወያየት በገበሬ ካርድ ላይ "ገበሬውን አግኝ" ይጫኑ።',
      noPartnersHint: 'እስካሁን ምንም አጋሮች የሉም። ለመወያየት አንድ ሰው ያግኙ።',
      activeSuffix: 'ንቁ',
      timerActive: 'ሰዓት ቆጣሪ ንቁ ነው',
      insufficientBalance: 'ቀሪ ሂሳብዎ በቂ አይደለም። የሚያስፈልግ ክፍያ: {fee} ETB ({qty} hq × {perHq} ETB)፣ ያለዎት: {bal} ETB።',
      confirmAccept: 'የ{qty} hq ትዕዛዝ መቀበል ይፈልጋሉ?\nየመቀበያ ክፍያ: {fee} ETB ({perHq} ETB / hq)\nቀሪ ሂሳብዎ: {bal} ETB\n\n{fee} ETB ከፍለው ለመቀበል OK ይጫኑ።',
      acceptFailed: 'ትዕዛዙን መቀበል አልተቻለም።'
    },
    om: {
      pageTitle: 'Daashboordii Daldalaa Hirnaa - Cash Crop!',
      announcementLabel: 'Beeksisa Bulchiinsaa:',
      navHome: 'Mana',
      navContact: 'Nu Quunnamaa',
      navLogout: 'Ba\'i',
      walletTitle: 'ETB galchuuf cuqaasi',
      tabDashboard: 'Daashboordii',
      tabPartners: 'Hiriyaa Daldalaa',
      tabHistory: 'Seenaa',
      pendingPayoutsLabel: 'Kaffaltiiwwan Eegamaa Jiran',
      pendingMoneyLabel: 'Kaffaltiiwwan Eegamaa Jiran',
      noPendingMoney: 'Yeroo ammaa kaffaltiin qonnaa bulaa eegamaa hin jiru.',
      btnSendMoney: 'Maallaqa Ergi',
      payoutDeadline: 'Guyyaa dhumaa:',
      payoutCountdown: '24h hafe:',
      payoutCrop: 'Oomisha:',
      payoutQty: 'Baay\'ina:',
      insufficientPayoutBal: '{amt} ETB {farmer}tti erguuf herregni gahaa miti.',
      payoutSentToast: '{amt} ETB gara {farmer}tti ergameera.',
      headingHistory: 'Seenaa Daldalaa',
      filterDateLabel: 'Guyyaa:',
      btnClearDate: 'Guyyoota Hunda',
      noHistory: 'Filannoo kanaaf seenaan daldalaa hin jiru.',
      subTabFarmers: 'Qonnaa Bultoota Hirnaa Jiran',
      subTabOrders: 'Ajajawwan Jiran',
      headingFarmers: 'Qonnaa Bultoota Hirnaa Jiran',
      headingOrders: 'Ajajawwan Jiran',
      btnBack: '← Duubatti',
      placeholderMsg: 'Ergaa...',
      btnSend: 'Ergi',
      labelPhone: 'Bilbila:',
      labelArea: 'Naannoo:',
      labelRole: 'Gahee:',
      hirnaFarmerRole: 'Qonnaa bulaa Hirnaa',
      btnContactFarmer: 'Qonnaa Bulaa Quunnami',
      noFarmers: 'Yeroo ammaa qonnaa bultoonni Hirnaa hin jiran.',
      errLoadFarmers: 'Qonnaa bultoota sarvarii irraa fe\'uun hin danda\'amne.',
      defaultCrop: 'Caatii Hirnaa',
      labelCrop: 'Oomisha:',
      labelStock: 'Qabeenya Jiru:',
      labelPrice: 'Gatii:',
      btnAccept: 'Fudhadhu',
      noOrders: 'Yeroo ammaa ajajawwan hin jiran.',
      errLoadOrders: 'Ajajawwan sarvarii irraa fe\'uun hin danda\'amne.',
      noPartnersInitial: 'Ammatti hiriyaan daldalaa hin jiru. Haasa\'uuf kaardii qonnaa bulaa irratti Qonnaa Bulaa Quunnami cuqaasaa.',
      noPartnersHint: 'Ammatti hiriyaan daldalaa hin jiru. Haasa\'uu jalqabuuf nama tokko quunnamaa.',
      activeSuffix: 'sochii irra',
      timerActive: 'Lakkooftuun Yeroo Hojjechaa Jira',
      insufficientBalance: 'Herregni keessan gahaa miti. Kaffaltiin barbaachisu: {fee} ETB ({qty} hq × {perHq} ETB), kan qabdan: {bal} ETB.',
      confirmAccept: 'Ajaja {qty} hq fudhachuu barbaadduu?\nKaffaltii fudhannaa: {fee} ETB ({perHq} ETB / hq)\nHerrega keessan: {bal} ETB\n\n{fee} ETB kaffaltanii fudhachuuf OK cuqaasaa.',
      acceptFailed: 'Ajaja fudhachuun hin danda\'amne.'
    }
  };

  const DISMISSED_ANNOUNCEMENT_KEY = 'cashCropDismissedAnnouncement';
  const PENDING_COLLAPSED_KEY = 'cashCropPendingPayoutsCollapsed';
  const DELIVERY_WINDOW_MS = 12 * 60 * 60 * 1000;
  const PAYOUT_WINDOW_MS = 24 * 60 * 60 * 1000;
  const FEE_PER_HQ = 2;

  let hirnaFarmersCache = [];
  let hirnaOrdersCache = [];
  let currentAnnouncementText = '';
  let pendingCountdownIntervalId = null;
  let announcementPollId = null;

  const API_BASE = window.location.origin.startsWith('http')
    ? window.location.origin
    : 'http://localhost:3000';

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
    const total = Number(order?.amount ?? order?.totalAmount ?? order?.payoutAmount ?? dealState?.amount);
    const unitPrice = parseUnitPrice(order?.price ?? order?.unitPrice ?? dealState?.unitPrice);
    if (Number.isFinite(total) && total > 0 && unitPrice > 0) {
      return Math.round((total / unitPrice) * 100) / 100;
    }
    return 0;
  }

  function computePayoutAmount(order, dealState, existing) {
    const qty =
      getOrderQty(order, dealState) ||
      Number(existing?.quantity) ||
      0;
    const unitPrice = parseUnitPrice(
      order?.unitPrice ?? order?.price ?? dealState?.unitPrice ?? existing?.unitPrice
    );

    // Always prefer full order math (qty * unitPrice) when both are known
    if (qty > 0 && unitPrice > 0) {
      return qty * unitPrice;
    }

    const explicitCandidates = [
      order?.payoutAmount,
      order?.totalAmount,
      order?.amount,
      dealState?.amount,
      existing?.amount
    ];
    for (const c of explicitCandidates) {
      const n = Number(c);
      if (Number.isFinite(n) && n > 0) return n;
    }
    return 0;
  }

  function resolvePayoutRowAmount(item) {
    const qty = Number(item?.quantity) || 0;
    const unitPrice = parseUnitPrice(item?.unitPrice);
    if (qty > 0 && unitPrice > 0) return qty * unitPrice;
    return Number(item?.amount) || 0;
  }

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
        welcomeEl.textContent = `Welcome, ${currentUser.name || currentUser.username || 'Dealer'}`;
      }
    }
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

  function parseDeadlineMs(item) {
    const direct = Number(item?.deadlineAt) || 0;
    if (direct > 0) return direct;
    return parseTimestampMs(item?.deadline);
  }

  function formatCountdownHMS(deadlineAt) {
    const target = Number(deadlineAt) || 0;
    if (!target) return '';
    const diff = Math.max(0, target - Date.now());
    const h = Math.floor(diff / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);
    return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  function getPayoutTimingInfo(item, dict) {
    const status = String(item?.status || '').toLowerCase();
    if (status !== 'received_pending_payout') {
      return item?.deadline ? `${dict.payoutDeadline} ${item.deadline}` : '';
    }
    const payoutTarget =
      parseDeadlineMs(item) ||
      (Number(item?.receivedAt || 0) > 0 ? Number(item.receivedAt) + PAYOUT_WINDOW_MS : 0);
    if (payoutTarget > 0) {
      return `${dict.payoutCountdown} ${formatCountdownHMS(payoutTarget)}`;
    }
    return item?.deadline ? `${dict.payoutDeadline} ${item.deadline}` : '';
  }

  function applyPendingCollapsedState() {
    const card = document.getElementById('pending-money-card');
    const btn = document.getElementById('togglePendingPayoutsBtn');
    if (!card || !btn) return;
    const collapsed = localStorage.getItem(PENDING_COLLAPSED_KEY) === '1';
    card.classList.toggle('is-collapsed', collapsed);
    btn.textContent = collapsed ? '+' : '−';
    btn.setAttribute('aria-expanded', String(!collapsed));
  }

  function togglePendingPayoutsCard() {
    const next = localStorage.getItem(PENDING_COLLAPSED_KEY) !== '1';
    localStorage.setItem(PENDING_COLLAPSED_KEY, next ? '1' : '0');
    applyPendingCollapsedState();
  }
  window.togglePendingPayoutsCard = togglePendingPayoutsCard;

  function getDashCurrentUser() {
    return parseJson(
      sessionStorage.getItem('currentUser') || localStorage.getItem('currentUser'),
      {}
    );
  }

  function getDealerIdentity() {
    const user = getDashCurrentUser();
    return String(
      user.name || user.username || localStorage.getItem('userName') || localStorage.getItem('username') || 'Dealer'
    ).trim();
  }

  function getSortedPair(meName, partnerName) {
    const meKey = String(meName || 'dealer').trim().toLowerCase();
    const themKey = String(partnerName || 'partner').trim().toLowerCase();
    return [meKey, themKey].sort().join('__');
  }

  function getPairOrderPointerKey(meName, partnerName) {
    return `cashCropActiveOrder_${getSortedPair(meName, partnerName)}`;
  }

  function buildPairDealKey(meName, partnerName, orderId = '') {
    const sortedPair = getSortedPair(meName, partnerName);
    const cleanOrderId = String(orderId || '').trim();
    return cleanOrderId
      ? `cashCropDealState_${sortedPair}_${cleanOrderId}`
      : `cashCropDealState_${sortedPair}`;
  }

  function getDealStateForPairAndOrder(sortedPair, orderId) {
    const keysToCheck = orderId
      ? [`cashCropDealState_${sortedPair}_${orderId}`, `cashCropDealState_${sortedPair}`]
      : [`cashCropDealState_${sortedPair}`];

    for (const k of keysToCheck) {
      const parsed = parseJson(localStorage.getItem(k), null);
      if (parsed && typeof parsed === 'object') return parsed;
    }
    return null;
  }

  function getUserBalanceKey() {
    const user = getDashCurrentUser();
    const id = String(user.phone || user.id || user.name || user.username || 'default').trim().toLowerCase();
    return `userBalance_${id}`;
  }

  function getPendingPayoutsKey() {
    const user = getDashCurrentUser();
    const id = String(user.phone || user.id || user.name || user.username || 'default').trim().toLowerCase();
    return `cashCropPendingPayouts_${id}`;
  }

  function getSentPayoutOrdersKey() {
    const user = getDashCurrentUser();
    const id = String(user.phone || user.id || user.name || user.username || 'default').trim().toLowerCase();
    return `cashCropSentPayoutOrders_${id}`;
  }

  function getSentPayoutOrderIds() {
    const parsed = parseJson(localStorage.getItem(getSentPayoutOrdersKey()), []);
    return new Set(Array.isArray(parsed) ? parsed.map((v) => String(v).trim()).filter(Boolean) : []);
  }

  function markPayoutOrderSent(orderId) {
    const cleanId = String(orderId || '').trim();
    if (!cleanId) return;
    const set = getSentPayoutOrderIds();
    set.add(cleanId);
    localStorage.setItem(getSentPayoutOrdersKey(), JSON.stringify(Array.from(set).slice(-300)));
  }

  function getHistoryKey() {
    const user = getDashCurrentUser();
    const id = String(user.phone || user.id || user.name || user.username || 'default').trim().toLowerCase();
    return `cashCropTradeHistory_${id}`;
  }

  function getPendingPayouts() {
    const parsed = parseJson(localStorage.getItem(getPendingPayoutsKey()), []);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((p) => String(p?.status || '').toLowerCase() === 'received_pending_payout');
  }

  function savePendingPayouts(list) {
    const filtered = Array.isArray(list)
      ? list.filter((p) => String(p?.status || '').toLowerCase() === 'received_pending_payout')
      : [];
    localStorage.setItem(getPendingPayoutsKey(), JSON.stringify(filtered));
  }

  function upsertPendingPayout(entry) {
    const orderId = String(entry.orderId || '').trim();
    const sentIds = getSentPayoutOrderIds();
    if (orderId && sentIds.has(orderId) && entry.status !== 'pending_reopen') return;

    const incomingStatus = String(entry.status || '').toLowerCase();
    if (incomingStatus !== 'received_pending_payout') return;

    const rawList = parseJson(localStorage.getItem(getPendingPayoutsKey()), []);
    const payouts = Array.isArray(rawList) ? rawList : [];
    const existingIdx = orderId
      ? payouts.findIndex((p) => String(p.orderId || '').trim() === orderId)
      : -1;
    const existing = existingIdx >= 0 ? payouts[existingIdx] : null;

    const receivedAt = Number(entry.receivedAt) || Number(existing?.receivedAt) || Date.now();
    const deadlineAt =
      parseDeadlineMs(entry) ||
      parseDeadlineMs(existing) ||
      (receivedAt + PAYOUT_WINDOW_MS);

    const qty = getOrderQty(entry, existing) || Number(existing?.quantity) || 1;
    const unitPrice = parseUnitPrice(entry.unitPrice ?? entry.price ?? existing?.unitPrice);
    const computedAmount = computePayoutAmount(entry, null, existing);

    const normalized = {
      id: entry.id || existing?.id || `payout_${orderId || Date.now()}`,
      orderId,
      farmerName: entry.farmerName || existing?.farmerName || getCurrentDict().hirnaFarmerRole,
      crop: entry.crop || existing?.crop || getCurrentDict().defaultCrop,
      quantity: qty,
      unitPrice,
      amount: Math.max(0, computedAmount),
      status: 'received_pending_payout',
      receivedAt,
      deadlineAt,
      deadline: entry.deadline || existing?.deadline || new Date(deadlineAt).toISOString()
    };

    if (existingIdx >= 0) {
      payouts[existingIdx] = { ...existing, ...normalized };
    } else {
      payouts.unshift(normalized);
    }
    savePendingPayouts(payouts);
    renderPendingMoneyCard();
  }

  async function syncPendingPayoutsFromServer() {
    const dashUser = getDashCurrentUser();
    const me = getDealerIdentity();
    const userId = dashUser.id || dashUser._id || localStorage.getItem('userId') || '';
    const sentIds = getSentPayoutOrderIds();

    try {
      const params = new URLSearchParams();
      if (userId) params.set('userId', userId);
      if (me) params.set('dealer', me);
      const res = await fetch(`${API_BASE}/api/payouts/pending?${params.toString()}`, { cache: 'no-store' });
      if (res.ok) {
        const data = await res.json();
        const serverList = Array.isArray(data) ? data : (data.payouts || []);
        serverList.forEach((p) => {
          const orderId = String(p.orderId || p.order_id || '').trim();
          const payoutId = String(p.id || p._id || '').trim();
          const serverStatus = String(p.status || '').toLowerCase();
          if (serverStatus === 'sent' || serverStatus === 'completed' || serverStatus === 'paid') return;
          if (serverStatus !== 'received' && serverStatus !== 'delivered' && serverStatus !== 'received_pending_payout') return;
          if ((orderId && sentIds.has(orderId)) || (payoutId && sentIds.has(payoutId))) return;

          const farmerName = String(p.farmerName || p.farmer || p.to || getCurrentDict().hirnaFarmerRole).trim();
          const dealState = getDealStateForPairAndOrder(getSortedPair(me, farmerName), orderId);
          const existing = getPendingPayouts().find(
            (row) => String(row.orderId || '').trim() === orderId
          );

          const qty = getOrderQty(p, dealState) || Number(existing?.quantity) || 1;
          const unitPrice = parseUnitPrice(p.unitPrice ?? p.price ?? dealState?.unitPrice ?? existing?.unitPrice);
          const amount = computePayoutAmount(p, dealState, existing);

          upsertPendingPayout({
            id: payoutId || existing?.id || `payout_${orderId || Date.now()}`,
            orderId,
            farmerName,
            crop: p.crop || p.item || existing?.crop || getCurrentDict().defaultCrop,
            quantity: qty,
            unitPrice,
            amount,
            status: 'received_pending_payout',
            receivedAt: p.receivedAt || dealState?.receivedAt || existing?.receivedAt || 0,
            deadlineAt: p.deadlineAt || dealState?.payoutDeadlineAt || existing?.deadlineAt || 0,
            deadline: p.deadline
          });
        });
      }
    } catch (_) {}

    try {
      const res = await fetch(`${API_BASE}/api/orders`, { cache: 'no-store' });
      if (!res.ok) return;
      const data = await res.json();
      const orders = Array.isArray(data) ? data : (data.orders || []);
      const meLower = me.toLowerCase();

      orders.forEach((o) => {
        const status = String(o.status || '').toLowerCase();
        const dealerMatch =
          String(o.dealerName || o.acceptedBy || o.dealer || '').trim().toLowerCase() === meLower;
        if (!dealerMatch) return;
        if (status !== 'received' && status !== 'delivered') return;

        const orderId = String(o.id || o._id || '').trim();
        if (orderId && sentIds.has(orderId)) return;

        const farmerName = String(o.farmerName || o.farmer || getCurrentDict().hirnaFarmerRole).trim();
        const dealState = getDealStateForPairAndOrder(getSortedPair(me, farmerName), orderId);
        const existing = getPendingPayouts().find(
          (p) => String(p.orderId || '').trim() === orderId
        );
        if (existing && existing.status === 'sent') return;

        const qty = getOrderQty(o, dealState) || Number(existing?.quantity) || 1;
        const unitPrice = parseUnitPrice(o.price ?? o.unitPrice ?? dealState?.unitPrice ?? existing?.unitPrice);
        const amount = computePayoutAmount(o, dealState, existing);

        upsertPendingPayout({
          id: existing?.id || `payout_${orderId || Date.now()}`,
          orderId,
          farmerName,
          crop: o.item || o.crop || getCurrentDict().defaultCrop,
          quantity: qty,
          unitPrice,
          amount,
          status: 'received_pending_payout',
          receivedAt: o.receivedAt || dealState?.receivedAt || existing?.receivedAt || 0,
          deadlineAt: o.deadlineAt || dealState?.payoutDeadlineAt || existing?.deadlineAt || 0,
          deadline: o.deadline
        });
      });
    } catch (_) {}
  }

  function getHistoryItems() {
    const parsed = parseJson(localStorage.getItem(getHistoryKey()), []);
    return Array.isArray(parsed) ? parsed : [];
  }

  function addHistoryItem(entry) {
    const list = getHistoryItems();
    const now = new Date();
    const dateISO = entry.dateISO || now.toISOString().slice(0, 10);
    const timestamp = entry.timestamp || now.toLocaleString();
    list.unshift({ ...entry, dateISO, timestamp });
    localStorage.setItem(getHistoryKey(), JSON.stringify(list.slice(0, 200)));
  }

  function updatePendingCountdownLabels() {
    const dict = getCurrentDict();
    const payouts = getPendingPayouts();
    payouts.forEach((item) => {
      const el = document.querySelector(`[data-countdown-for="${item.id}"]`);
      if (!el) return;
      el.textContent = getPayoutTimingInfo(item, dict);
    });
  }

  function renderPendingMoneyCard() {
    const dict = getCurrentDict();
    const totalEl = document.getElementById('pending-money-total');
    const listEl = document.getElementById('pending-payouts-list');
    if (!totalEl || !listEl) return;

    const payouts = getPendingPayouts().map((item) => ({
      ...item,
      amount: resolvePayoutRowAmount(item)
    }));
    const total = payouts.reduce((sum, item) => sum + (Number(item.amount) || 0), 0);
    totalEl.textContent = `${total.toLocaleString('en-US')} ETB`;

    if (!payouts.length) {
      listEl.innerHTML = `<p style="margin: 0; color: #9aa7b8;">${dict.noPendingMoney}</p>`;
      return;
    }

    listEl.innerHTML = '';
    payouts.forEach((item) => {
      const row = document.createElement('div');
      row.className = 'pending-payout-item';

      const info = document.createElement('div');
      const amt = Number(item.amount) || 0;
      const timingText = getPayoutTimingInfo(item, dict);

      info.innerHTML = `
        <div><strong>${item.farmerName || dict.hirnaFarmerRole}</strong> — <span class="pending-payout-amount">${amt.toLocaleString('en-US')} ETB</span></div>
        <div class="pending-payout-meta">${dict.payoutCrop} ${item.crop || dict.defaultCrop} • ${dict.payoutQty} ${item.quantity || 1} hq${timingText ? ` • <span data-countdown-for="${item.id}">${timingText}</span>` : ''}</div>
      `;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'send-money-btn';
      btn.textContent = dict.btnSendMoney;
      btn.addEventListener('click', () => sendPendingMoney(item.id));

      row.append(info, btn);
      listEl.appendChild(row);
    });
  }

  async function sendPendingMoney(payoutId) {
    const dict = getCurrentDict();
    const payouts = getPendingPayouts();
    const target = payouts.find((p) => p.id === payoutId);
    if (!target) return;

    const amount = resolvePayoutRowAmount(target);
    const farmerName = target.farmerName || dict.hirnaFarmerRole;
    const balance = getWalletBalanceETB();

    if (balance < amount) {
      alert(
        dict.insufficientPayoutBal
          .replace('{amt}', amount.toLocaleString('en-US'))
          .replace('{farmer}', farmerName)
      );
      return;
    }

    const me = getDealerIdentity();
    const dashUser = getDashCurrentUser();
    const userId = dashUser.id || dashUser._id || localStorage.getItem('userId') || '';

    try {
      await fetch(`${API_BASE}/api/payouts/send`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          payoutId: target.id,
          orderId: target.orderId || '',
          from: me,
          to: farmerName,
          amount,
          userId
        })
      });
    } catch (_) {}

    try {
      await fetch(`${API_BASE}/api/messages`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId,
          phone: dashUser.phone || '',
          from: me,
          to: farmerName,
          text: `Sent ${amount.toLocaleString('en-US')} ETB for ${target.crop || dict.defaultCrop} (${target.quantity || 1} hq).`,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        })
      });
    } catch (_) {}

    updateWalletBalanceETB(Math.max(0, balance - amount));
    markPayoutOrderSent(target.orderId || target.id);
    savePendingPayouts(payouts.filter((p) => p.id !== payoutId));

    addHistoryItem({
      type: 'payout_sent',
      title: `${dict.btnSendMoney} → ${farmerName}`,
      detail: `${target.crop || dict.defaultCrop} (${target.quantity || 1} hq)`,
      amount: -amount
    });

    renderPendingMoneyCard();
    renderHistoryView();
    alert(dict.payoutSentToast.replace('{amt}', amount.toLocaleString('en-US')).replace('{farmer}', farmerName));
  }

  function renderHistoryView() {
    const dict = getCurrentDict();
    const container = document.getElementById('history-container');
    const dateInput = document.getElementById('history-date-filter');
    if (!container) return;

    const selectedDate = dateInput ? String(dateInput.value || '').trim() : '';
    const items = getHistoryItems().filter((item) => !selectedDate || item.dateISO === selectedDate);

    if (!items.length) {
      container.innerHTML = `<p style="color:#9aa7b8;">${dict.noHistory}</p>`;
      return;
    }

    container.innerHTML = '';
    items.forEach((item) => {
      const row = document.createElement('div');
      row.className = 'history-item';

      const amt = Number(item.amount) || 0;
      const sign = amt >= 0 ? '+' : '-';
      const color = amt >= 0 ? '#e6f4f6' : '#38ef7d';

      row.innerHTML = `
        <div>
          <div><strong>${item.title || 'Trade'}</strong></div>
          <div class="pending-payout-meta">${item.detail || ''} • ${item.timestamp || ''}</div>
        </div>
        <div class="history-amt" style="color:${color};">${sign}${Math.abs(amt).toLocaleString('en-US')} ETB</div>
      `;
      container.appendChild(row);
    });
  }

  function clearHistoryDateFilter() {
    const dateInput = document.getElementById('history-date-filter');
    if (dateInput) dateInput.value = '';
    renderHistoryView();
  }
  window.renderHistoryView = renderHistoryView;
  window.clearHistoryDateFilter = clearHistoryDateFilter;

  function showSection(section, el) {
    const target = section === 'partners' ? 'partners' : (section === 'history' ? 'history' : 'dashboard');
    const dash = document.getElementById('dashboard-section');
    const partners = document.getElementById('partners-section');
    const history = document.getElementById('history-section');

    if (dash) dash.style.display = target === 'dashboard' ? 'block' : 'none';
    if (partners) partners.style.display = target === 'partners' ? 'block' : 'none';
    if (history) history.style.display = target === 'history' ? 'block' : 'none';

    document.querySelectorAll('.app-sidebar .nav-item, .bottom-nav .nav-item, .sub-navbar .tab-btn').forEach((n) => {
      n.classList.remove('active');
    });
    if (el) el.classList.add('active');

    document.querySelectorAll('.app-sidebar .nav-item, .bottom-nav .nav-item').forEach((item) => {
      if (!item.classList.contains('sidebar-footer') && item.textContent.trim().toLowerCase().startsWith(target)) {
        item.classList.add('active');
      }
    });
    document.querySelectorAll('.sub-navbar .tab-btn').forEach((btn) => {
      const key = btn.getAttribute('data-i18n');
      if (
        (target === 'partners' && key === 'tabPartners') ||
        (target === 'history' && key === 'tabHistory') ||
        (target === 'dashboard' && key === 'tabDashboard')
      ) {
        btn.classList.add('active');
      }
    });
  }
  window.showSection = showSection;

  function getCurrentLang() {
    return localStorage.getItem('cashCropLang') || 'en';
  }

  function getCurrentDict() {
    return translations[getCurrentLang()] || translations.en;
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

    renderPendingMoneyCard();
    renderHistoryView();
    if (hirnaFarmersCache.length > 0) renderHirnaFarmers(hirnaFarmersCache);
    if (hirnaOrdersCache.length > 0) renderHirnaOrders(hirnaOrdersCache);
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

    if (localStorage.getItem(userKey) !== String(safeBalance)) {
      localStorage.setItem(userKey, String(safeBalance));
      localStorage.setItem('walletBalance', String(safeBalance));
      localStorage.setItem('userBalance', String(safeBalance));
    }

    const user = getDashCurrentUser();
    if (user && typeof user === 'object' && user.walletBalance !== safeBalance) {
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
  window.dismissAdminAnnouncement = dismissAdminAnnouncement;

  function wireBannerDismiss() {
    const dismissBtn = document.getElementById('dismissAnnouncementBtn');
    if (!dismissBtn) return;

    dismissBtn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      dismissAdminAnnouncement();
    });
  }

  async function checkAdminAnnouncements() {
    const banner = document.getElementById('adminAnnouncementBanner');
    const textEl = document.getElementById('announcementText');
    if (!banner || !textEl) return;

    try {
      const res = await fetch(`${API_BASE}/api/admin/broadcasts/latest`, {
        cache: 'no-store'
      });
      if (!res.ok) {
        currentAnnouncementText = '';
        banner.style.display = 'none';
        return;
      }
      const data = await res.json();
      const latestMsg = String(data?.message || '').trim();

      let dismissedMsg = '';
      try {
        dismissedMsg = String(sessionStorage.getItem(DISMISSED_ANNOUNCEMENT_KEY) || '').trim();
      } catch (_) {}

      if (data && data.active && latestMsg && latestMsg !== dismissedMsg) {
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

  function openDefaultDashboardView() {
    const dashSec =
      document.getElementById('dashboard-section') ||
      document.querySelector('main section');
    if (dashSec) {
      dashSec.style.display = 'block';
    }
    applyPendingCollapsedState();
    renderPendingMoneyCard();
    syncPendingPayoutsFromServer();
    loadHirnaFarmers();
    loadHirnaOrders();
  }

  function openPartnerFromList(partnerName, orderId = '', partnerPhone = '') {
    const me = getDealerIdentity();
    const pointerKey = getPairOrderPointerKey(me, partnerName);
    const savedOrderId = String(orderId || localStorage.getItem(pointerKey) || '').trim();

    localStorage.setItem('chatPartner', partnerName);
    const cleanedPhone = String(partnerPhone || '').replace(/[^\d+]/g, '');
    if (cleanedPhone) {
      localStorage.setItem('chatPartnerPhone', cleanedPhone);
      localStorage.setItem(`chatPartnerPhone_${partnerName.trim().toLowerCase()}`, cleanedPhone);
    } else {
      localStorage.removeItem('chatPartnerPhone');
    }

    if (savedOrderId) {
      const savedDeal = getDealStateForPairAndOrder(getSortedPair(me, partnerName), savedOrderId);
      localStorage.setItem('chatOrderId', savedOrderId);
      localStorage.setItem(pointerKey, savedOrderId);
      if (savedDeal && savedDeal.accepted && savedDeal.orderSummary) {
        localStorage.setItem('chatOrder', savedDeal.orderSummary);
      } else {
        localStorage.setItem('chatOrder', `Order ${savedOrderId}`);
      }
    } else {
      localStorage.setItem('chatOrder', 'Partner Chat');
      localStorage.removeItem('chatOrderId');
    }

    const params = new URLSearchParams({ partner: partnerName });
    if (cleanedPhone) params.set('phone', cleanedPhone);
    if (savedOrderId) params.set('orderId', savedOrderId);
    window.location.href = `../chat.html?${params.toString()}`;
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

  function formatPartnerPreview(text, type) {
    const raw = String(text || '');
    const isCall = type === 'call_log' || /^voice call ended|^missed call|^declined|^call ended/i.test(raw);
    return isCall ? `📞 ${raw}` : raw;
  }

  function renderHirnaFarmers(farmers) {
    const dict = getCurrentDict();
    const container = document.getElementById('farmers-container');
    if (!container) return;

    if (farmers.length === 0) {
      container.innerHTML = `<p>${dict.noFarmers}</p>`;
      return;
    }

    container.innerHTML = '';
    farmers.forEach((farmer) => {
      const farmerDisplayName = String(farmer.name || farmer.username || 'Farmer');
      const farmerPhone = String(farmer.phone || '');
      const details = document.createElement('details');
      details.className = 'dealer-card';

      const summary = document.createElement('summary');
      summary.textContent = farmerDisplayName;

      const body = document.createElement('div');
      body.className = 'dealer-details';

      const info = document.createElement('p');
      info.innerHTML = `<strong>${dict.labelPhone}</strong> ${farmerPhone || 'N/A'} • <strong>${dict.labelArea}</strong> ${farmer.area || 'hirna'}`;

      const roleP = document.createElement('p');
      roleP.innerHTML = `<strong>${dict.labelRole}</strong> ${dict.hirnaFarmerRole}`;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'sell-to';
      btn.textContent = dict.btnContactFarmer;
      btn.addEventListener('click', () => openPartnerFromList(farmerDisplayName, '', farmerPhone));

      body.append(info, roleP, btn);
      details.append(summary, body);
      container.appendChild(details);
    });
  }

  async function loadHirnaFarmers() {
    const dict = getCurrentDict();
    const container = document.getElementById('farmers-container');
    if (!container) return;

    try {
      const res = await fetch(`${API_BASE}/api/users`, { cache: 'no-store' });
      const data = await res.json();
      const users = Array.isArray(data) ? data : (data.users || []);

      hirnaFarmersCache = users.filter((u) => {
        const role = String(u.role || '').toLowerCase();
        const area = String(u.area || '').toLowerCase();
        return role === 'farmer' && area === 'hirna';
      });

      renderHirnaFarmers(hirnaFarmersCache);
    } catch (err) {
      console.error('Error loading farmers:', err);
      container.innerHTML = `<p>${dict.errLoadFarmers}</p>`;
    }
  }

  function renderHirnaOrders(hirnaOrders) {
    const dict = getCurrentDict();
    const ordersContainer = document.getElementById('orders-container');
    if (!ordersContainer) return;

    if (hirnaOrders.length === 0) {
      ordersContainer.innerHTML = `<p>${dict.noOrders}</p>`;
      return;
    }

    ordersContainer.innerHTML = '';
    hirnaOrders.forEach((order) => {
      const farmerName = String(order.farmerName || order.farmer || dict.hirnaFarmerRole);
      const cropName = String(order.item || order.crop || dict.defaultCrop);
      const qtyNum = getOrderQty(order);
      const qtyDisplay = qtyNum > 0 ? qtyNum : (order.quantity ?? order.stock ?? 'N/A');
      const unitPrice = parseUnitPrice(order.price ?? order.unitPrice);
      const priceText = order.price ? ` • ${order.price}` : '';

      const card = document.createElement('div');
      card.className = 'dealer-card';

      const title = document.createElement('h3');
      title.textContent = farmerName;

      const cropP = document.createElement('p');
      cropP.innerHTML = `<strong>${dict.labelCrop}</strong> ${cropName}`;

      const qtyP = document.createElement('p');
      qtyP.innerHTML = `<strong>${dict.labelStock}</strong> ${qtyDisplay}`;

      card.append(title, cropP, qtyP);

      if (order.price) {
        const priceP = document.createElement('p');
        priceP.innerHTML = `<strong>${dict.labelPrice}</strong> ${order.price}`;
        card.appendChild(priceP);
      }

      const qtyInput = document.createElement('input');
      qtyInput.type = 'number';
      qtyInput.value = qtyNum > 0 ? qtyNum : 1;
      qtyInput.min = 1;
      if (qtyNum > 0) qtyInput.max = qtyNum;
      qtyInput.placeholder = 'Qty to accept';
      qtyInput.style.cssText = 'width: 100%; margin-bottom: 10px; padding: 8px; border-radius: 6px; border: 1px solid #444; background: #222; color: #fff;';
      card.appendChild(qtyInput);

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'sell-to';
      btn.textContent = dict.btnAccept;
      btn.addEventListener('click', () => {
        const chosenQty = Number(qtyInput.value);
        if (qtyNum > 0 && (!chosenQty || chosenQty <= 0 || chosenQty > qtyNum)) {
          alert(`Enter a valid quantity between 1 and ${qtyNum}.`);
          return;
        }
        const finalQty = chosenQty > 0 ? chosenQty : qtyNum;
        const chosenLabel = `Order: ${cropName} (${finalQty} hq${priceText})`;
        acceptHirnaOrder(order.id || order._id || '', farmerName, chosenLabel, finalQty, cropName, unitPrice);
      });
      card.appendChild(btn);

      ordersContainer.appendChild(card);
    });
  }

  async function loadHirnaOrders() {
    const dict = getCurrentDict();
    const ordersContainer = document.getElementById('orders-container');
    if (!ordersContainer) return;

    try {
      const res = await fetch(`${API_BASE}/api/orders`, { cache: 'no-store' });
      const data = await res.json();
      const allOrders = Array.isArray(data) ? data : (data.orders || []);

      hirnaOrdersCache = allOrders.filter((o) => {
        const area = String(o.area || '').trim().toLowerCase();
        const paid = Boolean(o.feePaid);
        const isAvailable = !o.status || String(o.status).toLowerCase() === 'available';
        return area === 'hirna' && paid && isAvailable;
      });

      renderHirnaOrders(hirnaOrdersCache);
    } catch (err) {
      console.error('Error loading orders:', err);
      ordersContainer.innerHTML = `<p>${dict.errLoadOrders}</p>`;
    }
  }

  async function acceptHirnaOrder(orderId, partnerName, orderSummary, quantity = 0, cropName = 'Hirna Khat', unitPrice = 0) {
    const dict = getCurrentDict();
    await syncWalletBadge();

    const qty = Number(quantity) || 0;
    const price = parseUnitPrice(unitPrice);
    const fee = qty * FEE_PER_HQ;
    const currentBalance = getWalletBalanceETB();

    if (qty > 0 && currentBalance < fee) {
      alert(
        dict.insufficientBalance
          .replace(/{fee}/g, fee.toLocaleString('en-US'))
          .replace(/{perHq}/g, FEE_PER_HQ)
          .replace(/{qty}/g, qty)
          .replace(/{bal}/g, currentBalance.toLocaleString('en-US'))
      );
      return;
    }

    if (fee > 0) {
      const confirmed = confirm(
        dict.confirmAccept
          .replace(/{fee}/g, fee.toLocaleString('en-US'))
          .replace(/{perHq}/g, FEE_PER_HQ)
          .replace(/{qty}/g, qty)
          .replace(/{bal}/g, currentBalance.toLocaleString('en-US'))
      );
      if (!confirmed) return;
    }

    const dashUser = getDashCurrentUser();
    const me = getDealerIdentity();
    const userId = dashUser.id || dashUser._id || localStorage.getItem('userId') || '';

    let nextBalance = Math.max(0, currentBalance - fee);

    if (orderId) {
      try {
        const acceptRes = await fetch(`${API_BASE}/api/orders/${encodeURIComponent(orderId)}/accept`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            fee,
            feePerHq: FEE_PER_HQ,
            quantity: qty,
            unitPrice: price,
            amount: qty * price,
            userId,
            phone: dashUser.phone || '',
            name: me,
            status: 'accepted'
          })
        });

        const acceptData = await acceptRes.json().catch(() => ({}));
        if (!acceptRes.ok && acceptRes.status !== 404) {
          alert(acceptData.error || acceptData.message || dict.acceptFailed);
          return;
        }

        const serverBal = Number(acceptData?.user?.walletBalance ?? acceptData?.walletBalance);
        if (!Number.isNaN(serverBal)) {
          nextBalance = serverBal;
        }
      } catch (err) {
        console.error('Order accept request failed:', err);
      }
    }

    updateWalletBalanceETB(nextBalance);

    const activeOrderId = String(orderId || `order_${Date.now()}`).trim();
    const pointerKey = getPairOrderPointerKey(me, partnerName);
    localStorage.setItem(pointerKey, activeOrderId);

    localStorage.setItem('chatPartner', partnerName);
    localStorage.setItem('chatOrder', orderSummary || 'Accepted Order');
    localStorage.setItem('chatOrderId', activeOrderId);

    const acceptedAt = Date.now();
    const dealStateKey = buildPairDealKey(me, partnerName, activeOrderId);
    const dealState = {
      accepted: true,
      status: 'awaiting_delivery',
      orderId: activeOrderId,
      partner: partnerName,
      orderSummary: orderSummary || 'Accepted Order',
      quantity: qty || 1,
      unitPrice: price,
      amount: (qty || 1) * price,
      acceptedAt,
      deliveryDeadlineAt: acceptedAt + DELIVERY_WINDOW_MS,
      deadline: acceptedAt + DELIVERY_WINDOW_MS
    };
    localStorage.setItem(dealStateKey, JSON.stringify(dealState));
    localStorage.setItem(buildPairDealKey(me, partnerName), JSON.stringify(dealState));

    addHistoryItem({
      type: 'order_accepted',
      title: orderSummary || 'Accepted Order',
      detail: `${partnerName} • Fee`,
      amount: -fee
    });

    try {
      await fetch(`${API_BASE}/api/deal`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId,
          phone: dashUser.phone || '',
          from: me,
          to: partnerName,
          orderId: activeOrderId,
          state: dealState
        })
      });
    } catch (err) {
      console.error('Failed to sync deal state:', err);
    }

    try {
      await fetch(`${API_BASE}/api/messages`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId,
          phone: dashUser.phone || '',
          from: me,
          to: partnerName,
          text: `Accepted order: ${orderSummary || 'Cash Crop Order'} (Fee: ${fee} ETB)`,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        })
      });
    } catch (err) {
      console.error('Could not log order acceptance message:', err);
    }

    window.location.href = `../chat.html?partner=${encodeURIComponent(partnerName)}&orderId=${encodeURIComponent(activeOrderId)}`;
  }

  async function loadPartnersList() {
    const dict = getCurrentDict();
    const listEl = document.getElementById('partners-list-view');
    const countEl = document.getElementById('partners-count-badge');
    if (!listEl) return;

    const me = getDealerIdentity();
    if (!me) {
      listEl.innerHTML = `<p style="padding: 24px; text-align: center; color: #888; margin: 0;">${dict.noPartnersInitial}</p>`;
      if (countEl) countEl.textContent = `0 ${dict.activeSuffix}`;
      return;
    }

    try {
      const res = await fetch(`${API_BASE}/api/messages?user=${encodeURIComponent(me)}`, {
        cache: 'no-store'
      });
      if (!res.ok) return;
      const data = await res.json();
      const msgs = Array.isArray(data) ? data : (data.messages || []);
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
        const sortedPair = getSortedPair(me, otherName);
        const activeOrderId = String(localStorage.getItem(getPairOrderPointerKey(me, otherName)) || '').trim();
        const dealState = getDealStateForPairAndOrder(sortedPair, activeOrderId);

        const initials = otherName
          .split(/\s+/)
          .filter(Boolean)
          .slice(0, 2)
          .map((part) => part[0].toUpperCase())
          .join('');

        const rawTime = m.time || m.created_at || m.createdAt || '';
        const formattedTime = rawTime && String(rawTime).includes(':')
          ? (String(rawTime).length >= 16 ? String(rawTime).slice(11, 16) : String(rawTime))
          : String(rawTime);

        partnersMap.set(otherKey, {
          name: otherName,
          initials: initials || 'P',
          lastText: formatPartnerPreview(m.text ?? m.message ?? '', m.type),
          lastTime: formattedTime,
          lastTs: parseTimestampMs(rawTime),
          orderId: activeOrderId,
          hasActiveDeal: Boolean(dealState && dealState.accepted && Number(dealState.deadline) > Date.now())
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
      if (typeof showSection === 'function') showSection('partners', btn || null);
      if (typeof loadPartnersList === 'function') loadPartnersList();
    } else if (hash === 'history') {
      const btn = document.querySelector('[onclick*="history"], [data-section="history"]');
      if (typeof showSection === 'function') showSection('history', btn || null);
      renderHistoryView();
    } else if (hash === 'dashboard') {
      const btn = document.querySelector('[onclick*="dashboard"], [data-section="dashboard"]');
      if (typeof showSection === 'function') showSection('dashboard', btn || null);
      if (typeof openDefaultDashboardView === 'function') openDefaultDashboardView();
    }
  }

  window.addEventListener('hashchange', applyHashSection);

  function renderNavbarAvatar() {
    const avatarEl = document.getElementById('userAvatar');
    if (!avatarEl) return;

    const user = getDashCurrentUser();
    const name = user?.name || user?.username || localStorage.getItem('username') || 'User';
    const savedAvatar = localStorage.getItem('profileAvatar') || user?.profilePic || '';

    if (savedAvatar) {
      avatarEl.innerHTML = `<img src="${savedAvatar}" alt="${name}">`;
    } else {
      const parts = name.trim().split(/\s+/).filter(Boolean);
      let initials = '';
      if (parts.length >= 2) {
        initials = parts[0][0] + parts[1][0];
      } else if (parts.length === 1 && parts[0].length > 0) {
        initials = parts[0].substring(0, 2);
      }
      avatarEl.textContent = (initials || 'U').toUpperCase();
    }
  }

  function refreshAllDashboardState() {
    const langSelect = document.getElementById('languageSelect');
    const savedLang = getCurrentLang();
    if (langSelect) {
      langSelect.value = savedLang;
      applyLanguage(savedLang);
      if (!langSelect.dataset.wired) {
        langSelect.dataset.wired = 'true';
        langSelect.addEventListener('change', (e) => {
          applyLanguage(e.target.value);
          loadHirnaFarmers();
          loadHirnaOrders();
          loadPartnersList();
        });
      }
    }

    renderNavbarAvatar();
    syncWalletBadge();
    checkAdminAnnouncements();
    openDefaultDashboardView();
    renderHistoryView();
    loadPartnersList();
    applyHashSection();
  }

  document.addEventListener('DOMContentLoaded', () => {
    wireBannerDismiss();
    refreshAllDashboardState();
    if (!announcementPollId) {
      announcementPollId = setInterval(() => {
        checkAdminAnnouncements();
        syncPendingPayoutsFromServer();
      }, 15000);
    }
    if (!pendingCountdownIntervalId) {
      pendingCountdownIntervalId = setInterval(() => {
        if (!document.hidden) updatePendingCountdownLabels();
      }, 1000);
    }
  });

  window.addEventListener('pageshow', () => {
    renderNavbarAvatar();
    syncWalletBadge();
    checkAdminAnnouncements();
    applyPendingCollapsedState();
    renderPendingMoneyCard();
    syncPendingPayoutsFromServer();
    renderHistoryView();
    loadPartnersList();
    applyHashSection();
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
    if (e.key === getPendingPayoutsKey()) {
      renderPendingMoneyCard();
    }
    if (e.key === getHistoryKey()) {
      renderHistoryView();
    }
    if (e.key === PENDING_COLLAPSED_KEY) {
      applyPendingCollapsedState();
    }
  });
})();