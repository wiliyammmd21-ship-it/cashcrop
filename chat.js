(() => {
  const API_BASE = window.location.origin.startsWith('http')
    ? window.location.origin
    : 'http://localhost:3000';

  const TWELVE_HOURS_MS =
    typeof window.TWELVE_HOURS_MS === 'number' ? window.TWELVE_HOURS_MS : 12 * 60 * 60 * 1000;
  const KAHAT_WINDOW_MS =
    typeof window.TWENTY_FOUR_HOURS_MS === 'number'
      ? window.TWENTY_FOUR_HOURS_MS
      : 24 * 60 * 60 * 1000;
  const DEFAULT_FEE_PER_HQ = 2;

  function safeParseJson(raw, fallback) {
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

  const currentUser = safeParseJson(
    sessionStorage.getItem('currentUser') || localStorage.getItem('currentUser'),
    {}
  );
  const userRole = String(currentUser.role || localStorage.getItem('userRole') || 'farmer')
    .toLowerCase()
    .trim();
  const userArea = String(currentUser.area || localStorage.getItem('userArea') || 'masala')
    .toLowerCase()
    .trim();
  const isDualDealer =
    userRole === 'addis_dealer' || userArea === 'both' || userArea === 'dual';
  const isDealer = isDualDealer || userRole === 'dalala' || userRole === 'dealer';
  const isFarmer = !isDealer;

  const urlParams = new URLSearchParams(window.location.search);
  const activeDealFallback = safeParseJson(
    sessionStorage.getItem('activeDeal') || localStorage.getItem('activeDeal'),
    null
  );

  const partner =
    urlParams.get('partner') ||
    localStorage.getItem('chatPartner') ||
    activeDealFallback?.partner ||
    (isDealer ? 'Farmer' : 'Dealer');

  const themKey = String(partner || 'partner').trim().toLowerCase();
  const scopedPhoneKey = `chatPartnerPhone_${themKey}`;

  const partnerPhone =
    urlParams.get('phone') ||
    localStorage.getItem(scopedPhoneKey) ||
    (String(activeDealFallback?.partner || '').trim().toLowerCase() === themKey
      ? (activeDealFallback?.partnerPhone || activeDealFallback?.phone || '')
      : '') ||
    (String(localStorage.getItem('chatPartner') || '').trim().toLowerCase() === themKey
      ? (localStorage.getItem('chatPartnerPhone') || '')
      : '');

  const rawOrderInfo = localStorage.getItem('chatOrder') || 'Direct Chat';
  const baseOrderSummary = rawOrderInfo.replace(
    /\s*•\s*(Kahat Received \(24h\)|Completed)$/i,
    ''
  );

  const partnerHeaderTrigger = document.getElementById('partnerHeaderTrigger');
  const partnerOrdersPanel = document.getElementById('partnerOrdersPanel');
  const partnerNameEl = document.getElementById('partnerName');
  const orderBadgeEl = document.getElementById('orderBadge');
  const callStatusBadge = document.getElementById('callStatusBadge');
  const callDurationBadge = document.getElementById('callDurationBadge');
  const callPartnerBtn = document.getElementById('callPartnerBtn');
  const muteCallBtn = document.getElementById('muteCallBtn');
  const hangupCallBtn = document.getElementById('hangupCallBtn');
  const incomingCallBanner = document.getElementById('incomingCallBanner');
  const incomingCallText = document.getElementById('incomingCallText');
  const acceptCallBtn = document.getElementById('acceptCallBtn');
  const declineCallBtn = document.getElementById('declineCallBtn');
  const remoteAudioEl = document.getElementById('remoteAudio');
  const countdownEl = document.getElementById('countdownTimer');
  const endDealBtn = document.getElementById('endDealBtn');
  const receivedMoneyBtn = document.getElementById('receivedMoneyBtn');
  const backDashboardBtn = document.getElementById('backDashboard');
  const chatMessages = document.getElementById('chatMessages');
  const chatForm = document.getElementById('chatForm');
  const messageInput = document.getElementById('messageInput');

  if (partnerNameEl) partnerNameEl.textContent = partner;
  if (orderBadgeEl) orderBadgeEl.textContent = baseOrderSummary;

  function syncCallButton(phone) {
    const cleaned = String(phone || '').replace(/[^\d+]/g, '');
    if (cleaned) {
      localStorage.setItem(scopedPhoneKey, cleaned);
    }
    if (callPartnerBtn) {
      callPartnerBtn.style.display = 'inline-flex';
    }
  }
  syncCallButton(partnerPhone);

  const meLabel = String(
    currentUser.name ||
      currentUser.username ||
      localStorage.getItem('userName') ||
      userRole ||
      'guest'
  ).trim();
  const meKey = meLabel.toLowerCase();

  const sortedPair = [meKey, themKey].filter(Boolean).sort().join('__');
  const pairDealKey = `cashCropDealState_${sortedPair}`;
  let activeOrderId = String(
    urlParams.get('orderId') ||
      localStorage.getItem('chatOrderId') ||
      localStorage.getItem(`cashCropActiveOrder_${sortedPair}`) ||
      activeDealFallback?.orderId ||
      ''
  ).trim();

  const chatStorageKey = `cashCropChat_${sortedPair}`;
  let dealStateKey = activeOrderId ? `${pairDealKey}_${activeOrderId}` : pairDealKey;

  let cachedPartnerOrders = [];
  let dealSyncInFlight = false;

  // --- WebRTC / PeerJS Audio Call State ---
  function toPeerId(label) {
    const slug = String(label || '')
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9_-]/g, '_');
    return `cashcrop_${slug || 'user'}`;
  }

  const myPeerId = toPeerId(meLabel);
  const partnerPeerId = toPeerId(partner);

  let peerInstance = null;
  let peerReady = false;
  let activeCall = null;
  let pendingIncomingCall = null;
  let localAudioStream = null;
  let isMuted = false;

  let callTimerInterval = null;
  let callConnectedAt = 0;
  let callWasConnected = false;
  let callSessionLogged = false;

  function formatClockTime(timestamp) {
    return new Date(timestamp).toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit'
    });
  }

  function formatCallDuration(totalSeconds) {
    const secs = Math.max(0, Math.floor(totalSeconds));
    const hrs = Math.floor(secs / 3600);
    const mins = Math.floor((secs % 3600) / 60);
    const rem = secs % 60;
    if (hrs > 0) {
      return `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
    }
    return `${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
  }

  function startCallTimer() {
    stopCallTimer(false);
    callConnectedAt = Date.now();
    callWasConnected = true;
    if (callDurationBadge) {
      callDurationBadge.textContent = '00:00';
      callDurationBadge.style.display = 'inline-block';
    }
    callTimerInterval = setInterval(() => {
      if (!callDurationBadge || !callConnectedAt) return;
      const elapsed = (Date.now() - callConnectedAt) / 1000;
      callDurationBadge.textContent = formatCallDuration(elapsed);
    }, 1000);
  }

  function stopCallTimer(resetConnectedFlag = true) {
    if (callTimerInterval) {
      clearInterval(callTimerInterval);
      callTimerInterval = null;
    }
    callConnectedAt = 0;
    if (resetConnectedFlag) {
      callWasConnected = false;
    }
    if (callDurationBadge) {
      callDurationBadge.textContent = '00:00';
      callDurationBadge.style.display = 'none';
    }
  }

  function logCallSummaryIfNeeded(reasonLabel = '') {
    if (callSessionLogged) return;
    const hadCallAttempt = Boolean(activeCall || pendingIncomingCall || callWasConnected);
    if (!hadCallAttempt) return;

    callSessionLogged = true;
    const endedAt = Date.now();

    let summaryText;
    if (callWasConnected && callConnectedAt > 0) {
      const elapsedSec = (endedAt - callConnectedAt) / 1000;
      summaryText =
        `Voice call ended • Started ${formatClockTime(callConnectedAt)} • ` +
        `Ended ${formatClockTime(endedAt)} • Duration ${formatCallDuration(elapsedSec)}`;
    } else {
      const label = reasonLabel || 'Call ended';
      summaryText = `${label} (${formatClockTime(endedAt)})`;
    }

    postChatMessage(summaryText, { type: 'call_log' });
  }

  function setCallStatus(text, show = true) {
    if (!callStatusBadge) return;
    callStatusBadge.textContent = text;
    callStatusBadge.style.display = show ? 'inline-block' : 'none';
  }

  function hideIncomingBanner() {
    if (incomingCallBanner) incomingCallBanner.classList.remove('open');
  }

  function showIncomingBanner(callerId) {
    if (!incomingCallBanner) return;
    if (incomingCallText) {
      incomingCallText.textContent = `${partner} (${callerId}) is calling...`;
    }
    incomingCallBanner.classList.add('open');
  }

  function updateCallButtons(state) {
    if (!callPartnerBtn || !muteCallBtn || !hangupCallBtn) return;
    if (state === 'idle') {
      callPartnerBtn.style.display = 'inline-flex';
      callPartnerBtn.disabled = false;
      muteCallBtn.style.display = 'none';
      hangupCallBtn.style.display = 'none';
      isMuted = false;
      muteCallBtn.textContent = 'Mic On';
      muteCallBtn.classList.remove('muted');
    } else if (state === 'calling' || state === 'connected') {
      callPartnerBtn.style.display = 'none';
      muteCallBtn.style.display = 'inline-flex';
      hangupCallBtn.style.display = 'inline-flex';
    }
  }

  async function acquireLocalAudio() {
    if (localAudioStream) return localAudioStream;
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      throw new Error('Microphone access is not supported in this browser.');
    }
    localAudioStream = await navigator.mediaDevices.getUserMedia({
      audio: true,
      video: false
    });
    return localAudioStream;
  }

  function cleanupCall(statusLabel = '', options = {}) {
    const { logSummary = true } = options;
    if (logSummary) {
      logCallSummaryIfNeeded(statusLabel);
    }
    stopCallTimer(true);
    callSessionLogged = false;
    hideIncomingBanner();
    if (pendingIncomingCall) {
      try {
        pendingIncomingCall.close();
      } catch (_) {}
      pendingIncomingCall = null;
    }
    if (activeCall) {
      try {
        activeCall.close();
      } catch (_) {}
      activeCall = null;
    }
    if (localAudioStream) {
      localAudioStream.getTracks().forEach((t) => t.stop());
      localAudioStream = null;
    }
    if (remoteAudioEl) {
      remoteAudioEl.srcObject = null;
    }
    updateCallButtons('idle');
    if (statusLabel) {
      setCallStatus(statusLabel, true);
      setTimeout(() => {
        if (!activeCall && !pendingIncomingCall) setCallStatus('', false);
      }, 4000);
    } else {
      setCallStatus('', false);
    }
  }

  function attachCallHandlers(call, initialLabel) {
    activeCall = call;
    callSessionLogged = false;
    callWasConnected = false;
    updateCallButtons('calling');
    setCallStatus(initialLabel || `Calling ${partner}...`, true);

    call.on('stream', (remoteStream) => {
      if (remoteAudioEl) {
        remoteAudioEl.srcObject = remoteStream;
        remoteAudioEl.play().catch(() => {});
      }
      updateCallButtons('connected');
      setCallStatus(`On Call with ${partner}`, true);
      if (!callTimerInterval) {
        startCallTimer();
      }
    });

    call.on('close', () => cleanupCall('Call Ended'));
    call.on('error', (err) => {
      console.warn('[CALL ERROR]', err);
      cleanupCall('Call Failed');
    });
  }

  function initPeer() {
    if (typeof Peer === 'undefined' || !meLabel || meKey === 'guest') return;
    if (peerInstance && !peerInstance.destroyed) return;

    const isHttps = window.location.protocol === 'https:';
    const port = window.location.port
      ? Number(window.location.port)
      : isHttps
        ? 443
        : 80;

    peerReady = false;
    peerInstance = new Peer(myPeerId, {
      host: window.location.hostname || 'localhost',
      port,
      path: '/peerjs',
      secure: isHttps,
      debug: 1,
      config: {
        iceServers: [
          { urls: 'stun:stun.l.google.com:19302' },
          { urls: 'stun:stun1.l.google.com:19302' }
        ]
      }
    });

    peerInstance.on('open', (id) => {
      peerReady = true;
      console.log('[PEER OPEN] Registered as:', id);
      setCallStatus('Voice Ready', false);
    });

    peerInstance.on('call', (incomingCall) => {
      if (activeCall) {
        incomingCall.close();
        return;
      }
      pendingIncomingCall = incomingCall;
      callSessionLogged = false;
      callWasConnected = false;
      setCallStatus(`Incoming from ${incomingCall.peer}...`, true);
      showIncomingBanner(incomingCall.peer);

      incomingCall.on('close', () => {
        if (pendingIncomingCall === incomingCall) {
          pendingIncomingCall = null;
          hideIncomingBanner();
          cleanupCall('Missed Call');
        }
      });
    });

    peerInstance.on('disconnected', () => {
      peerReady = false;
      if (peerInstance && !peerInstance.destroyed) {
        peerInstance.reconnect();
      }
    });

    peerInstance.on('error', (err) => {
      console.warn('[PEER ERROR]', err?.type, err);
      if (err?.type === 'unavailable-id') {
        cleanupCall('ID In Use', { logSummary: false });
      } else if (err?.type === 'peer-unavailable') {
        cleanupCall(`${partner} Offline (${partnerPeerId})`, { logSummary: false });
      }
    });
  }

  if (acceptCallBtn) {
    acceptCallBtn.addEventListener('click', async () => {
      if (!pendingIncomingCall) return;
      const callToAnswer = pendingIncomingCall;
      pendingIncomingCall = null;
      hideIncomingBanner();
      try {
        const stream = await acquireLocalAudio();
        attachCallHandlers(callToAnswer, `Connected to ${partner}`);
        callToAnswer.answer(stream);
      } catch (err) {
        callToAnswer.close();
        cleanupCall('Mic Denied', { logSummary: false });
        alert(err.message || 'Could not access microphone.');
      }
    });
  }

  if (declineCallBtn) {
    declineCallBtn.addEventListener('click', () => {
      if (!pendingIncomingCall) return;
      const callToDecline = pendingIncomingCall;
      pendingIncomingCall = null;
      try {
        callToDecline.close();
      } catch (_) {}
      cleanupCall('Declined');
    });
  }

  if (callPartnerBtn) {
    callPartnerBtn.addEventListener('click', async () => {
      initPeer();
      if (!peerInstance || !peerReady) {
        alert(`Still connecting to voice server as ${myPeerId}. Try again in 1 second.`);
        return;
      }
      try {
        callPartnerBtn.disabled = true;
        const stream = await acquireLocalAudio();
        const outgoing = peerInstance.call(partnerPeerId, stream);
        if (!outgoing) throw new Error('Unable to start call.');
        attachCallHandlers(outgoing, `Calling ${partnerPeerId}...`);
      } catch (err) {
        cleanupCall('Mic Denied', { logSummary: false });
        alert(err.message || 'Could not start audio call.');
      }
    });
  }

  if (muteCallBtn) {
    muteCallBtn.addEventListener('click', () => {
      if (!localAudioStream) return;
      isMuted = !isMuted;
      localAudioStream.getAudioTracks().forEach((track) => {
        track.enabled = !isMuted;
      });
      muteCallBtn.textContent = isMuted ? 'Muted' : 'Mic On';
      muteCallBtn.classList.toggle('muted', isMuted);
    });
  }

  if (hangupCallBtn) {
    hangupCallBtn.addEventListener('click', () => cleanupCall('Call Ended'));
  }

  window.addEventListener('beforeunload', () => {
    cleanupCall('', { logSummary: true });
    if (peerInstance) {
      try {
        peerInstance.destroy();
      } catch (_) {}
    }
  });

  // --- Deal State & Timers ---
  function statusRank(status) {
    const s = String(status || '').toLowerCase();
    if (s === 'completed' || s === 'money_received') return 3;
    if (s === 'kahat_received') return 2;
    if (s === 'accepted') return 1;
    return 0;
  }

  function saveDealState(state) {
    const cleanSummary = String(state.orderSummary || baseOrderSummary).replace(
      /\s*•\s*(Kahat Received \(24h\)|Completed)$/i,
      ''
    );
    const normalized = {
      accepted: Boolean(state.accepted),
      status: String(state.status || 'pending'),
      orderId: String(state.orderId || activeOrderId || ''),
      orderSummary: cleanSummary,
      deadline: parseTimestamp(state.deadline),
      kahatReceivedAt: state.kahatReceivedAt || null,
      moneyReceivedAt: state.moneyReceivedAt || null,
      updatedAt: parseTimestamp(state.updatedAt) || Date.now()
    };
    const serialized = JSON.stringify(normalized);
    localStorage.setItem(pairDealKey, serialized);
    if (normalized.orderId) {
      localStorage.setItem(`${pairDealKey}_${normalized.orderId}`, serialized);
    }
    if (dealStateKey) {
      localStorage.setItem(dealStateKey, serialized);
    }
    return normalized;
  }

  function getLocalDealState() {
    const keys = [
      dealStateKey,
      activeOrderId ? `${pairDealKey}_${activeOrderId}` : '',
      pairDealKey
    ].filter(Boolean);

    let best = null;
    for (const k of keys) {
      const candidate = safeParseJson(localStorage.getItem(k), null);
      if (!candidate) continue;
      if (!best) {
        best = candidate;
        continue;
      }
      const rankDiff = statusRank(candidate.status) - statusRank(best.status);
      if (rankDiff > 0) {
        best = candidate;
      } else if (
        rankDiff === 0 &&
        parseTimestamp(candidate.updatedAt) > parseTimestamp(best.updatedAt)
      ) {
        best = candidate;
      }
    }
    return best || { accepted: false, status: 'pending', deadline: 0, updatedAt: 0 };
  }

  const queryExpiresAt = parseTimestamp(urlParams.get('expiresAt'));
  const fallbackExpiresAt = parseTimestamp(activeDealFallback?.expiresAt);
  const seededDeadline = queryExpiresAt > 0 ? queryExpiresAt : fallbackExpiresAt;
  if (
    seededDeadline > 0 &&
    !localStorage.getItem(dealStateKey) &&
    !localStorage.getItem(pairDealKey)
  ) {
    saveDealState({
      accepted: true,
      status: 'accepted',
      orderId: activeOrderId,
      orderSummary: baseOrderSummary,
      deadline: seededDeadline
    });
  }

  // --- Messages ---
  function getLocalMessages() {
    const parsed = safeParseJson(localStorage.getItem(chatStorageKey), []);
    return Array.isArray(parsed) ? parsed : [];
  }

  function renderMessages() {
    if (!chatMessages) return;
    const wasNearBottom =
      chatMessages.scrollHeight - chatMessages.scrollTop - chatMessages.clientHeight < 80;

    chatMessages.innerHTML = '';
    const messages = getLocalMessages();

    messages.forEach((m) => {
      const div = document.createElement('div');
      const text = m.text || '';
      const isCallLog =
        m.type === 'call_log' ||
        /^voice call ended|^missed call|^declined|^call ended/i.test(text);

      if (isCallLog) {
        div.className = 'msg call-log';
        const bodyText = document.createElement('span');
        bodyText.textContent = text;
        const meta = document.createElement('span');
        meta.className = 'msg-meta';
        meta.textContent = m.time || '';
        div.append(bodyText, meta);
        chatMessages.appendChild(div);
        return;
      }

      const senderLower = String(m.sender || '').toLowerCase();
      const isMe =
        m.sender === 'me' || senderLower === meKey || senderLower === userRole;
      div.className = `msg ${isMe ? 'sent' : 'received'}`;

      const bodyText = document.createElement('span');
      const displayText = isMe
        ? text
        : (m.translatedText || m.translated_message || text);
      bodyText.textContent = displayText;

      if (!isMe && m.translatedText && m.translatedText !== text) {
        const orig = document.createElement('small');
        orig.style.display = 'block';
        orig.style.opacity = '0.65';
        orig.style.marginTop = '2px';
        orig.textContent = `Original: ${text}`;
        bodyText.appendChild(orig);
      }

      const meta = document.createElement('span');
      meta.className = 'msg-meta';
      meta.textContent = `${isMe ? 'You' : partner}${m.time ? ` • ${m.time}` : ''}`;

      div.append(bodyText, meta);
      chatMessages.appendChild(div);
    });

    if (wasNearBottom || messages.length <= 1) {
      chatMessages.scrollTop = chatMessages.scrollHeight;
    }
  }

  async function postChatMessage(text, options = {}) {
    const { type = 'text' } = options;
    const now = new Date().toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit'
    });
    const messages = getLocalMessages();
    messages.push({ sender: 'me', text, translatedText: text, time: now, type });
    localStorage.setItem(chatStorageKey, JSON.stringify(messages));
    renderMessages();

    try {
      const myLang = localStorage.getItem('cashCropLang') || (isFarmer ? 'om' : 'am');
      await fetch(`${API_BASE}/api/messages`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          from: meLabel,
          to: partner,
          orderId: activeOrderId || null,
          text,
          type,
          sourceLang: myLang,
          time: now
        })
      });
      await syncMessagesFromServer();
    } catch (err) {
      console.error('Failed to sync message:', err);
    }
  }

  async function syncMessagesFromServer() {
    if (!meLabel || document.hidden) return;
    try {
      const res = await fetch(
        `${API_BASE}/api/messages?user=${encodeURIComponent(meLabel)}`,
        { cache: 'no-store' }
      );
      if (!res.ok) return;
      const data = await res.json();
      const serverMsgs = Array.isArray(data) ? data : (data.messages || []);
      if (!Array.isArray(serverMsgs)) return;

      const pairMsgs = serverMsgs
        .filter((m) => {
          const f = String(m.from ?? m.sender_id ?? '').trim().toLowerCase();
          const t = String(m.to ?? m.receiver_id ?? '').trim().toLowerCase();
          return (f === meKey && t === themKey) || (f === themKey && t === meKey);
        })
        .map((m) => ({
          id: m.id,
          sender:
            String(m.from ?? m.sender_id ?? '').trim().toLowerCase() === meKey
              ? 'me'
              : (m.from ?? m.sender_id),
          text: m.text ?? m.message ?? '',
          translatedText:
            m.translatedText ?? m.translated_message ?? m.text ?? m.message ?? '',
          type: m.type || 'text',
          sourceLang: m.sourceLang ?? m.source_lang ?? null,
          targetLang: m.targetLang ?? m.target_lang ?? null,
          time: m.time || '',
          createdAt: m.createdAt || m.created_at || ''
        }));

      if (pairMsgs.length > 0) {
        const serialized = JSON.stringify(pairMsgs);
        if (localStorage.getItem(chatStorageKey) !== serialized) {
          localStorage.setItem(chatStorageKey, serialized);
          renderMessages();
        }
      }
    } catch (_) {}
  }

  async function syncDealFromServer() {
    if (document.hidden || dealSyncInFlight) return;
    try {
      const params = new URLSearchParams({ pair: sortedPair });
      if (activeOrderId) params.set('orderId', activeOrderId);

      const res = await fetch(`${API_BASE}/api/deal?${params.toString()}`, {
        cache: 'no-store'
      });
      if (!res.ok) return;
      const data = await res.json();
      const deal = data?.deal;
      if (!deal || dealSyncInFlight) return;

      if (deal.partnerPhone || deal.phone) {
        syncCallButton(deal.partnerPhone || deal.phone);
      }

      const local = getLocalDealState();
      const localUpdatedAt = parseTimestamp(local.updatedAt);
      const serverStatus = String(deal.status || local.status || 'accepted');
      const serverUpdatedAt = parseTimestamp(deal.updatedAt);

      if (
        statusRank(local.status) > statusRank(serverStatus) &&
        Date.now() - localUpdatedAt < 60000
      ) {
        return;
      }
      if (serverUpdatedAt && localUpdatedAt && serverUpdatedAt < localUpdatedAt) {
        return;
      }

      if (deal.orderId && !activeOrderId) {
        activeOrderId = String(deal.orderId);
        dealStateKey = `${pairDealKey}_${activeOrderId}`;
      }

      const serverDeadline = parseTimestamp(deal.deadline) || parseTimestamp(local.deadline);
      const normalized = saveDealState({
        accepted:
          deal.accepted !== undefined
            ? Boolean(deal.accepted)
            : Boolean(local.accepted),
        status: serverStatus,
        orderId: deal.orderId || activeOrderId,
        orderSummary: deal.orderSummary || local.orderSummary || baseOrderSummary,
        deadline: serverDeadline,
        kahatReceivedAt: deal.kahatReceivedAt || local.kahatReceivedAt || null,
        moneyReceivedAt: deal.moneyReceivedAt || local.moneyReceivedAt || null,
        updatedAt: serverUpdatedAt || localUpdatedAt || Date.now()
      });

      if (JSON.stringify(local) !== JSON.stringify(normalized)) {
        updateTimerUI();
      }
    } catch (_) {}
  }

  function updateTimerUI() {
    const dealState = getLocalDealState();
    const status = String(dealState.status || '').toLowerCase();
    const isKahatReceived = status === 'kahat_received';
    const isCompleted = status === 'completed' || status === 'money_received';
    const summary = dealState.orderSummary || baseOrderSummary;

    if (isCompleted) {
      if (countdownEl) countdownEl.style.display = 'none';
      if (endDealBtn) endDealBtn.style.display = 'none';
      if (receivedMoneyBtn) receivedMoneyBtn.style.display = 'none';
      if (orderBadgeEl) orderBadgeEl.textContent = `${summary} • Completed`;
      return;
    }

    if (!dealState.accepted && !isKahatReceived) {
      if (countdownEl) countdownEl.style.display = 'none';
      if (endDealBtn) endDealBtn.style.display = 'none';
      if (receivedMoneyBtn) receivedMoneyBtn.style.display = 'none';
      return;
    }

    if (orderBadgeEl) {
      orderBadgeEl.textContent = isKahatReceived
        ? `${summary} • Kahat Received (24h)`
        : summary;
    }

    const deadlineMs = parseTimestamp(dealState.deadline);
    const hasDeadline = deadlineMs > 0;
    const distance = hasDeadline ? deadlineMs - Date.now() : 0;
    const clamped = Math.max(0, distance);

    if (countdownEl) {
      if (!hasDeadline) {
        countdownEl.style.display = 'none';
      } else {
        const hours = Math.floor(clamped / (1000 * 60 * 60));
        const minutes = Math.floor((clamped % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((clamped % (1000 * 60)) / 1000);
        const formatted =
          String(hours).padStart(2, '0') +
          ':' +
          String(minutes).padStart(2, '0') +
          ':' +
          String(seconds).padStart(2, '0');
        countdownEl.textContent = isKahatReceived ? `24h: ${formatted}` : formatted;
        countdownEl.style.display = 'inline-block';
      }
    }

    if (endDealBtn) {
      endDealBtn.style.display = isDealer && !isKahatReceived ? 'inline-block' : 'none';
      endDealBtn.disabled = isKahatReceived || dealSyncInFlight;
    }

    if (receivedMoneyBtn) {
      const showFarmerMoneyBtn = isFarmer && isKahatReceived;
      receivedMoneyBtn.style.display = showFarmerMoneyBtn ? 'inline-block' : 'none';
      receivedMoneyBtn.disabled = !showFarmerMoneyBtn || dealSyncInFlight;
    }
  }

  // --- Partner Orders Panel ---
  function computeOrderFees(order, qty) {
    const totalQty = Math.max(1, Number(order.quantity) || 1);
    const totalAmount = Number(order.amount) || 0;
    const totalFee = Number(order.fee) || 0;

    const subtotal = totalAmount > 0 ? Math.round((totalAmount / totalQty) * qty) : 0;
    const fee =
      totalFee > 0
        ? Math.max(1, Math.round((totalFee / totalQty) * qty))
        : qty * DEFAULT_FEE_PER_HQ;

    return { subtotal, fee };
  }

  function renderPartnerOrdersList() {
    if (!partnerOrdersPanel) return;

    if (cachedPartnerOrders.length === 0) {
      partnerOrdersPanel.innerHTML = `<small style="color:#ccc;">No available orders found for ${partner}.</small>`;
      return;
    }

    partnerOrdersPanel.innerHTML = '';
    cachedPartnerOrders.forEach((o) => {
      const row = document.createElement('div');
      row.className = 'partner-order-row';

      const info = document.createElement('div');
      const summary = `${o.item || 'Crop'} • ${o.quantity} hq • ${o.amount || 0} ETB`;
      info.innerHTML = `<strong>${o.id}</strong><br><small style="color:#ccc;">${summary}</small>`;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'partner-order-use-btn';
      btn.textContent = 'Use Order';
      btn.addEventListener('click', () => openOrderQuantityStep(o));

      row.append(info, btn);
      partnerOrdersPanel.appendChild(row);
    });
  }

  function openOrderQuantityStep(order) {
    if (!partnerOrdersPanel) return;
    const maxQty = Math.max(1, Number(order.quantity) || 1);

    partnerOrdersPanel.innerHTML = `
      <div class="order-accept-box">
        <h4>Step 1: How much do you want to take? (${order.id})</h4>
        <small style="color:#ccc;">${order.item || 'Crop'} • Available: <strong>${maxQty} hq</strong> • ${order.price || ''}</small>
        <div class="order-accept-row">
          <input type="number" id="acceptQtyInput" min="1" max="${maxQty}" value="${maxQty}" />
          <button type="button" class="partner-order-use-btn" id="continueToFeeBtn">Continue to Fee</button>
          <button type="button" class="order-secondary-btn" id="cancelOrderStepBtn">Back</button>
        </div>
        <small id="qtyStepError" style="color:#ff6b6b; display:block; margin-top:6px;"></small>
      </div>
    `;

    const qtyInput = document.getElementById('acceptQtyInput');
    const errEl = document.getElementById('qtyStepError');

    document
      .getElementById('cancelOrderStepBtn')
      ?.addEventListener('click', renderPartnerOrdersList);
    document.getElementById('continueToFeeBtn')?.addEventListener('click', () => {
      const qty = Number(qtyInput?.value);
      if (!qty || qty <= 0 || qty > maxQty) {
        if (errEl) {
          errEl.textContent = `Enter a quantity between 1 and ${maxQty} hq.`;
        }
        return;
      }
      openOrderFeeStep(order, qty);
    });
  }

  function openOrderFeeStep(order, qty) {
    if (!partnerOrdersPanel) return;
    const { subtotal, fee } = computeOrderFees(order, qty);

    partnerOrdersPanel.innerHTML = `
      <div class="order-accept-box">
        <h4>Step 2: Confirm Fee & Accept (${order.id})</h4>
        <div style="color:#ddd; line-height:1.5;">
          Quantity: <strong>${qty} hq</strong><br>
          Estimated Order Value: <strong>${subtotal.toLocaleString('en-US')} ETB</strong><br>
          Service Fee to Pay: <strong style="color:aqua;">${fee.toLocaleString('en-US')} ETB</strong>
        </div>
        <div class="order-accept-row">
          <button type="button" class="order-confirm-btn" id="confirmAcceptFeeBtn">Accept & Pay ${fee} ETB</button>
          <button type="button" class="order-secondary-btn" id="backToQtyBtn">Change Qty</button>
        </div>
        <small id="feeStepError" style="color:#ff6b6b; display:block; margin-top:6px;"></small>
      </div>
    `;

    document
      .getElementById('backToQtyBtn')
      ?.addEventListener('click', () => openOrderQuantityStep(order));
    document
      .getElementById('confirmAcceptFeeBtn')
      ?.addEventListener('click', async () => {
        const btn = document.getElementById('confirmAcceptFeeBtn');
        const errEl = document.getElementById('feeStepError');
        if (btn) btn.disabled = true;

        try {
          const res = await fetch(
            `${API_BASE}/api/orders/${encodeURIComponent(order.id)}/accept`,
            {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                userId: currentUser.id,
                phone: currentUser.phone || '',
                name: meLabel,
                dealerName: meLabel,
                dealerRole: isDualDealer ? 'addis_dealer' : userRole,
                quantity: qty,
                fee
              })
            }
          );

          const data = await res.json().catch(() => ({}));
          if (!res.ok) {
            if (errEl) errEl.textContent = data.error || 'Could not accept order.';
            if (btn) btn.disabled = false;
            return;
          }

          activeOrderId = String(order.id);
          dealStateKey = `${pairDealKey}_${activeOrderId}`;

          const summary = `${order.item || 'Crop'} • ${qty} hq • ${subtotal} ETB`;
          localStorage.setItem('chatOrderId', activeOrderId);
          localStorage.setItem(`cashCropActiveOrder_${sortedPair}`, activeOrderId);
          localStorage.setItem('chatOrder', summary);
          if (orderBadgeEl) orderBadgeEl.textContent = summary;

          const deadline = Date.now() + TWELVE_HOURS_MS;
          const dealState = saveDealState({
            accepted: true,
            status: 'accepted',
            orderId: activeOrderId,
            orderSummary: summary,
            deadline,
            updatedAt: Date.now()
          });

          await fetch(`${API_BASE}/api/deal`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              from: meLabel,
              to: partner,
              pair: sortedPair,
              orderId: activeOrderId,
              state: dealState
            })
          }).catch(() => {});

          await postChatMessage(
            `Accepted ${qty} hq of ${order.id} (${order.item || 'Crop'}) • Fee paid: ${fee} ETB.`
          );
          updateTimerUI();
          partnerOrdersPanel.classList.remove('open');
        } catch (_) {
          if (errEl) errEl.textContent = 'Network error while accepting order.';
          if (btn) btn.disabled = false;
        }
      });
  }

  async function togglePartnerOrders() {
    if (!partnerOrdersPanel) return;
    const isOpen = partnerOrdersPanel.classList.contains('open');
    if (isOpen) {
      partnerOrdersPanel.classList.remove('open');
      return;
    }

    partnerOrdersPanel.classList.add('open');
    partnerOrdersPanel.innerHTML =
      '<small style="color:#ccc;">Loading available orders...</small>';

    try {
      const res = await fetch(`${API_BASE}/api/orders`, { cache: 'no-store' });
      if (!res.ok) throw new Error('Failed to load orders');
      const allOrders = await res.json();

      cachedPartnerOrders = (Array.isArray(allOrders) ? allOrders : []).filter((o) => {
        const farmer = String(o.farmerName || '').trim().toLowerCase();
        const qty = Number(o.quantity) || 0;
        const status = String(o.status || 'available').toLowerCase();
        return farmer === themKey && qty > 0 && status === 'available';
      });

      renderPartnerOrdersList();
    } catch (_) {
      partnerOrdersPanel.innerHTML =
        '<small style="color:#ff6b6b;">Could not load orders right now.</small>';
    }
  }

  if (partnerHeaderTrigger) {
    partnerHeaderTrigger.addEventListener('click', togglePartnerOrders);
  }

  // --- Bridge: Sync 24h Kahat Receipt to Dealer Pending Payouts ---
  function getDealerPayoutStorageKeys() {
    const keys = new Set(['cashCropPendingPayouts_default']);
    const candidates = [
      currentUser.phone,
      currentUser.id,
      currentUser.name,
      currentUser.username,
      localStorage.getItem('userName'),
      localStorage.getItem('username'),
      partner
    ];
    candidates.forEach((val) => {
      const clean = String(val || '').trim().toLowerCase();
      if (clean) keys.add(`cashCropPendingPayouts_${clean}`);
    });
    return Array.from(keys);
  }

  function extractOrderPayoutDetails(summaryText, orderId) {
    const matched = cachedPartnerOrders.find(
      (o) => String(o.id) === String(orderId)
    );
    const qtyMatch = String(summaryText || '').match(/(\d+(?:\.\d+)?)\s*hq/i);
    const amtMatch = String(summaryText || '').match(/(\d[\d,]*(?:\.\d+)?)\s*ETB/i);

    const quantity = matched
      ? Number(matched.quantity) || 1
      : (qtyMatch ? Number(qtyMatch[1]) : 1);

    const amount = matched
      ? Number(matched.amount) || 0
      : (amtMatch ? Number(amtMatch[1].replace(/,/g, '')) : 0);

    const crop = matched?.item || String(summaryText || '').split('•')[0]?.trim() || 'Khat';
    return { quantity, amount, crop };
  }

  function upsertDealerPendingPayout(entry) {
    const keys = getDealerPayoutStorageKeys();
    const targetOrderId = String(entry.orderId || '').trim();

    keys.forEach((storageKey) => {
      const existing = safeParseJson(localStorage.getItem(storageKey), []);
      const list = Array.isArray(existing) ? existing : [];
      const filtered = targetOrderId
        ? list.filter((item) => String(item.orderId || '') !== targetOrderId)
        : list;

      if (entry.remove) {
        localStorage.setItem(storageKey, JSON.stringify(filtered));
        return;
      }

      filtered.unshift({
        id: entry.id || `payout_${targetOrderId || Date.now()}`,
        orderId: targetOrderId,
        farmerName: entry.farmerName || partner,
        crop: entry.crop || 'Khat',
        quantity: Number(entry.quantity) || 1,
        amount: Math.max(0, Number(entry.amount) || 0),
        status: 'received_pending_payout',
        receivedAt: entry.receivedAt,
        deadlineAt: entry.deadlineAt,
        deadline: entry.deadlineText
      });
      localStorage.setItem(storageKey, JSON.stringify(filtered.slice(0, 100)));
    });
  }

  if (endDealBtn) {
    endDealBtn.addEventListener('click', async () => {
      if (!isDealer || dealSyncInFlight) return;
      if (
        !confirm(
          'Are you sure you have received your khat? This starts the 24-hour countdown.'
        )
      ) {
        return;
      }

      dealSyncInFlight = true;
      const now = Date.now();
      const deadline = now + KAHAT_WINDOW_MS;
      const targetOrderId = activeOrderId || 'default_deal';

      const receivedState = saveDealState({
        accepted: true,
        status: 'kahat_received',
        orderId: targetOrderId,
        orderSummary: getLocalDealState().orderSummary || baseOrderSummary,
        deadline,
        kahatReceivedAt: new Date(now).toISOString(),
        updatedAt: now
      });

      const summaryForPayout = receivedState.orderSummary || baseOrderSummary;
      const details = extractOrderPayoutDetails(summaryForPayout, targetOrderId);
      const deadlineClock = new Date(deadline).toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit'
      });

      upsertDealerPendingPayout({
        orderId: targetOrderId,
        farmerName: partner,
        crop: details.crop,
        quantity: details.quantity,
        amount: details.amount,
        receivedAt: now,
        deadlineAt: deadline,
        deadlineText: `24h (until ${deadlineClock})`
      });

      endDealBtn.disabled = true;
      updateTimerUI();

      try {
        const res = await fetch(`${API_BASE}/api/deal`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            from: meLabel,
            to: partner,
            pair: sortedPair,
            orderId: targetOrderId,
            accepted: true,
            status: 'kahat_received',
            deadline,
            orderSummary: receivedState.orderSummary,
            updatedAt: now,
            state: receivedState
          })
        });

        if (res.ok) {
          const data = await res.json().catch(() => ({}));
          if (data?.deal) {
            const syncedDeadline = parseTimestamp(data.deal.deadline) || deadline;
            saveDealState({
              accepted: true,
              status: 'kahat_received',
              orderId: data.deal.orderId || targetOrderId,
              orderSummary: data.deal.orderSummary || receivedState.orderSummary,
              deadline: syncedDeadline,
              kahatReceivedAt:
                data.deal.kahatReceivedAt || receivedState.kahatReceivedAt,
              updatedAt: parseTimestamp(data.deal.updatedAt) || now
            });
            upsertDealerPendingPayout({
              orderId: data.deal.orderId || targetOrderId,
              farmerName: partner,
              crop: details.crop,
              quantity: details.quantity,
              amount: details.amount,
              receivedAt: now,
              deadlineAt: syncedDeadline,
              deadlineText: `24h (until ${new Date(syncedDeadline).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })})`
            });
            updateTimerUI();
          }
        }

        fetch(`${API_BASE}/api/payouts/pending`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            orderId: targetOrderId,
            dealerName: isDealer ? meLabel : partner,
            farmerName: isFarmer ? meLabel : partner,
            crop: details.crop,
            quantity: details.quantity,
            amount: details.amount,
            receivedAt: now,
            deadlineAt: deadline
          })
        }).catch(() => {});
      } catch (err) {
        console.error('Failed to sync kahat_received:', err);
      } finally {
        dealSyncInFlight = false;
        updateTimerUI();
      }
    });
  }

  if (receivedMoneyBtn) {
    receivedMoneyBtn.addEventListener('click', async () => {
      if (!isFarmer || dealSyncInFlight) return;
      if (
        !confirm(
          'Confirm that you have received your money? This stops the 24-hour countdown and completes the deal.'
        )
      ) {
        return;
      }

      dealSyncInFlight = true;
      const now = Date.now();
      const targetOrderId = activeOrderId || 'default_deal';
      const stoppedState = saveDealState({
        accepted: false,
        status: 'completed',
        orderId: targetOrderId,
        orderSummary: getLocalDealState().orderSummary || baseOrderSummary,
        deadline: 0,
        moneyReceivedAt: new Date(now).toISOString(),
        updatedAt: now
      });

      upsertDealerPendingPayout({
        orderId: targetOrderId,
        remove: true
      });

      receivedMoneyBtn.disabled = true;
      updateTimerUI();

      try {
        await fetch(`${API_BASE}/api/deal/stop`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            from: meLabel,
            to: partner,
            pair: sortedPair,
            orderId: targetOrderId,
            status: 'completed',
            updatedAt: now,
            state: stoppedState
          })
        });
      } catch (err) {
        console.error('Failed to stop 24h countdown on Received My Money:', err);
      } finally {
        dealSyncInFlight = false;
        updateTimerUI();
      }
    });
  }

  if (chatForm && messageInput) {
    chatForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const text = messageInput.value.trim();
      if (!text) return;
      messageInput.value = '';
      await postChatMessage(text);
    });
  }

  window.addEventListener('storage', (e) => {
    if (e.key === chatStorageKey) {
      renderMessages();
    } else if (
      e.key === dealStateKey ||
      e.key === pairDealKey ||
      e.key?.startsWith(`${pairDealKey}_`)
    ) {
      updateTimerUI();
    }
  });

  function resolveBackUrl() {
    const explicitReturn =
      urlParams.get('returnTo') || sessionStorage.getItem('chatReturnTo') || '';
    if (explicitReturn && explicitReturn.startsWith('/')) {
      return explicitReturn;
    }

    const ref = document.referrer || '';
    if (ref.includes('admin')) {
      return ref.includes('#') ? ref : `${ref}#partners`;
    }

    if (userRole === 'admin') {
      return '/admin.html#partners';
    }

    if (isDualDealer) {
      return '/masala_hirna/mhd.html#partners';
    }

    const folder = userArea === 'hirna' ? 'hirna' : 'masala';
    const prefix = userArea === 'hirna' ? 'h' : 'm';
    const suffix = isDealer ? 'd' : 'f';
    return `${folder}/${prefix}${suffix}.html#partners`;
  }

  if (backDashboardBtn) {
    backDashboardBtn.addEventListener('click', (e) => {
      e.preventDefault();
      window.location.href = resolveBackUrl();
    });
  }

  initPeer();
  renderMessages();
  updateTimerUI();
  syncMessagesFromServer();
  syncDealFromServer();

  setInterval(() => {
    if (!document.hidden) updateTimerUI();
  }, 1000);

  setInterval(() => {
    syncMessagesFromServer();
    syncDealFromServer();
  }, 7000);
})();