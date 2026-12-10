/* ============================================
   MAISAMMAGUDA HOSTELS — Girls Listing Page
   Girls hostels only · blue theme (same as boys)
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

/* ─────────── ALL 20 SEED HOSTELS ─────────── */
const SEED = [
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
  {
    name: "Balaji Boys Hostel",
    gender: "Boys",
    room: "5 Sharing",
    price: 5900,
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
  {
    name: "New Life Boys Hostel",
    gender: "Boys",
    room: "5 Sharing",
    price: 5900,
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
    { type: "5 Sharing", price: Math.round((s.price * 0.68) / 100) * 100 },
  ],
}));

/* Only Girls hostels on this page */
function getAllHostels() {
  return HOSTELS.filter((h) => h.gender === "Girls").concat(
    STATE.listings.filter((h) => h.gender === "Girls"),
  );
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
      renderHostels();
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
  renderHostels();
  toast("Location cleared", "info");
}

function updateLocationUI() {
  const shareBtn = $("#shareLocBtnHeader");
  const shareTxt = $("#shareLocTextHeader");
  if (shareBtn) {
    shareBtn.classList.toggle("active", !!STATE.location);
    if (shareTxt)
      shareTxt.textContent = STATE.location
        ? "Location Active"
        : "Share Location";
  }

  const navBtn = $("#navLocBtn");
  if (navBtn) navBtn.classList.toggle("hidden", !STATE.location);

  const info = $("#distInfo");
  const infoTxt = $("#distInfoText");
  if (info) {
    if (STATE.location) {
      info.classList.remove("hidden");
      info.classList.add("flex");
      infoTxt.textContent = `Distances from your location (${STATE.location.lat.toFixed(3)}, ${STATE.location.lng.toFixed(3)})`;
    } else {
      info.classList.add("hidden");
      info.classList.remove("flex");
    }
  }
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
    <a href="hostels.html?gender=Boys" class="mnav flex items-center gap-3 px-4 py-3 rounded-xl text-navy-700 font-semibold hover:bg-brand-50 hover:text-brand-700 transition">
      <i class="fa-solid fa-person w-5 text-brand-500"></i>Boys Hostels
    </a>
    <a href="girls-hostels.html" class="mnav flex items-center gap-3 px-4 py-3 rounded-xl text-navy-700 font-semibold hover:bg-brand-50 hover:text-brand-700 transition">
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

/* ─────────── QUERY PARAMS ─────────── */
function getParams() {
  const p = new URLSearchParams(location.search);
  return {
    college: p.get("college") || "",
    q: p.get("q") || "",
  };
}

const params = getParams();

/* ─────────── FILTER STATE ─────────── */
const state = {
  q: params.q,
  college: params.college,
  maxPrice: 15000,
  maxDistance: 5,
  room: [],
  facilities: [],
  rating: 0,
  sort: "relevance",
  view: "grid",
};

/* ─────────── FILTER PANEL HTML ─────────── */
function filterPanelHTML() {
  const roomTypes = ["Single", "Double", "Triple", "4 Sharing", "5 Sharing"];

  return `
    <div class="filter-group">
      <label class="filter-label">College</label>
      <div class="filter-select-wrap">
        <select data-filter="college" class="filter-select">
          <option value="">All Colleges</option>
          ${COLLEGES.map((c) => `<option value="${c}">${c} — ${COLLEGE_NAMES[c].length > 28 ? COLLEGE_NAMES[c].slice(0, 26) + "…" : COLLEGE_NAMES[c]}</option>`).join("")}
        </select>
        <i class="fa-solid fa-chevron-down"></i>
      </div>
    </div>

    <div class="filter-group">
      <label class="filter-label">Distance</label>
      <div class="filter-select-wrap">
        <select data-filter="distance" class="filter-select">
          <option value="5">Any Distance</option>
          <option value="0.5">Within 500 m</option>
          <option value="1">Within 1 km</option>
          <option value="2">Within 2 km</option>
          <option value="3">Within 3 km</option>
        </select>
        <i class="fa-solid fa-chevron-down"></i>
      </div>
    </div>

    <div class="filter-group">
      <div class="price-row">
        <label class="filter-label" style="margin-bottom:0">Max Price</label>
        <span class="price-out">₹15,000</span>
      </div>
      <input type="range" min="4000" max="15000" step="500" value="15000" data-filter="price" class="price-range" />
      <div class="price-range-labels"><span>₹4,000</span><span>₹15,000</span></div>
    </div>

    <div class="filter-group">
      <label class="filter-label">Room Type</label>
      <div>
        ${roomTypes
          .map(
            (r) => `
          <label class="filter-check">
            <input type="checkbox" data-filter="room" value="${r}" />
            <span>${roomLabel(r)}</span>
          </label>`,
          )
          .join("")}
      </div>
    </div>

    <div class="filter-group">
      <label class="filter-label">Facilities</label>
      <div class="filter-checks-grid">
        ${Object.keys(FACILITY_ICONS)
          .map(
            (f) => `
          <label class="filter-check">
            <input type="checkbox" data-filter="facility" value="${f}" />
            <span class="truncate">${f}</span>
          </label>`,
          )
          .join("")}
      </div>
    </div>

    <div class="filter-group">
      <label class="filter-label">Rating</label>
      <div>
        <label class="filter-check"><input type="radio" name="rating" data-filter="rating" value="4" /><span>4★ &amp; above</span></label>
        <label class="filter-check"><input type="radio" name="rating" data-filter="rating" value="3" /><span>3★ &amp; above</span></label>
        <label class="filter-check"><input type="radio" name="rating" data-filter="rating" value="0" checked /><span>Any rating</span></label>
      </div>
    </div>
  `;
}

/* ─────────── SYNC FILTERS ─────────── */
function syncFilters() {
  $$('[data-filter="college"]').forEach((el) => (el.value = state.college));
  $$('[data-filter="distance"]').forEach(
    (el) => (el.value = state.maxDistance),
  );
  $$('[data-filter="price"]').forEach((el) => (el.value = state.maxPrice));
  $$(".price-out").forEach((el) => (el.textContent = money(state.maxPrice)));
  $$('[data-filter="room"]').forEach(
    (el) => (el.checked = state.room.includes(el.value)),
  );
  $$('[data-filter="facility"]').forEach(
    (el) => (el.checked = state.facilities.includes(el.value)),
  );
  $$('[data-filter="rating"]').forEach(
    (el) => (el.checked = Number(el.value) === state.rating),
  );
  updateFilterCount();
}

function updateFilterCount() {
  let n = 0;
  if (state.college) n++;
  if (state.maxDistance < 5) n++;
  if (state.maxPrice < 15000) n++;
  n += state.room.length + state.facilities.length;
  if (state.rating > 0) n++;

  const fc = $("#filterCount");
  if (fc) {
    fc.textContent = n;
    fc.classList.toggle("hidden", n === 0);
  }

  const wrap = $("#activeChips");
  if (!wrap) return;
  const chips = [];
  if (state.q) chips.push(["q", `“${state.q}”`]);
  if (state.college) chips.push(["college", state.college]);
  if (state.maxPrice < 15000)
    chips.push(["price", "Under " + money(state.maxPrice)]);
  if (state.maxDistance < 5)
    chips.push(["distance", "Within " + state.maxDistance + " km"]);
  if (state.rating) chips.push(["rating", state.rating + "★ & above"]);
  state.room.forEach((r) => chips.push(["room:" + r, roomLabel(r)]));
  state.facilities.forEach((f) => chips.push(["facility:" + f, f]));

  if (!chips.length) {
    wrap.classList.add("hidden");
    wrap.classList.remove("flex");
    return;
  }
  wrap.classList.remove("hidden");
  wrap.classList.add("flex");
  wrap.innerHTML =
    chips
      .map(
        ([k, label]) => `
    <button data-chip="${k}" class="chip">${label}<i class="fa-solid fa-xmark"></i></button>`,
      )
      .join("") +
    `<button class="clearFilters text-xs font-bold text-navy-400 hover:text-brand-500 transition px-2">Clear all</button>`;
}

/* ─────────── FILTERING ─────────── */
function getFiltered() {
  let list = getAllHostels();

  if (state.q) {
    const q = state.q.toLowerCase();
    list = list.filter(
      (h) =>
        h.name.toLowerCase().includes(q) ||
        (h.college || "").toLowerCase().includes(q) ||
        (COLLEGE_NAMES[h.college] || "").toLowerCase().includes(q),
    );
  }
  if (state.college) list = list.filter((h) => h.college === state.college);
  if (state.maxPrice < 15000)
    list = list.filter((h) => h.price <= state.maxPrice);
  if (state.maxDistance < 5)
    list = list.filter((h) => distanceFromUser(h) <= state.maxDistance);
  if (state.room.length) list = list.filter((h) => state.room.includes(h.room));
  if (state.facilities.length)
    list = list.filter((h) =>
      state.facilities.every((f) => h.facilities.includes(f)),
    );
  if (state.rating) list = list.filter((h) => h.rating >= state.rating);

  switch (state.sort) {
    case "rating":
      list.sort((a, b) => b.rating - a.rating);
      break;
    case "price-asc":
      list.sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      list.sort((a, b) => b.price - a.price);
      break;
    case "distance":
      list.sort((a, b) => distanceFromUser(a) - distanceFromUser(b));
      break;
    default:
      list.sort((a, b) => b.verified - a.verified || b.rating - a.rating);
  }
  return list;
}

/* ─────────── CARD ─────────── */
function hostelCard(h) {
  const fav = isFav(h.id);
  const dist = distanceFromUser(h);
  const isList = state.view === "list";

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
  <article class="hostel-card ${isList ? "list-view" : ""}">
    <div class="card-img-wrap">
      <img src="${h.img}" ${FALLBACK("mmh" + h.id, 800, 600)} alt="${h.name}" loading="lazy" class="card-img" />
      <div class="card-gradient"></div>

      <div class="absolute top-3 left-3 flex flex-wrap gap-2">
        ${h.verified ? `<span class="card-badge-verified"><i class="fa-solid fa-circle-check"></i>VERIFIED</span>` : ""}
        <span class="card-badge-gender girls">GIRLS</span>
        ${h.available ? `<span class="card-badge-available">Available</span>` : ""}
      </div>

      <button data-fav="${h.id}" class="card-fav ${fav ? "active" : ""}" aria-label="Save hostel">
        <i class="fa-${fav ? "solid" : "regular"} fa-heart"></i>
      </button>

      <div class="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-2">
        <span class="card-badge-dist">
          <i class="fa-solid fa-route" style="color:#3f47e8;font-size:10px"></i>${dist} km ${STATE.location ? "from you" : "away"}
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
            <i class="fa-solid fa-location-dot"></i>
            <span class="line-clamp-1" title="${COLLEGE_NAMES[h.college]}">Near ${h.college}, Maisammaguda</span>
          </p>
        </div>
        <span class="card-gender-chip">Girls</span>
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
       <a href="../View/view.html?id=${h.id}" class="card-btn-primary">View Details</a>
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

/* ─────────── RENDER ─────────── */
let renderTimer;

function renderHostels(withSkeleton = false) {
  const grid = $("#resultsGrid");
  const empty = $("#emptyState");
  if (!grid) return;

  const doRender = () => {
    const list = getFiltered();

    $("#resultCount").textContent =
      `${list.length} Hostel${list.length !== 1 ? "s" : ""} Found`;
    const dc = $("#drawerCount");
    if (dc) dc.textContent = list.length;

    if (!list.length) {
      grid.innerHTML = "";
      grid.classList.add("hidden");
      empty.classList.remove("hidden");
      return;
    }
    grid.classList.remove("hidden");
    empty.classList.add("hidden");

    grid.className =
      state.view === "grid"
        ? "grid sm:grid-cols-2 xl:grid-cols-3 gap-5"
        : "flex flex-col gap-4";

    grid.innerHTML = list.map((h) => hostelCard(h)).join("");

    $$(".card-fav", grid).forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        toggleFav(Number(btn.dataset.fav), btn);
      });
    });
  };

  if (withSkeleton) {
    grid.classList.remove("hidden");
    empty.classList.add("hidden");
    grid.className = "grid sm:grid-cols-2 xl:grid-cols-3 gap-5";
    grid.innerHTML = Array.from({ length: 6 })
      .map(
        () => `
      <div class="bg-white rounded-2xl border border-slate-200/80 overflow-hidden">
        <div class="skeleton h-52 w-full"></div>
        <div class="p-5 space-y-3">
          <div class="skeleton h-4 w-3/4 rounded"></div>
          <div class="skeleton h-3 w-1/2 rounded"></div>
          <div class="skeleton h-3 w-full rounded"></div>
          <div class="flex gap-2 pt-2">
            <div class="skeleton h-8 flex-1 rounded-lg"></div>
            <div class="skeleton h-8 flex-1 rounded-lg"></div>
          </div>
        </div>
      </div>`,
      )
      .join("");
    clearTimeout(renderTimer);
    renderTimer = setTimeout(doRender, 420);
  } else {
    doRender();
  }
}

