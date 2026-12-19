(() => {
  'use strict';

  const DB_NAME = 'sachin_wedding_bookings_db';
  const DB_VERSION = 2;
  const STORE_BOOKINGS = 'bookings';
  const STORE_PHOTOS = 'design_photos';
  const LS_FALLBACK_KEY = 'sachin_bookings_fallback_v1';
  const LS_PHOTOS_KEY = 'sachin_design_photos_v1';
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
      titleEn: '📸 Photo & Video',
      titleHi: '📸 फोटो और वीडियो',
      items: ['Photography', 'Videography', 'Drone Shoot', 'Cinematic Video', 'Live Telecast']
    },
    {
      id: 'sound',
      titleEn: '🎵 DJ + Band',
      titleHi: '🎵 डीजे और बैंड',
      items: ['DJ', 'DJ On Wheels', 'Dhol & Band']
    },
    {
      id: 'decor',
      titleEn: '🎀 Stage Decoration',
      titleHi: '🎀 स्टेज डेकोरेशन / सजावट',
      items: [
        'Stage Decoration',
        'Wedding Stage Decoration',
        'Birthday Stage Decoration',
        'Engagement Stage Decoration',
        'Reception Decoration',
        'Sangeet Decoration',
        'Haldi-Mehndi Decoration',
        'Mandap Decoration',
        'Flower Decoration',
        'Welcome Gate Decoration',
        'Gallery Decoration',
        'Sitting Area Decoration',
        'Open Ground Stage',
        'Mirror Entry',
        'Fog Entry',
        'Launcher Decoration',
        'Balloon Decoration',
        'Welcome Baby Decoration',
        'Welcome Baby Boy/Girl',
        'Baby Shower Decoration',
        'Anniversary Decoration',
        'Surprise Room Decoration',
        'Ghar ki Sajawat'
      ]
    },
    {
      id: 'cars_fun',
      titleEn: '🚗 Cars & Bagghi / Kids Fun',
      titleHi: '🚗 कार, बग्गी और मनोरंजन',
      items: ['BMW Car', 'Car Services', 'Bagghi / Ghodi', 'Motu Patlu', 'Panda', 'Gorilla', 'Jumping Bouncing Jhula']
    }
  ];

  const ALL_SERVICES = SERVICE_GROUPS.flatMap((g) => g.items);

  const DEFAULT_LIMITED_ITEMS = [
    'BMW Car',
    'Bagghi / Ghodi',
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
      filterTransferred: '🔄 Transferred',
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
      selectServicesPlaceholder: 'Select Services (Photo, DJ, Stage, Cars & Bagghi)',
      lblNotes: 'Extra Notes / Custom Items',
      lblStagePhoto: 'Stage / Design Photo (Optional)',
      btnFromCatalog: '🖼️ Catalog Se Chunein',
      btnUploadPhoto: '📷 Gallery Se Upload',
      secTransfer: '5. Kisi Aur Ko Transfer Ki Hai? (Outsource)',
      lblTransferTo: 'Partner / Vendor Name *',
      lblTransferPhone: 'Partner Mobile',
      lblTransferAmt: 'Partner Rate / Dena Hai (₹)',
      lblTransferPaid: 'Partner Payment',
      lblTransferNote: 'Transfer Note',
      photoCatalogTitle: 'Stage & Design Photo Catalog',
      photoCatalogDesc: 'Save your stage decoration photos with names here so you can select them quickly during booking:',
      btnAddCatalogPhoto: '📷 Choose Photo & Save to Catalog',
      chooseStageDesign: 'Choose Stage Design',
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
      customServicesTitle: 'Add / Manage Custom Services',
      customServicesDesc: 'Add your own services (like Rajwadi Stage, Cold Pyro, LED Wall) into any category:',
      btnAddCustomSvc: '+ Add New Service',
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
      navHisab: 'Hisab',
      navMore: 'Tools',
      secMultiDay: 'Multi-Day Functions (Optional)',
      btnAddExtraFn: '+ Add Day / Function',
      multiDayDesc: 'Add extra days if Haldi, Mehndi, Baraat or Reception are on different dates:',
      hisabAllTime: 'All Time',
      hisabBilling: 'Total Billing',
      hisabReceived: 'Received',
      hisabDue: 'Market Due (Udhari)',
      hisabProfit: 'Kharch & Net Profit',
      hisabDueListTitle: 'Pending Udhari (Baaki Paisa)',
      hisabLedgerTitle: 'Event-wise Hisab & Profit',
      hisabLedgerHint: 'Tap any booking to add payments or expenses (Diesel, Labour, Flower):',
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
      filterTransferred: '🔄 ट्रांसफर',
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
      selectServicesPlaceholder: 'सेवाएं चुनें (Photo, DJ, Stage, Cars & Bagghi)',
      lblNotes: 'अन्य जानकारी / नोट्स',
      lblStagePhoto: 'स्टेज / डिज़ाइन फोटो (वैकल्पिक)',
      btnFromCatalog: '🖼️ कैटलॉग से चुनें',
      btnUploadPhoto: '📷 गैलरी से फोटो डालें',
      secTransfer: '5. किसी और को ट्रांसफर की है? (Transfer)',
      lblTransferTo: 'पार्टनर / वेंडर का नाम *',
      lblTransferPhone: 'पार्टनर मोबाइल नंबर',
      lblTransferAmt: 'पार्टनर को देना है (₹)',
      lblTransferPaid: 'पार्टनर पेमेंट',
      lblTransferNote: 'ट्रांसफर नोट',
      photoCatalogTitle: 'स्टेज डिज़ाइन फोटो कैटलॉग',
      photoCatalogDesc: 'अपनी अलग-अलग स्टेज डेकोरेशन की फोटो नाम के साथ यहाँ सेव करें — बुकिंग के समय तुरंत चुन पाएंगे:',
      btnAddCatalogPhoto: '📷 फोटो चुनें और कैटलॉग में सेव करें',
      chooseStageDesign: 'स्टेज डिज़ाइन चुनें',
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
      customServicesTitle: 'अपनी नई सर्विस जोड़ें (Custom Services)',
      customServicesDesc: 'अपनी कोई भी नई सर्विस (जैसे राजवाड़ी स्टेज, कोल्ड पायरो, LED वॉल) कैटेगरी चुनकर यहाँ जोड़ें:',
      btnAddCustomSvc: '+ नई सर्विस जोड़ें',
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
      navHisab: 'हिसाब',
      navMore: 'सेटिंग्स',
      secMultiDay: 'एक से ज्यादा दिन के कार्यक्रम (Multi-Day)',
      btnAddExtraFn: '+ अगला दिन जोड़ें',
      multiDayDesc: 'अगर हल्दी, मेहंदी, बारात या रिसेप्शन अलग-अलग तारीख को हैं तो यहाँ जोड़ें:',
      hisabAllTime: 'पूरा हिसाब',
      hisabBilling: 'कुल बिलिंग',
      hisabReceived: 'मिला पैसा',
      hisabDue: 'बकाया लेना है',
      hisabProfit: 'खर्च और शुद्ध बचत',
      hisabDueListTitle: 'बकाया वाले ग्राहक (उधारी)',
      hisabLedgerTitle: 'हर बुकिंग का हिसाब और बचत',
      hisabLedgerHint: 'नया पेमेंट या खर्च (डीजल, लेबर, फूल) जोड़ने के लिए किसी भी बुकिंग पर टैप करें:',
      noBookingsDay: 'इस तारीख को अभी कोई बुकिंग नहीं है।',
      noBookingsList: 'कोई बुकिंग नहीं मिली।',
      booked: 'बुक है',
      free: 'खाली'
    }
  };

  // App state
  const state = {
    bookings: [],
    designPhotos: [],
    currentView: 'calendar',
    calYear: new Date().getFullYear(),
    calMonth: new Date().getMonth(),
    hisabYear: new Date().getFullYear(),
    hisabMonth: new Date().getMonth(),
    hisabAllTime: false,
    selectedDate: toIsoDate(new Date()),
    bookingFilter: 'upcoming',
    searchQuery: '',
    selectedEventType: 'Wedding',
    selectedServices: new Set(),
    selectedStagePhoto: null,
    extraFunctions: [],
    editingPayments: [],
    editingExpenses: [],
    pickerTarget: 'primary',
    pickerOpenCats: new Set(),
    formOpenCats: new Set(),
    pickerSearch: '',
    photoPickerSearch: '',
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
    const emptyCustom = { photo: [], sound: [], decor: [], cars_fun: [] };
    try {
      const raw = localStorage.getItem(LS_SETTINGS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        const cs = parsed.customServices && typeof parsed.customServices === 'object'
          ? { ...emptyCustom, ...parsed.customServices }
          : emptyCustom;
        return {
          lang: parsed.lang === 'hi' ? 'hi' : 'en',
          limitedItems: Array.isArray(parsed.limitedItems)
            ? parsed.limitedItems
            : [...DEFAULT_LIMITED_ITEMS],
          customServices: cs
        };
      }
    } catch (_) {
      // ignore storage errors
    }
    return { lang: 'en', limitedItems: [...DEFAULT_LIMITED_ITEMS], customServices: emptyCustom };
  }

  function getCategoryItems(group) {
    const extras = (state.settings.customServices && state.settings.customServices[group.id]) || [];
    return [...group.items, ...extras];
  }

  function getAllServices() {
    return SERVICE_GROUPS.flatMap((g) => getCategoryItems(g));
  }

  function addCustomService(catId, rawName) {
    const name = String(rawName || '').trim();
    if (!name) return false;
    if (!state.settings.customServices) {
      state.settings.customServices = { photo: [], sound: [], decor: [], cars_fun: [] };
    }
    const existingAll = getAllServices().map((s) => s.toLowerCase());
    if (existingAll.includes(name.toLowerCase())) {
      showToast('Service already exists');
      return false;
    }
    const list = state.settings.customServices[catId] || [];
    list.push(name);
    state.settings.customServices[catId] = list;
    saveSettings();
    return true;
  }

  function removeCustomService(catId, name) {
    if (!state.settings.customServices || !Array.isArray(state.settings.customServices[catId])) return;
    state.settings.customServices[catId] = state.settings.customServices[catId].filter((s) => s !== name);
    state.settings.limitedItems = state.settings.limitedItems.filter((s) => s !== name);
    saveSettings();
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
        if (!db.objectStoreNames.contains(STORE_PHOTOS)) {
          db.createObjectStore(STORE_PHOTOS, { keyPath: 'id' });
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

  // Design Photos Store & Compression
  function readPhotosFallback() {
    try {
      const raw = localStorage.getItem(LS_PHOTOS_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (_) {
      return [];
    }
  }

  function syncPhotosFallback(rows) {
    try {
      localStorage.setItem(LS_PHOTOS_KEY, JSON.stringify(rows));
    } catch (_) {
      // ignore quota errors
    }
  }

  async function loadAllPhotos() {
    if (state.db && state.db.objectStoreNames.contains(STORE_PHOTOS)) {
      return new Promise((resolve) => {
        const tx = state.db.transaction(STORE_PHOTOS, 'readonly');
        const req = tx.objectStore(STORE_PHOTOS).getAll();
        req.onsuccess = () => {
          const rows = Array.isArray(req.result) ? req.result : [];
          syncPhotosFallback(rows);
          resolve(rows);
        };
        req.onerror = () => resolve(readPhotosFallback());
      });
    }
    return readPhotosFallback();
  }

  async function putPhoto(photoObj) {
    if (state.db && state.db.objectStoreNames.contains(STORE_PHOTOS)) {
      await new Promise((resolve) => {
        const tx = state.db.transaction(STORE_PHOTOS, 'readwrite');
        tx.objectStore(STORE_PHOTOS).put(photoObj);
        tx.oncomplete = resolve;
        tx.onerror = resolve;
      });
    }
    const idx = state.designPhotos.findIndex((p) => p.id === photoObj.id);
    if (idx >= 0) state.designPhotos[idx] = photoObj;
    else state.designPhotos.push(photoObj);
    syncPhotosFallback(state.designPhotos);
  }

  async function removePhoto(id) {
    if (state.db && state.db.objectStoreNames.contains(STORE_PHOTOS)) {
      await new Promise((resolve) => {
        const tx = state.db.transaction(STORE_PHOTOS, 'readwrite');
        tx.objectStore(STORE_PHOTOS).delete(id);
        tx.oncomplete = resolve;
        tx.onerror = resolve;
      });
    }
    state.designPhotos = state.designPhotos.filter((p) => p.id !== id);
    syncPhotosFallback(state.designPhotos);
  }

  async function replaceAllPhotos(rows) {
    if (state.db && state.db.objectStoreNames.contains(STORE_PHOTOS)) {
      await new Promise((resolve) => {
        const tx = state.db.transaction(STORE_PHOTOS, 'readwrite');
        const store = tx.objectStore(STORE_PHOTOS);
        store.clear();
        rows.forEach((r) => store.put(r));
        tx.oncomplete = resolve;
        tx.onerror = resolve;
      });
    }
    state.designPhotos = rows;
    syncPhotosFallback(rows);
  }

  function compressImageFile(file, maxWidth = 900, quality = 0.78) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const img = new Image();
        img.onload = () => {
          let w = img.width;
          let h = img.height;
          if (w > maxWidth) {
            h = Math.round((h * maxWidth) / w);
            w = maxWidth;
          }
          const canvas = document.createElement('canvas');
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, w, h);
          resolve(canvas.toDataURL('image/jpeg', quality));
        };
        img.onerror = reject;
        img.src = reader.result;
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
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

  // Multi-day & Accounting helpers
  function getBookingFunctions(b) {
    const list = [
      {
        dayIndex: 1,
        date: b.date || '',
        slot: b.slot || 'Full Day',
        eventType: b.eventType || 'Event',
        services: Array.isArray(b.services) ? b.services : [],
        isPrimary: true
      }
    ];
    if (Array.isArray(b.extraFunctions)) {
      b.extraFunctions.forEach((fn, idx) => {
        if (fn && fn.date) {
          list.push({
            dayIndex: idx + 2,
            date: fn.date,
            slot: fn.slot || 'Full Day',
            eventType: fn.eventType || 'Event',
            services: Array.isArray(fn.services) ? fn.services : [],
            isPrimary: false
          });
        }
      });
    }
    return list;
  }

  function getBookingServicesOnDate(b, dateIso) {
    const set = new Set();
    getBookingFunctions(b).forEach((fn) => {
      if (fn.date === dateIso) {
        (fn.services || []).forEach((s) => set.add(s));
      }
    });
    return [...set];
  }

  function getBookingAllServices(b) {
    const set = new Set();
    getBookingFunctions(b).forEach((fn) => {
      (fn.services || []).forEach((s) => set.add(s));
    });
    return [...set];
  }

  function getBookingPayments(b) {
    if (Array.isArray(b.payments) && b.payments.length > 0) {
      return b.payments;
    }
    const adv = Number(b.advance) || 0;
    if (adv > 0) {
      return [
        {
          id: 'PAY-INIT',
          date: b.date || toIsoDate(new Date()),
          amount: adv,
          mode: b.payMode || 'Cash',
          note: 'Advance'
        }
      ];
    }
    return [];
  }

  function getBookingExpenses(b) {
    return Array.isArray(b.expenses) ? b.expenses : [];
  }

  function getBookingAccounting(b) {
    const total = Number(b.total) || 0;
    const payments = getBookingPayments(b);
    const received = payments.reduce((sum, p) => sum + (Number(p.amount) || 0), 0);
    const due = Math.max(0, total - received);
    const expenses = getBookingExpenses(b);
    const expenseTotal = expenses.reduce((sum, ex) => sum + (Number(ex.amount) || 0), 0);
    const transferOut = b.transferred ? (Number(b.transferAmount) || 0) : 0;
    const totalOutflow = expenseTotal + transferOut;
    const netProfit = total - totalOutflow;
    const cashInHand = received - totalOutflow;
    return { total, payments, received, due, expenses, expenseTotal, transferOut, totalOutflow, netProfit, cashInHand };
  }

  // Conflict detection (Multi-day aware)
  function getDateConflicts(dateIso, servicesArray, ignoreId = null) {
    const limitedSet = new Set(state.settings.limitedItems);
    const wanted = (servicesArray || []).filter((s) => limitedSet.has(s));
    if (!dateIso || wanted.length === 0) return [];

    const clashes = [];
    state.bookings.forEach((other) => {
      if (other.status === 'cancelled' || other.id === ignoreId) return;
      const otherServices = getBookingServicesOnDate(other, dateIso);
      const shared = otherServices.filter((s) => wanted.includes(s));
      if (shared.length > 0) {
        clashes.push({ booking: other, date: dateIso, items: shared });
      }
    });
    return clashes;
  }

  function dayHasInternalClash(dateIso) {
    const limitedSet = new Set(state.settings.limitedItems);
    const seen = new Set();
    for (const b of state.bookings) {
      if (b.status === 'cancelled') continue;
      const dayServices = getBookingServicesOnDate(b, dateIso);
      for (const s of dayServices) {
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

    const monthCount = active.filter((b) =>
      getBookingFunctions(b).some((fn) => fn.date && fn.date.startsWith(monthPrefix))
    ).length;
    const upcomingCount = active.filter((b) =>
      getBookingFunctions(b).some((fn) => fn.date >= todayIso)
    ).length;
    const pendingSum = active.reduce((acc, b) => acc + getBookingAccounting(b).due, 0);

    document.getElementById('stat-month-count').textContent = String(monthCount);
    document.getElementById('stat-upcoming-count').textContent = String(upcomingCount);
    document.getElementById('stat-pending-amount').textContent = formatINR(pendingSum);
  }

  // Calendar rendering (Multi-day aware)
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

    const monthPrefix = `${state.calYear}-${String(state.calMonth + 1).padStart(2, '0')}`;
    const byDate = {};
    state.bookings.forEach((b) => {
      if (b.status === 'cancelled') return;
      const seenDates = new Set();
      getBookingFunctions(b).forEach((fn) => {
        if (!fn.date || !fn.date.startsWith(monthPrefix) || seenDates.has(fn.date)) return;
        seenDates.add(fn.date);
        if (!byDate[fn.date]) byDate[fn.date] = [];
        byDate[fn.date].push(b);
      });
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
      .filter((b) => getBookingFunctions(b).some((fn) => fn.date === iso))
      .sort((a, b) => (a.status === 'cancelled' ? 1 : -1));

    const activeBookings = dayBookings.filter((b) => b.status !== 'cancelled');
    const subWord = state.settings.lang === 'hi' ? 'बुकिंग' : 'booking(s)';
    document.getElementById('selected-date-sub').textContent = `${activeBookings.length} ${subWord}`;

    // Availability strip for limited items on THIS date
    const availEl = document.getElementById('day-availability');
    const bookedServices = new Set();
    activeBookings.forEach((b) =>
      getBookingServicesOnDate(b, iso).forEach((s) => bookedServices.add(s))
    );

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
    dayBookings.forEach((b) => listEl.appendChild(createBookingCard(b, iso)));
  }

  function createBookingCard(b, focusDateIso = null) {
    const card = document.createElement('article');
    card.className = `booking-card status-${b.status || 'confirmed'}`;
    const acct = getBookingAccounting(b);
    const allFns = getBookingFunctions(b);
    const totalDays = allFns.length;

    const focusFn = focusDateIso
      ? allFns.find((fn) => fn.date === focusDateIso) || allFns[0]
      : allFns[0];
    const displayServices = focusDateIso
      ? getBookingServicesOnDate(b, focusDateIso)
      : getBookingAllServices(b);

    const statusLabel = t(b.status || 'confirmed');
    const servicesHtml = displayServices
      .slice(0, 5)
      .map((s) => `<span class="service-tag">${escapeHtml(s)}</span>`)
      .join('');
    const moreCount = displayServices.length - 5;
    const moreHtml = moreCount > 0 ? `<span class="service-tag">+${moreCount}</span>` : '';

    const multiDayBadge =
      totalDays > 1
        ? `<span class="multi-day-badge">${totalDays} Days</span>`
        : '';
    const dayPrefix =
      focusDateIso && totalDays > 1 ? `Day ${focusFn.dayIndex}: ` : '';
    const transferHtml = b.transferred
      ? `<div class="transfer-badge">🔄 Transferred → ${escapeHtml(b.transferTo || 'Partner')}${b.transferAmount ? ` (${formatINR(b.transferAmount)})` : ''}</div>`
      : '';
    const photoHtml = b.stagePhoto && b.stagePhoto.name
      ? `<div class="bc-meta">🖼️ Stage: <strong>${escapeHtml(b.stagePhoto.name)}</strong></div>`
      : '';

    card.innerHTML = `
      <div class="bc-top">
        <div>
          <h3 class="bc-name">${escapeHtml(b.name)}${multiDayBadge}</h3>
          <div class="bc-meta">
            📅 ${escapeHtml(dayPrefix)}${escapeHtml(formatDisplayDate(focusFn.date))} • ${escapeHtml(focusFn.eventType || 'Event')}
            ${focusFn.slot ? `(${escapeHtml(focusFn.slot)})` : ''}
          </div>
          ${b.venue ? `<div class="bc-meta">📍 ${escapeHtml(b.venue)}</div>` : ''}
          ${photoHtml}
          ${transferHtml}
        </div>
        <span class="status-badge badge-${escapeHtml(b.status || 'confirmed')}">${escapeHtml(statusLabel)}</span>
      </div>
      ${servicesHtml ? `<div class="service-tags">${servicesHtml}${moreHtml}</div>` : ''}
      <div class="bc-pay-row">
        <span>Total: <strong>${formatINR(acct.total)}</strong> • Recv: ${formatINR(acct.received)}${acct.totalOutflow > 0 ? ` • Out: ${formatINR(acct.totalOutflow)}` : ''}</span>
        <span class="${acct.due > 0 ? 'due-pill' : 'paid-pill'}">
          ${acct.due > 0 ? `Due: ${formatINR(acct.due)}` : 'Full Paid'}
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

    switch (state.bookingFilter) {
      case 'upcoming':
        rows = rows.filter(
          (b) => b.status !== 'cancelled' && getBookingFunctions(b).some((fn) => fn.date >= todayIso)
        );
        break;
      case 'today_tomorrow':
        rows = rows.filter(
          (b) =>
            b.status !== 'cancelled' &&
            getBookingFunctions(b).some((fn) => fn.date === todayIso || fn.date === tomorrowIso)
        );
        break;
      case 'pending_payment':
        rows = rows.filter((b) => b.status !== 'cancelled' && getBookingAccounting(b).due > 0);
        break;
      case 'transferred':
        rows = rows.filter((b) => Boolean(b.transferred));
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

    if (q) {
      rows = rows.filter((b) => {
        const allFns = getBookingFunctions(b);
        const hay = [
          b.name,
          b.phone,
          b.altPhone,
          b.venue,
          b.notes,
          b.transferTo,
          b.transferPhone,
          b.transferNote,
          b.stagePhoto && b.stagePhoto.name,
          ...allFns.map((fn) => `${fn.date} ${fn.eventType} ${(fn.services || []).join(' ')}`)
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

  function getPickerSelectedSet() {
    if (state.pickerTarget === 'primary') {
      return state.selectedServices;
    }
    const fn = state.extraFunctions[state.pickerTarget];
    return new Set(fn && Array.isArray(fn.services) ? fn.services : []);
  }

  function setPickerSelectedSet(nextSet) {
    if (state.pickerTarget === 'primary') {
      state.selectedServices = nextSet;
    } else if (state.extraFunctions[state.pickerTarget]) {
      state.extraFunctions[state.pickerTarget].services = [...nextSet];
    }
  }

  function openServicePicker(target = 'primary') {
    state.pickerTarget = target;
    state.pickerSearch = '';
    const searchEl = document.getElementById('picker-search');
    if (searchEl) searchEl.value = '';
    const titleEl = document.getElementById('picker-modal-title');
    if (titleEl) {
      titleEl.textContent =
        target === 'primary'
          ? (state.settings.lang === 'hi' ? 'सेवाएं चुनें' : 'Select Services')
          : `Day ${Number(target) + 2} Services`;
    }
    renderServicePicker();
    document.getElementById('service-picker-modal').classList.remove('hidden');
  }

  function closeServicePicker() {
    document.getElementById('service-picker-modal').classList.add('hidden');
    renderServicesGroups();
    renderExtraFunctions();
    updateFormConflictBanner();
  }

  function renderServicePicker() {
    const wrap = document.getElementById('picker-categories');
    const doneBtn = document.getElementById('btn-picker-done');
    if (!wrap) return;

    const selectedSet = getPickerSelectedSet();
    const q = state.pickerSearch.trim().toLowerCase();
    if (doneBtn) {
      doneBtn.textContent =
        state.settings.lang === 'hi'
          ? `हो गया (${selectedSet.size})`
          : `Done (${selectedSet.size})`;
    }

    wrap.innerHTML = '';
    SERVICE_GROUPS.forEach((group) => {
      const catItems = getCategoryItems(group);
      const matchedItems = q
        ? catItems.filter((i) => i.toLowerCase().includes(q))
        : catItems;
      if (q && matchedItems.length === 0) return;

      const isOpen = q ? true : state.pickerOpenCats.has(group.id);
      const countInCat = catItems.filter((i) => selectedSet.has(i)).length;
      const title = state.settings.lang === 'hi' ? group.titleHi : group.titleEn;

      const card = document.createElement('div');
      card.className = 'picker-cat-card';

      const headBtn = document.createElement('button');
      headBtn.type = 'button';
      headBtn.className = 'picker-cat-btn';
      headBtn.innerHTML = `
        <span>${escapeHtml(title)}</span>
        <span class="picker-cat-count">${countInCat > 0 ? `${countInCat} selected ` : ''}${isOpen ? '▴' : '▾'}</span>
      `;
      headBtn.addEventListener('click', () => {
        if (state.pickerOpenCats.has(group.id)) state.pickerOpenCats.delete(group.id);
        else state.pickerOpenCats.add(group.id);
        renderServicePicker();
      });
      card.appendChild(headBtn);

      if (isOpen) {
        const body = document.createElement('div');
        body.className = 'picker-cat-body';
        const grid = document.createElement('div');
        grid.className = 'chip-grid';

        matchedItems.forEach((item) => {
          const chip = document.createElement('button');
          chip.type = 'button';
          chip.className = `select-chip ${selectedSet.has(item) ? 'selected' : ''}`;
          chip.textContent = selectedSet.has(item) ? `✓ ${item}` : item;
          chip.addEventListener('click', () => {
            const next = getPickerSelectedSet();
            if (next.has(item)) next.delete(item);
            else next.add(item);
            setPickerSelectedSet(next);
            renderServicePicker();
          });
          grid.appendChild(chip);
        });

        body.appendChild(grid);
        card.appendChild(body);
      }

      wrap.appendChild(card);
    });
  }

  function renderServicesGroups() {
    const wrap = document.getElementById('services-groups');
    const tagsEl = document.getElementById('primary-selected-tags');
    if (!wrap) return;

    wrap.innerHTML = '';
    SERVICE_GROUPS.forEach((group) => {
      const catItems = getCategoryItems(group);
      const isOpen = state.formOpenCats.has(group.id);
      const countInCat = catItems.filter((i) => state.selectedServices.has(i)).length;
      const title = state.settings.lang === 'hi' ? group.titleHi : group.titleEn;

      const card = document.createElement('div');
      card.className = 'picker-cat-card';

      const headBtn = document.createElement('button');
      headBtn.type = 'button';
      headBtn.className = 'picker-cat-btn';
      headBtn.innerHTML = `
        <span>${escapeHtml(title)}</span>
        <span class="picker-cat-count">${countInCat > 0 ? `${countInCat} selected ` : ''}${isOpen ? '▴' : '▾'}</span>
      `;
      headBtn.addEventListener('click', () => {
        if (state.formOpenCats.has(group.id)) state.formOpenCats.delete(group.id);
        else state.formOpenCats.add(group.id);
        renderServicesGroups();
      });
      card.appendChild(headBtn);

      if (isOpen) {
        const body = document.createElement('div');
        body.className = 'picker-cat-body';
        const grid = document.createElement('div');
        grid.className = 'chip-grid';

        catItems.forEach((item) => {
          const chip = document.createElement('button');
          chip.type = 'button';
          chip.className = `select-chip ${state.selectedServices.has(item) ? 'selected' : ''}`;
          chip.textContent = state.selectedServices.has(item) ? `✓ ${item}` : item;
          chip.addEventListener('click', () => {
            if (state.selectedServices.has(item)) state.selectedServices.delete(item);
            else state.selectedServices.add(item);
            renderServicesGroups();
            updateFormConflictBanner();
          });
          grid.appendChild(chip);
        });

        // Inline quick-add custom service inside this category
        const addRow = document.createElement('div');
        addRow.style.cssText = 'display:flex; gap:6px; margin-top:10px; padding-top:8px; border-top:1px dashed var(--border-soft);';
        addRow.innerHTML = `
          <input type="text" placeholder="Add new in ${escapeHtml(group.titleEn.replace(/^[^\w]+/, ''))}..." style="flex:1; padding:7px 9px; font-size:0.82rem; border-radius:8px; border:1px solid var(--border-soft); background:var(--bg-input); color:var(--text);" />
          <button type="button" class="today-chip" style="padding:6px 10px;">+ Add</button>
        `;
        const inputEl = addRow.querySelector('input');
        addRow.querySelector('button').addEventListener('click', () => {
          const val = inputEl.value.trim();
          if (!val) return;
          if (addCustomService(group.id, val)) {
            state.selectedServices.add(val);
            renderServicesGroups();
            renderCustomServicesManager();
            renderLimitedItemsSettings();
            updateFormConflictBanner();
            showToast(`Added "${val}"!`);
          }
        });

        body.appendChild(grid);
        body.appendChild(addRow);
        card.appendChild(body);
      }

      wrap.appendChild(card);
    });

    if (tagsEl) {
      tagsEl.innerHTML = '';
      const count = state.selectedServices.size;
      if (count > 0) {
        tagsEl.style.marginTop = '8px';
        [...state.selectedServices].forEach((item) => {
          const tag = document.createElement('span');
          tag.className = 'removable-tag';
          tag.innerHTML = `${escapeHtml(item)} <button type="button" aria-label="Remove">×</button>`;
          tag.querySelector('button').addEventListener('click', () => {
            state.selectedServices.delete(item);
            renderServicesGroups();
            updateFormConflictBanner();
          });
          tagsEl.appendChild(tag);
        });
      } else {
        tagsEl.style.marginTop = '0';
      }
    }
  }

  function updateBalancePreview() {
    const total = Number(document.getElementById('field-total').value) || 0;
    const adv = Number(document.getElementById('field-advance').value) || 0;
    const due = Math.max(0, total - adv);
    document.getElementById('preview-balance').textContent = formatINR(due);
  }

  function renderExtraFunctions() {
    const wrap = document.getElementById('extra-functions-list');
    wrap.innerHTML = '';
    state.extraFunctions.forEach((fn, idx) => {
      const card = document.createElement('div');
      card.className = 'extra-fn-card';

      const eventOptions = EVENT_TYPES.map(
        (type) => `<option value="${escapeHtml(type)}" ${fn.eventType === type ? 'selected' : ''}>${escapeHtml(type)}</option>`
      ).join('');
      const slotOptions = ['Night / Evening', 'Day', 'Full Day']
        .map((s) => `<option value="${escapeHtml(s)}" ${fn.slot === s ? 'selected' : ''}>${escapeHtml(s)}</option>`)
        .join('');

      card.innerHTML = `
        <div class="extra-fn-head">
          <strong>Day ${idx + 2} Function</strong>
          <button type="button" class="mini-del-btn" data-remove-fn="${idx}">✕ Remove</button>
        </div>
        <div class="field-row">
          <div class="field">
            <label>Date *</label>
            <input type="date" data-fn-date="${idx}" value="${escapeHtml(fn.date || '')}" />
          </div>
          <div class="field">
            <label>Time Slot</label>
            <select data-fn-slot="${idx}">${slotOptions}</select>
          </div>
        </div>
        <div class="field">
          <label>Event Type</label>
          <select data-fn-type="${idx}">${eventOptions}</select>
        </div>
        <div class="field" style="margin-bottom:0;">
          <label>Services for Day ${idx + 2}</label>
          <button type="button" class="dropdown-trigger" data-fn-picker="${idx}">
            <span>${(fn.services || []).length > 0 ? `${fn.services.length} Service(s) Selected` : `Select Services for Day ${idx + 2}`}</span>
            <span class="dropdown-arrow">▾</span>
          </button>
          <div class="service-tags" data-fn-tags="${idx}"></div>
        </div>
      `;

      const tagsWrap = card.querySelector(`[data-fn-tags="${idx}"]`);
      const fnServices = Array.isArray(fn.services) ? fn.services : [];
      if (fnServices.length > 0) {
        tagsWrap.style.marginTop = '8px';
        fnServices.forEach((item) => {
          const tag = document.createElement('span');
          tag.className = 'removable-tag';
          tag.innerHTML = `${escapeHtml(item)} <button type="button" aria-label="Remove">×</button>`;
          tag.querySelector('button').addEventListener('click', () => {
            state.extraFunctions[idx].services = state.extraFunctions[idx].services.filter((s) => s !== item);
            renderExtraFunctions();
            updateFormConflictBanner();
          });
          tagsWrap.appendChild(tag);
        });
      }

      card.querySelector(`[data-fn-picker="${idx}"]`).addEventListener('click', () => {
        openServicePicker(idx);
      });

      card.querySelector(`[data-remove-fn="${idx}"]`).addEventListener('click', () => {
        state.extraFunctions.splice(idx, 1);
        renderExtraFunctions();
        updateFormConflictBanner();
      });
      card.querySelector(`[data-fn-date="${idx}"]`).addEventListener('change', (e) => {
        state.extraFunctions[idx].date = e.target.value;
        updateFormConflictBanner();
      });
      card.querySelector(`[data-fn-slot="${idx}"]`).addEventListener('change', (e) => {
        state.extraFunctions[idx].slot = e.target.value;
      });
      card.querySelector(`[data-fn-type="${idx}"]`).addEventListener('change', (e) => {
        state.extraFunctions[idx].eventType = e.target.value;
      });

      wrap.appendChild(card);
    });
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

    const clashes = [...getDateConflicts(dateIso, [...state.selectedServices], editId)];
    state.extraFunctions.forEach((fn) => {
      if (fn.date && Array.isArray(fn.services) && fn.services.length > 0) {
        clashes.push(...getDateConflicts(fn.date, fn.services, editId));
      }
    });

    if (clashes.length === 0) {
      banner.classList.add('hidden');
      banner.innerHTML = '';
      return;
    }

    const lines = clashes.map(
      (c) =>
        `⚠️ <strong>${escapeHtml(c.items.join(', '))}</strong> already booked on <strong>${escapeHtml(formatDisplayDate(c.date))}</strong> by <strong>${escapeHtml(c.booking.name)}</strong> (${escapeHtml(c.booking.phone)})`
    );
    banner.innerHTML = lines.join('<br/>');
    banner.classList.remove('hidden');
  }

  function renderBookingPhotoPreview() {
    const box = document.getElementById('booking-photo-preview');
    if (!box) return;
    if (!state.selectedStagePhoto || !state.selectedStagePhoto.dataUrl) {
      box.classList.add('hidden');
      box.innerHTML = '';
      return;
    }
    box.classList.remove('hidden');
    box.innerHTML = `
      <img src="${state.selectedStagePhoto.dataUrl}" alt="Stage Design" class="photo-preview-thumb" />
      <div style="flex:1; min-width:0;">
        <div style="font-size:0.86rem; font-weight:700; color:var(--maroon); overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">
          ${escapeHtml(state.selectedStagePhoto.name || 'Stage Design')}
        </div>
        <div style="font-size:0.74rem; color:var(--text-muted);">${escapeHtml(state.selectedStagePhoto.category || 'Custom Photo')}</div>
      </div>
      <button id="btn-remove-booking-photo" type="button" class="mini-del-btn">✕</button>
    `;
    document.getElementById('btn-remove-booking-photo').addEventListener('click', () => {
      state.selectedStagePhoto = null;
      renderBookingPhotoPreview();
    });
  }

  function openPhotoPicker() {
    state.photoPickerSearch = '';
    const searchEl = document.getElementById('photo-picker-search');
    if (searchEl) searchEl.value = '';
    renderPhotoPickerGrid();
    document.getElementById('photo-picker-modal').classList.remove('hidden');
  }

  function closePhotoPicker() {
    document.getElementById('photo-picker-modal').classList.add('hidden');
  }

  function renderPhotoPickerGrid() {
    const grid = document.getElementById('photo-picker-grid');
    if (!grid) return;
    const q = state.photoPickerSearch.trim().toLowerCase();
    const list = q
      ? state.designPhotos.filter(
          (p) =>
            (p.name || '').toLowerCase().includes(q) ||
            (p.category || '').toLowerCase().includes(q)
        )
      : state.designPhotos;

    if (list.length === 0) {
      grid.innerHTML = `<div class="empty-state" style="grid-column:1 / -1; padding:16px;">${
        state.designPhotos.length === 0
          ? (state.settings.lang === 'hi'
              ? 'कैटलॉग खाली है। पहले Tools में जाकर स्टेज फोटो सेव करें, या "Gallery Se Upload" दबाएं।'
              : 'Catalog is empty. Add stage photos in Tools first, or use "Gallery Se Upload".')
          : 'No matching stage designs found.'
      }</div>`;
      return;
    }

    grid.innerHTML = '';
    list.forEach((p) => {
      const card = document.createElement('div');
      card.className = 'catalog-item-card';
      card.innerHTML = `
        <img src="${p.dataUrl}" alt="${escapeHtml(p.name)}" class="catalog-item-img" />
        <div class="catalog-item-meta">
          <div style="min-width:0;">
            <div class="catalog-item-title">${escapeHtml(p.name)}</div>
            <div class="catalog-item-cat">${escapeHtml(p.category || 'Stage')}</div>
          </div>
        </div>
      `;
      card.addEventListener('click', () => {
        state.selectedStagePhoto = {
          id: p.id,
          name: p.name,
          category: p.category,
          dataUrl: p.dataUrl
        };
        renderBookingPhotoPreview();
        closePhotoPicker();
        showToast(`Selected "${p.name}"`);
      });
      grid.appendChild(card);
    });
  }

  function renderCatalogGallery() {
    const grid = document.getElementById('catalog-gallery-grid');
    if (!grid) return;
    if (state.designPhotos.length === 0) {
      grid.innerHTML = `<div class="muted-text" style="grid-column:1 / -1; font-size:0.82rem;">${
        state.settings.lang === 'hi'
          ? 'अभी कोई स्टेज फोटो सेव नहीं है।'
          : 'No stage design photos saved yet.'
      }</div>`;
      return;
    }
    grid.innerHTML = '';
    state.designPhotos.forEach((p) => {
      const card = document.createElement('div');
      card.className = 'catalog-item-card';
      card.innerHTML = `
        <img src="${p.dataUrl}" alt="${escapeHtml(p.name)}" class="catalog-item-img" />
        <div class="catalog-item-meta">
          <div style="min-width:0;">
            <div class="catalog-item-title">${escapeHtml(p.name)}</div>
            <div class="catalog-item-cat">${escapeHtml(p.category || 'Stage')}</div>
          </div>
          <button type="button" class="mini-del-btn" data-del-photo="${escapeHtml(p.id)}">×</button>
        </div>
      `;
      card.querySelector('[data-del-photo]').addEventListener('click', async (e) => {
        e.stopPropagation();
        if (!confirm(`Delete photo "${p.name}" from catalog?`)) return;
        await removePhoto(p.id);
        renderCatalogGallery();
        showToast('Photo removed');
      });
      grid.appendChild(card);
    });
  }

  async function shareStagePhoto(b) {
    if (!b.stagePhoto || !b.stagePhoto.dataUrl) return;
    const caption = `Sachin Wedding & Events Planner (Auraiya)\nStage Design: ${b.stagePhoto.name || 'Decoration'}\nCustomer: ${b.name} (${formatDisplayDate(b.date)})\n📞 8948375983`;
    if (window.AndroidBridge && typeof window.AndroidBridge.shareImage === 'function') {
      window.AndroidBridge.shareImage(b.stagePhoto.dataUrl, caption);
      return;
    }
    try {
      const res = await fetch(b.stagePhoto.dataUrl);
      const blob = await res.blob();
      const file = new File([blob], 'stage-design.jpg', { type: 'image/jpeg' });
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({ files: [file], title: b.stagePhoto.name || 'Stage Design', text: caption });
        return;
      }
    } catch (_) {
      // fall through to download
    }
    const a = document.createElement('a');
    a.href = b.stagePhoto.dataUrl;
    a.download = `${(b.stagePhoto.name || 'stage-design').replace(/\s+/g, '-')}.jpg`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    showToast('Photo downloaded — share on WhatsApp!');
  }

  function syncTransferFieldsVisibility() {
    const checked = document.getElementById('field-transferred').checked;
    document.getElementById('transfer-fields').classList.toggle('hidden', !checked);
  }

  function openNewBookingForm(prefillDate = null) {
    document.getElementById('booking-form').reset();
    document.getElementById('field-id').value = '';
    document.getElementById('form-heading').textContent = t('newBooking');
    document.getElementById('field-date').value = prefillDate || state.selectedDate || toIsoDate(new Date());
    document.getElementById('field-status').value = 'confirmed';
    document.getElementById('field-transferred').checked = false;
    syncTransferFieldsVisibility();
    state.selectedEventType = 'Wedding';
    state.selectedServices = new Set();
    state.selectedStagePhoto = null;
    state.formOpenCats = new Set();
    state.extraFunctions = [];
    state.editingPayments = [];
    state.editingExpenses = [];
    renderEventTypeChips();
    renderServicesGroups();
    renderBookingPhotoPreview();
    renderExtraFunctions();
    updateBalancePreview();
    updateFormConflictBanner();
    switchView('add');
  }

  function openEditBookingForm(booking) {
    const acct = getBookingAccounting(booking);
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
    document.getElementById('field-advance').value = acct.received || '';
    document.getElementById('field-paymode').value = booking.payMode || 'Cash';
    document.getElementById('field-status').value = booking.status || 'confirmed';

    document.getElementById('field-transferred').checked = Boolean(booking.transferred);
    document.getElementById('field-transfer-to').value = booking.transferTo || '';
    document.getElementById('field-transfer-phone').value = booking.transferPhone || '';
    document.getElementById('field-transfer-amt').value = booking.transferAmount ?? '';
    document.getElementById('field-transfer-paid').value = booking.transferPaid || 'pending';
    document.getElementById('field-transfer-note').value = booking.transferNote || '';
    syncTransferFieldsVisibility();

    state.selectedEventType = booking.eventType || 'Wedding';
    state.selectedServices = new Set(booking.services || []);
    state.selectedStagePhoto = booking.stagePhoto ? { ...booking.stagePhoto } : null;
    state.formOpenCats = new Set();
    state.extraFunctions = Array.isArray(booking.extraFunctions)
      ? booking.extraFunctions.map((fn) => ({ ...fn, services: [...(fn.services || [])] }))
      : [];
    state.editingPayments = [...acct.payments];
    state.editingExpenses = [...acct.expenses];

    renderEventTypeChips();
    renderServicesGroups();
    renderBookingPhotoPreview();
    renderExtraFunctions();
    updateBalancePreview();
    updateFormConflictBanner();
    closeDetailModal();
    switchView('add');
  }

  // Modal Details + WhatsApp + Print + Payments + Expenses
  function buildSlipText(b) {
    const acct = getBookingAccounting(b);
    const allFns = getBookingFunctions(b);

    const fnLines = allFns.map((fn) => {
      const prefix = allFns.length > 1 ? `Day ${fn.dayIndex}: ` : '';
      const svcs = (fn.services || []).length ? ` — ${fn.services.join(', ')}` : '';
      return `📅 ${prefix}*${formatDisplayDate(fn.date)}* (${fn.eventType}, ${fn.slot})${svcs}`;
    });

    const lines = [
      '*Sachin Wedding & Events Planner - Auraiya*',
      '--------------------------------',
      `नमस्ते *${b.name}* जी, आपकी बुकिंग की जानकारी:`,
      ...fnLines,
      b.venue ? `📍 जगह: ${b.venue}` : null,
      `💰 कुल राशि: ${formatINR(acct.total)}`,
      `✅ जमा / एडवांस: ${formatINR(acct.received)}`,
      `⏳ बकाया राशि: *${formatINR(acct.due)}*`,
      `📌 स्टेटस: ${b.status === 'confirmed' ? 'Confirmed' : b.status}`,
      '--------------------------------',
      '📍 वृंदावन धाम गेस्ट हाउस के सामने, महावीर गंज, औरैया',
      '📞 8948375983 | IG: @sachin_wedding_planner_auraiya'
    ].filter(Boolean);

    return lines.join('\n');
  }

  function buildPaymentReminderText(b) {
    const acct = getBookingAccounting(b);
    return [
      '*Sachin Wedding & Events Planner - Auraiya*',
      `नमस्ते *${b.name}* जी,`,
      `आपकी बुकिंग (${formatDisplayDate(b.date)}) की बकाया राशि *${formatINR(acct.due)}* बाकी है।`,
      `कुल: ${formatINR(acct.total)} | जमा: ${formatINR(acct.received)}`,
      'कृपया समय पर भुगतान करने का कष्ट करें। धन्यवाद! 🙏',
      '📞 8948375983'
    ].join('\n');
  }

  function getWhatsAppPhone(phone) {
    const clean = String(phone || '').replace(/\D/g, '');
    if (clean.length === 10) return `91${clean}`;
    if (clean.length === 11 && clean.startsWith('0')) return `91${clean.slice(1)}`;
    return clean;
  }

  function buildWhatsAppUrl(b, customText = null) {
    const waPhone = getWhatsAppPhone(b.phone);
    return `https://wa.me/${waPhone}?text=${encodeURIComponent(customText || buildSlipText(b))}`;
  }

  function openWhatsAppForBooking(b, customText = null) {
    const text = customText || buildSlipText(b);
    const waPhone = getWhatsAppPhone(b.phone);
    if (window.AndroidBridge && typeof window.AndroidBridge.openWhatsApp === 'function') {
      window.AndroidBridge.openWhatsApp(waPhone, text);
    } else {
      window.open(buildWhatsAppUrl(b, text), '_blank', 'noopener');
    }
  }

  function closePostSaveModal() {
    document.getElementById('post-save-modal').classList.add('hidden');
  }

  function openPostSavePrompt(b, isEdit) {
    const acct = getBookingAccounting(b);
    const allFns = getBookingFunctions(b);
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
        <div>📅 <strong>${escapeHtml(formatDisplayDate(b.date))}</strong> • ${escapeHtml(b.eventType || 'Event')}${allFns.length > 1 ? ` (+${allFns.length - 1} more day)` : ''}</div>
        <div style="margin-top:4px;">💰 Total: <strong>${formatINR(acct.total)}</strong> • Recv: ${formatINR(acct.received)} • Due: <strong>${formatINR(acct.due)}</strong></div>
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
    const acct = getBookingAccounting(b);
    const allFns = getBookingFunctions(b);
    const receiptEl = document.getElementById('print-receipt');

    const fnRowsHtml = allFns
      .map(
        (fn) => `
          <tr>
            <th>${allFns.length > 1 ? `Day ${fn.dayIndex}` : 'Event Date'}</th>
            <td>${escapeHtml(formatDisplayDate(fn.date))} (${escapeHtml(fn.slot)}) — ${escapeHtml(fn.eventType)}</td>
            <th>Services</th>
            <td>${escapeHtml((fn.services || []).join(', ') || '-')}</td>
          </tr>
        `
      )
      .join('');

    const stagePhotoRowHtml =
      b.stagePhoto && b.stagePhoto.dataUrl
        ? `<tr><th>Stage Design</th><td colspan="3"><div style="margin-bottom:4px;"><strong>${escapeHtml(b.stagePhoto.name || 'Stage Design')}</strong></div><img src="${b.stagePhoto.dataUrl}" alt="Stage Design" style="max-width:240px; max-height:155px; border-radius:6px; border:1px solid #ccc;" /></td></tr>`
        : '';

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
          <tr><th>Venue</th><td colspan="3">${escapeHtml(b.venue || '-')}</td></tr>
          ${fnRowsHtml}
          ${stagePhotoRowHtml}
          ${b.notes ? `<tr><th>Notes</th><td colspan="3">${escapeHtml(b.notes)}</td></tr>` : ''}
          <tr><th>Total Package</th><td><strong>${formatINR(acct.total)}</strong></td><th>Total Received</th><td>${formatINR(acct.received)}</td></tr>
          <tr><th>Balance Due</th><td colspan="3"><strong>${formatINR(acct.due)}</strong></td></tr>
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

    const acct = getBookingAccounting(b);
    const allFns = getBookingFunctions(b);
    const cleanPhone = String(b.phone || '').replace(/\D/g, '');

    const fnBlocksHtml = allFns
      .map(
        (fn) => `
        <div class="fn-day-block">
          <div>📅 <strong>${allFns.length > 1 ? `Day ${fn.dayIndex}: ` : ''}${escapeHtml(formatDisplayDate(fn.date))}</strong> • ${escapeHtml(fn.eventType)} (${escapeHtml(fn.slot)})</div>
          ${
            (fn.services || []).length
              ? `<div class="service-tags" style="margin-top:5px;">${fn.services.map((s) => `<span class="service-tag">${escapeHtml(s)}</span>`).join('')}</div>`
              : ''
          }
        </div>
      `
      )
      .join('');

    const paymentsHtml = acct.payments
      .map(
        (p) => `
        <div class="ledger-item-row">
          <span>💵 ${escapeHtml(p.date || '')} • ${escapeHtml(p.mode || 'Cash')}${p.note ? ` (${escapeHtml(p.note)})` : ''}</span>
          <span><strong>${formatINR(p.amount)}</strong> <button type="button" class="mini-del-btn" data-del-pay="${escapeHtml(p.id)}">×</button></span>
        </div>
      `
      )
      .join('');

    const expensesHtml = acct.expenses
      .map(
        (ex) => `
        <div class="ledger-item-row">
          <span>🧾 ${escapeHtml(ex.title)} <small style="color:var(--text-muted);">${escapeHtml(ex.date || '')}</small></span>
          <span><strong>${formatINR(ex.amount)}</strong> <button type="button" class="mini-del-btn" data-del-exp="${escapeHtml(ex.id)}">×</button></span>
        </div>
      `
      )
      .join('');

    const stagePhotoModalHtml =
      b.stagePhoto && b.stagePhoto.dataUrl
        ? `
        <div class="card" style="margin-top:10px; padding:10px; background:var(--bg-elev);">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:6px;">
            <strong style="font-size:0.86rem; color:var(--maroon);">🖼️ Stage: ${escapeHtml(b.stagePhoto.name || 'Stage Design')}</strong>
            <button id="btn-share-stage-photo" type="button" class="btn-whatsapp" style="padding:6px 10px; font-size:0.78rem;">📤 Share Photo</button>
          </div>
          <img src="${b.stagePhoto.dataUrl}" alt="Stage Design" style="width:100%; max-height:190px; object-fit:cover; border-radius:10px; border:1px solid var(--border);" />
        </div>
      `
        : '';

    const transferModalHtml = b.transferred
      ? `
        <div class="transfer-box">
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <strong style="color:#5B21B6;">🔄 Transferred → ${escapeHtml(b.transferTo || 'Partner')}</strong>
            <span class="${b.transferPaid === 'paid' ? 'paid-pill' : 'due-pill'}">${b.transferPaid === 'paid' ? 'Paid' : 'Pending'}</span>
          </div>
          ${b.transferPhone ? `<div style="margin-top:3px;">📞 ${escapeHtml(b.transferPhone)}</div>` : ''}
          ${b.transferAmount ? `<div style="margin-top:3px;">Partner Rate: <strong>${formatINR(b.transferAmount)}</strong> • Your Margin: <strong>${formatINR(acct.netProfit)}</strong></div>` : ''}
          ${b.transferNote ? `<div style="margin-top:3px; color:var(--text-muted);">📝 ${escapeHtml(b.transferNote)}</div>` : ''}
          <div style="display:flex; gap:6px; margin-top:8px;">
            ${b.transferPhone ? `<button id="btn-call-partner" type="button" class="btn-call" style="flex:1; padding:7px; font-size:0.78rem;">📞 Call Partner</button>` : ''}
            <button id="btn-toggle-transfer-paid" type="button" class="btn-secondary" style="flex:1; padding:7px; font-size:0.78rem;">${b.transferPaid === 'paid' ? 'Mark Pending' : '✓ Mark Paid'}</button>
          </div>
        </div>
      `
      : '';

    const body = document.getElementById('detail-modal-body');
    body.innerHTML = `
      <div class="bc-top">
        <div>
          <h2 style="margin:0; color:var(--maroon);">${escapeHtml(b.name)}${allFns.length > 1 ? `<span class="multi-day-badge">${allFns.length} Days</span>` : ''}</h2>
          <p class="muted-text">📞 ${escapeHtml(b.phone)} ${b.altPhone ? ` / ${escapeHtml(b.altPhone)}` : ''}</p>
        </div>
        <span class="status-badge badge-${escapeHtml(b.status)}">${escapeHtml(t(b.status))}</span>
      </div>

      <div style="margin-top:10px; font-size:0.9rem;">
        ${b.venue ? `<p style="margin:4px 0;">📍 ${escapeHtml(b.venue)}</p>` : ''}
        ${b.notes ? `<p style="margin:4px 0; color:var(--text-muted);">📝 ${escapeHtml(b.notes)}</p>` : ''}
        ${fnBlocksHtml}
      </div>

      ${stagePhotoModalHtml}
      ${transferModalHtml}

      <!-- Payments & Installments -->
      <div class="card" style="margin-top:12px; padding:12px; background:var(--bg-elev);">
        <div style="display:flex; justify-content:space-between; margin-bottom:6px; font-size:0.88rem;">
          <span>Total: <strong>${formatINR(acct.total)}</strong></span>
          <span>Recv: <strong>${formatINR(acct.received)}</strong></span>
          <span class="${acct.due > 0 ? 'due-pill' : 'paid-pill'}">Due: ${formatINR(acct.due)}</span>
        </div>
        ${paymentsHtml}
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:6px; margin-top:8px;">
          <input id="quick-pay-input" type="number" inputmode="numeric" min="1" placeholder="Amount ₹" style="padding:8px 10px; border-radius:9px; border:1px solid var(--border-soft); background:var(--bg-input); color:var(--text);" />
          <select id="quick-pay-mode" style="padding:8px 10px; border-radius:9px; border:1px solid var(--border-soft); background:var(--bg-input); color:var(--text);">
            <option value="Cash">Cash</option>
            <option value="UPI">UPI</option>
            <option value="Bank">Bank</option>
          </select>
        </div>
        <div style="display:flex; gap:6px; margin-top:6px;">
          <input id="quick-pay-note" type="text" placeholder="Note (e.g. 2nd Payment)" style="flex:1; padding:8px 10px; border-radius:9px; border:1px solid var(--border-soft); background:var(--bg-input); color:var(--text);" />
          <button id="btn-quick-pay" type="button" class="btn-primary-sm">+ Add Payment</button>
        </div>
      </div>

      <!-- Expenses & Net Profit -->
      <div class="card" style="margin-top:10px; padding:12px; background:var(--bg-elev);">
        <div style="display:flex; justify-content:space-between; margin-bottom:6px; font-size:0.88rem;">
          <span>Kharch${acct.transferOut > 0 ? '+Transfer' : ''}: <strong>${formatINR(acct.totalOutflow)}</strong></span>
          <span class="${acct.netProfit >= 0 ? 'profit-pos' : 'profit-neg'}" style="font-weight:800;">
            Net Bachat: ${formatINR(acct.netProfit)}
          </span>
        </div>
        ${expensesHtml}
        <div style="display:flex; gap:6px; margin-top:8px;">
          <input id="quick-exp-title" type="text" placeholder="Kharch (Diesel, Labour...)" style="flex:1.4; padding:8px 10px; border-radius:9px; border:1px solid var(--border-soft); background:var(--bg-input); color:var(--text);" />
          <input id="quick-exp-amt" type="number" inputmode="numeric" min="1" placeholder="₹" style="flex:0.8; padding:8px 10px; border-radius:9px; border:1px solid var(--border-soft); background:var(--bg-input); color:var(--text);" />
          <button id="btn-quick-exp" type="button" class="btn-primary-sm">+ Kharch</button>
        </div>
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

    const sharePhotoBtn = document.getElementById('btn-share-stage-photo');
    if (sharePhotoBtn) {
      sharePhotoBtn.addEventListener('click', () => shareStagePhoto(b));
    }

    const callPartnerBtn = document.getElementById('btn-call-partner');
    if (callPartnerBtn) {
      callPartnerBtn.addEventListener('click', () => {
        const pPhone = String(b.transferPhone || '').replace(/\D/g, '');
        if (!pPhone) return;
        if (window.AndroidBridge && window.AndroidBridge.dialPhone) window.AndroidBridge.dialPhone(pPhone);
        else window.location.href = `tel:${pPhone}`;
      });
    }

    const togglePaidBtn = document.getElementById('btn-toggle-transfer-paid');
    if (togglePaidBtn) {
      togglePaidBtn.addEventListener('click', async () => {
        const nextStatus = b.transferPaid === 'paid' ? 'pending' : 'paid';
        await putBooking({ ...b, transferPaid: nextStatus });
        renderAll();
        openDetailModal(b.id);
      });
    }

    // Add installment
    document.getElementById('btn-quick-pay').addEventListener('click', async () => {
      const amt = Number(document.getElementById('quick-pay-input').value) || 0;
      if (amt <= 0) {
        showToast('Enter payment amount');
        return;
      }
      const mode = document.getElementById('quick-pay-mode').value;
      const note = document.getElementById('quick-pay-note').value.trim() || 'Installment';
      const nextPayments = [
        ...acct.payments,
        { id: 'PAY-' + Date.now().toString(36), date: toIsoDate(new Date()), amount: amt, mode, note }
      ];
      const nextAdv = nextPayments.reduce((s, p) => s + (Number(p.amount) || 0), 0);
      await putBooking({ ...b, payments: nextPayments, advance: nextAdv });
      showToast(`Payment ${formatINR(amt)} added!`);
      renderAll();
      openDetailModal(b.id);
    });

    // Delete installment
    body.querySelectorAll('[data-del-pay]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const pid = btn.getAttribute('data-del-pay');
        const nextPayments = acct.payments.filter((p) => p.id !== pid);
        const nextAdv = nextPayments.reduce((s, p) => s + (Number(p.amount) || 0), 0);
        await putBooking({ ...b, payments: nextPayments, advance: nextAdv });
        renderAll();
        openDetailModal(b.id);
      });
    });

    // Add expense
    document.getElementById('btn-quick-exp').addEventListener('click', async () => {
      const title = document.getElementById('quick-exp-title').value.trim();
      const amt = Number(document.getElementById('quick-exp-amt').value) || 0;
      if (!title || amt <= 0) {
        showToast('Enter kharch name & amount');
        return;
      }
      const nextExp = [
        ...acct.expenses,
        { id: 'EXP-' + Date.now().toString(36), date: toIsoDate(new Date()), title, amount: amt }
      ];
      await putBooking({ ...b, expenses: nextExp });
      showToast(`Kharch ${formatINR(amt)} saved!`);
      renderAll();
      openDetailModal(b.id);
    });

    // Delete expense
    body.querySelectorAll('[data-del-exp]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const eid = btn.getAttribute('data-del-exp');
        const nextExp = acct.expenses.filter((ex) => ex.id !== eid);
        await putBooking({ ...b, expenses: nextExp });
        renderAll();
        openDetailModal(b.id);
      });
    });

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

  // Custom Services Manager & Limited Items Settings
  function renderCustomServicesManager() {
    const listEl = document.getElementById('custom-services-list');
    if (!listEl) return;
    listEl.innerHTML = '';
    const cs = state.settings.customServices || {};
    let total = 0;
    SERVICE_GROUPS.forEach((group) => {
      const items = cs[group.id] || [];
      items.forEach((name) => {
        total += 1;
        const tag = document.createElement('span');
        tag.className = 'removable-tag';
        tag.innerHTML = `${escapeHtml(name)} <button type="button" aria-label="Remove">×</button>`;
        tag.querySelector('button').addEventListener('click', () => {
          removeCustomService(group.id, name);
          renderCustomServicesManager();
          renderLimitedItemsSettings();
          renderServicesGroups();
          showToast(`Removed "${name}"`);
        });
        listEl.appendChild(tag);
      });
    });
    if (total === 0) {
      listEl.innerHTML = `<span class="muted-text" style="font-size:0.8rem;">${state.settings.lang === 'hi' ? 'अभी कोई नई कस्टम सर्विस नहीं जोड़ी गई है।' : 'No custom services added yet.'}</span>`;
    }
  }

  function renderLimitedItemsSettings() {
    const grid = document.getElementById('limited-items-grid');
    grid.innerHTML = '';
    const activeSet = new Set(state.settings.limitedItems);
    getAllServices().forEach((item) => {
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
      'ID', 'Primary Date', 'All Days', 'Slot', 'Customer Name', 'Phone', 'Alt Phone', 'Venue',
      'Event Type', 'Services', 'Stage Design', 'Transferred To', 'Partner Phone', 'Partner Rate',
      'Total', 'Received', 'Balance', 'Kharch+Transfer', 'Net Profit', 'Payment Mode', 'Status', 'Notes'
    ];
    const csvCell = (val) => `"${String(val ?? '').replace(/"/g, '""')}"`;
    const rows = state.bookings.map((b) => {
      const acct = getBookingAccounting(b);
      const allFns = getBookingFunctions(b);
      const daysSummary = allFns
        .map((fn) => `Day${fn.dayIndex}:${fn.date}(${fn.eventType})`)
        .join(' | ');
      return [
        b.id,
        b.date,
        daysSummary,
        b.slot,
        b.name,
        b.phone,
        b.altPhone || '',
        b.venue || '',
        b.eventType || '',
        getBookingAllServices(b).join('; '),
        (b.stagePhoto && b.stagePhoto.name) || '',
        b.transferred ? (b.transferTo || 'Yes') : '',
        b.transferred ? (b.transferPhone || '') : '',
        acct.transferOut,
        acct.total,
        acct.received,
        acct.due,
        acct.totalOutflow,
        acct.netProfit,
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

  // Hisab-Kitab / Accounts Tab
  function renderHisab() {
    const periodEl = document.getElementById('hisab-period-label');
    const allToggleEl = document.getElementById('hisab-all-toggle');
    if (!periodEl || !allToggleEl) return;

    const monthDate = new Date(state.hisabYear, state.hisabMonth, 1);
    const monthTitle = monthDate.toLocaleDateString(
      state.settings.lang === 'hi' ? 'hi-IN' : 'en-IN',
      { month: 'long', year: 'numeric' }
    );
    periodEl.textContent = state.hisabAllTime ? t('hisabAllTime') : monthTitle;
    allToggleEl.classList.toggle('active', state.hisabAllTime);

    const monthPrefix = `${state.hisabYear}-${String(state.hisabMonth + 1).padStart(2, '0')}`;
    const active = state.bookings.filter((b) => b.status !== 'cancelled');
    const filtered = state.hisabAllTime
      ? active
      : active.filter((b) =>
          getBookingFunctions(b).some((fn) => fn.date && fn.date.startsWith(monthPrefix))
        );

    let totalBilling = 0;
    let totalReceived = 0;
    let totalDue = 0;
    let totalExpense = 0;
    let cashSum = 0;
    let upiBankSum = 0;
    const dueBookings = [];

    filtered.forEach((b) => {
      const acct = getBookingAccounting(b);
      totalBilling += acct.total;
      totalReceived += acct.received;
      totalDue += acct.due;
      totalExpense += acct.totalOutflow;
      if (acct.due > 0) dueBookings.push({ b, acct });
      acct.payments.forEach((p) => {
        const amt = Number(p.amount) || 0;
        if ((p.mode || 'Cash') === 'Cash') cashSum += amt;
        else upiBankSum += amt;
      });
    });

    const netProfit = totalBilling - totalExpense;
    const countLabel = state.settings.lang === 'hi' ? 'बुकिंग' : 'bookings';

    document.getElementById('hisab-total-billing').textContent = formatINR(totalBilling);
    document.getElementById('hisab-booking-count').textContent = `${filtered.length} ${countLabel}`;
    document.getElementById('hisab-total-received').textContent = formatINR(totalReceived);
    document.getElementById('hisab-mode-split').textContent = `Cash ${formatINR(cashSum)} • UPI/Bank ${formatINR(upiBankSum)}`;
    document.getElementById('hisab-total-due').textContent = formatINR(totalDue);
    document.getElementById('hisab-due-count').textContent = `${dueBookings.length} pending`;

    const profitEl = document.getElementById('hisab-net-profit');
    profitEl.textContent = formatINR(netProfit);
    profitEl.className = `hisab-val ${netProfit >= 0 ? 'profit-pos' : 'profit-neg'}`;
    document.getElementById('hisab-total-expense').textContent = `Kharch: ${formatINR(totalExpense)}`;

    // Pending Udhari list
    const dueListEl = document.getElementById('hisab-due-list');
    if (dueBookings.length === 0) {
      dueListEl.innerHTML = `<div class="empty-state" style="padding:12px;">${state.settings.lang === 'hi' ? 'कोई बकाया नहीं है! 🎉' : 'No pending dues in this period! 🎉'}</div>`;
    } else {
      dueListEl.innerHTML = '';
      dueBookings.sort((x, y) => y.acct.due - x.acct.due).forEach(({ b, acct }) => {
        const row = document.createElement('div');
        row.className = 'booking-card status-' + (b.status || 'confirmed');
        row.innerHTML = `
          <div class="bc-top">
            <div>
              <h3 class="bc-name">${escapeHtml(b.name)}</h3>
              <div class="bc-meta">📅 ${escapeHtml(formatDisplayDate(b.date))} • 📞 ${escapeHtml(b.phone)}</div>
            </div>
            <span class="due-pill">${formatINR(acct.due)}</span>
          </div>
          <div style="display:flex; gap:8px; margin-top:8px;">
            <button type="button" class="btn-call" style="flex:1; padding:8px; font-size:0.8rem;" data-due-call>📞 Call</button>
            <button type="button" class="btn-whatsapp" style="flex:1.3; padding:8px; font-size:0.8rem;" data-due-wa>💬 Reminder</button>
          </div>
        `;
        row.addEventListener('click', (e) => {
          if (e.target.closest('[data-due-call]') || e.target.closest('[data-due-wa]')) return;
          openDetailModal(b.id);
        });
        row.querySelector('[data-due-call]').addEventListener('click', (e) => {
          e.stopPropagation();
          const clean = String(b.phone || '').replace(/\D/g, '');
          if (window.AndroidBridge && window.AndroidBridge.dialPhone) window.AndroidBridge.dialPhone(clean);
          else window.location.href = `tel:${clean}`;
        });
        row.querySelector('[data-due-wa]').addEventListener('click', (e) => {
          e.stopPropagation();
          openWhatsAppForBooking(b, buildPaymentReminderText(b));
        });
        dueListEl.appendChild(row);
      });
    }

    // Event-wise Ledger & Profit
    const ledgerEl = document.getElementById('hisab-ledger-list');
    if (filtered.length === 0) {
      ledgerEl.innerHTML = `<div class="empty-state" style="padding:12px;">${escapeHtml(t('noBookingsList'))}</div>`;
    } else {
      ledgerEl.innerHTML = '';
      [...filtered]
        .sort((a, b) => (a.date || '').localeCompare(b.date || ''))
        .forEach((b) => {
          const acct = getBookingAccounting(b);
          const daysCount = getBookingFunctions(b).length;
          const row = document.createElement('div');
          row.className = 'booking-card status-' + (b.status || 'confirmed');
          row.innerHTML = `
            <div class="bc-top">
              <div>
                <h3 class="bc-name">${escapeHtml(b.name)}${daysCount > 1 ? `<span class="multi-day-badge">${daysCount} Days</span>` : ''}</h3>
                <div class="bc-meta">📅 ${escapeHtml(formatDisplayDate(b.date))} • ${escapeHtml(b.eventType || 'Event')}</div>
              </div>
              <span class="${acct.netProfit >= 0 ? 'profit-pos' : 'profit-neg'}" style="font-weight:800; font-size:0.9rem;">
                Profit: ${formatINR(acct.netProfit)}
              </span>
            </div>
            <div class="bc-pay-row">
              <span>Bill: <strong>${formatINR(acct.total)}</strong> • Recv: ${formatINR(acct.received)}</span>
              <span>Out: <strong>${formatINR(acct.totalOutflow)}</strong></span>
            </div>
          `;
          row.addEventListener('click', () => openDetailModal(b.id));
          ledgerEl.appendChild(row);
        });
    }
  }

  async function loadSampleData() {
    const today = new Date();
    const d1 = toIsoDate(today);
    const d1Next = addDaysIso(d1, 1);
    const d2 = addDaysIso(d1, 3);
    const d3 = addDaysIso(d1, 5);
    const samples = [
      {
        id: 'SWP-' + Date.now() + '1',
        name: 'Rahul Yadav (Demo)',
        phone: '9876543210',
        altPhone: '',
        venue: 'Vrindavan Dham Guest House, Auraiya',
        date: d1,
        slot: 'Full Day',
        eventType: 'Haldi-Mehndi',
        services: ['Haldi-Mehndi Decoration', 'Photography', 'DJ'],
        extraFunctions: [
          {
            date: d1Next,
            slot: 'Night / Evening',
            eventType: 'Wedding',
            services: ['Drone Shoot', 'DJ On Wheels', 'BMW Car', 'Mirror Entry']
          }
        ],
        notes: '2-Day Haldi + Baraat package',
        total: 85000,
        advance: 45000,
        payMode: 'UPI / PhonePe / GPay',
        payments: [
          { id: 'PAY-D1', date: d1, amount: 25000, mode: 'UPI', note: 'Booking Advance' },
          { id: 'PAY-D2', date: d1, amount: 20000, mode: 'Cash', note: 'Haldi Payment' }
        ],
        expenses: [
          { id: 'EXP-D1', date: d1, title: 'Diesel & BMW Driver', amount: 4500 },
          { id: 'EXP-D2', date: d1, title: 'Flower & Labour', amount: 14000 }
        ],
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
        extraFunctions: [],
        notes: 'Yellow & marigold flower theme',
        total: 22000,
        advance: 10000,
        payMode: 'Cash',
        payments: [
          { id: 'PAY-D3', date: d2, amount: 10000, mode: 'Cash', note: 'Advance' }
        ],
        expenses: [
          { id: 'EXP-D3', date: d2, title: 'Decoration Material', amount: 6500 }
        ],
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
        extraFunctions: [],
        notes: 'Kids birthday party',
        total: 18000,
        advance: 5000,
        payMode: 'Cash',
        payments: [
          { id: 'PAY-D4', date: d3, amount: 5000, mode: 'Cash', note: 'Advance' }
        ],
        expenses: [],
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
    renderHisab();
    renderCatalogGallery();
    renderCustomServicesManager();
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

    // Hisab navigation
    document.getElementById('hisab-prev').addEventListener('click', () => {
      state.hisabAllTime = false;
      state.hisabMonth -= 1;
      if (state.hisabMonth < 0) {
        state.hisabMonth = 11;
        state.hisabYear -= 1;
      }
      renderHisab();
    });

    document.getElementById('hisab-next').addEventListener('click', () => {
      state.hisabAllTime = false;
      state.hisabMonth += 1;
      if (state.hisabMonth > 11) {
        state.hisabMonth = 0;
        state.hisabYear += 1;
      }
      renderHisab();
    });

    document.getElementById('hisab-all-toggle').addEventListener('click', () => {
      state.hisabAllTime = !state.hisabAllTime;
      renderHisab();
    });

    document.getElementById('btn-picker-done').addEventListener('click', closeServicePicker);
    document.getElementById('picker-search').addEventListener('input', (e) => {
      state.pickerSearch = e.target.value;
      renderServicePicker();
    });
    document.getElementById('service-picker-modal').addEventListener('click', (e) => {
      if (e.target.id === 'service-picker-modal') closeServicePicker();
    });

    const addCustomBtn = document.getElementById('btn-add-custom-svc');
    if (addCustomBtn) {
      addCustomBtn.addEventListener('click', () => {
        const catId = document.getElementById('custom-svc-cat').value;
        const nameEl = document.getElementById('custom-svc-name');
        if (addCustomService(catId, nameEl.value)) {
          showToast(`Added "${nameEl.value.trim()}"!`);
          nameEl.value = '';
          renderCustomServicesManager();
          renderLimitedItemsSettings();
          renderServicesGroups();
        }
      });
    }

    // Photo Catalog & Booking Photo pickers
    document.getElementById('btn-add-catalog-photo').addEventListener('click', () => {
      const nameEl = document.getElementById('catalog-photo-name');
      if (!nameEl.value.trim()) {
        showToast('Enter stage design name first');
        nameEl.focus();
        return;
      }
      document.getElementById('catalog-photo-input').click();
    });

    document.getElementById('catalog-photo-input').addEventListener('change', async (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const cat = document.getElementById('catalog-photo-cat').value;
      const nameEl = document.getElementById('catalog-photo-name');
      const name = nameEl.value.trim() || cat;
      try {
        const dataUrl = await compressImageFile(file);
        await putPhoto({
          id: 'IMG-' + Date.now().toString(36).toUpperCase(),
          category: cat,
          name,
          dataUrl,
          createdAt: new Date().toISOString()
        });
        nameEl.value = '';
        renderCatalogGallery();
        showToast(`Saved "${name}" to catalog!`);
      } catch (_) {
        showToast('Could not read photo');
      }
      e.target.value = '';
    });

    document.getElementById('btn-pick-stage-photo').addEventListener('click', openPhotoPicker);
    document.getElementById('btn-photo-picker-close').addEventListener('click', closePhotoPicker);
    document.getElementById('photo-picker-search').addEventListener('input', (e) => {
      state.photoPickerSearch = e.target.value;
      renderPhotoPickerGrid();
    });
    document.getElementById('photo-picker-modal').addEventListener('click', (e) => {
      if (e.target.id === 'photo-picker-modal') closePhotoPicker();
    });

    document.getElementById('btn-upload-booking-photo').addEventListener('click', () => {
      document.getElementById('booking-photo-input').click();
    });
    document.getElementById('booking-photo-input').addEventListener('change', async (e) => {
      const file = e.target.files[0];
      if (!file) return;
      try {
        const dataUrl = await compressImageFile(file);
        state.selectedStagePhoto = {
          id: 'CUSTOM-' + Date.now().toString(36),
          name: file.name.replace(/\.[^.]+$/, '') || 'Custom Stage Photo',
          category: 'Custom',
          dataUrl
        };
        renderBookingPhotoPreview();
        showToast('Stage photo attached!');
      } catch (_) {
        showToast('Could not load photo');
      }
      e.target.value = '';
    });

    document.getElementById('field-transferred').addEventListener('change', syncTransferFieldsVisibility);

    // Extra multi-day function button
    document.getElementById('btn-add-extra-fn').addEventListener('click', () => {
      const lastDate =
        state.extraFunctions.length > 0
          ? state.extraFunctions[state.extraFunctions.length - 1].date
          : document.getElementById('field-date').value || toIsoDate(new Date());
      state.extraFunctions.push({
        date: lastDate ? addDaysIso(lastDate, 1) : toIsoDate(new Date()),
        slot: 'Night / Evening',
        eventType: 'Wedding',
        services: []
      });
      renderExtraFunctions();
      updateFormConflictBanner();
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

      const validExtras = state.extraFunctions.filter((fn) => fn && fn.date);
      const existingId = document.getElementById('field-id').value;
      const totalVal = Number(document.getElementById('field-total').value) || 0;
      const advInput = Number(document.getElementById('field-advance').value) || 0;
      const payMode = document.getElementById('field-paymode').value;

      let nextPayments = [];
      if (existingId && state.editingPayments.length > 0) {
        const prevSum = state.editingPayments.reduce((s, p) => s + (Number(p.amount) || 0), 0);
        if (advInput === prevSum) {
          nextPayments = [...state.editingPayments];
        } else if (advInput > prevSum) {
          nextPayments = [
            ...state.editingPayments,
            {
              id: 'PAY-' + Date.now().toString(36),
              date: toIsoDate(new Date()),
              amount: advInput - prevSum,
              mode: payMode,
              note: 'Added on Edit'
            }
          ];
        } else if (advInput > 0) {
          nextPayments = [
            {
              id: 'PAY-' + Date.now().toString(36),
              date: toIsoDate(new Date()),
              amount: advInput,
              mode: payMode,
              note: 'Updated Advance'
            }
          ];
        }
      } else if (advInput > 0) {
        nextPayments = [
          {
            id: 'PAY-' + Date.now().toString(36),
            date: toIsoDate(new Date()),
            amount: advInput,
            mode: payMode,
            note: 'Advance'
          }
        ];
      }

      const isTransferred = document.getElementById('field-transferred').checked;
      const transferTo = document.getElementById('field-transfer-to').value.trim();
      if (isTransferred && !transferTo) {
        showToast('Enter Partner / Vendor Name for transfer');
        document.getElementById('field-transfer-to').focus();
        return;
      }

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
        stagePhoto: state.selectedStagePhoto ? { ...state.selectedStagePhoto } : null,
        extraFunctions: validExtras,
        notes: document.getElementById('field-notes').value.trim(),
        total: totalVal,
        advance: advInput,
        payMode,
        payments: nextPayments,
        expenses: existingId ? [...state.editingExpenses] : [],
        transferred: isTransferred,
        transferTo: isTransferred ? transferTo : '',
        transferPhone: isTransferred ? document.getElementById('field-transfer-phone').value.trim() : '',
        transferAmount: isTransferred ? (Number(document.getElementById('field-transfer-amt').value) || 0) : 0,
        transferPaid: isTransferred ? document.getElementById('field-transfer-paid').value : 'pending',
        transferNote: isTransferred ? document.getElementById('field-transfer-note').value.trim() : '',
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
        JSON.stringify({
          app: 'SachinBookings',
          exportedAt: new Date().toISOString(),
          bookings: state.bookings,
          photos: state.designPhotos
        }, null, 2),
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
        if (data && Array.isArray(data.photos)) {
          await replaceAllPhotos(data.photos);
        }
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
    state.designPhotos = await loadAllPhotos();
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
