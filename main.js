const TWELVE_HOURS_MS = 12 * 60 * 60 * 1000;
const TWENTY_FOUR_HOURS_MS = 24 * 60 * 60 * 1000;

function safeParseJson(raw, fallback = null) {
  try {
    return raw ? JSON.parse(raw) : fallback;
  } catch (_) {
    return fallback;
  }
}

function parseTimestamp(value) {
  if (typeof value === 'number') return Number.isFinite(value) ? value : 0;
  if (typeof value === 'string' && value.trim()) {
    const asNum = Number(value);
    if (Number.isFinite(asNum)) return asNum;
    const parsed = Date.parse(value);
    return Number.isNaN(parsed) ? 0 : parsed;
  }
  return 0;
}

function getRootPrefix() {
  const path = window.location.pathname.toLowerCase();
  return path.includes('/hirna/') || path.includes('/masala/') ? '../' : '';
}

function showSection(sectionName, clickedBtn) {
  const sections = document.querySelectorAll('main section');
  const buttons = document.querySelectorAll('.tab-btn');

  sections.forEach((sec) => {
    sec.style.display = 'none';
  });

  buttons.forEach((btn) => {
    btn.classList.remove('active');
  });

  const targetId = sectionName === 'profile' ? 'partners-section' : `${sectionName}-section`;
  const targetSec = document.getElementById(targetId) || document.getElementById(sectionName);
  if (targetSec) {
    targetSec.style.display = 'block';
  }

  if (clickedBtn) {
    clickedBtn.classList.add('active');
  }
}

function switchDashTab(viewId, clickedBtn) {
  document.querySelectorAll('.dash-sub-view').forEach((view) => {
    view.style.display = 'none';
  });

  document.querySelectorAll('.sub-tab').forEach((btn) => {
    btn.classList.remove('active');
  });

  const targetView = document.getElementById(viewId);
  if (targetView) {
    targetView.style.display = 'block';
  }

  if (clickedBtn) {
    clickedBtn.classList.add('active');
  }
}

const roleSelect = document.getElementById('role');
const areaGroup = document.getElementById('areaGroup');
const areaSelect = document.getElementById('area');
const signupForm = document.getElementById('form');

if (roleSelect && areaGroup && areaSelect) {
  roleSelect.addEventListener('change', function () {
    if (this.value === 'farmer') {
      areaGroup.style.display = 'block';
      areaSelect.required = true;
    } else {
      areaGroup.style.display = 'none';
      areaSelect.required = false;
      areaSelect.value = '';
    }
  });
}

if (signupForm) {
  signupForm.addEventListener('submit', function (e) {
    e.preventDefault();
    const role = String(roleSelect?.value || '').toLowerCase().trim();
    const area = String(areaSelect?.value || '').toLowerCase().trim();
    const isMasala = area === 'masala' || area === 'mesala' || area === 'maslala';

    if (role === 'farmer') {
      if (area === 'hirna') {
        window.location.href = 'hirna/hf.html';
      } else if (isMasala) {
        window.location.href = 'masala/mf.html';
      } else {
        window.location.href = 'farmer.html';
      }
    } else if (role === 'dalala' || role === 'dealer') {
      if (area === 'hirna') {
        window.location.href = 'hirna/hd.html';
      } else {
        window.location.href = 'masala/md.html';
      }
    }
  });
}

function isWalletFrozen() {
  return localStorage.getItem('walletFrozen') === 'true';
}

function setWalletFrozen(frozen) {
  localStorage.setItem('walletFrozen', frozen ? 'true' : 'false');
  renderWalletBadge();
}

function getWalletBalance() {
  const saved = Number(localStorage.getItem('userBalance'));
  return Number.isFinite(saved) && saved >= 0 ? saved : 0;
}

function setWalletBalance(amount) {
  const cleanAmount = Math.max(0, Number(amount) || 0);
  localStorage.setItem('userBalance', String(cleanAmount));
  renderWalletBadge();
  return cleanAmount;
}

function addWalletFunds(amount) {
  return setWalletBalance(getWalletBalance() + (Number(amount) || 0));
}