/* ─────────── FILTER EVENTS ─────────── */
function handleFilterChange(e) {
  const el = e.target.closest("[data-filter]");
  if (!el) return;
  const t = el.dataset.filter;

  if (t === "college") state.college = el.value;
  if (t === "distance") state.maxDistance = Number(el.value);
  if (t === "price") state.maxPrice = Number(el.value);
  if (t === "rating") state.rating = Number(el.value);
  if (t === "room")
    state.room = $$('[data-filter="room"]:checked').map((i) => i.value);
  if (t === "facility")
    state.facilities = $$('[data-filter="facility"]:checked').map(
      (i) => i.value,
    );

  syncFilters();
  renderHostels(true);
}

/* ─────────── INIT EVENTS ─────────── */
function initEvents() {
  document.addEventListener("input", (e) => {
    if (e.target.matches('[data-filter="price"]')) {
      clearTimeout(window.__priceT);
      window.__priceT = setTimeout(() => handleFilterChange(e), 220);
      $$(".price-out").forEach(
        (o) => (o.textContent = money(Number(e.target.value))),
      );
    }
  });
  document.addEventListener("change", (e) => {
    if (e.target.closest("[data-filter]")) handleFilterChange(e);
    if (e.target.id === "sortSelect") {
      state.sort = e.target.value;
      renderHostels(true);
    }
  });

  document.addEventListener("click", (e) => {
    if (e.target.closest(".clearFilters")) {
      resetFilters();
      toast("All filters cleared", "info");
    }
    const chip = e.target.closest("[data-chip]");
    if (chip) {
      const k = chip.dataset.chip;
      if (k === "q") {
        state.q = "";
        const si = $("#listSearch");
        if (si) si.value = "";
      } else if (k === "college") state.college = "";
      else if (k === "price") state.maxPrice = 15000;
      else if (k === "distance") state.maxDistance = 5;
      else if (k === "rating") state.rating = 0;
      else if (k.startsWith("room:"))
        state.room = state.room.filter((r) => r !== k.split(":")[1]);
      else if (k.startsWith("facility:"))
        state.facilities = state.facilities.filter(
          (f) => f !== k.split(":")[1],
        );
      syncFilters();
      renderHostels(true);
    }
  });

  let sT;
  $("#listSearch")?.addEventListener("input", (e) => {
    const val = e.target.value.trim();
    state.q = val;
    $("#clearSearch")?.classList.toggle("hidden", !val);
    clearTimeout(sT);
    sT = setTimeout(() => {
      syncFilters();
      renderHostels(true);
    }, 300);
  });

  $("#clearSearch")?.addEventListener("click", () => {
    const si = $("#listSearch");
    if (si) si.value = "";
    state.q = "";
    $("#clearSearch").classList.add("hidden");
    syncFilters();
    renderHostels(true);
  });

  $("#viewGrid")?.addEventListener("click", () => {
    state.view = "grid";
    $("#viewGrid").classList.add("active");
    $("#viewList").classList.remove("active");
    renderHostels();
  });
  $("#viewList")?.addEventListener("click", () => {
    state.view = "list";
    $("#viewList").classList.add("active");
    $("#viewGrid").classList.remove("active");
    renderHostels();
  });

  $("#shareLocBtnHeader")?.addEventListener("click", () => {
    if (STATE.location) clearLocation();
    else shareLocation();
  });
  $("#navLocBtn")?.addEventListener("click", () =>
    shareLocation({ silent: true }),
  );

  const drawer = $("#filterDrawer");
  const overlay = $("#drawerOverlay");

  $("#openFilters")?.addEventListener("click", () => {
    overlay.classList.add("open");
    drawer.classList.add("open");
    document.body.style.overflow = "hidden";
  });
  const closeDrawer = () => {
    overlay.classList.remove("open");
    drawer.classList.remove("open");
    document.body.style.overflow = "";
  };
  $("#closeFilters")?.addEventListener("click", closeDrawer);
  overlay?.addEventListener("click", closeDrawer);
  $("#applyFilters")?.addEventListener("click", () => {
    closeDrawer();
    renderHostels(true);
  });

  const bt = $("#backTop");
  window.addEventListener(
    "scroll",
    () => {
      if (window.scrollY > 500) bt.classList.add("show");
      else bt.classList.remove("show");
    },
    { passive: true },
  );
  bt?.addEventListener("click", () =>
    window.scrollTo({ top: 0, behavior: "smooth" }),
  );

  const nb = $("#navbar");
  window.addEventListener(
    "scroll",
    () => {
      nb.classList.toggle("scrolled", window.scrollY > 12);
    },
    { passive: true },
  );

  const burger = $("#burger");
  burger?.addEventListener("click", () =>
    menuOpen ? closeMobileMenu() : openMobileMenu(),
  );

  window.addEventListener("resize", () => {
    if (window.innerWidth >= 1280 && menuOpen) closeMobileMenu();
    if (window.innerWidth >= 1024) closeDrawer();
  });
}

