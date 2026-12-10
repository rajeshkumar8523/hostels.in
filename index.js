/* ============================================
   MAISAMMAGUDA HOSTELS — Home Page Script
   Folder structure: index → Boys/ Girls/ View/
   ============================================ */

/* ─────────── HELPERS ─────────── */
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));

const money = (n) => "₹" + Number(n).toLocaleString("en-IN");
const initials = (n) =>
  n
    .split(" ")
    .map((x) => x[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
const FALLBACK = (seed, w, h) =>
  `onerror="this.onerror=null;this.src='https://picsum.photos/seed/${seed}/${w}/${h}'"`;

/* ─────────── STORAGE ─────────── */
const LS = {
  get(k, def) {
    try {
      return JSON.parse(localStorage.getItem(k)) ?? def;
    } catch {
      return def;
    }
  },
  set(k, v) {
    localStorage.setItem(k, JSON.stringify(v));
  },
  del(k) {
    localStorage.removeItem(k);
  },
};

const STATE = {
  user: LS.get("mmh_user", null),
  favs: LS.get("mmh_favs", []),
  location: LS.get("mmh_location", null),
  listings: LS.get("mmh_listings", []),
};

/* ─────────── COLLEGES ─────────── */
const COLLEGES = [
  "MRCET",
  "MRCE",
  "MRU",
  "MREC",
  "MRIT",
  "MREW",
  "MRCW",
  "NRCM",
  "SPEC",
  "MRDU",
];

const COLLEGE_NAMES = {
  MRCET: "Malla Reddy College of Engineering & Technology",
  MRCE: "Malla Reddy College of Engineering",
  MRU: "Malla Reddy University",
  MREC: "Malla Reddy Engineering College",
  MRIT: "Malla Reddy Institute of Technology",
  MREW: "Malla Reddy Engineering College for Women",
  MRCW: "Malla Reddy College for Women",
  NRCM: "Nalla Narasimha Reddy College",
  SPEC: "St. Peters Engineering College",
  MRDU: "Malla Reddy Dental University",
};

/* ─────────── FACILITY ICONS ─────────── */
const FACILITY_ICONS = {
  WiFi: "fa-wifi",
  Food: "fa-utensils",
  Laundry: "fa-shirt",
  AC: "fa-snowflake",
  CCTV: "fa-video",
  "24/7 Security": "fa-shield-halved",
  Parking: "fa-square-parking",
  "Power Backup": "fa-bolt",
  Housekeeping: "fa-broom",
  "Study Room": "fa-book-open",
  Gym: "fa-dumbbell",
  "Hot Water": "fa-shower",
};

/* ─────────── IMAGE POOL ─────────── */
const IMG_POOL = [
  "1555854877-bab0e564b8d5",
  "1522708323590-d24dbb6b0267",
  "1595526114035-0d45ed16cfbf",
  "1560448204-e02f11c3d0e2",
  "1502672260266-1c1ef2d93688",
  "1493663284031-b7e3aefcae8e",
  "1631049307264-da0ec9d70304",
  "1522771739844-6a9f6d5f14af",
  "1560448075-bb485b067938",
  "1611892440504-42a792e24d32",
  "1590490360182-c33d57733427",
  "1584132967334-10e028bd69f7",
  "1524758631624-e2822e304c36",
  "1555041469-a586c61ea9bc",
  "1600585154340-be6161a56a0c",
  "1568605114967-8130f3a36994",
  "1512917774080-9991f1c4c750",
  "1449844908441-8829872d2607",
  "1600607687939-ce8a6c25118c",
  "1600566753086-00f18fb6b3ea",
];

const U = (id, w = 900) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=70`;

/* ─────────── 20 REALISTIC HOSTELS ─────────── */
const SEED = [
  /* ── MRCET ── */
  {
    name: "Sri Sai Krishna Boys Hostel",
    gender: "Boys",
    room: "Triple",
    price: 7500,
    rating: 4.4,
    reviews: 128,
    college: "MRCET",
    facilities: [
      "WiFi",
      "Food",
      "Laundry",
      "CCTV",
      "Power Backup",
      "Study Room",
    ],
    phone: "+91 98490 23451",
    verified: true,
    lat: 17.5938,
    lng: 78.4528,
  },
  {
    name: "Sai Ram Boys Hostel",
    gender: "Boys",
    room: "Triple",
    price: 6800,
    rating: 4.1,
    reviews: 83,
    college: "MRCET",
    facilities: [
      "WiFi",
      "Food",
      "Laundry",
      "CCTV",
      "Power Backup",
      "Study Room",
    ],
    phone: "+91 93470 22119",
    verified: true,
    lat: 17.5936,
    lng: 78.4526,
  },

  /* ── MRCE ── */
  {
    name: "Sai Teja Boys Hostel",
    gender: "Boys",
    room: "4 Sharing",
    price: 6200,
    rating: 4.0,
    reviews: 74,
    college: "MRCE",
    facilities: ["WiFi", "Food", "Laundry", "CCTV", "Parking"],
    phone: "+91 93910 77889",
    verified: false,
    lat: 17.5905,
    lng: 78.4485,
  },
  {
    name: "Campus View Boys Hostel",
    gender: "Boys",
    room: "4 Sharing",
    price: 6500,
    rating: 4.0,
    reviews: 69,
    college: "MRCE",
    facilities: ["WiFi", "Food", "Laundry", "Parking", "Power Backup"],
    phone: "+91 90100 55883",
    verified: false,
    lat: 17.5907,
    lng: 78.4487,
  },

  /* ── MRU ── */
  {
    name: "Annapurna Ladies Hostel",
    gender: "Girls",
    room: "Double",
    price: 9200,
    rating: 4.7,
    reviews: 214,
    college: "MRU",
    facilities: [
      "WiFi",
      "Food",
      "Laundry",
      "AC",
      "CCTV",
      "24/7 Security",
      "Hot Water",
      "Housekeeping",
    ],
    phone: "+91 99590 12348",
    verified: true,
    lat: 17.5915,
    lng: 78.4501,
  },
  {
    name: "Sri Lakshmi Girls Hostel",
    gender: "Girls",
    room: "Triple",
    price: 8200,
    rating: 4.3,
    reviews: 121,
    college: "MRU",
    facilities: [
      "WiFi",
      "Food",
      "Laundry",
      "CCTV",
      "Hot Water",
      "Power Backup",
    ],
    phone: "+91 97050 66774",
    verified: true,
    lat: 17.5913,
    lng: 78.4503,
  },

  /* ── MREC ── */
  {
    name: "Green Valley Girls Hostel",
    gender: "Girls",
    room: "Double",
    price: 10500,
    rating: 4.8,
    reviews: 189,
    college: "MREC",
    facilities: [
      "WiFi",
      "Food",
      "AC",
      "Laundry",
      "CCTV",
      "24/7 Security",
      "Gym",
      "Study Room",
      "Housekeeping",
    ],
    phone: "+91 90100 55667",
    verified: true,
    lat: 17.5928,
    lng: 78.4515,
  },
  {
    name: "Peaceful Homes Ladies Hostel",
    gender: "Girls",
    room: "Triple",
    price: 7600,
    rating: 4.2,
    reviews: 97,
    college: "MREC",
    facilities: [
      "WiFi",
      "Food",
      "Laundry",
      "CCTV",
      "Hot Water",
      "Housekeeping",
    ],
    phone: "+91 90000 66778",
    verified: true,
    lat: 17.593,
    lng: 78.4517,
  },

  /* ── MRIT ── */
  {
    name: "Sri Venkateswara Boys Hostel",
    gender: "Boys",
    room: "Triple",
    price: 7200,
    rating: 4.1,
    reviews: 88,
    college: "MRIT",
    facilities: ["WiFi", "Food", "Laundry", "CCTV", "Parking", "Power Backup"],
    phone: "+91 94910 44332",
    verified: true,
    lat: 17.5942,
    lng: 78.4508,
  },
  {
    name: "Sri Balaji Boys Hostel",
    gender: "Boys",
    room: "Triple",
    price: 7000,
    rating: 4.2,
    reviews: 92,
    college: "MRIT",
    facilities: [
      "WiFi",
      "Food",
      "Laundry",
      "CCTV",
      "Power Backup",
      "Study Room",
    ],
    phone: "+91 97050 44332",
    verified: true,
    lat: 17.5937,
    lng: 78.4554,
  },

  /* ── MREW ── */
  {
    name: "Balaji Boys Hostel",
    gender: "Boys",
    room: "5 Sharing", // ← Changed from Dormitory
    price: 5500, // ← Updated price
    rating: 3.9,
    reviews: 52,
    college: "MREW",
    facilities: ["WiFi", "Food", "Laundry", "CCTV"],
    phone: "+91 93910 33001",
    verified: false,
    lat: 17.5898,
    lng: 78.4478,
  },
  {
    name: "Royal Comfort Boys Hostel",
    gender: "Boys",
    room: "Double",
    price: 8800,
    rating: 4.3,
    reviews: 119,
    college: "MREW",
    facilities: ["WiFi", "Food", "AC", "Laundry", "Parking", "Power Backup"],
    phone: "+91 98660 11223",
    verified: true,
    lat: 17.5944,
    lng: 78.451,
  },

  /* ── MRCW ── */
  {
    name: "Nakshatra Ladies Hostel",
    gender: "Girls",
    room: "Triple",
    price: 9500,
    rating: 4.6,
    reviews: 153,
    college: "MRCW",
    facilities: [
      "WiFi",
      "Food",
      "AC",
      "CCTV",
      "24/7 Security",
      "Hot Water",
      "Housekeeping",
    ],
    phone: "+91 96760 22334",
    verified: true,
    lat: 17.5935,
    lng: 78.4552,
  },
  {
    name: "Sai Krupa Ladies Hostel",
    gender: "Girls",
    room: "Double",
    price: 8500,
    rating: 4.5,
    reviews: 107,
    college: "MRCW",
    facilities: [
      "WiFi",
      "Food",
      "Laundry",
      "AC",
      "CCTV",
      "24/7 Security",
      "Hot Water",
    ],
    phone: "+91 99590 77112",
    verified: true,
    lat: 17.59,
    lng: 78.448,
  },

  /* ── NRCM ── */
  {
    name: "Blue Bell Girls Hostel",
    gender: "Girls",
    room: "Double",
    price: 8900,
    rating: 4.5,
    reviews: 178,
    college: "NRCM",
    facilities: [
      "WiFi",
      "Food",
      "AC",
      "Laundry",
      "CCTV",
      "24/7 Security",
      "Hot Water",
    ],
    phone: "+91 96660 99887",
    verified: true,
    lat: 17.596,
    lng: 78.452,
  },
  {
    name: "Lakshmi Deluxe Ladies Hostel",
    gender: "Girls",
    room: "Single",
    price: 11500,
    rating: 4.8,
    reviews: 167,
    college: "NRCM",
    facilities: [
      "WiFi",
      "Food",
      "AC",
      "Laundry",
      "CCTV",
      "24/7 Security",
      "Gym",
      "Study Room",
      "Housekeeping",
    ],
    phone: "+91 90100 44556",
    verified: true,
    lat: 17.594,
    lng: 78.453,
  },

  /* ── SPEC ── */
  {
    name: "Akshaya Ladies Hostel",
    gender: "Girls",
    room: "Double",
    price: 9800,
    rating: 4.4,
    reviews: 132,
    college: "SPEC",
    facilities: [
      "WiFi",
      "Food",
      "AC",
      "Laundry",
      "CCTV",
      "24/7 Security",
      "Hot Water",
      "Housekeeping",
    ],
    phone: "+91 96660 11009",
    verified: true,
    lat: 17.5948,
    lng: 78.4562,
  },
  {
    name: "New Star Boys Hostel",
    gender: "Boys",
    room: "4 Sharing",
    price: 6300,
    rating: 3.9,
    reviews: 58,
    college: "SPEC",
    facilities: ["WiFi", "Food", "Laundry", "CCTV", "Parking"],
    phone: "+91 93470 55443",
    verified: false,
    lat: 17.5958,
    lng: 78.4518,
  },

  /* ── MRDU ── */
  {
    name: "New Life Boys Hostel",
    gender: "Boys",
    room: "5 Sharing", // ← Changed from Dormitory
    price: 5500, // ← Updated price
    rating: 3.8,
    reviews: 47,
    college: "MRDU",
    facilities: ["WiFi", "Food", "Laundry", "Parking"],
    phone: "+91 87900 44556",
    verified: false,
    lat: 17.5912,
    lng: 78.4545,
  },
  {
    name: "Sri Vinayaka Girls Hostel",
    gender: "Girls",
    room: "Triple",
    price: 8000,
    rating: 4.4,
    reviews: 114,
    college: "MRDU",
    facilities: [
      "WiFi",
      "Food",
      "Laundry",
      "CCTV",
      "24/7 Security",
      "Hot Water",
      "Housekeeping",
    ],
    phone: "+91 96660 22001",
    verified: true,
    lat: 17.595,
    lng: 78.456,
  },
];

/* Build hostel objects */
const HOSTELS = SEED.map((s, i) => ({
  id: i + 1,
  ...s,
  category: s.gender === "Boys" ? "Boys Hostel" : "Girls Hostel",
  location: COLLEGE_NAMES[s.college] + ", Maisammaguda, Hyderabad",
  img: U(IMG_POOL[i % IMG_POOL.length]),
  available: i % 5 !== 3,
  rooms: [
    { type: "Single Room", price: Math.round((s.price * 1.85) / 100) * 100 },
    { type: "Double Sharing", price: Math.round((s.price * 1.35) / 100) * 100 },
    { type: "Triple Sharing", price: s.price },
    { type: "4 Sharing", price: Math.round((s.price * 0.82) / 100) * 100 },
    { type: "5 Sharing", price: Math.round((s.price * 0.62) / 100) * 100 }, // ← Changed from Dormitory
  ],
}));

function getAllHostels() {
  return HOSTELS.concat(STATE.listings);
}

/* ─────────── DISTANCE ─────────── */
function haversine(lat1, lng1, lat2, lng2) {
  const R = 6371,
    toRad = (d) => (d * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1),
    dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return +(2 * R * Math.asin(Math.sqrt(a))).toFixed(2);
}

function distanceFromUser(h) {
  if (!STATE.location) return 0.3 + Math.random() * 1.4;
  return haversine(STATE.location.lat, STATE.location.lng, h.lat, h.lng);
}

/* ─────────── ROOM LABEL (Dormitory removed) ─────────── */
function roomLabel(room) {
  if (room === "Single") return "Single Room";
  return room + " Sharing";
}

/* ─────────── TOAST ─────────── */
function toast(msg, type = "success") {
  const icons = {
    success: "fa-circle-check",
    info: "fa-circle-info",
    error: "fa-circle-exclamation",
    warn: "fa-triangle-exclamation",
  };
  const el = document.createElement("div");
  el.className = `toast-item ${type}`;
  el.innerHTML = `
    <span class="toast-icon"><i class="fa-solid ${icons[type] || icons.success}"></i></span>
    <p class="toast-msg">${msg}</p>`;
  const wrap = $("#toasts");
  if (!wrap) return;
  wrap.appendChild(el);
  setTimeout(() => {
    el.style.transition = "all .35s";
    el.style.opacity = "0";
    el.style.transform = "translateY(10px)";
    setTimeout(() => el.remove(), 360);
  }, 3200);
}

/* ─────────── FAVORITES ─────────── */
function isFav(id) {
  return STATE.favs.includes(id);
}

function toggleFav(id, btn) {
  const i = STATE.favs.indexOf(id);
  if (i > -1) {
    STATE.favs.splice(i, 1);
    toast("Removed from favourites", "info");
  } else {
    STATE.favs.push(id);
    toast("Added to favourites ❤️", "success");
  }
  LS.set("mmh_favs", STATE.favs);

  $$(`[data-fav="${id}"]`).forEach((b) => {
    const on = isFav(id);
    b.classList.toggle("active", on);
    b.innerHTML = `<i class="fa-${on ? "solid" : "regular"} fa-heart"></i>`;
  });

  if (btn) {
    btn.classList.add("pop");
    setTimeout(() => btn.classList.remove("pop"), 460);
  }
}

/* ─────────── GEOLOCATION ─────────── */
function shareLocation(opts = {}) {
  if (!navigator.geolocation) {
    toast("Geolocation is not supported by your browser", "error");
    return;
  }
  toast("Requesting your location…", "info");
  navigator.geolocation.getCurrentPosition(
    (pos) => {
      STATE.location = {
        lat: +pos.coords.latitude.toFixed(5),
        lng: +pos.coords.longitude.toFixed(5),
        accuracy: Math.round(pos.coords.accuracy),
      };
      LS.set("mmh_location", STATE.location);
      updateLocationUI();
      renderBoysHostels();
      renderGirlsHostels();
      if (!opts.silent)
        toast(
          "Location shared! Distances now use your real position.",
          "success",
        );
    },
    (err) => {
      const msg =
        err.code === 1
          ? "Location permission denied. Please enable in browser settings."
          : "Unable to fetch location. Try again.";
      toast(msg, "error");
    },
    { enableHighAccuracy: true, timeout: 12000, maximumAge: 60000 },
  );
}

function clearLocation() {
  STATE.location = null;
  LS.del("mmh_location");
  updateLocationUI();
  renderBoysHostels();
  renderGirlsHostels();
  toast("Location cleared", "info");
}

function updateLocationUI() {
  const heroText = $("#heroLocText");
  const heroBtn = $("#heroShareLoc");

  if (heroText) {
    if (STATE.location) {
      heroText.textContent = `Location active · ${STATE.location.lat.toFixed(3)}, ${STATE.location.lng.toFixed(3)} (±${STATE.location.accuracy}m)`;
      heroBtn.textContent = "Update";
    } else {
      heroText.textContent = "Share your location to see exact distances";
      heroBtn.textContent = "Share";
    }
  }

  const navBtn = $("#navLocBtn");
  if (navBtn) navBtn.classList.toggle("hidden", !STATE.location);
}

/* ─────────── NAVBAR ─────────── */
function renderNav() {
  const wrap = $("#navActions");
  const locBtn = $("#navLocBtn");
  if (!wrap) return;

  if (STATE.user) {
    if (locBtn) locBtn.classList.toggle("hidden", !STATE.location);
    const dashLink =
      STATE.user.type === "owner" ? "owner-dashboard.html" : "dashboard.html";
    wrap.innerHTML = `
      <div class="relative group">
        <button class="flex items-center gap-2.5 pl-1 pr-3 py-1.5 rounded-xl hover:bg-slate-100 transition">
          <span class="grid place-items-center w-8 h-8 rounded-full bg-gradient-to-br from-brand-500 to-brand-700 text-white text-xs font-extrabold">
            ${initials(STATE.user.name)}
          </span>
          <span class="text-left leading-none hidden xl:block">
            <span class="block text-sm font-bold text-navy-800">${STATE.user.name.split(" ")[0]}</span>
            <span class="block text-[10px] font-semibold text-navy-400 uppercase tracking-wide">${STATE.user.type}</span>
          </span>
          <i class="fa-solid fa-chevron-down text-[10px] text-navy-400"></i>
        </button>
        <div class="absolute right-0 mt-1 w-56 bg-white rounded-xl shadow-card border border-slate-200 py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
          <a href="${dashLink}" class="block px-4 py-2.5 text-sm font-semibold text-navy-700 hover:bg-slate-50">
            <i class="fa-solid fa-gauge-high w-5 text-brand-600"></i>Dashboard
          </a>
          <a href="dashboard.html" class="block px-4 py-2.5 text-sm font-semibold text-navy-700 hover:bg-slate-50">
            <i class="fa-solid fa-heart w-5 text-brand-600"></i>My Favorites
          </a>
          <a href="add-hostel.html" class="block px-4 py-2.5 text-sm font-semibold text-navy-700 hover:bg-slate-50">
            <i class="fa-solid fa-plus w-5 text-brand-600"></i>Add Listing
          </a>
          <div class="my-1 border-t border-slate-100"></div>
          <button class="logoutBtn w-full text-left px-4 py-2.5 text-sm font-semibold text-rose-500 hover:bg-rose-50">
            <i class="fa-solid fa-right-from-bracket w-5"></i>Logout
          </button>
        </div>
      </div>`;
  } else {
    if (locBtn) locBtn.classList.add("hidden");
    wrap.innerHTML = `
      <a href="login.html" class="px-4 py-2.5 text-sm font-semibold text-navy-700 rounded-xl hover:bg-slate-100 transition">Login</a>
      <a href="register.html" class="px-4 py-2.5 text-sm font-semibold text-navy-700 rounded-xl border border-slate-200 hover:border-brand-300 hover:text-brand-700 transition">Register</a>
      <a href="add-hostel.html" class="px-4 py-2.5 text-sm font-bold text-white rounded-xl bg-gradient-to-r from-brand-600 to-brand-500 hover:from-brand-700 hover:to-brand-600 shadow-glow transition-all hover:-translate-y-0.5">
        <i class="fa-solid fa-plus mr-1.5 text-xs"></i>List Your Hostel
      </a>`;
  }

  $$(".logoutBtn").forEach((b) => b.addEventListener("click", logout));
}

function renderMobileNav() {
  const body = $("#mobileNavBody");
  if (!body) return;

  const loggedIn = !!STATE.user;
  const dashLink =
    STATE.user?.type === "owner" ? "owner-dashboard.html" : "dashboard.html";

  body.innerHTML = `
    <a href="index.html" class="mnav flex items-center gap-3 px-4 py-3 rounded-xl text-navy-700 font-semibold hover:bg-brand-50 hover:text-brand-700 transition">
      <i class="fa-solid fa-house w-5 text-brand-500"></i>Home
    </a>
    <a href="Boys/boys.html" class="mnav flex items-center gap-3 px-4 py-3 rounded-xl text-navy-700 font-semibold hover:bg-brand-50 hover:text-brand-700 transition">
      <i class="fa-solid fa-person w-5 text-brand-500"></i>Boys Hostels
    </a>
    <a href="Girls/girls.html" class="mnav flex items-center gap-3 px-4 py-3 rounded-xl text-navy-700 font-semibold hover:bg-brand-50 hover:text-brand-700 transition">
      <i class="fa-solid fa-person-dress w-5 text-brand-500"></i>Girls Hostels
    </a>
    <a href="add-hostel.html" class="mnav flex items-center gap-3 px-4 py-3 rounded-xl text-navy-700 font-semibold hover:bg-brand-50 hover:text-brand-700 transition">
      <i class="fa-solid fa-circle-plus w-5 text-brand-500"></i>Add Your Hostel
    </a>
    <a href="about.html" class="mnav flex items-center gap-3 px-4 py-3 rounded-xl text-navy-700 font-semibold hover:bg-brand-50 hover:text-brand-700 transition">
      <i class="fa-solid fa-circle-info w-5 text-brand-500"></i>About
    </a>
    <a href="contact.html" class="mnav flex items-center gap-3 px-4 py-3 rounded-xl text-navy-700 font-semibold hover:bg-brand-50 hover:text-brand-700 transition">
      <i class="fa-solid fa-headset w-5 text-brand-500"></i>Contact
    </a>
    ${
      loggedIn
        ? `
      <div class="grid grid-cols-2 gap-3 pt-3 mt-2 border-t border-slate-100">
        <a href="${dashLink}" class="mnav text-center px-4 py-3 rounded-xl bg-slate-100 font-semibold text-navy-700 text-sm">
          <i class="fa-solid fa-gauge-high mr-1.5"></i>Dashboard
        </a>
        <button class="logoutBtn mnav text-center px-4 py-3 rounded-xl bg-rose-50 font-semibold text-rose-600 text-sm">
          <i class="fa-solid fa-right-from-bracket mr-1.5"></i>Logout
        </button>
      </div>
    `
        : `
      <div class="grid grid-cols-2 gap-3 pt-3 mt-2 border-t border-slate-100">
        <a href="login.html" class="mnav text-center px-4 py-3 rounded-xl border border-slate-200 font-bold text-navy-700">Login</a>
        <a href="register.html" class="mnav text-center px-4 py-3 rounded-xl border border-slate-200 font-bold text-navy-700">Register</a>
      </div>
      <a href="add-hostel.html" class="mnav block text-center mt-3 px-4 py-3.5 rounded-xl bg-gradient-to-r from-brand-600 to-brand-500 text-white font-bold shadow-glow">
        <i class="fa-solid fa-plus mr-1.5 text-xs"></i>List Your Hostel
      </a>
    `
    }
  `;
  $$(".mnav").forEach((a) => a.addEventListener("click", closeMobileMenu));
  $$(".logoutBtn").forEach((b) => b.addEventListener("click", logout));
}

function logout() {
  STATE.user = null;
  LS.del("mmh_user");
  renderNav();
  renderMobileNav();
  toast("Logged out successfully", "info");
}

/* ─────────── MOBILE MENU ─────────── */
let menuOpen = false;

function openMobileMenu() {
  const mm = $("#mobileMenu");
  const icon = $("#burgerIcon");
  const burger = $("#burger");
  if (!mm) return;
  menuOpen = true;
  mm.style.maxHeight = mm.scrollHeight + "px";
  if (icon) icon.className = "fa-solid fa-xmark text-lg";
  if (burger) burger.setAttribute("aria-expanded", "true");
}

function closeMobileMenu() {
  const mm = $("#mobileMenu");
  const icon = $("#burgerIcon");
  const burger = $("#burger");
  if (!mm) return;
  menuOpen = false;
  mm.style.maxHeight = "0px";
  if (icon) icon.className = "fa-solid fa-bars text-lg";
  if (burger) burger.setAttribute("aria-expanded", "false");
}

/* ─────────── HOSTEL CARD ─────────── */
function hostelCard(h) {
  const fav = isFav(h.id);
  const dist = distanceFromUser(h);

  const chips =
    h.facilities
      .slice(0, 4)
      .map(
        (f) =>
          `<span class="card-facility">
       <i class="fa-solid ${FACILITY_ICONS[f] || "fa-check"}"></i>${f}
     </span>`,
      )
      .join("") +
    (h.facilities.length > 4
      ? `<span class="card-more">+${h.facilities.length - 4}</span>`
      : "");

  return `
  <article class="hostel-card">
    <div class="card-img-wrap">
      <img src="${h.img}" ${FALLBACK("mmh" + h.id, 800, 600)} alt="${h.name}" loading="lazy" class="card-img" />
      <div class="card-gradient"></div>

      <div class="absolute top-3 left-3 flex flex-wrap gap-2">
        ${h.verified ? `<span class="card-badge-verified"><i class="fa-solid fa-circle-check"></i>VERIFIED</span>` : ""}
        <span class="card-badge-gender ${h.gender === "Girls" ? "girls" : "boys"}">${h.gender.toUpperCase()}</span>
        ${h.available ? `<span class="card-badge-available">Available</span>` : ""}
      </div>

      <button data-fav="${h.id}" class="card-fav ${fav ? "active" : ""}" aria-label="Save hostel">
        <i class="fa-${fav ? "solid" : "regular"} fa-heart"></i>
      </button>

      <div class="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-2">
        <span class="card-badge-dist">
          <i class="fa-solid fa-route text-brand-500" style="font-size:10px"></i>${dist} km ${STATE.location ? "from you" : "away"}
        </span>
        <span class="card-badge-rating">
          <i class="fa-solid fa-star text-amber-400" style="font-size:10px"></i>${h.rating}
        </span>
      </div>
    </div>

    <div class="card-body">
      <div class="flex items-start justify-between gap-3">
        <div class="min-w-0">
          <h3 class="card-title">${h.name}</h3>
          <p class="card-loc">
            <i class="fa-solid fa-location-dot text-brand-500"></i>
            <span class="line-clamp-1" title="${COLLEGE_NAMES[h.college]}">Near ${h.college}, Maisammaguda</span>
          </p>
        </div>
        <span class="card-gender-chip">${h.gender}</span>
      </div>

      <div class="flex items-center gap-2 mt-2.5">
        <span class="card-rating"><i class="fa-solid fa-star" style="font-size:9px"></i>${h.rating}</span>
        <span class="text-[11px] text-navy-400 font-semibold">${h.reviews} Reviews</span>
      </div>

      <div class="flex flex-wrap gap-1.5 mt-3.5">${chips}</div>

      <div class="card-divider">
        <div>
          <p class="card-price-label">Starting from</p>
          <p class="card-price">${money(h.price)}<span>/month</span></p>
          <p class="card-room">${roomLabel(h.room)}</p>
        </div>
        <span class="card-bed-icon"><i class="fa-solid fa-bed"></i></span>
      </div>

      <div class="card-actions">
        <a href="View/view.html?id=${h.id}" class="card-btn-primary">View Details</a>
        <a href="tel:${(h.phone || "").replace(/\s/g, "")}" class="card-btn-ghost">
          <i class="fa-solid fa-phone"></i>Call
        </a>
        <a href="https://wa.me/${(h.phone || "").replace(/\D/g, "")}?text=${encodeURIComponent("Hi, I am interested in " + h.name)}"
           target="_blank" rel="noopener" class="card-btn-ghost">
          <i class="fa-brands fa-whatsapp"></i>WhatsApp
        </a>
      </div>
    </div>
  </article>`;
}

/* ─────────── RENDER BOYS HOSTELS (2 rows = 6 cards) ─────────── */
function renderBoysHostels() {
  const grid = $("#boysHostels");
  if (!grid) return;

  const boys = getAllHostels()
    .filter((h) => h.gender === "Boys")
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 6);

  grid.innerHTML = boys
    .map(
      (h, i) =>
        `<div class="reveal" style="transition-delay:${i * 0.05}s">${hostelCard(h)}</div>`,
    )
    .join("");

  bindFavButtons(grid);
  initReveal();
}

/* ─────────── RENDER GIRLS HOSTELS (2 rows = 6 cards) ─────────── */
function renderGirlsHostels() {
  const grid = $("#girlsHostels");
  if (!grid) return;

  const girls = getAllHostels()
    .filter((h) => h.gender === "Girls")
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 6);

  grid.innerHTML = girls
    .map(
      (h, i) =>
        `<div class="reveal" style="transition-delay:${i * 0.05}s">${hostelCard(h)}</div>`,
    )
    .join("");

  bindFavButtons(grid);
  initReveal();
}

/* ─────────── Shared: bind heart buttons ─────────── */
function bindFavButtons(scope) {
  $$(".card-fav", scope).forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      toggleFav(Number(btn.dataset.fav), btn);
    });
  });
}

/* ─────────── QUICK COLLEGES ─────────── */
function renderQuickBlocks() {
  const wrap = $("#quickBlocks");
  if (!wrap) return;

  wrap.innerHTML = COLLEGES.map(
    (code) =>
      `<button class="quick-block shrink-0 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-brand-50 hover:text-brand-700 text-navy-600 text-xs font-semibold transition"
             data-college="${code}" title="${COLLEGE_NAMES[code]}">
       ${code}
     </button>`,
  ).join("");

  document.querySelectorAll(".quick-block").forEach((b) => {
    b.addEventListener("click", () => {
      // Send to Boys listing with college filter (default)
      location.href = `Boys/boys.html?college=${encodeURIComponent(b.dataset.college)}`;
    });
  });
}

/* ─────────── HERO SEARCH SUGGESTIONS ─────────── */
function populateHeroSuggestions() {
  const dl = $("#heroSuggestions");
  if (!dl) return;
  const collegeOptions = COLLEGES.map(
    (c) => `<option value="${c}">${COLLEGE_NAMES[c]}</option>`,
  ).join("");
  dl.innerHTML = collegeOptions + `<option value="Maisammaguda">`;
}

/* ─────────── HERO SEARCH ACTION ─────────── */
function wireHeroSearch() {
  const btn = $("#heroSearchBtn");
  const input = $("#heroLocation");
  const typeSel = $("#heroType");

  const go = () => {
    const q = input.value.trim();
    const type = typeSel.value;
    const params = new URLSearchParams();
    if (q) params.set("q", q);

    // Decide destination based on type
    let dest = "Boys/boys.html"; // default
    if (type === "Girls Hostel") dest = "Girls/girls.html";
    else if (type === "Boys Hostel") dest = "Boys/boys.html";
    else if (q) {
      // If no type but has query, check if query looks like a Girls hostel keyword
      // Otherwise default to Boys
    }

    const qs = params.toString();
    location.href = dest + (qs ? "?" + qs : "");
  };

  btn?.addEventListener("click", go);
  input?.addEventListener("keydown", (e) => {
    if (e.key === "Enter") go();
  });
}

/* ─────────── REVEAL ON SCROLL ─────────── */
let revealObs;
function initReveal() {
  if (!revealObs) {
    revealObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            revealObs.unobserve(e.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" },
    );
  }
  $$(".reveal:not(.in)").forEach((el) => revealObs.observe(el));
}

/* ─────────── COUNTERS ─────────── */
let counterObs;
function initCounters() {
  if (!counterObs) {
    counterObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const el = e.target;
          const target = parseFloat(el.dataset.target);
          const suffix = el.dataset.suffix || "";
          const dec = suffix ? 1 : 0;
          let start = null;
          const dur = 1400;

          function step(ts) {
            if (!start) start = ts;
            const p = Math.min((ts - start) / dur, 1);
            const eased = 1 - Math.pow(1 - p, 3);
            const v = target * eased;
            el.textContent =
              (dec ? v.toFixed(1) : Math.floor(v).toLocaleString("en-IN")) +
              suffix;
            if (p < 1) requestAnimationFrame(step);
            else
              el.textContent =
                (dec ? target.toFixed(1) : target.toLocaleString("en-IN")) +
                suffix;
          }
          requestAnimationFrame(step);
          counterObs.unobserve(el);
        });
      },
      { threshold: 0.4 },
    );
  }
  $$(".counter:not([data-done])").forEach((el) => counterObs.observe(el));
}

/* ─────────── BACK TO TOP ─────────── */
function initBackToTop() {
  const bt = $("#backTop");
  if (!bt) return;
  window.addEventListener(
    "scroll",
    () => {
      if (window.scrollY > 500) bt.classList.add("show");
      else bt.classList.remove("show");
    },
    { passive: true },
  );
  bt.addEventListener("click", () =>
    window.scrollTo({ top: 0, behavior: "smooth" }),
  );
}

/* ─────────── NAVBAR SCROLL SHADOW ─────────── */
function initNavbarScroll() {
  const nb = $("#navbar");
  if (!nb) return;
  window.addEventListener(
    "scroll",
    () => {
      nb.classList.toggle("scrolled", window.scrollY > 12);
    },
    { passive: true },
  );
}

/* ─────────── INIT ─────────── */
document.addEventListener("DOMContentLoaded", () => {
  renderNav();
  renderMobileNav();
  updateLocationUI();
  renderQuickBlocks();
  populateHeroSuggestions();
  renderBoysHostels();
  renderGirlsHostels();
  wireHeroSearch();
  initReveal();
  initCounters();
  initBackToTop();
  initNavbarScroll();

  const burger = $("#burger");
  if (burger) {
    burger.addEventListener("click", () =>
      menuOpen ? closeMobileMenu() : openMobileMenu(),
    );
  }

  $("#heroShareLoc")?.addEventListener("click", () => shareLocation());
  $("#navLocBtn")?.addEventListener("click", () =>
    shareLocation({ silent: true }),
  );

  window.addEventListener("resize", () => {
    if (window.innerWidth >= 1280 && menuOpen) closeMobileMenu();
  });
});