function renderWalletBadge() {
  if (typeof checkPaymentFreeze === 'function') {
    checkPaymentFreeze();
  }
  const badge = document.getElementById('walletBadge');
  if (!badge) return;

  const formatted = getWalletBalance().toLocaleString('en-US');
  const frozen = isWalletFrozen();

  if (frozen) {
    badge.textContent = `${formatted} ETB (FROZEN)`;
    badge.style.borderColor = '#ff5252';
    badge.style.color = '#ff5252';
  } else {
    badge.textContent = `${formatted} ETB`;
    badge.style.borderColor = '#00ffff';
    badge.style.color = '#00ffff';
  }
}

function startChat(partnerName, topicDetails = 'Partner Chat', area = 'masala', role = 'farmer') {
  localStorage.setItem('chatPartner', partnerName);
  localStorage.setItem('chatOrder', topicDetails);
  localStorage.setItem('userArea', area);
  localStorage.setItem('userRole', role);
  window.location.href = `${getRootPrefix()}chat.html`;
}

function processOrder(quantity, partnerName, orderDetails, area = 'masala', role = 'farmer') {
  const pricePerUnit = 2; // 2 ETB per HQ fee
  const totalCost = quantity * pricePerUnit;
  const currentBalance = getWalletBalance();

  if (currentBalance < totalCost) {
    alert(
      `Insufficient balance! You need ${totalCost} ETB, but your balance is ${currentBalance} ETB. Please top up your wallet.`
    );
    return;
  }

  const confirmed = confirm(
    `Order Details: ${quantity} HQ\n` +
      `Fee: ${totalCost} ETB (${pricePerUnit} ETB/HQ)\n\n` +
      `Confirm and deduct ${totalCost} ETB from your balance to send this request?`
  );

  if (confirmed) {
    setWalletBalance(currentBalance - totalCost);
    localStorage.setItem('orderPartner', partnerName);
    localStorage.setItem('activeOrderDetails', orderDetails);
    localStorage.setItem('userArea', area);
    localStorage.setItem('userRole', role);
    window.location.href = `${getRootPrefix()}chat.html`;
  }
}

function startFarmerAcceptedDeal(quantity, partnerName, orderDetails, area = 'masala') {
  const now = Date.now();
  const deal = {
    partner: partnerName,
    details: orderDetails,
    quantity: Number(quantity) || 0,
    area,
    stage: 'delivering_12h', // "delivering_12h" -> "paying_24h" -> "completed"
    deliveryDeadline: now + TWELVE_HOURS_MS,
    paymentDeadline: null,
    khatReceived: false,
    moneyReceived: false
  };

  localStorage.setItem('activeDeal', JSON.stringify(deal));
  localStorage.setItem('orderPartner', partnerName);
  localStorage.setItem('activeOrderDetails', orderDetails);
  localStorage.setItem('userArea', area);
  localStorage.setItem('userRole', 'farmer');
  window.location.href = `${getRootPrefix()}chat.html`;
}

function getActiveDeal() {
  const parsed = safeParseJson(localStorage.getItem('activeDeal'), null);
  return parsed && typeof parsed === 'object' ? parsed : null;
}

function saveActiveDeal(deal) {
  localStorage.setItem('activeDeal', JSON.stringify(deal));
}

function markKhatReceived() {
  const deal = getActiveDeal();
  if (!deal || deal.stage !== 'delivering_12h') return;
  deal.khatReceived = true;
  deal.stage = 'paying_24h';
  deal.paymentDeadline = Date.now() + TWENTY_FOUR_HOURS_MS;
  saveActiveDeal(deal);
}

function markMoneyReceived() {
  const deal = getActiveDeal();
  if (!deal) return;
  deal.moneyReceived = true;
  deal.stage = 'completed';
  setWalletFrozen(false);
  saveActiveDeal(deal);
}

function checkPaymentFreeze() {
  const deal = getActiveDeal();
  if (!deal || deal.stage !== 'paying_24h' || deal.moneyReceived) return;
  const deadlineMs = parseTimestamp(deal.paymentDeadline);
  if (deadlineMs > 0 && Date.now() >= deadlineMs) {
    setWalletFrozen(true);
  }
}

document.addEventListener('DOMContentLoaded', renderWalletBadge);