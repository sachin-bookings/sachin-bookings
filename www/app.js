(() => {
  'use strict';

  const DB_NAME = 'sachin_wedding_bookings_db';
  const DB_VERSION = 1;
  const STORE_BOOKINGS = 'bookings';
  const LS_FALLBACK_KEY = 'sachin_bookings_fallback_v1';
  const LS_SETTINGS_KEY = 'sachin_bookings_settings_v1';

  const EVENT_TYPES = [
    'Wedding',
    'Pre-Wedding',
    'Haldi-Mehndi',
    'Birthday',
    'Corporate Event',
    'Other'
  ];

  const SERVICE_GROUPS = [
    {
      id: 'photo',
      titleEn: 'Photo & Video',
      titleHi: 'फोटो और वीडियो',
      items: ['Photography', 'Videography', 'Drone Shoot', 'Cinematic Video', 'Live Telecast']
    },
    {
      id: 'sound',
      titleEn: 'DJ & Band',
      titleHi: 'डीजे और बैंड',
      items: ['DJ', 'DJ On Wheels', 'Dhol & Band']
    },
    {
      id: 'decor',
      titleEn: 'Decoration',
      titleHi: 'डेकोरेशन / सजावट',
      items: [
        'Open Ground Stage',
        'Mirror Entry',
        'Fog Entry',
        'Balloon Decoration',
        'Haldi-Mehndi Decoration',
        'Ghar ki Sajawat'
      ]
    },
    {
      id: 'cars_fun',
      titleEn: 'Cars & Kids / Entry Fun',
      titleHi: 'कार और मनोरंजन',
      items: ['BMW Car', 'Car Services', 'Motu Patlu', 'Panda', 'Gorilla', 'Jumping Bouncing Jhula']
    }
  ];

  const ALL_SERVICES = SERVICE_GROUPS.flatMap((g) => g.items);

  const DEFAULT_LIMITED_ITEMS = [
    'BMW Car',
    'DJ On Wheels',
    'Jumping Bouncing Jhula',
    'Gorilla',
    'Panda',
    'Motu Patlu'
  ];

  const I18N = {
    en: {
      appTitle: 'Sachin Bookings',
      install: 'Install',
      statMonth: 'This Month',
      statUpcoming: 'Upcoming',
      statBalance: 'Pending ₹',
      today: 'Today',
      confirmed: 'Confirmed',
      enquiry: 'Enquiry',
      completed: 'Completed',
      cancelled: 'Cancelled',
      conflictShort: 'Item Clash',
      addForDate: '+ Book This Date',
      searchPlaceholder: 'Search name, phone, venue, service...',
      filterUpcoming: 'Upcoming',
      filterSoon: 'Today & Tomorrow',
      filterDue: 'Pending ₹',
      filterAll: 'All',
      newBooking: 'New Booking',
      editBooking: 'Edit Booking',
      clearForm: 'Clear',
      secCustomer: '1. Customer Details',
      lblName: 'Customer Name',
      lblPhone: 'Mobile Number',
      lblAltPhone: 'Alt. Phone',
      lblVenue: 'Venue / Address',
      secEvent: '2. Event & Date',
      lblDate: 'Event Date',
      lblSlot: 'Time Slot',
      lblEventType: 'Event Type',
      secServices: '3. Select Services',
      lblNotes: 'Extra Notes / Custom Items',
      secPayment: '4. Payment & Status',
      lblTotal: 'Total Amount (₹)',
      lblAdvance: 'Advance Paid (₹)',
      lblBalance: 'Balance Remaining:',
      lblPayMode: 'Payment Mode',
      lblStatus: 'Booking Status',
      cancel: 'Cancel',
      saveBooking: 'Save Booking',
      installGuideTitle: 'Install as Phone App',
      installGuideDesc:
        'To run like a phone app, open your browser menu and tap "Add to Home Screen" or "Install App". Once installed, it works offline too!',
      installNow: 'Install App Now',
      conflictSettingsTitle: 'Double-Booking Alert Items',
      conflictSettingsDesc:
        'Keep limited items ticked — you will get a warning if the same item is booked twice on the same date:',
      backupTitle: 'Backup & Data Tools',
      exportJson: 'Export Backup (.json)',
      importJson: 'Restore Backup (.json)',
      exportCsv: 'Export Excel (.csv)',
      loadDemo: 'Load Sample Data',
      clearAll: 'Delete All Data',
      navCalendar: 'Calendar',
      navBookings: 'Bookings',
      navAdd: 'Add',
      navMore: 'Tools',
      noBookingsDay: 'No bookings on this date yet.',
      noBookingsList: 'No matching bookings found.',
      booked: 'Booked',
      free: 'Free'
    },
    hi: {
      appTitle: 'सचिन बुकिंग्स',
      install: 'इंस्टॉल',
      statMonth: 'इस महीने',
      statUpcoming: 'आने वाली',
      statBalance: 'बकाया ₹',
      today: 'आज',
      confirmed: 'पक्की बुकिंग',
      enquiry: 'पूछताछ',
      completed: 'पूरा हुआ',
      cancelled: 'रद्द',
      conflictShort: 'आइटम टकराव',
      addForDate: '+ इस तारीख को बुक करें',
      searchPlaceholder: 'नाम, नंबर, जगह या सर्विस खोजें...',
      filterUpcoming: 'आने वाली',
      filterSoon: 'आज और कल',
      filterDue: 'बकाया ₹',
      filterAll: 'सभी',
      newBooking: 'नई बुकिंग जोड़ें',
      editBooking: 'बुकिंग बदलें',
      clearForm: 'साफ करें',
      secCustomer: '1. ग्राहक की जानकारी',
      lblName: 'ग्राहक का नाम',
      lblPhone: 'मोबाइल नंबर',
      lblAltPhone: 'दूसरा नंबर',
      lblVenue: 'जगह / गेस्ट हाउस',
      secEvent: '2. तारीख और कार्यक्रम',
      lblDate: 'बुकिंग की तारीख',
      lblSlot: 'समय',
      lblEventType: 'कार्यक्रम का प्रकार',
      secServices: '3. सेवाएं चुनें',
      lblNotes: 'अन्य जानकारी / नोट्स',
      secPayment: '4. पेमेंट और स्टेटस',
      lblTotal: 'कुल रकम (₹)',
      lblAdvance: 'एडवांस मिला (₹)',
      lblBalance: 'बकाया रकम:',
      lblPayMode: 'पेमेंट का माध्यम',
      lblStatus: 'बुकिंग स्टेटस',
      cancel: 'रद्द करें',
      saveBooking: 'बुकिंग सेव करें',
      installGuideTitle: 'फोन में ऐप की तरह इंस्टॉल करें',
      installGuideDesc:
        'फोन में ऐप की तरह चलाने के लिए ब्राउज़र के मेन्यू में "Add to Home Screen" या "Install App" दबाएं। इसके बाद यह बिना इंटरनेट के भी चलेगा!',
      installNow: 'अभी ऐप इंस्टॉल करें',
      conflictSettingsTitle: 'डबल-बुकिंग अलर्ट आइटम',
      conflictSettingsDesc:
        'जिन चीजों की संख्या सीमित है उन्हें चुनें — एक ही तारीख पर दोबारा बुक होने पर चेतावनी दिखेगी:',
      backupTitle: 'बैकअप और डेटा टूल्स',
      exportJson: 'बैकअप डाउनलोड (.json)',
      importJson: 'बैकअप वापस लाएं (.json)',
      exportCsv: 'एक्सेल फाइल (.csv)',
      loadDemo: 'डेमो बुकिंग डालें',
      clearAll: 'सारा डेटा हटाएं',
      navCalendar: 'कैलेंडर',
      navBookings: 'बुकिंग्स',
      navAdd: 'जोड़ें',
      navMore: 'सेटिंग्स',
      noBookingsDay: 'इस तारीख को अभी कोई बुकिंग नहीं है।',
      noBookingsList: 'कोई बुकिंग नहीं मिली।',
      booked: 'बुक है',
      free: 'खाली'
    }
  };

  // App state
  const state = {
    bookings: [],
    currentView: 'calendar',
    calYear: new Date().getFullYear(),
    calMonth: new Date().getMonth(),
    selectedDate: toIsoDate(new Date()),
    bookingFilter: 'upcoming',
    searchQuery: '',
    selectedEventType: 'Wedding',
    selectedServices: new Set(),
    settings: loadSettings(),
    deferredInstallPrompt: null,
    db: null
  };

  function toIsoDate(d) {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function addDaysIso(iso, days) {
    const [y, m, d] = iso.split('-').map(Number);
    const dt = new Date(y, m - 1, d + days);
    return toIsoDate(dt);
  }

  function formatDisplayDate(iso) {
    if (!iso) return '';
    const [y, m, d] = iso.split('-').map(Number);
    const dt = new Date(y, m - 1, d);
    return dt.toLocaleDateString(state.settings.lang === 'hi' ? 'hi-IN' : 'en-IN', {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  }

  function formatINR(num) {
    const n = Number(num) || 0;
    return '₹' + n.toLocaleString('en-IN');
  }

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function loadSettings() {
    try {
      const raw = localStorage.getItem(LS_SETTINGS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          lang: parsed.lang === 'hi' ? 'hi' : 'en',
          limitedItems: Array.isArray(parsed.limitedItems)
            ? parsed.limitedItems
            : [...DEFAULT_LIMITED_ITEMS]
        };
      }
    } catch (_) {
      // ignore storage errors
    }
    return { lang: 'en', limitedItems: [...DEFAULT_LIMITED_ITEMS] };
  }

  function saveSettings() {
    try {
      localStorage.setItem(LS_SETTINGS_KEY, JSON.stringify(state.settings));
    } catch (_) {
      // ignore
    }
  }

  // IndexedDB helpers with localStorage fallback
  function openDb() {
    return new Promise((resolve) => {
      if (!('indexedDB' in window)) {
        resolve(null);
        return;
      }
      const req = indexedDB.open(DB_NAME, DB_VERSION);
      req.onupgradeneeded = (e) => {
        const db = e.target.result;
        if (!db.objectStoreNames.contains(STORE_BOOKINGS)) {
          db.createObjectStore(STORE_BOOKINGS, { keyPath: 'id' });
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    });
  }

  async function loadAllBookings() {
    if (state.db) {
      return new Promise((resolve) => {
        const tx = state.db.transaction(STORE_BOOKINGS, 'readonly');
        const store = tx.objectStore(STORE_BOOKINGS);
        const req = store.getAll();
        req.onsuccess = () => {
          const rows = Array.isArray(req.result) ? req.result : [];
          syncFallbackStorage(rows);
          resolve(rows);
        };
        req.onerror = () => resolve(readFallbackStorage());
      });
    }
    return readFallbackStorage();
  }

  function readFallbackStorage() {
    try {
      const raw = localStorage.getItem(LS_FALLBACK_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (_) {
      return [];
    }
  }

  function syncFallbackStorage(rows) {
    try {
      localStorage.setItem(LS_FALLBACK_KEY, JSON.stringify(rows));
    } catch (_) {
      // ignore quota errors
    }
  }

  async function putBooking(booking) {
    if (state.db) {
      await new Promise((resolve) => {
        const tx = state.db.transaction(STORE_BOOKINGS, 'readwrite');
        tx.objectStore(STORE_BOOKINGS).put(booking);
        tx.oncomplete = resolve;
        tx.onerror = resolve;
      });
    }
    const idx = state.bookings.findIndex((b) => b.id === booking.id);
    if (idx >= 0) state.bookings[idx] = booking;
    else state.bookings.push(booking);
    syncFallbackStorage(state.bookings);
  }

  async function removeBooking(id) {
    if (state.db) {
      await new Promise((resolve) => {
        const tx = state.db.transaction(STORE_BOOKINGS, 'readwrite');
        tx.objectStore(STORE_BOOKINGS).delete(id);
        tx.oncomplete = resolve;
        tx.onerror = resolve;
      });
    }
    state.bookings = state.bookings.filter((b) => b.id !== id);
    syncFallbackStorage(state.bookings);
  }

  async function replaceAllBookings(rows) {
    if (state.db) {
      await new Promise((resolve) => {
        const tx = state.db.transaction(STORE_BOOKINGS, 'readwrite');
        const store = tx.objectStore(STORE_BOOKINGS);
        store.clear();
        rows.forEach((r) => store.put(r));
        tx.oncomplete = resolve;
        tx.onerror = resolve;
      });
    }
    state.bookings = rows;
    syncFallbackStorage(rows);
  }

  // Toast
  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add('hidden'), 2600);
  }

  // Translation
  function t(key) {
    return (I18N[state.settings.lang] && I18N[state.settings.lang][key]) || I18N.en[key] || key;
  }

  function applyTranslations() {
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      el.textContent = t(key);
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      el.setAttribute('placeholder', t(key));
    });
    document.getElementById('btn-lang').textContent =
      state.settings.lang === 'en' ? 'हिंदी' : 'English';
    renderServicesGroups();
    renderAll();
  }

  // Conflict detection
  function getDateConflicts(dateIso, servicesArray, ignoreId = null) {
    const limitedSet = new Set(state.settings.limitedItems);
    const wanted = (servicesArray || []).filter((s) => limitedSet.has(s));
    if (!dateIso || wanted.length === 0) return [];

    const clashes = [];
    const activeOnDate = state.bookings.filter(
      (b) => b.date === dateIso && b.status !== 'cancelled' && b.id !== ignoreId
    );
    activeOnDate.forEach((other) => {
      const shared = (other.services || []).filter((s) => wanted.includes(s));
      if (shared.length > 0) {
        clashes.push({ booking: other, items: shared });
      }
    });
    return clashes;
  }

  function dayHasInternalClash(dateIso) {
    const limitedSet = new Set(state.settings.limitedItems);
    const seen = new Set();
    const active = state.bookings.filter((b) => b.date === dateIso && b.status !== 'cancelled');
    for (const b of active) {
      for (const s of b.services || []) {
        if (limitedSet.has(s)) {
          if (seen.has(s)) return true;
          seen.add(s);
        }
      }
    }
    return false;
  }

  // View switching
  function switchView(viewName) {
    state.currentView = viewName;
    document.querySelectorAll('.view').forEach((v) => v.classList.remove('active'));
    document.getElementById(`view-${viewName}`).classList.add('active');
    document.querySelectorAll('.nav-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.view === viewName);
    });
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  // Stats
  function renderStats() {
    const todayIso = toIsoDate(new Date());
    const monthPrefix = `${state.calYear}-${String(state.calMonth + 1).padStart(2, '0')}`;
    const active = state.bookings.filter((b) => b.status !== 'cancelled');

    const monthCount = active.filter((b) => b.date && b.date.startsWith(monthPrefix)).length;
    const upcomingCount = active.filter((b) => b.date >= todayIso).length;
    const pendingSum = active.reduce((acc, b) => {
      const due = Math.max(0, (Number(b.total) || 0) - (Number(b.advance) || 0));
      return acc + due;
    }, 0);

    document.getElementById('stat-month-count').textContent = String(monthCount);
    document.getElementById('stat-upcoming-count').textContent = String(upcomingCount);
    document.getElementById('stat-pending-amount').textContent = formatINR(pendingSum);
  }

  // Calendar rendering
  function renderCalendar() {
    const monthDate = new Date(state.calYear, state.calMonth, 1);
    const monthTitle = monthDate.toLocaleDateString(
      state.settings.lang === 'hi' ? 'hi-IN' : 'en-IN',
      { month: 'long', year: 'numeric' }
    );
    document.getElementById('cal-month-btn').textContent = monthTitle;

    const grid = document.getElementById('cal-grid');
    grid.innerHTML = '';

    const firstWeekday = monthDate.getDay();
    const daysInMonth = new Date(state.calYear, state.calMonth + 1, 0).getDate();
    const todayIso = toIsoDate(new Date());

    // Group active bookings by date for this month
    const monthPrefix = `${state.calYear}-${String(state.calMonth + 1).padStart(2, '0')}`;
    const byDate = {};
    state.bookings.forEach((b) => {
      if (!b.date || !b.date.startsWith(monthPrefix) || b.status === 'cancelled') return;
      if (!byDate[b.date]) byDate[b.date] = [];
      byDate[b.date].push(b);
    });

    for (let i = 0; i < firstWeekday; i++) {
      const empty = document.createElement('div');
      empty.className = 'cal-cell empty';
      grid.appendChild(empty);
    }

    for (let day = 1; day <= daysInMonth; day++) {
      const iso = `${monthPrefix}-${String(day).padStart(2, '0')}`;
      const list = byDate[iso] || [];
      const hasClash = list.length > 1 && dayHasInternalClash(iso);
      const hasConfirmed = list.some((b) => b.status === 'confirmed' || b.status === 'completed');

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'cal-cell';
      if (iso === todayIso) btn.classList.add('today');
      if (iso === state.selectedDate) btn.classList.add('selected');
      if (hasClash) btn.classList.add('has-conflict');

      let indicatorHtml = '';
      if (list.length > 0) {
        const pillClass = hasClash
          ? 'conflict'
          : hasConfirmed
          ? ''
          : 'enquiry-only';
        indicatorHtml = `<span class="cal-count-pill ${pillClass}">${list.length}</span>`;
      }

      btn.innerHTML = `<span class="cal-day-num">${day}</span>${indicatorHtml}`;
      btn.addEventListener('click', () => {
        state.selectedDate = iso;
        renderCalendar();
        renderDayPanel();
      });
      grid.appendChild(btn);
    }
  }

  function renderDayPanel() {
    const iso = state.selectedDate;
    document.getElementById('selected-date-title').textContent = formatDisplayDate(iso);

    const dayBookings = state.bookings
      .filter((b) => b.date === iso)
      .sort((a, b) => (a.status === 'cancelled' ? 1 : -1));

    const activeBookings = dayBookings.filter((b) => b.status !== 'cancelled');
    const subWord = state.settings.lang === 'hi' ? 'बुकिंग' : 'booking(s)';
    document.getElementById('selected-date-sub').textContent = `${activeBookings.length} ${subWord}`;

    // Availability strip for limited items
    const availEl = document.getElementById('day-availability');
    const bookedServices = new Set();
    activeBookings.forEach((b) => (b.services || []).forEach((s) => bookedServices.add(s)));

    availEl.innerHTML = state.settings.limitedItems
      .map((item) => {
        const isBusy = bookedServices.has(item);
        const label = isBusy ? `${item}: ${t('booked')}` : `${item}: ${t('free')}`;
        return `<span class="avail-tag ${isBusy ? 'busy' : 'free'}">${escapeHtml(label)}</span>`;
      })
      .join('');

    const listEl = document.getElementById('day-bookings-list');
    if (dayBookings.length === 0) {
      listEl.innerHTML = `<div class="empty-state">${escapeHtml(t('noBookingsDay'))}</div>`;
      return;
    }

    listEl.innerHTML = '';
    dayBookings.forEach((b) => listEl.appendChild(createBookingCard(b)));
  }

  function createBookingCard(b) {
    const card = document.createElement('article');
    card.className = `booking-card status-${b.status || 'confirmed'}`;
    const total = Number(b.total) || 0;
    const adv = Number(b.advance) || 0;
    const due = Math.max(0, total - adv);

    const statusLabel = t(b.status || 'confirmed');
    const servicesHtml = (b.services || [])
      .slice(0, 5)
      .map((s) => `<span class="service-tag">${escapeHtml(s)}</span>`)
      .join('');
    const moreCount = (b.services || []).length - 5;
    const moreHtml = moreCount > 0 ? `<span class="service-tag">+${moreCount}</span>` : '';

    card.innerHTML = `
      <div class="bc-top">
        <div>
          <h3 class="bc-name">${escapeHtml(b.name)}</h3>
          <div class="bc-meta">
            📅 ${escapeHtml(formatDisplayDate(b.date))} • ${escapeHtml(b.eventType || 'Event')}
            ${b.slot ? `(${escapeHtml(b.slot)})` : ''}
          </div>
          ${b.venue ? `<div class="bc-meta">📍 ${escapeHtml(b.venue)}</div>` : ''}
        </div>
        <span class="status-badge badge-${escapeHtml(b.status || 'confirmed')}">${escapeHtml(statusLabel)}</span>
      </div>
      ${servicesHtml ? `<div class="service-tags">${servicesHtml}${moreHtml}</div>` : ''}
      <div class="bc-pay-row">
        <span>Total: <strong>${formatINR(total)}</strong> • Adv: ${formatINR(adv)}</span>
        <span class="${due > 0 ? 'due-pill' : 'paid-pill'}">
          ${due > 0 ? `Due: ${formatINR(due)}` : 'Full Paid'}
        </span>
      </div>
    `;

    card.addEventListener('click', () => openDetailModal(b.id));
    return card;
  }

  // All Bookings View
  function renderBookingsList() {
    const todayIso = toIsoDate(new Date());
    const tomorrowIso = addDaysIso(todayIso, 1);
    const q = state.searchQuery.trim().toLowerCase();

    let rows = [...state.bookings];

    // Filter
    switch (state.bookingFilter) {
      case 'upcoming':
        rows = rows.filter((b) => b.date >= todayIso && b.status !== 'cancelled');
        break;
      case 'today_tomorrow':
        rows = rows.filter(
          (b) => (b.date === todayIso || b.date === tomorrowIso) && b.status !== 'cancelled'
        );
        break;
      case 'pending_payment':
        rows = rows.filter(
          (b) => b.status !== 'cancelled' && (Number(b.total) || 0) > (Number(b.advance) || 0)
        );
        break;
      case 'confirmed':
        rows = rows.filter((b) => b.status === 'confirmed');
        break;
      case 'enquiry':
        rows = rows.filter((b) => b.status === 'enquiry');
        break;
      default:
        break;
    }

    // Search
    if (q) {
      rows = rows.filter((b) => {
        const hay = [
          b.name,
          b.phone,
          b.altPhone,
          b.venue,
          b.eventType,
          b.notes,
          b.date,
          ...(b.services || [])
        ]
          .join(' ')
          .toLowerCase();
        return hay.includes(q);
      });
    }

    rows.sort((a, b) => (a.date || '').localeCompare(b.date || ''));

    const listEl = document.getElementById('all-bookings-list');
    if (rows.length === 0) {
      listEl.innerHTML = `<div class="empty-state">${escapeHtml(t('noBookingsList'))}</div>`;
      return;
    }

    listEl.innerHTML = '';
    rows.forEach((b) => listEl.appendChild(createBookingCard(b)));
  }

  // Form Rendering
  function renderEventTypeChips() {
    const wrap = document.getElementById('event-type-chips');
    wrap.innerHTML = '';
    EVENT_TYPES.forEach((type) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `select-chip ${state.selectedEventType === type ? 'selected' : ''}`;
      btn.textContent = type;
      btn.addEventListener('click', () => {
        state.selectedEventType = type;
        renderEventTypeChips();
      });
      wrap.appendChild(btn);
    });
  }

  function renderServicesGroups() {
    const wrap = document.getElementById('services-groups');
    wrap.innerHTML = '';
    SERVICE_GROUPS.forEach((group) => {
      const block = document.createElement('div');
      block.className = 'service-group-block';
      const title = state.settings.lang === 'hi' ? group.titleHi : group.titleEn;
      block.innerHTML = `<h4 class="service-group-title">${escapeHtml(title)}</h4>`;
      const grid = document.createElement('div');
      grid.className = 'chip-grid';

      group.items.forEach((item) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `select-chip ${state.selectedServices.has(item) ? 'selected' : ''}`;
        btn.textContent = item;
        btn.addEventListener('click', () => {
          if (state.selectedServices.has(item)) state.selectedServices.delete(item);
          else state.selectedServices.add(item);
          renderServicesGroups();
          updateFormConflictBanner();
        });
        grid.appendChild(btn);
      });

      block.appendChild(grid);
      wrap.appendChild(block);
    });
  }

  function updateBalancePreview() {
    const total = Number(document.getElementById('field-total').value) || 0;
    const adv = Number(document.getElementById('field-advance').value) || 0;
    const due = Math.max(0, total - adv);
    document.getElementById('preview-balance').textContent = formatINR(due);
  }

  function updateFormConflictBanner() {
    const banner = document.getElementById('conflict-banner');
    const dateIso = document.getElementById('field-date').value;
    const editId = document.getElementById('field-id').value || null;
    const status = document.getElementById('field-status').value;

    if (status === 'cancelled') {
      banner.classList.add('hidden');
      return;
    }

    const clashes = getDateConflicts(dateIso, [...state.selectedServices], editId);
    if (clashes.length === 0) {
      banner.classList.add('hidden');
      banner.innerHTML = '';
      return;
    }

    const lines = clashes.map(
      (c) =>
        `⚠️ <strong>${escapeHtml(c.items.join(', '))}</strong> already booked on this date by <strong>${escapeHtml(c.booking.name)}</strong> (${escapeHtml(c.booking.phone)})`
    );
    banner.innerHTML = lines.join('<br/>');
    banner.classList.remove('hidden');
  }

  function openNewBookingForm(prefillDate = null) {
    document.getElementById('booking-form').reset();
    document.getElementById('field-id').value = '';
    document.getElementById('form-heading').textContent = t('newBooking');
    document.getElementById('field-date').value = prefillDate || state.selectedDate || toIsoDate(new Date());
    document.getElementById('field-status').value = 'confirmed';
    state.selectedEventType = 'Wedding';
    state.selectedServices = new Set();
    renderEventTypeChips();
    renderServicesGroups();
    updateBalancePreview();
    updateFormConflictBanner();
    switchView('add');
  }

  function openEditBookingForm(booking) {
    document.getElementById('field-id').value = booking.id;
    document.getElementById('form-heading').textContent = t('editBooking');
    document.getElementById('field-name').value = booking.name || '';
    document.getElementById('field-phone').value = booking.phone || '';
    document.getElementById('field-alt-phone').value = booking.altPhone || '';
    document.getElementById('field-venue').value = booking.venue || '';
    document.getElementById('field-date').value = booking.date || toIsoDate(new Date());
    document.getElementById('field-slot').value = booking.slot || 'Night / Evening';
    document.getElementById('field-notes').value = booking.notes || '';
    document.getElementById('field-total').value = booking.total ?? '';
    document.getElementById('field-advance').value = booking.advance ?? '';
    document.getElementById('field-paymode').value = booking.payMode || 'Cash';
    document.getElementById('field-status').value = booking.status || 'confirmed';

    state.selectedEventType = booking.eventType || 'Wedding';
    state.selectedServices = new Set(booking.services || []);
    renderEventTypeChips();
    renderServicesGroups();
    updateBalancePreview();
    updateFormConflictBanner();
    closeDetailModal();
    switchView('add');
  }

  // Modal Details + WhatsApp + Print + Quick Pay
  function buildSlipText(b) {
    const total = Number(b.total) || 0;
    const adv = Number(b.advance) || 0;
    const due = Math.max(0, total - adv);

    const lines = [
      '*Sachin Wedding & Events Planner - Auraiya*',
      '--------------------------------',
      `नमस्ते *${b.name}* जी, आपकी बुकिंग की जानकारी:`,
      `📅 तारीख: *${formatDisplayDate(b.date)}* (${b.slot || 'Full Day'})`,
      `🎉 कार्यक्रम: ${b.eventType || 'Event'}`,
      b.venue ? `📍 जगह: ${b.venue}` : null,
      (b.services || []).length ? `✨ सेवाएं: ${b.services.join(', ')}` : null,
      `💰 कुल राशि: ${formatINR(total)}`,
      `✅ एडवांस: ${formatINR(adv)}`,
      `⏳ बकाया राशि: *${formatINR(due)}*`,
      `📌 स्टेटस: ${b.status === 'confirmed' ? 'Confirmed' : b.status}`,
      '--------------------------------',
      '📍 वृंदावन धाम गेस्ट हाउस के सामने, महावीर गंज, औरैया',
      '📞 8948375983 | IG: @sachin_wedding_planner_auraiya'
    ].filter(Boolean);

    return lines.join('\n');
  }

  function getWhatsAppPhone(phone) {
    const clean = String(phone || '').replace(/\D/g, '');
    if (clean.length === 10) return `91${clean}`;
    if (clean.length === 11 && clean.startsWith('0')) return `91${clean.slice(1)}`;
    return clean;
  }

  function buildWhatsAppUrl(b) {
    const waPhone = getWhatsAppPhone(b.phone);
    return `https://wa.me/${waPhone}?text=${encodeURIComponent(buildSlipText(b))}`;
  }

  function openWhatsAppForBooking(b) {
    const slipText = buildSlipText(b);
    const waPhone = getWhatsAppPhone(b.phone);
    if (window.AndroidBridge && typeof window.AndroidBridge.openWhatsApp === 'function') {
      window.AndroidBridge.openWhatsApp(waPhone, slipText);
    } else {
      window.open(buildWhatsAppUrl(b), '_blank', 'noopener');
    }
  }

  function closePostSaveModal() {
    document.getElementById('post-save-modal').classList.add('hidden');
  }

  function openPostSavePrompt(b, isEdit) {
    const isHi = state.settings.lang === 'hi';
    const title = isHi
      ? (isEdit ? 'बुकिंग अपडेट हो गई! ✅' : 'बुकिंग सेव हो गई! ✅')
      : (isEdit ? 'Booking Updated! ✅' : 'Booking Saved! ✅');
    const question = isHi
      ? `क्या <strong>${escapeHtml(b.name)}</strong> (${escapeHtml(b.phone)}) को WhatsApp पर बुकिंग स्लिप भेजनी है?`
      : `Send booking confirmation to <strong>${escapeHtml(b.name)}</strong> (${escapeHtml(b.phone)}) on WhatsApp?`;
    const sendLabel = isHi ? '💬 हाँ, WhatsApp भेजें' : '💬 Yes, Send WhatsApp';
    const laterLabel = isHi ? 'बाद में' : 'Later';

    const body = document.getElementById('post-save-modal-body');
    body.innerHTML = `
      <h2 style="margin:0 0 6px; color:var(--maroon); font-size:1.15rem;">${title}</h2>
      <p style="margin:0 0 12px; font-size:0.95rem; color:var(--text);">${question}</p>
      <div class="card" style="padding:10px 12px; margin-bottom:14px; background:var(--bg-elev); font-size:0.85rem;">
        <div>📅 <strong>${escapeHtml(formatDisplayDate(b.date))}</strong> • ${escapeHtml(b.eventType || 'Event')}</div>
        <div style="margin-top:4px;">💰 Total: <strong>${formatINR(b.total)}</strong> • Adv: ${formatINR(b.advance)} • Due: <strong>${formatINR(Math.max(0, (Number(b.total) || 0) - (Number(b.advance) || 0)))}</strong></div>
      </div>
      <div style="display:grid; grid-template-columns:1fr 1.6fr; gap:10px;">
        <button id="btn-post-later" type="button" class="btn-secondary">${laterLabel}</button>
        <button id="btn-post-whatsapp" type="button" class="btn-whatsapp">${sendLabel}</button>
      </div>
    `;

    document.getElementById('post-save-modal').classList.remove('hidden');
    document.getElementById('btn-post-later').addEventListener('click', closePostSaveModal);
    document.getElementById('btn-post-whatsapp').addEventListener('click', () => {
      closePostSaveModal();
      openWhatsAppForBooking(b);
    });
  }

  function printReceipt(b) {
    const total = Number(b.total) || 0;
    const adv = Number(b.advance) || 0;
    const due = Math.max(0, total - adv);
    const receiptEl = document.getElementById('print-receipt');

    receiptEl.innerHTML = `
      <div class="receipt-box">
        <div class="receipt-header">
          <h1>SACHIN WEDDING &amp; EVENTS PLANNER</h1>
          <p style="margin:4px 0;">वृंदावन धाम गेस्ट हाउस के सामने, महावीर गंज, औरैया (UP)</p>
          <p style="margin:2px 0;"><strong>Mobile: 8948375983</strong> • Instagram: @sachin_wedding_planner_auraiya</p>
        </div>
        <table class="receipt-table">
          <tr><th>Booking ID</th><td>${escapeHtml(b.id)}</td><th>Status</th><td>${escapeHtml((b.status || '').toUpperCase())}</td></tr>
          <tr><th>Customer</th><td>${escapeHtml(b.name)}</td><th>Phone</th><td>${escapeHtml(b.phone)}</td></tr>
          <tr><th>Event Date</th><td>${escapeHtml(formatDisplayDate(b.date))}</td><th>Time Slot</th><td>${escapeHtml(b.slot || '-')}</td></tr>
          <tr><th>Event Type</th><td>${escapeHtml(b.eventType || '-')}</td><th>Venue</th><td>${escapeHtml(b.venue || '-')}</td></tr>
          <tr><th>Services</th><td colspan="3">${escapeHtml((b.services || []).join(', ') || '-')}</td></tr>
          ${b.notes ? `<tr><th>Notes</th><td colspan="3">${escapeHtml(b.notes)}</td></tr>` : ''}
          <tr><th>Total Package</th><td><strong>${formatINR(total)}</strong></td><th>Advance Paid</th><td>${formatINR(adv)} (${escapeHtml(b.payMode || 'Cash')})</td></tr>
          <tr><th>Balance Due</th><td colspan="3"><strong>${formatINR(due)}</strong></td></tr>
        </table>
        <div class="receipt-sign">
          <span>Customer Signature</span>
          <span>For: Sachin Wedding &amp; Events Planner</span>
        </div>
      </div>
    `;
    if (window.AndroidBridge && typeof window.AndroidBridge.printPage === 'function') {
      window.AndroidBridge.printPage();
    } else {
      window.print();
    }
  }

  function openDetailModal(bookingId) {
    const b = state.bookings.find((item) => item.id === bookingId);
    if (!b) return;

    const total = Number(b.total) || 0;
    const adv = Number(b.advance) || 0;
    const due = Math.max(0, total - adv);
    const cleanPhone = String(b.phone || '').replace(/\D/g, '');

    const body = document.getElementById('detail-modal-body');
    body.innerHTML = `
      <div class="bc-top">
        <div>
          <h2 style="margin:0; color:var(--maroon);">${escapeHtml(b.name)}</h2>
          <p class="muted-text">📞 ${escapeHtml(b.phone)} ${b.altPhone ? ` / ${escapeHtml(b.altPhone)}` : ''}</p>
        </div>
        <span class="status-badge badge-${escapeHtml(b.status)}">${escapeHtml(t(b.status))}</span>
      </div>

      <div style="margin-top:12px; font-size:0.9rem;">
        <p style="margin:4px 0;">📅 <strong>${escapeHtml(formatDisplayDate(b.date))}</strong> (${escapeHtml(b.slot || 'Full Day')})</p>
        <p style="margin:4px 0;">🎉 ${escapeHtml(b.eventType || 'Event')}</p>
        ${b.venue ? `<p style="margin:4px 0;">📍 ${escapeHtml(b.venue)}</p>` : ''}
        ${b.notes ? `<p style="margin:4px 0; color:var(--text-muted);">📝 ${escapeHtml(b.notes)}</p>` : ''}
      </div>

      <div class="service-tags" style="margin-top:10px;">
        ${(b.services || []).map((s) => `<span class="service-tag">${escapeHtml(s)}</span>`).join('')}
      </div>

      <div class="card" style="margin-top:12px; padding:12px; background:var(--bg-elev);">
        <div style="display:flex; justify-content:space-between; margin-bottom:6px;">
          <span>Total: <strong>${formatINR(total)}</strong></span>
          <span>Advance: <strong>${formatINR(adv)}</strong></span>
          <span class="${due > 0 ? 'due-pill' : 'paid-pill'}">Due: ${formatINR(due)}</span>
        </div>
        ${
          due > 0
            ? `<div style="display:flex; gap:8px; margin-top:8px;">
                 <input id="quick-pay-input" type="number" inputmode="numeric" min="1" placeholder="Add payment ₹" style="flex:1; padding:8px 10px; border-radius:9px; border:1px solid var(--border-soft); background:var(--bg-input); color:var(--text);" />
                 <button id="btn-quick-pay" type="button" class="btn-primary-sm">+ Add ₹</button>
               </div>`
            : ''
        }
      </div>

      <div class="modal-actions-grid">
        <button id="btn-modal-call" type="button" class="btn-call">📞 Call</button>
        <button id="btn-modal-whatsapp" type="button" class="btn-whatsapp">💬 WhatsApp Slip</button>
        <button id="btn-modal-copy" type="button" class="btn-secondary">📋 Copy Slip</button>
        <button id="btn-modal-print" type="button" class="btn-secondary">🖨️ Print / PDF Slip</button>
        <button id="btn-modal-edit" type="button" class="btn-secondary">✏️ Edit Booking</button>
        <button id="btn-modal-delete" type="button" class="btn-danger">🗑️ Delete</button>
        <button id="btn-modal-close" type="button" class="btn-secondary" style="grid-column: 1 / -1;">Close</button>
      </div>
    `;

    document.getElementById('detail-modal').classList.remove('hidden');

    const quickPayBtn = document.getElementById('btn-quick-pay');
    if (quickPayBtn) {
      quickPayBtn.addEventListener('click', async () => {
        const amt = Number(document.getElementById('quick-pay-input').value) || 0;
        if (amt <= 0) return;
        const updated = { ...b, advance: (Number(b.advance) || 0) + amt };
        await putBooking(updated);
        showToast(`Payment ${formatINR(amt)} added!`);
        renderAll();
        openDetailModal(b.id);
      });
    }

    document.getElementById('btn-modal-call').addEventListener('click', () => {
      if (!cleanPhone) {
        showToast('Mobile number missing');
        return;
      }
      if (window.AndroidBridge && typeof window.AndroidBridge.dialPhone === 'function') {
        window.AndroidBridge.dialPhone(cleanPhone);
      } else {
        window.location.href = `tel:${cleanPhone}`;
      }
    });

    document.getElementById('btn-modal-whatsapp').addEventListener('click', () => {
      openWhatsAppForBooking(b);
    });

    document.getElementById('btn-modal-copy').addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(buildSlipText(b));
        showToast('Slip copied!');
      } catch (_) {
        showToast('Could not copy slip');
      }
    });
    document.getElementById('btn-modal-print').addEventListener('click', () => printReceipt(b));
    document.getElementById('btn-modal-edit').addEventListener('click', () => openEditBookingForm(b));
    document.getElementById('btn-modal-delete').addEventListener('click', async () => {
      if (!confirm(`Delete booking for ${b.name}?`)) return;
      await removeBooking(b.id);
      closeDetailModal();
      renderAll();
      showToast('Booking deleted');
    });
    document.getElementById('btn-modal-close').addEventListener('click', closeDetailModal);
  }

  function closeDetailModal() {
    document.getElementById('detail-modal').classList.add('hidden');
  }

  // Limited Items Settings
  function renderLimitedItemsSettings() {
    const grid = document.getElementById('limited-items-grid');
    grid.innerHTML = '';
    const activeSet = new Set(state.settings.limitedItems);
    ALL_SERVICES.forEach((item) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `select-chip ${activeSet.has(item) ? 'selected' : ''}`;
      btn.textContent = item;
      btn.addEventListener('click', () => {
        if (activeSet.has(item)) activeSet.delete(item);
        else activeSet.add(item);
        state.settings.limitedItems = [...activeSet];
        saveSettings();
        renderLimitedItemsSettings();
        renderCalendar();
        renderDayPanel();
      });
      grid.appendChild(btn);
    });
  }

  // Export / Import / Demo
  function downloadFile(filename, content, mimeType) {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  function exportCsv() {
    const headers = [
      'ID', 'Date', 'Slot', 'Customer Name', 'Phone', 'Alt Phone', 'Venue',
      'Event Type', 'Services', 'Total', 'Advance', 'Balance', 'Payment Mode', 'Status', 'Notes'
    ];
    const csvCell = (val) => `"${String(val ?? '').replace(/"/g, '""')}"`;
    const rows = state.bookings.map((b) => {
      const total = Number(b.total) || 0;
      const adv = Number(b.advance) || 0;
      return [
        b.id,
        b.date,
        b.slot,
        b.name,
        b.phone,
        b.altPhone || '',
        b.venue || '',
        b.eventType || '',
        (b.services || []).join('; '),
        total,
        adv,
        Math.max(0, total - adv),
        b.payMode || '',
        b.status || '',
        b.notes || ''
      ]
        .map(csvCell)
        .join(',');
    });
    downloadFile(
      `sachin-bookings-${toIsoDate(new Date())}.csv`,
      '\uFEFF' + [headers.join(','), ...rows].join('\n'),
      'text/csv;charset=utf-8'
    );
    showToast('Excel CSV downloaded!');
  }

  async function loadSampleData() {
    const today = new Date();
    const d1 = toIsoDate(today);
    const d2 = addDaysIso(d1, 2);
    const d3 = addDaysIso(d1, 5);
    const samples = [
      {
        id: 'SWP-' + Date.now() + '1',
        name: 'Rahul Yadav (Demo)',
        phone: '9876543210',
        altPhone: '',
        venue: 'Vrindavan Dham Guest House, Auraiya',
        date: d1,
        slot: 'Night / Evening',
        eventType: 'Wedding',
        services: ['Photography', 'Drone Shoot', 'DJ On Wheels', 'BMW Car', 'Mirror Entry'],
        notes: 'Baraat 7 PM arrival',
        total: 65000,
        advance: 25000,
        payMode: 'UPI / PhonePe / GPay',
        status: 'confirmed',
        updatedAt: new Date().toISOString()
      },
      {
        id: 'SWP-' + Date.now() + '2',
        name: 'Ankit Tiwari (Demo)',
        phone: '9123456789',
        altPhone: '',
        venue: 'Mahavir Ganj, Auraiya',
        date: d2,
        slot: 'Full Day',
        eventType: 'Haldi-Mehndi',
        services: ['Haldi-Mehndi Decoration', 'Photography', 'DJ'],
        notes: 'Yellow & marigold flower theme',
        total: 22000,
        advance: 10000,
        payMode: 'Cash',
        status: 'confirmed',
        updatedAt: new Date().toISOString()
      },
      {
        id: 'SWP-' + Date.now() + '3',
        name: 'Priya Verma (Demo)',
        phone: '9988776655',
        altPhone: '',
        venue: 'Auraiya Road',
        date: d3,
        slot: 'Day',
        eventType: 'Birthday',
        services: ['Balloon Decoration', 'Jumping Bouncing Jhula', 'Motu Patlu', 'Photography'],
        notes: 'Kids birthday party',
        total: 18000,
        advance: 5000,
        payMode: 'Cash',
        status: 'enquiry',
        updatedAt: new Date().toISOString()
      }
    ];
    for (const s of samples) {
      await putBooking(s);
    }
    state.selectedDate = d1;
    renderAll();
    switchView('calendar');
    showToast('3 sample bookings loaded!');
  }

  function renderAll() {
    renderStats();
    renderCalendar();
    renderDayPanel();
    renderBookingsList();
    renderLimitedItemsSettings();
  }

  function bindEvents() {
    // Nav
    document.querySelectorAll('.nav-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.dataset.view;
        if (target === 'add') {
          openNewBookingForm(state.selectedDate);
        } else {
          switchView(target);
        }
      });
    });

    // Language toggle
    document.getElementById('btn-lang').addEventListener('click', () => {
      state.settings.lang = state.settings.lang === 'en' ? 'hi' : 'en';
      saveSettings();
      applyTranslations();
    });

    // Calendar navigation
    document.getElementById('cal-prev').addEventListener('click', () => {
      state.calMonth -= 1;
      if (state.calMonth < 0) {
        state.calMonth = 11;
        state.calYear -= 1;
      }
      renderStats();
      renderCalendar();
    });

    document.getElementById('cal-next').addEventListener('click', () => {
      state.calMonth += 1;
      if (state.calMonth > 11) {
        state.calMonth = 0;
        state.calYear += 1;
      }
      renderStats();
      renderCalendar();
    });

    document.getElementById('cal-today').addEventListener('click', () => {
      const now = new Date();
      state.calYear = now.getFullYear();
      state.calMonth = now.getMonth();
      state.selectedDate = toIsoDate(now);
      renderAll();
    });

    document.getElementById('btn-add-for-date').addEventListener('click', () => {
      openNewBookingForm(state.selectedDate);
    });

    // Search & filter
    document.getElementById('search-input').addEventListener('input', (e) => {
      state.searchQuery = e.target.value;
      renderBookingsList();
    });

    document.getElementById('booking-filters').addEventListener('click', (e) => {
      const chip = e.target.closest('.filter-chip');
      if (!chip) return;
      document.querySelectorAll('.filter-chip').forEach((c) => c.classList.remove('active'));
      chip.classList.add('active');
      state.bookingFilter = chip.dataset.filter;
      renderBookingsList();
    });

    // Form listeners
    ['field-total', 'field-advance'].forEach((id) => {
      document.getElementById(id).addEventListener('input', updateBalancePreview);
    });
    document.getElementById('field-date').addEventListener('change', updateFormConflictBanner);
    document.getElementById('field-status').addEventListener('change', updateFormConflictBanner);

    document.getElementById('btn-reset-form').addEventListener('click', () => {
      openNewBookingForm(state.selectedDate);
    });

    document.getElementById('btn-cancel-edit').addEventListener('click', () => {
      switchView('calendar');
    });

    document.getElementById('booking-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const name = document.getElementById('field-name').value.trim();
      const phone = document.getElementById('field-phone').value.trim();
      const date = document.getElementById('field-date').value;

      if (!name) {
        showToast('Please enter Customer Name');
        document.getElementById('field-name').focus();
        return;
      }
      if (!phone) {
        showToast('Please enter Mobile Number');
        document.getElementById('field-phone').focus();
        return;
      }
      if (!date) {
        showToast('Please select Event Date');
        document.getElementById('field-date').focus();
        return;
      }

      const existingId = document.getElementById('field-id').value;
      const booking = {
        id: existingId || `SWP-${Date.now().toString(36).toUpperCase()}`,
        name,
        phone,
        altPhone: document.getElementById('field-alt-phone').value.trim(),
        venue: document.getElementById('field-venue').value.trim(),
        date,
        slot: document.getElementById('field-slot').value,
        eventType: state.selectedEventType,
        services: [...state.selectedServices],
        notes: document.getElementById('field-notes').value.trim(),
        total: Number(document.getElementById('field-total').value) || 0,
        advance: Number(document.getElementById('field-advance').value) || 0,
        payMode: document.getElementById('field-paymode').value,
        status: document.getElementById('field-status').value,
        updatedAt: new Date().toISOString()
      };

      await putBooking(booking);
      const [y, m] = booking.date.split('-').map(Number);
      state.calYear = y;
      state.calMonth = m - 1;
      state.selectedDate = booking.date;

      renderAll();
      switchView('calendar');
      showToast(existingId ? 'Booking updated!' : 'Booking saved!');
      if (booking.status !== 'cancelled') {
        openPostSavePrompt(booking, Boolean(existingId));
      }
    });

    // Modal backdrop close
    document.getElementById('detail-modal').addEventListener('click', (e) => {
      if (e.target.id === 'detail-modal') closeDetailModal();
    });
    document.getElementById('post-save-modal').addEventListener('click', (e) => {
      if (e.target.id === 'post-save-modal') closePostSaveModal();
    });

    // Backup tools
    document.getElementById('btn-export-json').addEventListener('click', () => {
      downloadFile(
        `sachin-bookings-backup-${toIsoDate(new Date())}.json`,
        JSON.stringify({ app: 'SachinBookings', exportedAt: new Date().toISOString(), bookings: state.bookings }, null, 2),
        'application/json'
      );
      showToast('Backup JSON downloaded!');
    });

    document.getElementById('btn-import-json').addEventListener('click', () => {
      document.getElementById('import-file-input').click();
    });

    document.getElementById('import-file-input').addEventListener('change', async (e) => {
      const file = e.target.files[0];
      if (!file) return;
      try {
        const text = await file.text();
        const data = JSON.parse(text);
        const rows = Array.isArray(data) ? data : data.bookings;
        if (!Array.isArray(rows)) throw new Error('Invalid file');
        await replaceAllBookings(rows);
        renderAll();
        showToast(`Restored ${rows.length} bookings!`);
      } catch (_) {
        showToast('Invalid backup file');
      }
      e.target.value = '';
    });

    document.getElementById('btn-export-csv').addEventListener('click', exportCsv);
    document.getElementById('btn-load-demo').addEventListener('click', loadSampleData);

    document.getElementById('btn-clear-all').addEventListener('click', async () => {
      if (!confirm('Delete ALL bookings permanently? Take a backup first if needed.')) return;
      await replaceAllBookings([]);
      renderAll();
      showToast('All bookings cleared');
    });

    // PWA Install prompt
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      state.deferredInstallPrompt = e;
      document.getElementById('btn-install').classList.remove('hidden');
      document.getElementById('btn-install-card').classList.remove('hidden');
    });

    const triggerInstall = async () => {
      if (!state.deferredInstallPrompt) return;
      state.deferredInstallPrompt.prompt();
      const choice = await state.deferredInstallPrompt.userChoice;
      if (choice.outcome === 'accepted') {
        showToast('App installed on your phone!');
      }
      state.deferredInstallPrompt = null;
      document.getElementById('btn-install').classList.add('hidden');
      document.getElementById('btn-install-card').classList.add('hidden');
    };

    document.getElementById('btn-install').addEventListener('click', triggerInstall);
    document.getElementById('btn-install-card').addEventListener('click', triggerInstall);
  }

  async function init() {
    state.db = await openDb();
    state.bookings = await loadAllBookings();
    renderEventTypeChips();
    renderServicesGroups();
    bindEvents();
    applyTranslations();

    if ('serviceWorker' in navigator && !window.Capacitor) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }
  }

  init();
})();
