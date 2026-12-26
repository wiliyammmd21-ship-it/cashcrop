(() => {
  const API_BASE =
    window.location.port === '3000'
      ? window.location.origin
      : 'http://localhost:3000';

  const ADMIN_AUTH_KEY = 'cashcrop_admin_authed';
  const ADMIN_USER = 'admin';
  const ADMIN_PASS = 'Wili@7477';

  const ADMIN_BALANCE_KEY = 'cashcrop_admin_fee_balance';
  const ADMIN_USERS_KEY = 'cashcrop_admin_users';
  const ADMIN_ORDERS_KEY = 'cashcrop_admin_orders';
  const DEFAULT_FEE_RATE = 0.05;

  let users = [];
  let orders = [];

  function parseJsonSafe(raw, fallback) {
    if (typeof window.safeParseJson === 'function') {
      return window.safeParseJson(raw, fallback);
    }
    try {
      return raw ? JSON.parse(raw) : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function showBanner(message, isError = false) {
    const banner = document.getElementById('statusBanner');
    if (!banner) return;
    banner.textContent = message;
    banner.className = `toast-banner ${isError ? 'err' : 'ok'}`;
  }

  function ensureAdminAccess() {
    if (sessionStorage.getItem(ADMIN_AUTH_KEY) === 'true') {
      return true;
    }

    const enteredUser = window.prompt('Admin Username:');
    if (enteredUser === null) {
      window.location.href = 'login.html';
      return false;
    }

    const enteredPass = window.prompt('Admin Password:');
    if (enteredPass === null) {
      window.location.href = 'login.html';
      return false;
    }

    if (enteredUser.trim() === ADMIN_USER && enteredPass === ADMIN_PASS) {
      sessionStorage.setItem(ADMIN_AUTH_KEY, 'true');
      return true;
    }

    alert('Invalid admin credentials.');
    window.location.href = 'login.html';
    return false;
  }

  function getAdminBalance() {
    return Number(localStorage.getItem(ADMIN_BALANCE_KEY)) || 0;
  }

  function setAdminBalance(amount) {
    const safe = Math.max(0, Number(amount) || 0);
    localStorage.setItem(ADMIN_BALANCE_KEY, String(safe));
    const el = document.getElementById('adminBalanceDisplay');
    if (el) el.textContent = `${safe.toLocaleString('en-US')} ETB`;
  }

  function saveState() {
    localStorage.setItem(ADMIN_USERS_KEY, JSON.stringify(users));
    localStorage.setItem(ADMIN_ORDERS_KEY, JSON.stringify(orders));
  }

  function getUserKey(u, idx) {
    return String(u.id ?? u._id ?? u.phone ?? idx);
  }

  function resolveUserNameById(rawId) {
    if (rawId === undefined || rawId === null || rawId === '') return '';
    const needle = String(rawId).trim();
    const match = users.find((u, idx) =>
      [u.id, u._id, u.phone, getUserKey(u, idx)].some(
        (val) => val !== undefined && val !== null && String(val) === needle
      )
    );
    if (!match) return '';
    return (
      match.name ||
      `${match.firstName || ''} ${match.lastName || ''}`.trim() ||
      ''
    ).trim();
  }

  function getFarmerName(o) {
    return (
      o.farmerName ||
      o.farmer ||
      o.sellerName ||
      resolveUserNameById(o.farmerId ?? o.sellerId) ||
      ''
    );
  }

  function getDealerName(o) {
    const direct =
      o.dealerName ||
      o.dealer ||
      o.buyerName ||
      o.acceptedByName ||
      o.acceptedBy ||
      o.counterparty ||
      '';
    if (String(direct).trim()) return String(direct).trim();

    return resolveUserNameById(o.dealerId ?? o.buyerId ?? o.acceptedById) || '';
  }

  function isOrderCompleted(o) {
    const st = String(o.status || '').toLowerCase();
    return (
      st === 'completed' ||
      st === 'ended' ||
      st === 'settled' ||
      Boolean(o.dealEnded)
    );
  }

  function formatRemaining(ms) {
    const safeMs = Math.max(0, Number(ms) || 0);
    const totalSec = Math.floor(safeMs / 1000);
    const hrs = Math.floor(totalSec / 3600);
    const mins = Math.floor((totalSec % 3600) / 60);
    const secs = totalSec % 60;
    return `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }

  function getTodayDateISO() {
    const d = new Date();
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const dd = String(d.getDate()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}`;
  }

  function getOrderDateISO(o) {
    const raw =
      o.dealDate ||
      o.completedAt ||
      o.acceptedAt ||
      o.createdAt ||
      o.date ||
      o.timestamp;
    if (!raw) return '';
    const parsed = new Date(raw);
    if (Number.isNaN(parsed.getTime())) return String(raw).slice(0, 10);
    const yyyy = parsed.getFullYear();
    const mm = String(parsed.getMonth() + 1).padStart(2, '0');
    const dd = String(parsed.getDate()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}`;
  }

  function getOrderHectares(o) {
    return Number(o.hectares ?? o.quantity ?? o.stock ?? o.hq ?? 0) || 0;
  }

  function detectRegionBucket(o) {
    const area = String(o.area || o.region || '').toLowerCase().trim();
    const orderRole = String(o.dealerRole || o.role || '').toLowerCase().trim();

    const dealerName = String(getDealerName(o) || '').toLowerCase().trim();
    const dealerId = String(
      o.dealerId ?? o.buyerId ?? o.acceptedById ?? ''
    ).trim();

    const matchedDealer = Array.isArray(users)
      ? users.find((u) => {
          const uName = String(u.name || u.username || '').toLowerCase().trim();
          const uId = String(u.id ?? u._id ?? '').trim();
          const uPhone = String(u.phone || '').trim();
          return (
            (dealerId && (uId === dealerId || uPhone === dealerId)) ||
            (dealerName && uName && uName === dealerName)
          );
        })
      : null;

    const userRole = String(matchedDealer?.role || '').toLowerCase().trim();
    const userArea = String(
      matchedDealer?.area || matchedDealer?.region || ''
    )
      .toLowerCase()
      .trim();

    const isAddis =
      orderRole === 'addis_dealer' ||
      orderRole === 'mhd' ||
      userRole === 'addis_dealer' ||
      userRole === 'mhd' ||
      area === 'both' ||
      area === 'dual' ||
      area.includes('addis') ||
      userArea === 'both' ||
      userArea === 'dual' ||
      userArea.includes('addis');

    if (isAddis) return 'addis';
    if (area.includes('hirna') || userArea.includes('hirna')) return 'hirna';
    if (
      area.includes('mas') ||
      area.includes('mes') ||
      userArea.includes('mas') ||
      userArea.includes('mes')
    ) {
      return 'masala';
    }
    return 'addis';
  }

  function renderRegionColumn(containerId, countId, list) {
    const el = document.getElementById(containerId);
    const countEl = document.getElementById(countId);
    if (countEl) {
      countEl.textContent = `${list.length} ${list.length === 1 ? 'deal' : 'deals'}`;
    }
    if (!el) return;

    if (!list.length) {
      el.innerHTML = '<div class="muted">No deals for this date.</div>';
      return;
    }

    el.innerHTML = '';
    list.forEach((o) => {
      const orderId = o.id || o.orderId || 'Order';
      const farmer = getFarmerName(o);
      const dealer = getDealerName(o);
      const ha = getOrderHectares(o);
      const dateStr = getOrderDateISO(o) || '—';

      const div = document.createElement('div');
      div.className = 'deal-pair-item';

      const topLine = document.createElement('div');
      const farmerStrong = document.createElement('strong');
      farmerStrong.textContent = farmer;
      topLine.appendChild(farmerStrong);

      if (dealer) {
        topLine.appendChild(document.createTextNode(' → '));
        const dealerStrong = document.createElement('strong');
        dealerStrong.textContent = dealer;
        topLine.appendChild(dealerStrong);
      }

      const metaLine = document.createElement('div');
      metaLine.className = 'muted';
      metaLine.innerHTML = `Order #${orderId} · <span style="color:#00ffff;font-weight:bold;">${ha.toLocaleString('en-US')} ha</span> · ${dateStr}`;

      div.append(topLine, metaLine);
      el.appendChild(div);
    });
  }

  function renderDealLedger() {
    const tbody = document.getElementById('ledgerTableBody');
    const dateInput = document.getElementById('ledgerDateFilter');
    const allDatesChecked = document.getElementById('ledgerAllDates')?.checked;
    const query = (document.getElementById('ledgerSearch')?.value || '')
      .trim()
      .toLowerCase();
    const selectedDate = dateInput?.value || '';

    const filtered = orders.filter((o) => {
      const orderDate = getOrderDateISO(o);
      if (!allDatesChecked && selectedDate && orderDate !== selectedDate) {
        return false;
      }
      const idStr = String(o.id || o.orderId || '').toLowerCase();
      const farmerStr = getFarmerName(o).toLowerCase();
      const dealerStr = getDealerName(o).toLowerCase();
      const areaStr = String(o.area || '').toLowerCase();

      if (!query) return true;
      return (
        idStr.includes(query) ||
        farmerStr.includes(query) ||
        dealerStr.includes(query) ||
        areaStr.includes(query)
      );
    });

    const hirnaDeals = [];
    const masalaDeals = [];
    const addisDeals = [];

    let hirnaHa = 0;
    let masalaHa = 0;
    let addisHa = 0;
    let grandTotalHa = 0;

    if (tbody) {
      tbody.innerHTML = '';
      if (filtered.length === 0) {
        tbody.innerHTML =
          '<tr><td colspan="7" style="color:#9fb2ba;">No deals found for this date. Pick another date or check "All Dates".</td></tr>';
      } else {
        filtered.forEach((o) => {
          const orderId = o.id || o.orderId || 'Order';
          const farmerName = getFarmerName(o);
          const dealerName = getDealerName(o);
          const qty = getOrderHectares(o);
          const amt = Number(o.amount ?? o.total ?? 0);
          const dateLabel = getOrderDateISO(o) || '—';
          const bucket = detectRegionBucket(o);

          grandTotalHa += qty;
          if (bucket === 'hirna') {
            hirnaDeals.push(o);
            hirnaHa += qty;
          } else if (bucket === 'masala') {
            masalaDeals.push(o);
            masalaHa += qty;
          } else {
            addisDeals.push(o);
            addisHa += qty;
          }

          const regionLabel =
            bucket === 'hirna'
              ? 'Hirna'
              : bucket === 'masala'
                ? 'Masalla'
                : 'Addis (Both)';
          const badgeClass =
            bucket === 'hirna'
              ? 'badge-hirna'
              : bucket === 'masala'
                ? 'badge-active'
                : 'badge-unpaid';

          const tr = document.createElement('tr');

          const tdId = document.createElement('td');
          tdId.textContent = orderId;

          const tdFarmer = document.createElement('td');
          tdFarmer.textContent = farmerName;

          const tdDealer = document.createElement('td');
          tdDealer.textContent = dealerName;

          const tdRegion = document.createElement('td');
          tdRegion.innerHTML = `<span class="badge ${badgeClass}">${regionLabel}</span>`;

          const tdQty = document.createElement('td');
          tdQty.style.color = '#00ffff';
          tdQty.style.fontWeight = 'bold';
          tdQty.textContent = `${qty.toLocaleString('en-US')} ha`;

          const tdAmt = document.createElement('td');
          tdAmt.textContent = `${amt.toLocaleString('en-US')} ETB`;

          const tdDate = document.createElement('td');
          tdDate.textContent = dateLabel;

          tr.append(tdId, tdFarmer, tdDealer, tdRegion, tdQty, tdAmt, tdDate);
          tbody.appendChild(tr);
        });
      }
    }

    document.getElementById('statHirnaHa').textContent = `${hirnaHa.toLocaleString('en-US')} ha`;
    document.getElementById('statMasalaHa').textContent = `${masalaHa.toLocaleString('en-US')} ha`;
    document.getElementById('statAddisHa').textContent = `${addisHa.toLocaleString('en-US')} ha`;
    document.getElementById('ledgerTotalHectares').textContent = `${grandTotalHa.toLocaleString('en-US')} ha`;

    renderRegionColumn('hirnaDealsList', 'hirnaDealCount', hirnaDeals);
    renderRegionColumn('masalaDealsList', 'masalaDealCount', masalaDeals);
    renderRegionColumn('addisDealsList', 'addisDealCount', addisDeals);
  }

  function getDealActionStatus(o) {
    if (isOrderCompleted(o)) {
      return { text: 'Completed', className: 'badge badge-completed' };
    }

    const deadline = Number(o.deadline || o.dealDeadline || 0);
    if (deadline > 0) {
      const remaining = deadline - Date.now();
      if (remaining > 0) {
        return {
          text: `12h Timer (${formatRemaining(remaining)})`,
          className: 'badge badge-active'
        };
      }
      return {
        text: '12h Done • End Not Clicked',
        className: 'badge badge-frozen'
      };
    }

    const st = String(o.status || '').toLowerCase();
    if (st === 'accepted' || st === 'in_progress' || st === 'active') {
      return {
        text: 'Deal Active • Timer Pending',
        className: 'badge badge-unpaid'
      };
    }

    return {
      text: 'Not Ended Yet',
      className: 'badge badge-unpaid'
    };
  }

  function updateKPIs() {
    const completedCount = orders.filter((o) => isOrderCompleted(o)).length;
    const frozenCount = users.filter((u) => Boolean(u.frozen)).length;
    const unpaidCount = users.filter((u) => Number(u.unpaidAmount) > 0).length;

    setAdminBalance(getAdminBalance());
    document.getElementById('totalUsersDisplay').textContent = String(users.length);
    document.getElementById('completedTxDisplay').textContent = String(completedCount);
    document.getElementById('frozenAccountsDisplay').textContent = String(frozenCount);
    document.getElementById('unpaidUsersDisplay').textContent = String(unpaidCount);
  }

  function renderUsers() {
    const tbody = document.getElementById('usersTableBody');
    if (!tbody) return;
    const query = (document.getElementById('userSearch')?.value || '')
      .trim()
      .toLowerCase();
    const filter = document.getElementById('userStatusFilter')?.value || 'all';

    const filtered = users.filter((u) => {
      const name = `${u.name || ''} ${u.firstName || ''} ${u.lastName || ''}`
        .trim()
        .toLowerCase();
      const phone = String(u.phone || '').toLowerCase();
      const area = String(u.area || u.region || '').toLowerCase();
      const role = String(u.role || '').toLowerCase();
      const refCode = String(u.referralCode || '').toLowerCase();

      const matchesQuery =
        !query ||
        name.includes(query) ||
        phone.includes(query) ||
        area.includes(query) ||
        role.includes(query) ||
        refCode.includes(query);

      if (!matchesQuery) return false;
      if (filter === 'frozen') return Boolean(u.frozen);
      if (filter === 'active') return !u.frozen;
      if (filter === 'unpaid') return Number(u.unpaidAmount) > 0;
      return true;
    });

    tbody.innerHTML = '';
    if (filtered.length === 0) {
      tbody.innerHTML =
        '<tr><td colspan="6" style="color:#9fb2ba;">No users found from server yet.</td></tr>';
      return;
    }

    filtered.forEach((u, idx) => {
      const userKey = getUserKey(u, idx);
      const targetId = u.id ?? u._id ?? userKey;
      const displayName =
        u.name ||
        `${u.firstName || ''} ${u.lastName || ''}`.trim() ||
        'Unnamed User';
      const codeSuffix = u.referralCode ? ` • ${u.referralCode}` : '';
      const roleArea = `${u.role || 'user'} (${u.area || u.region || 'N/A'})${codeSuffix}`;
      const phone = u.phone || 'N/A';
      const dueVal = Number(u.unpaidAmount) || 0;
      const isFrozen = Boolean(u.frozen);

      const tr = document.createElement('tr');

      const tdName = document.createElement('td');
      tdName.textContent = displayName;

      const tdRole = document.createElement('td');
      tdRole.textContent = roleArea;

      const tdPhone = document.createElement('td');
      tdPhone.textContent = phone;

      const tdDue = document.createElement('td');
      tdDue.textContent = `${dueVal.toLocaleString('en-US')} ETB`;

      const tdStatus = document.createElement('td');
      const badge = document.createElement('span');
      if (isFrozen) {
        badge.className = 'badge badge-frozen';
        badge.textContent = 'Frozen';
      } else if (dueVal > 0) {
        badge.className = 'badge badge-unpaid';
        badge.textContent = 'Unpaid Due';
      } else {
        badge.className = 'badge badge-active';
        badge.textContent = 'Active';
      }
      tdStatus.appendChild(badge);

      const tdActions = document.createElement('td');
      const actionBox = document.createElement('div');
      actionBox.className = 'row-actions';

      const freezeBtn = document.createElement('button');
      freezeBtn.type = 'button';
      freezeBtn.className = isFrozen ? 'btn btn-cyan' : 'btn btn-danger';
      freezeBtn.textContent = isFrozen ? 'Unfreeze' : 'Freeze';
      freezeBtn.addEventListener('click', () =>
        toggleFreezeUser(targetId, freezeBtn)
      );
      actionBox.appendChild(freezeBtn);

      if (dueVal > 0) {
        const settleBtn = document.createElement('button');
        settleBtn.type = 'button';
        settleBtn.className = 'btn btn-warn';
        settleBtn.textContent = 'Collect Due';
        settleBtn.addEventListener('click', () =>
          collectUserDue(targetId, settleBtn)
        );
        actionBox.appendChild(settleBtn);
      }

      tdActions.appendChild(actionBox);
      tr.append(tdName, tdRole, tdPhone, tdDue, tdStatus, tdActions);
      tbody.appendChild(tr);
    });
  }

  function renderOrders() {
    const tbody = document.getElementById('ordersTableBody');
    if (!tbody) return;
    const filter = document.getElementById('orderStatusFilter')?.value || 'all';

    const filtered = orders.filter((o) => {
      if (filter === 'all') return true;
      const done = isOrderCompleted(o);
      if (filter === 'completed') return done;
      if (filter === 'pending') return !done;
      return true;
    });

    tbody.innerHTML = '';
    if (filtered.length === 0) {
      tbody.innerHTML =
        '<tr><td colspan="6" style="color:#9fb2ba;">No orders in this view.</td></tr>';
      return;
    }

    filtered.forEach((o) => {
      const done = isOrderCompleted(o);
      const dealInfo = getDealActionStatus(o);

      const tr = document.createElement('tr');

      const tdId = document.createElement('td');
      tdId.textContent = o.id || o.orderId || 'Order';

      const tdDetails = document.createElement('td');
      const farmer = getFarmerName(o);
      const dealer = getDealerName(o);
      const party = dealer ? `${farmer} → ${dealer}` : farmer;
      const variety = o.item || o.crop || o.variety || o.details || 'Order';
      tdDetails.textContent = party ? `${party} • ${variety}` : variety;

      const tdAmount = document.createElement('td');
      const rawAmt = Number(o.amount ?? o.total ?? 0);
      tdAmount.textContent = `${rawAmt.toLocaleString('en-US')} ETB`;

      const tdFee = document.createElement('td');
      const computedFee = Number(o.fee) || Math.round(rawAmt * DEFAULT_FEE_RATE);
      tdFee.textContent = `${computedFee.toLocaleString('en-US')} ETB`;

      const tdStatus = document.createElement('td');
      const badge = document.createElement('span');
      badge.className = done ? 'badge badge-completed' : 'badge badge-unpaid';
      badge.textContent = done ? 'Completed' : o.status || 'Pending';
      tdStatus.appendChild(badge);

      const tdAction = document.createElement('td');
      const actionBadge = document.createElement('span');
      actionBadge.className = dealInfo.className;
      actionBadge.textContent = dealInfo.text;
      tdAction.appendChild(actionBadge);

      tr.append(tdId, tdDetails, tdAmount, tdFee, tdStatus, tdAction);
      tbody.appendChild(tr);
    });
  }

  async function toggleFreezeUser(userId, btnEl) {
    const target = users.find(
      (u, idx) => String(u.id ?? u._id ?? getUserKey(u, idx)) === String(userId)
    );
    if (!target) return;

    const nextFrozen = !Boolean(target.frozen);
    if (btnEl) btnEl.disabled = true;

    try {
      const res = await fetch(
        `${API_BASE}/api/admin/users/${encodeURIComponent(userId)}/freeze`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            frozen: nextFrozen,
            phone: target.phone || '',
            name: target.name || ''
          })
        }
      );

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        showBanner(
          data.error || data.message || 'Failed to update account freeze status.',
          true
        );
        return;
      }

      target.frozen = nextFrozen;
      saveState();
      updateKPIs();
      renderUsers();
      showBanner(
        `${target.name || 'User'} account ${nextFrozen ? 'frozen' : 'unfrozen'}.`
      );
    } catch (_) {
      showBanner('Could not reach server to update freeze status.', true);
    } finally {
      if (btnEl) btnEl.disabled = false;
    }
  }

  async function collectUserDue(userId, btnEl) {
    const target = users.find(
      (u, idx) => String(u.id ?? u._id ?? getUserKey(u, idx)) === String(userId)
    );
    if (!target) return;

    const due = Number(target.unpaidAmount) || 0;
    if (due <= 0) return;
    if (btnEl) btnEl.disabled = true;

    try {
      const res = await fetch(
        `${API_BASE}/api/admin/users/${encodeURIComponent(userId)}/collect-due`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ amount: due })
        }
      );

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        showBanner(
          data.error || data.message || 'Failed to collect due balance.',
          true
        );
        return;
      }

      target.unpaidAmount = 0;
      if (data.adminBalance !== undefined) {
        setAdminBalance(data.adminBalance);
      } else {
        setAdminBalance(getAdminBalance() + due);
      }
      saveState();
      updateKPIs();
      renderUsers();
      showBanner(
        `Collected ${due.toLocaleString('en-US')} ETB from ${target.name || 'user'}.`
      );
    } catch (_) {
      showBanner('Could not reach server to collect due balance.', true);
    } finally {
      if (btnEl) btnEl.disabled = false;
    }
  }

  async function loadAdminData() {
    try {
      const [usersRes, ordersRes, balRes] = await Promise.all([
        fetch(`${API_BASE}/api/users`, { cache: 'no-store' }),
        fetch(`${API_BASE}/api/orders`, { cache: 'no-store' }),
        fetch(`${API_BASE}/api/admin/balance`, { cache: 'no-store' })
      ]);

      if (usersRes.ok) {
        const usersData = await usersRes.json();
        users = Array.isArray(usersData) ? usersData : usersData.users || [];
      }
      if (ordersRes.ok) {
        const ordersData = await ordersRes.json();
        orders = Array.isArray(ordersData) ? ordersData : ordersData.orders || [];
      }
      if (balRes.ok) {
        const balData = await balRes.json();
        if (balData && balData.adminBalance !== undefined) {
          setAdminBalance(balData.adminBalance);
        }
      }

      saveState();
    } catch (_) {
      users = parseJsonSafe(localStorage.getItem(ADMIN_USERS_KEY), []);
      orders = parseJsonSafe(localStorage.getItem(ADMIN_ORDERS_KEY), []);
    }

    updateKPIs();
    renderDealLedger();
    renderUsers();
    renderOrders();
  }

  document
    .getElementById('createBrokerForm')
    ?.addEventListener('submit', async (e) => {
      e.preventDefault();

      const btn = document.getElementById('createBrokerBtn');
      const codeBox = document.getElementById('brokerCreatedBox');
      const name = document.getElementById('brokerNameInput')?.value.trim() || '';
      const phone = document.getElementById('brokerPhoneInput')?.value.trim() || '';
      const password = document.getElementById('brokerPasswordInput')?.value || '';
      const area = document.getElementById('brokerAreaInput')?.value || 'both';

      if (!name || !phone || !password) {
        showBanner('Name, phone, and password are required to create a broker.', true);
        return;
      }

      if (btn) {
        btn.disabled = true;
        btn.textContent = 'Creating...';
      }
      if (codeBox) codeBox.style.display = 'none';

      try {
        const res = await fetch(`${API_BASE}/api/admin/brokers`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name, phone, password, area })
        });

        const data = await res.json().catch(() => ({}));
        if (!res.ok) {
          showBanner(
            data.error || data.message || 'Failed to create broker.',
            true
          );
          return;
        }

        const createdUser = data.broker || data.user || {};
        const refCode = createdUser.referralCode || data.referralCode || 'BRK-XXXX';

        if (codeBox) {
          codeBox.innerHTML = `Broker <strong>${createdUser.name || name}</strong> created! Referral Code: <strong style="font-family:monospace; font-size:1.05rem;">${refCode}</strong>`;
          codeBox.style.display = 'block';
        }
        showBanner(`Broker account created (${refCode}).`);
        document.getElementById('createBrokerForm')?.reset();
        await loadAdminData();
      } catch (_) {
        showBanner('Could not reach server to create broker.', true);
      } finally {
        if (btn) {
          btn.disabled = false;
          btn.textContent = '+ Create Broker';
        }
      }
    });

  document.getElementById('refreshBtn')?.addEventListener('click', loadAdminData);
  document.getElementById('logoutBtn')?.addEventListener('click', () => {
    sessionStorage.removeItem(ADMIN_AUTH_KEY);
  });

  document.getElementById('ledgerSearch')?.addEventListener('input', renderDealLedger);
  document.getElementById('ledgerDateFilter')?.addEventListener('change', renderDealLedger);
  document.getElementById('ledgerAllDates')?.addEventListener('change', renderDealLedger);
  document.getElementById('userSearch')?.addEventListener('input', renderUsers);
  document.getElementById('userStatusFilter')?.addEventListener('change', renderUsers);
  document.getElementById('orderStatusFilter')?.addEventListener('change', renderOrders);

  document.getElementById('sendBroadcastBtn')?.addEventListener('click', async () => {
    const target = document.getElementById('broadcastTarget')?.value || 'all';
    const message = document.getElementById('broadcastText')?.value.trim() || '';
    if (!message) return;

    const res = await fetch(`${API_BASE}/api/admin/broadcast`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ target, message, from: 'Admin' })
    });

    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      alert(data.error || 'Broadcast failed.');
      return;
    }

    const inputEl = document.getElementById('broadcastText');
    if (inputEl) inputEl.value = '';
    alert(`Sent to ${data.sentCount} users (${data.target}).`);
  });

  if (ensureAdminAccess()) {
    const dateInput = document.getElementById('ledgerDateFilter');
    if (dateInput) dateInput.value = getTodayDateISO();
    loadAdminData();
    setInterval(() => {
      loadAdminData();
      renderOrders();
    }, 5000);
  }
})();