/* ─────────── RESET ─────────── */
function resetFilters(rerender = true) {
  state.q = "";
  state.college = "";
  state.maxPrice = 15000;
  state.maxDistance = 5;
  state.room = [];
  state.facilities = [];
  state.rating = 0;
  state.sort = "relevance";

  const si = $("#listSearch");
  if (si) si.value = "";
  const ss = $("#sortSelect");
  if (ss) ss.value = "relevance";
  $("#clearSearch")?.classList.add("hidden");

  syncFilters();
  if (rerender) renderHostels();
}

/* ─────────── INIT ─────────── */
document.addEventListener("DOMContentLoaded", () => {
  $("#filtersDesktop").innerHTML = filterPanelHTML();
  $("#filtersMobile").innerHTML = filterPanelHTML();

  renderNav();
  renderMobileNav();
  updateLocationUI();
  syncFilters();
  renderHostels(true);
  initEvents();

  if (state.q) {
    const si = $("#listSearch");
    if (si) {
      si.value = state.q;
      $("#clearSearch")?.classList.remove("hidden");
    }
  }

  if (state.college) {
    toast(`Showing Girls hostels near ${state.college}`, "info");
  } else {
    setTimeout(
      () => toast("Browse verified Girls hostels in Maisammaguda", "info"),
      400,
    );
  }
});
