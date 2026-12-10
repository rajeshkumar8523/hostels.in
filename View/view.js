/* ============================================
   MAISAMMAGUDA HOSTELS — Hostel Details Page
   Realistic data · Day-wise food · Real Google Maps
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
};

/* ─────────── COLLEGES ─────────── */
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
const ALL_FACILITIES = Object.keys(FACILITY_ICONS);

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

/* ─────────── SEED DATA ─────────── */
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
    price: 5500,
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
    price: 5500,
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

const OWNER_NAMES = [
  "Ramesh Kumar",
  "Suresh Babu",
  "Venkat Rao",
  "Naresh Goud",
  "Ravi Shankar",
  "Mohan Rao",
  "Imran Khan",
  "Sai Prasad",
  "Manoj Kumar",
  "Balaji Naidu",
  "Srinivas Rao",
  "Arun Teja",
  "Lakshmi Devi",
  "Anitha Rao",
  "Swathi Reddy",
  "Padma Sri",
  "Sarala Devi",
  "Akshaya Bai",
  "Lakshmi Prasanna",
  "Padmavathi Reddy",
  "Vinaya Kumari",
  "Sai Krupa Devi",
];

const HOSTELS = SEED.map((s, i) => ({
  id: i + 1,
  ...s,
  category: s.gender === "Boys" ? "Boys Hostel" : "Girls Hostel",
  location: COLLEGE_NAMES[s.college] + ", Maisammaguda, Hyderabad",
  img: U(IMG_POOL[i % IMG_POOL.length]),
  gallery: [
    U(IMG_POOL[i % IMG_POOL.length]),
    U(IMG_POOL[(i + 5) % IMG_POOL.length]),
    U(IMG_POOL[(i + 9) % IMG_POOL.length]),
    U(IMG_POOL[(i + 13) % IMG_POOL.length]),
    U(IMG_POOL[(i + 17) % IMG_POOL.length]),
  ],
  owner: OWNER_NAMES[i % OWNER_NAMES.length],
  available: i % 5 !== 3,
  totalRooms: 20 + ((i * 3) % 30),
  availRooms: 3 + ((i * 2) % 8),
  deposit: Math.round((s.price * 0.9) / 100) * 100,
  foodCharges: 2000 + ((i * 100) % 800),
  /* 5 room types — Dormitory removed, replaced with 5 Sharing */
  rooms: [
    {
      type: "Single Room",
      price: Math.round((s.price * 1.85) / 100) * 100,
      deposit: Math.round((s.price * 1.2) / 100) * 100,
      food: "Included",
    },
    {
      type: "Double Sharing",
      price: Math.round((s.price * 1.35) / 100) * 100,
      deposit: Math.round((s.price * 1.0) / 100) * 100,
      food: "Included",
    },
    {
      type: "Triple Sharing",
      price: s.price,
      deposit: Math.round((s.price * 0.9) / 100) * 100,
      food: "Included",
    },
    {
      type: "4 Sharing",
      price: Math.round((s.price * 0.82) / 100) * 100,
      deposit: Math.round((s.price * 0.7) / 100) * 100,
      food: "Included",
    },
    {
      type: "5 Sharing",
      price: Math.round((s.price * 0.62) / 100) * 100,
      deposit: Math.round((s.price * 0.5) / 100) * 100,
      food: "Included",
    },
  ],
}));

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
  el.innerHTML = `<span class="toast-icon"><i class="fa-solid ${icons[type] || icons.success}"></i></span><p class="toast-msg">${msg}</p>`;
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
      renderPage();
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
          <span class="grid place-items-center w-8 h-8 rounded-full bg-gradient-to-br from-brand-500 to-brand-700 text-white text-xs font-extrabold">${initials(STATE.user.name)}</span>
          <span class="text-left leading-none hidden xl:block">
            <span class="block text-sm font-bold text-navy-800">${STATE.user.name.split(" ")[0]}</span>
            <span class="block text-[10px] font-semibold text-navy-400 uppercase tracking-wide">${STATE.user.type}</span>
          </span>
          <i class="fa-solid fa-chevron-down text-[10px] text-navy-400"></i>
        </button>
        <div class="absolute right-0 mt-1 w-56 bg-white rounded-xl shadow-card border border-slate-200 py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
          <a href="${dashLink}" class="block px-4 py-2.5 text-sm font-semibold text-navy-700 hover:bg-slate-50"><i class="fa-solid fa-gauge-high w-5 text-brand-600"></i>Dashboard</a>
          <a href="dashboard.html" class="block px-4 py-2.5 text-sm font-semibold text-navy-700 hover:bg-slate-50"><i class="fa-solid fa-heart w-5 text-brand-600"></i>My Favorites</a>
          <a href="add-hostel.html" class="block px-4 py-2.5 text-sm font-semibold text-navy-700 hover:bg-slate-50"><i class="fa-solid fa-plus w-5 text-brand-600"></i>Add Listing</a>
          <div class="my-1 border-t border-slate-100"></div>
          <button class="logoutBtn w-full text-left px-4 py-2.5 text-sm font-semibold text-rose-500 hover:bg-rose-50"><i class="fa-solid fa-right-from-bracket w-5"></i>Logout</button>
        </div>
      </div>`;
  } else {
    if (locBtn) locBtn.classList.add("hidden");
    wrap.innerHTML = `
      <a href="login.html" class="px-4 py-2.5 text-sm font-semibold text-navy-700 rounded-xl hover:bg-slate-100 transition">Login</a>
      <a href="register.html" class="px-4 py-2.5 text-sm font-semibold text-navy-700 rounded-xl border border-slate-200 hover:border-brand-300 hover:text-brand-700 transition">Register</a>
      <a href="add-hostel.html" class="px-4 py-2.5 text-sm font-bold text-white rounded-xl bg-gradient-to-r from-brand-600 to-brand-500 hover:from-brand-700 hover:to-brand-600 shadow-glow transition-all hover:-translate-y-0.5"><i class="fa-solid fa-plus mr-1.5 text-xs"></i>List Your Hostel</a>`;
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
    <a href="index.html" class="mnav flex items-center gap-3 px-4 py-3 rounded-xl text-navy-700 font-semibold hover:bg-brand-50 hover:text-brand-700 transition"><i class="fa-solid fa-house w-5 text-brand-500"></i>Home</a>
    <a href="hostels.html?gender=Boys" class="mnav flex items-center gap-3 px-4 py-3 rounded-xl text-navy-700 font-semibold hover:bg-brand-50 hover:text-brand-700 transition"><i class="fa-solid fa-person w-5 text-brand-500"></i>Boys Hostels</a>
    <a href="girls-hostels.html" class="mnav flex items-center gap-3 px-4 py-3 rounded-xl text-navy-700 font-semibold hover:bg-brand-50 hover:text-brand-700 transition"><i class="fa-solid fa-person-dress w-5 text-brand-500"></i>Girls Hostels</a>
    <a href="add-hostel.html" class="mnav flex items-center gap-3 px-4 py-3 rounded-xl text-navy-700 font-semibold hover:bg-brand-50 hover:text-brand-700 transition"><i class="fa-solid fa-circle-plus w-5 text-brand-500"></i>Add Your Hostel</a>
    <a href="about.html" class="mnav flex items-center gap-3 px-4 py-3 rounded-xl text-navy-700 font-semibold hover:bg-brand-50 hover:text-brand-700 transition"><i class="fa-solid fa-circle-info w-5 text-brand-500"></i>About</a>
    <a href="contact.html" class="mnav flex items-center gap-3 px-4 py-3 rounded-xl text-navy-700 font-semibold hover:bg-brand-50 hover:text-brand-700 transition"><i class="fa-solid fa-headset w-5 text-brand-500"></i>Contact</a>
    ${
      loggedIn
        ? `
      <div class="grid grid-cols-2 gap-3 pt-3 mt-2 border-t border-slate-100">
        <a href="${dashLink}" class="mnav text-center px-4 py-3 rounded-xl bg-slate-100 font-semibold text-navy-700 text-sm"><i class="fa-solid fa-gauge-high mr-1.5"></i>Dashboard</a>
        <button class="logoutBtn mnav text-center px-4 py-3 rounded-xl bg-rose-50 font-semibold text-rose-600 text-sm"><i class="fa-solid fa-right-from-bracket mr-1.5"></i>Logout</button>
      </div>
    `
        : `
      <div class="grid grid-cols-2 gap-3 pt-3 mt-2 border-t border-slate-100">
        <a href="login.html" class="mnav text-center px-4 py-3 rounded-xl border border-slate-200 font-bold text-navy-700">Login</a>
        <a href="register.html" class="mnav text-center px-4 py-3 rounded-xl border border-slate-200 font-bold text-navy-700">Register</a>
      </div>
      <a href="add-hostel.html" class="mnav block text-center mt-3 px-4 py-3.5 rounded-xl bg-gradient-to-r from-brand-600 to-brand-500 text-white font-bold shadow-glow"><i class="fa-solid fa-plus mr-1.5 text-xs"></i>List Your Hostel</a>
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

let menuOpen = false;
function openMobileMenu() {
  const mm = $("#mobileMenu"),
    icon = $("#burgerIcon"),
    burger = $("#burger");
  if (!mm) return;
  menuOpen = true;
  mm.style.maxHeight = mm.scrollHeight + "px";
  if (icon) icon.className = "fa-solid fa-xmark text-lg";
  if (burger) burger.setAttribute("aria-expanded", "true");
}
function closeMobileMenu() {
  const mm = $("#mobileMenu"),
    icon = $("#burgerIcon"),
    burger = $("#burger");
  if (!mm) return;
  menuOpen = false;
  mm.style.maxHeight = "0px";
  if (icon) icon.className = "fa-solid fa-bars text-lg";
  if (burger) burger.setAttribute("aria-expanded", "false");
}

/* ─────────── GET HOSTEL ─────────── */
function getHostelId() {
  return Number(new URLSearchParams(location.search).get("id")) || 1;
}
function getHostel() {
  return HOSTELS.find((h) => h.id === getHostelId()) || HOSTELS[0];
}

/* ─────────── DAY-WISE FOOD MENU ─────────── */
/* Realistic South Indian hostel mess menu — 7 days, day-wise rotation */
const FOOD_MENU = {
  Monday: {
    breakfast: {
      items:
        "Idli, Sambar, Coconut Chutney, Tomato Chutney, Boiled Eggs, Tea / Coffee / Milk",
      special: false,
    },
    lunch: {
      items: "Rice, Dal Tadka, Aloo Curry, Rasam, Curd, Papad, Pickle, Salad",
      special: false,
    },
    snacks: { items: "Mirchi Bajji with Chutney, Masala Tea", special: false },
    dinner: {
      items: "Chapati (3), Paneer Butter Masala, Jeera Rice, Curd, Salad",
      special: false,
    },
  },
  Tuesday: {
    breakfast: {
      items:
        "Plain Dosa / Onion Dosa, Sambar, Tomato Chutney, Banana, Tea / Coffee",
      special: false,
    },
    lunch: {
      items: "Rice, Sambar, Rasam, Bhindi Fry, Cabbage Poriyal, Curd, Papad",
      special: false,
    },
    snacks: {
      items: "Onion Samosa, Mint Chutney, Filter Coffee",
      special: false,
    },
  },
  Wednesday: {
    breakfast: {
      items: "Upma / Vermicelli Upma, Coconut Chutney, Boiled Eggs, Tea / Milk",
      special: false,
    },
    lunch: {
      items:
        "Rice, Rajma Curry, Aloo Gobi, Curd, Papad, Pickle (Chicken Curry for non-veg)",
      special: false,
    },
    snacks: { items: "Onion Pakora, Ginger Tea", special: false },
    dinner: {
      items: "Chapati (3), Egg Curry / Paneer Curry, Rice, Curd",
      special: false,
    },
  },
  Thursday: {
    breakfast: {
      items: "Puri (3), Aloo Kurma, Banana, Tea / Coffee",
      special: false,
    },
    lunch: {
      items: "Rice, Sambar, Rasam, Beans Poriyal, Drumstick Curry, Curd, Papad",
      special: false,
    },
    snacks: { items: "Aloo Bonda, Coconut Chutney, Tea", special: false },
    dinner: {
      items: "Chapati (3), Chole Masala, Jeera Rice, Onion Salad",
      special: false,
    },
  },
  Friday: {
    breakfast: {
      items: "Poha / Avalakki, Sev, Lemon, Boiled Eggs, Tea / Coffee",
      special: false,
    },
    lunch: {
      items: "Rice, Dal Fry, Drumstick Curry, Rasam, Curd, Papad, Pickle",
      special: false,
    },
    snacks: {
      items: "Medu Vada, Sambar, Coconut Chutney, Tea",
      special: false,
    },
    dinner: {
      items: "Chapati (3), Veg Biryani, Raita, Boiled Egg, Salad",
      special: false,
    },
  },
  Saturday: {
    breakfast: {
      items: "Idli / Vada Combo, Sambar, 3 Chutneys, Tea / Coffee",
      special: false,
    },
    lunch: {
      items: "Rice, Sambar, Rasam, Beetroot Curry, Aloo Fry, Curd, Papad",
      special: false,
    },
    snacks: {
      items: "Vegetable Cutlet, Tomato Ketchup, Masala Chai",
      special: false,
    },
    dinner: {
      items: "Chapati (3), Dal Makhani, Rice, Onion Salad, Curd",
      special: false,
    },
  },
  Sunday: {
    breakfast: {
      items: "Poori Masala, Kesari Bath, Boiled Eggs, Filter Coffee / Tea",
      special: true,
    },
    lunch: {
      items:
        "Veg Biryani / Chicken Biryani, Raita, Mirchi ka Salan, Gulab Jamun, Salad",
      special: true,
    },
    snacks: { items: "Bread Bajji, Onion Pakora, Masala Tea", special: false },
    dinner: {
      items: "Chapati (3), Paneer Tikka Masala, Fried Rice, Ice Cream",
      special: true,
    },
  },
};

function getFoodData(h) {
  const pureVeg = h.gender === "Girls" || h.id % 2 === 0;
  return {
    type: pureVeg ? "Pure Vegetarian" : "Veg & Non-Veg",
    included: true,
  };
}

const DAYS = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];
const DAY_SHORT = {
  Monday: "Mon",
  Tuesday: "Tue",
  Wednesday: "Wed",
  Thursday: "Thu",
  Friday: "Fri",
  Saturday: "Sat",
  Sunday: "Sun",
};
const MEAL_META = {
  breakfast: {
    label: "Breakfast",
    icon: "fa-mug-hot",
    time: "7:30 – 9:00 AM",
    cls: "breakfast",
  },
  lunch: {
    label: "Lunch",
    icon: "fa-bowl-food",
    time: "12:30 – 2:00 PM",
    cls: "lunch",
  },
  snacks: {
    label: "Snacks",
    icon: "fa-cookie-bite",
    time: "5:00 – 6:00 PM",
    cls: "snacks",
  },
  dinner: {
    label: "Dinner",
    icon: "fa-utensils",
    time: "7:30 – 9:30 PM",
    cls: "dinner",
  },
};

function getTodayName() {
  const d = new Date().getDay();
  return DAYS[(d + 6) % 7]; // 0=Sun → Sunday, 1=Mon → Monday...
}

/* ─────────── RULES ─────────── */
function getRules(h) {
  const base = [
    {
      icon: "fa-clock",
      text: "Entry gate closes at 10:00 PM. Late entry requires prior permission from warden.",
    },
    {
      icon: "fa-user-shield",
      text: "Visitors allowed only in the common area between 9:00 AM – 7:00 PM.",
    },
    {
      icon: "fa-volume-xmark",
      text: "Silence hours: 10:00 PM – 6:00 AM. Please respect your neighbours.",
    },
    {
      icon: "fa-broom",
      text: "Students must keep their rooms clean. Housekeeping provided 6 days a week.",
    },
    {
      icon: "fa-ban",
      text: "Smoking, alcohol and any illegal substances are strictly prohibited.",
    },
    {
      icon: "fa-plug",
      text: "High-power appliances (heaters, induction cooktops) are not allowed in rooms.",
    },
    {
      icon: "fa-shirt",
      text: "Laundry service available on Tuesdays, Thursdays and Saturdays.",
    },
    {
      icon: "fa-triangle-exclamation",
      text: "Any damage to hostel property will be charged to the student.",
    },
  ];
  if (h.gender === "Girls") {
    base.unshift({
      icon: "fa-person-dress",
      text: "Only female visitors allowed. Male family members permitted in visitor lounge only.",
    });
  }
  return base;
}

/* ─────────── LIGHTBOX ─────────── */
let lightboxIndex = 0;
let lightboxImages = [];

function initLightbox(images) {
  lightboxImages = images;
  lightboxIndex = 0;

  $("#lightboxClose")?.addEventListener("click", closeLightbox);
  $("#lightboxPrev")?.addEventListener("click", () => {
    lightboxIndex =
      (lightboxIndex - 1 + lightboxImages.length) % lightboxImages.length;
    updateLightbox();
  });
  $("#lightboxNext")?.addEventListener("click", () => {
    lightboxIndex = (lightboxIndex + 1) % lightboxImages.length;
    updateLightbox();
  });
  $("#lightbox")?.addEventListener("click", (e) => {
    if (e.target.id === "lightbox") closeLightbox();
  });

  document.addEventListener("keydown", (e) => {
    if (!$("#lightbox")?.classList.contains("open")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") $("#lightboxPrev")?.click();
    if (e.key === "ArrowRight") $("#lightboxNext")?.click();
  });

  $$("[data-gallery-index]").forEach((el) => {
    el.addEventListener("click", () => {
      lightboxIndex = Number(el.dataset.galleryIndex);
      openLightbox();
    });
  });
}

function openLightbox() {
  const lb = $("#lightbox");
  if (!lb) return;
  updateLightbox();
  lb.classList.add("open");
  document.body.style.overflow = "hidden";
}
function closeLightbox() {
  const lb = $("#lightbox");
  if (!lb) return;
  lb.classList.remove("open");
  document.body.style.overflow = "";
}
function updateLightbox() {
  const img = $("#lightboxImg"),
    cnt = $("#lightboxCounter");
  if (img) img.src = lightboxImages[lightboxIndex];
  if (cnt) cnt.textContent = `${lightboxIndex + 1} / ${lightboxImages.length}`;
}

/* ─────────── FOOD MENU RENDER ─────────── */
function renderFoodMenu(h) {
  const food = getFoodData(h);
  const today = getTodayName();
  const defaultDay = today;

  return `
    <div class="food-header">
      <div class="food-header-icon"><i class="fa-solid fa-leaf"></i></div>
      <div>
        <p class="food-header-title">${food.type} Kitchen</p>
        <p class="food-header-sub">Home-style food included in monthly rent · Freshly prepared 3 times a day</p>
      </div>
    </div>

    <!-- Day tabs -->
    <div class="day-tabs" id="dayTabs">
      ${DAYS.map(
        (day) => `
        <button class="day-tab ${day === defaultDay ? "active today" : ""}" data-day="${day}">
          <span class="day-short">${DAY_SHORT[day]}</span>
          <span class="day-full">${day}</span>
          ${day === defaultDay ? '<i class="fa-solid fa-circle" style="font-size:0.4rem;color:currentColor;opacity:0.7;"></i>' : ""}
        </button>`,
      ).join("")}
    </div>

    <!-- Meals for selected day -->
    <div id="mealContainer">
      ${renderMealsForDay(defaultDay, food.type)}
    </div>

    <div class="food-notes">
      <strong>Note:</strong> Menu rotates weekly with a fresh cycle every Monday. Special items on Sundays and festivals.
      Filtered drinking water available 24/7. Jain food on request. Meals served strictly during scheduled times.
      Outside food allowed only in the dining hall.
    </div>
  `;
}

function renderMealsForDay(day, foodType) {
  const menu = FOOD_MENU[day] || FOOD_MENU.Monday;
  const isNonVegAvailable = foodType === "Veg & Non-Veg";

  return `
    <div class="meal-grid">
      ${Object.keys(MEAL_META)
        .map((key) => {
          const meta = MEAL_META[key];
          const meal = menu[key];
          if (!meal) return "";

          // Handle non-veg / veg specific text
          let items = meal.items;
          if (!isNonVegAvailable) {
            items = items
              .replace(/\s*\(Chicken[^)]*\)/, "")
              .replace(/\s*\/\s*Chicken[^,]*/g, "")
              .replace(/\s*\/\s*Egg[^,]*/g, "")
              .replace(/\s*\/\s*Boiled Egg[^,]*/g, "");
          }

          return `
          <div class="meal-card ${meta.cls}">
            <div class="meal-head">
              <p class="meal-name"><i class="fa-solid ${meta.icon}"></i>${meta.label}</p>
              <span class="meal-time">${meta.time}</span>
            </div>
            <p class="meal-items">${items}</p>
            ${meal.special ? `<span class="meal-tag special"><i class="fa-solid fa-star"></i>Special Meal</span>` : ""}
          </div>`;
        })
        .join("")}
    </div>
  `;
}

/* ─────────── RENDER PAGE ─────────── */
function renderPage() {
  const h = getHostel();
  const fav = isFav(h.id);
  const dist = distanceFromUser(h);
  const rules = getRules(h);

  const similar = HOSTELS.filter((x) => x.id !== h.id && x.gender === h.gender)
    .sort((a, b) => Math.abs(a.price - h.price) - Math.abs(b.price - h.price))
    .slice(0, 3);

  document.title = `${h.name} — ${h.category} in Maisammaguda`;

  /* Google Maps embed centred on the hostel */
  const mapQuery = encodeURIComponent(
    `${h.name}, ${COLLEGE_NAMES[h.college]}, Maisammaguda, Hyderabad, Telangana 500100`,
  );
  const mapSrc = `https://www.google.com/maps?q=${mapQuery}&output=embed&z=16&hl=en`;

  const html = `
  <div class="container">
    <nav class="breadcrumb">
      <a href="index.html">Home</a>
      <i class="fa-solid fa-chevron-right"></i>
      <a href="${h.gender === "Girls" ? "girls-hostels.html" : "hostels.html?gender=Boys"}">${h.category}s</a>
      <i class="fa-solid fa-chevron-right"></i>
      <a href="${h.gender === "Girls" ? "girls-hostels.html" : "hostels.html?gender=Boys"}">Maisammaguda</a>
      <i class="fa-solid fa-chevron-right"></i>
      <span>${h.name}</span>
    </nav>

    <!-- GALLERY -->
        <!-- GALLERY -->
    <div class="gallery-grid">
      <div class="gallery-main" data-gallery-index="0">
        <img src="${h.gallery[0]}" ${FALLBACK("g" + h.id + "0", 1200, 800)} alt="${h.name}" />
        <div class="gallery-overlay"></div>
        <div class="gallery-badges">
          ${h.verified ? `<span class="badge-verified"><i class="fa-solid fa-circle-check"></i>VERIFIED</span>` : ""}
          <span class="badge-gender">${h.gender.toUpperCase()}</span>
          ${h.available ? `<span class="badge-available">Rooms Available</span>` : ""}
        </div>
        <button data-fav="${h.id}" class="fav-btn-lg ${fav ? "active" : ""}" aria-label="Save hostel">
          <i class="fa-${fav ? "solid" : "regular"} fa-heart"></i>
        </button>
        <span class="gallery-photo-count">
          <i class="fa-solid fa-images"></i>1 / ${h.gallery.length} Photos
        </span>
      </div>

      <div class="gallery-side">
        ${h.gallery
          .slice(1, 4)
          .map((g, i) => {
            const isLast = i === 2;
            const remaining = h.gallery.length - 4;
            const showMore = isLast && remaining > 0;
            return `
            <div class="gallery-side-item" data-gallery-index="${i + 1}">
              <img src="${g}" ${FALLBACK("g" + h.id + (i + 1), 600, 600)} alt="Gallery photo ${i + 2}" />
              ${
                showMore
                  ? `
                <div class="gallery-more">
                  <i class="fa-solid fa-images"></i>
                  +${remaining} Photos
                </div>`
                  : ""
              }
            </div>`;
          })
          .join("")}
      </div>
    </div>

    <div class="details-layout">
      <div class="details-main">

        <!-- HEADER -->
        <div class="header-card">
          <div class="flex flex-wrap items-start justify-between gap-4">
            <div class="min-w-0 flex-1">
              <h1 class="hostel-name">${h.name}</h1>
              <p class="hostel-meta">
                <span><i class="fa-solid fa-location-dot"></i> ${h.location}</span>
                <span><i class="fa-solid fa-route"></i> ${dist} km ${STATE.location ? "from your location" : "from Maisammaguda centre"}</span>
              </p>
              <div class="pill-row">
                <span class="pill pill-rating"><i class="fa-solid fa-star"></i>${h.rating} · ${h.reviews} Reviews</span>
                <span class="pill pill-gender">${h.gender}</span>
                <span class="pill pill-room">${roomLabel(h.room)}</span>
                <span class="pill"><i class="fa-solid fa-graduation-cap"></i>Near ${h.college}</span>
              </div>
            </div>
            <div class="price-tag">
              <p class="price-label">Starting from</p>
              <p class="price-value">${money(h.price)}<span>/month</span></p>
              <p class="price-per">per person</p>
            </div>
          </div>

          <div class="action-row">
            <a href="tel:${(h.phone || "").replace(/\s/g, "")}" class="action-btn action-btn-primary"><i class="fa-solid fa-phone"></i>Call Owner</a>
            <a href="https://wa.me/${(h.phone || "").replace(/\D/g, "")}?text=${encodeURIComponent("Hi, I am interested in " + h.name + " at Maisammaguda")}" target="_blank" rel="noopener" class="action-btn action-btn-wa"><i class="fa-brands fa-whatsapp"></i>WhatsApp</a>
            <a href="https://maps.google.com/?q=${mapQuery}" target="_blank" rel="noopener" class="action-btn action-btn-ghost"><i class="fa-solid fa-diamond-turn-right"></i>Directions</a>
            <button id="shareBtn" class="action-btn action-btn-ghost"><i class="fa-solid fa-share-nodes"></i>Share</button>
          </div>
        </div>

        <!-- ABOUT -->
        <section class="section-card">
          <div class="section-head"><h2 class="section-title"><i class="fa-solid fa-circle-info"></i>About this ${h.category}</h2></div>
          <p class="about-text">
            ${h.name} is a well-maintained ${h.gender.toLowerCase()} hostel located in Maisammaguda — just ${dist} km from ${COLLEGE_NAMES[h.college]}.
            The property offers clean, well-ventilated rooms with modern amenities, hygienic home-style food prepared fresh daily, 24/7 water supply and
            round-the-clock security. Common areas include a study room, dining hall and rooftop space, making it an ideal choice for students
            and working professionals looking for a comfortable, safe and affordable stay.
          </p>
          <p class="about-text">
            The hostel is managed by <strong>${h.owner}</strong> and is maintained with a focus on cleanliness, discipline and student well-being.
            All rooms are equipped with cots, study tables, wardrobes and fans, with AC available on request in select room types.
            The property is walking distance from the main college campus and close to local markets, pharmacies and public transport.
          </p>

          <div class="about-highlights">
            <div class="highlight-box">
              <div class="highlight-icon"><i class="fa-solid fa-graduation-cap"></i></div>
              <div><p class="highlight-label">Nearby College</p><p class="highlight-value">${COLLEGE_NAMES[h.college]}</p></div>
            </div>
            <div class="highlight-box">
              <div class="highlight-icon"><i class="fa-solid fa-user-tie"></i></div>
              <div><p class="highlight-label">Managed By</p><p class="highlight-value">${h.owner}</p></div>
            </div>
            <div class="highlight-box">
              <div class="highlight-icon"><i class="fa-solid fa-door-open"></i></div>
              <div><p class="highlight-label">Total Rooms</p><p class="highlight-value">${h.totalRooms} rooms · ${h.availRooms} available</p></div>
            </div>
            <div class="highlight-box">
              <div class="highlight-icon"><i class="fa-solid fa-clock"></i></div>
              <div><p class="highlight-label">Visiting Hours</p><p class="highlight-value">9:00 AM – 8:00 PM</p></div>
            </div>
          </div>
        </section>

        <!-- ROOM OPTIONS -->
        <section class="section-card">
          <div class="section-head">
            <h2 class="section-title"><i class="fa-solid fa-bed"></i>Room Options &amp; Pricing</h2>
            <span class="pill pill-rating"><i class="fa-solid fa-check"></i>${h.available ? "Available" : "Waitlist"}</span>
          </div>
          <div class="room-list">
            ${h.rooms
              .map(
                (r) => `
              <div class="room-row">
                <div class="room-icon"><i class="fa-solid fa-bed"></i></div>
                <div class="room-info">
                  <p class="room-name">${r.type}</p>
                  <p class="room-meta">
                    <span><i class="fa-solid fa-utensils"></i>Food ${r.food}</span>
                    <span><i class="fa-solid fa-shield-halved"></i>Deposit ${money(r.deposit)}</span>
                  </p>
                </div>
                <div class="room-price">
                  <p class="room-price-value">${money(r.price)}</p>
                  <p class="room-price-per">per month</p>
                </div>
                <button class="room-book" data-room="${r.type}">Select</button>
              </div>`,
              )
              .join("")}
          </div>
        </section>

        <!-- FOOD MENU (DAY-WISE) -->
        <section class="section-card">
          <div class="section-head">
            <h2 class="section-title"><i class="fa-solid fa-utensils"></i>Weekly Food Menu</h2>
          </div>
          ${renderFoodMenu(h)}
        </section>

        <!-- FACILITIES -->
        <section class="section-card">
          <div class="section-head"><h2 class="section-title"><i class="fa-solid fa-list-check"></i>Facilities &amp; Amenities</h2></div>
          <div class="facility-grid">
            ${ALL_FACILITIES.map((f) => {
              const has = h.facilities.includes(f);
              return `
                <div class="facility-item ${has ? "available" : "unavailable"}">
                  <div class="facility-icon"><i class="fa-solid ${FACILITY_ICONS[f]}"></i></div>
                  <span class="facility-name">${f}</span>
                </div>`;
            }).join("")}
          </div>
        </section>

        <!-- RULES -->
        <section class="section-card">
          <div class="section-head"><h2 class="section-title"><i class="fa-solid fa-clipboard-list"></i>Hostel Rules &amp; Policies</h2></div>
          <div class="rules-list">
            ${rules
              .map(
                (r) => `
              <div class="rule-item">
                <i class="fa-solid ${r.icon}"></i>
                <span>${r.text}</span>
              </div>`,
              )
              .join("")}
          </div>
        </section>

        <!-- LOCATION & REAL GOOGLE MAP -->
        <section class="section-card">
          <div class="section-head"><h2 class="section-title"><i class="fa-solid fa-location-dot"></i>Location &amp; Address</h2></div>

          <div class="map-wrapper">
            <div class="map-overlay-tag"><i class="fa-solid fa-map-location-dot"></i>${h.college} · Maisammaguda</div>
            <iframe
              src="${mapSrc}"
              allowfullscreen=""
              loading="lazy"
              referrerpolicy="no-referrer-when-downgrade"
              title="${h.name} location on Google Maps">
            </iframe>
          </div>

          <div class="location-info-grid">
            <div class="location-info">
              <div class="location-info-icon"><i class="fa-solid fa-map-pin"></i></div>
              <div>
                <p class="location-info-label">Full Address</p>
                <p class="location-info-value">${h.name}, ${COLLEGE_NAMES[h.college]} Road, Maisammaguda, Medchal–Malkajgiri, Hyderabad, Telangana 500100</p>
                <p class="location-info-sub">Near ${COLLEGE_NAMES[h.college]}</p>
              </div>
            </div>
            <div class="location-info">
              <div class="location-info-icon green"><i class="fa-solid fa-route"></i></div>
              <div>
                <p class="location-info-label">Distance</p>
                <p class="location-info-value">${(dist + 0.2).toFixed(1)} km from ${h.college}</p>
                <p class="location-info-sub">${dist} km from your current location</p>
              </div>
            </div>
            <div class="location-info">
              <div class="location-info-icon amber"><i class="fa-solid fa-train-subway"></i></div>
              <div>
                <p class="location-info-label">Nearest Landmark</p>
                <p class="location-info-value">Maisammaguda X Road Bus Stop</p>
                <p class="location-info-sub">Approx 850 m · 3 min by auto</p>
              </div>
            </div>
            <div class="location-info">
              <div class="location-info-icon"><i class="fa-solid fa-plane-departure"></i></div>
              <div>
                <p class="location-info-label">Connectivity</p>
                <p class="location-info-value">Medchal Railway Station – 8 km · Secunderabad – 22 km</p>
                <p class="location-info-sub">Regular bus service to Hitech City &amp; Secunderabad</p>
              </div>
            </div>
          </div>

          <div class="location-actions">
            <a href="https://www.google.com/maps/search/?api=1&query=${mapQuery}" target="_blank" rel="noopener" class="action-btn action-btn-primary">
              <i class="fa-solid fa-diamond-turn-right"></i>Open in Google Maps
            </a>
            <button class="action-btn action-btn-ghost" id="shareLocationBtn"><i class="fa-solid fa-share-nodes"></i>Share Location</button>
            <button class="action-btn action-btn-ghost" id="shareLocBtnHeader2"><i class="fa-solid fa-location-crosshairs"></i>${STATE.location ? "Update My Location" : "Share My Location"}</button>
          </div>
        </section>

        <!-- REVIEWS -->
        <section class="section-card">
          <div class="section-head"><h2 class="section-title"><i class="fa-solid fa-star"></i>Ratings &amp; Reviews</h2></div>
          <div class="rating-summary">
            <div class="rating-big">
              <div class="rating-big-num">${h.rating}</div>
              <div class="rating-stars">
                ${Array.from({ length: 5 })
                  .map(
                    (_, i) =>
                      `<i class="fa-${i < Math.round(h.rating) ? "solid" : "regular"} fa-star"></i>`,
                  )
                  .join("")}
              </div>
              <p class="rating-total">${h.reviews} verified reviews</p>
            </div>
            <div class="rating-bars">
              ${[
                { star: 5, pct: 62 },
                { star: 4, pct: 24 },
                { star: 3, pct: 9 },
                { star: 2, pct: 3 },
                { star: 1, pct: 2 },
              ]
                .map(
                  (b) => `
                <div class="rating-bar-row">
                  <span class="rating-bar-label">${b.star}★</span>
                  <div class="rating-bar-track"><div class="rating-bar-fill" style="width:${b.pct}%"></div></div>
                  <span class="rating-bar-percent">${b.pct}%</span>
                </div>`,
                )
                .join("")}
            </div>
          </div>

          <div class="review-list">
            ${[
              {
                name: "Aditya Verma",
                initials: "AV",
                rating: 5,
                date: "2 weeks ago",
                text: "Stayed here for 8 months. Rooms are clean, Wi-Fi is fast and the food is genuinely good. Owner is very responsive and maintenance issues are fixed within a day.",
              },
              {
                name: "Sneha Reddy",
                initials: "SR",
                rating: 5,
                date: "1 month ago",
                text: "Very safe environment. CCTV coverage, warden available 24/7 and the locality is quiet. Walking distance from college which saves a lot of time and auto fare.",
              },
              {
                name: "Mohammed Arif",
                initials: "MA",
                rating: 4,
                date: "2 months ago",
                text: "Great value for the price. Laundry and housekeeping are punctual. Only suggestion would be to add a couple more induction stoves in the common kitchen.",
              },
            ]
              .map(
                (r) => `
              <div class="review-card">
                <div class="review-head">
                  <div class="review-avatar">${r.initials}</div>
                  <div class="review-body">
                    <div class="review-name-row">
                      <p class="review-name">${r.name}</p>
                      <span class="review-stars">${Array.from({ length: 5 })
                        .map(
                          (_, i) =>
                            `<i class="fa-${i < r.rating ? "solid" : "regular"} fa-star"></i>`,
                        )
                        .join("")}</span>
                      <span class="review-date">${r.date}</span>
                    </div>
                    <p class="review-text">${r.text}</p>
                  </div>
                </div>
              </div>`,
              )
              .join("")}
          </div>
          <button class="write-review-btn" id="writeReview"><i class="fa-solid fa-pen"></i>Write a Review</button>
        </section>

      </div>

      <!-- SIDEBAR -->
      <aside class="details-side">
        <div class="sidebar-card">
          <p class="sidebar-price-label">Starting from</p>
          <p class="sidebar-price">${money(h.price)}<span>/month</span></p>
          <p class="sidebar-note"><i class="fa-solid fa-circle-check"></i>No brokerage · Direct owner</p>

          <div class="sidebar-actions">
            <a href="tel:${(h.phone || "").replace(/\s/g, "")}" class="sidebar-btn sidebar-btn-primary"><i class="fa-solid fa-phone"></i>Call Owner</a>
            <a href="https://wa.me/${(h.phone || "").replace(/\D/g, "")}?text=${encodeURIComponent("Hi, I am interested in " + h.name)}" target="_blank" rel="noopener" class="sidebar-btn sidebar-btn-wa"><i class="fa-brands fa-whatsapp"></i>WhatsApp Owner</a>
            <button class="sidebar-btn sidebar-btn-ghost" id="enquiryBtn"><i class="fa-solid fa-envelope"></i>Send Enquiry</button>
            <button class="sidebar-btn sidebar-btn-ghost" id="shareBtnSide"><i class="fa-solid fa-share-nodes"></i>Share</button>
          </div>

          <div class="sidebar-facts">
            <div class="sidebar-fact"><span class="sidebar-fact-label">Room Type</span><span class="sidebar-fact-value">${roomLabel(h.room)}</span></div>
            <div class="sidebar-fact"><span class="sidebar-fact-label">Suitable For</span><span class="sidebar-fact-value">${h.gender}</span></div>
            <div class="sidebar-fact"><span class="sidebar-fact-label">Security Deposit</span><span class="sidebar-fact-value">${money(h.deposit)}</span></div>
            <div class="sidebar-fact"><span class="sidebar-fact-label">Food Charges</span><span class="sidebar-fact-value">${money(h.foodCharges)}<span style="font-weight:600;color:#6b86b0;">/mo</span></span></div>
            <div class="sidebar-fact"><span class="sidebar-fact-label">Availability</span><span class="sidebar-fact-value ${h.available ? "green" : "amber"}">${h.available ? "Rooms Available" : "Waitlist"}</span></div>
            <div class="sidebar-fact"><span class="sidebar-fact-label">Nearby College</span><span class="sidebar-fact-value">${h.college}</span></div>
          </div>

          <div class="sidebar-trust">
            <div class="flex items-center gap-3">
              <div class="sidebar-trust-icon"><i class="fa-solid fa-shield-halved"></i></div>
              <div><p class="sidebar-trust-title">Verified Property</p><p class="sidebar-trust-sub">Physically inspected by our team</p></div>
            </div>
          </div>
        </div>
      </aside>
    </div>

    <!-- SIMILAR HOSTELS -->
    <section class="similar-section">
      <div class="similar-head">
        <div>
          <span class="similar-eyebrow">You may also like</span>
          <h2 class="similar-title">Similar ${h.category}s Near You</h2>
        </div>
        <a href="${h.gender === "Girls" ? "girls-hostels.html" : "hostels.html?gender=Boys"}" class="hidden sm:inline-flex items-center gap-2 text-sm font-bold text-brand-700 hover:text-brand-800">
          View all <i class="fa-solid fa-arrow-right text-xs"></i>
        </a>
      </div>

           <div class="similar-grid">
        ${similar
          .map((s) => {
            const sDist = distanceFromUser(s);
            const sFav = isFav(s.id);
            const chips =
              s.facilities
                .slice(0, 4)
                .map(
                  (f) =>
                    `<span class="similar-facility-chip"><i class="fa-solid ${FACILITY_ICONS[f] || "fa-check"}"></i>${f}</span>`,
                )
                .join("") +
              (s.facilities.length > 4
                ? `<span class="similar-facility-chip similar-facility-more">+${s.facilities.length - 4}</span>`
                : "");

            return `
            <article class="similar-card">
              <div class="similar-img-wrap">
                <img src="${s.img}" ${FALLBACK("s" + s.id, 800, 600)} alt="${s.name}" loading="lazy" class="similar-img" />
                <div class="similar-img-overlay"></div>

                <div class="similar-badges-top">
                  ${s.verified ? `<span class="similar-badge similar-badge-verified"><i class="fa-solid fa-circle-check"></i>VERIFIED</span>` : ""}
                  <span class="similar-badge similar-badge-gender">${s.gender.toUpperCase()}</span>
                  ${s.available ? `<span class="similar-badge similar-badge-available">Available</span>` : ""}
                </div>

                <button type="button" data-fav="${s.id}" class="similar-fav ${sFav ? "active" : ""}" aria-label="Save">
                  <i class="fa-${sFav ? "solid" : "regular"} fa-heart"></i>
                </button>

                <div class="similar-img-info">
                  <span class="similar-dist"><i class="fa-solid fa-route"></i>${sDist} km ${STATE.location ? "from you" : "away"}</span>
                  <span class="similar-rating-overlay"><i class="fa-solid fa-star"></i>${s.rating}</span>
                </div>
              </div>

              <div class="similar-body">
                <div class="similar-title-row">
                  <h3 class="similar-name">${s.name}</h3>
                  <span class="similar-gender-chip">${s.gender}</span>
                </div>

                <p class="similar-loc">
                  <i class="fa-solid fa-location-dot"></i>
                  <span>Near ${s.college}, Maisammaguda</span>
                </p>

                <div class="similar-rating-row">
                  <span class="similar-rating-pill"><i class="fa-solid fa-star"></i>${s.rating}</span>
                  <span class="similar-reviews">${s.reviews} Reviews</span>
                </div>

                <div class="similar-facilities">${chips}</div>

                <div class="similar-price-row">
                  <div>
                    <p class="similar-price-label">Starting from</p>
                    <p class="similar-price-value">${money(s.price)}<span>/month</span></p>
                    <p class="similar-room-type">${roomLabel(s.room)}</p>
                  </div>
                  <span class="similar-bed-icon"><i class="fa-solid fa-bed"></i></span>
                </div>

                <div class="similar-actions">
                  <a href="../View/view.html?id=${s.id}" class="similar-btn-primary">View Details</a>
                  <a href="tel:${(s.phone || "").replace(/\s/g, "")}" class="similar-btn-ghost">
                    <i class="fa-solid fa-phone"></i>Call
                  </a>
                  <a href="https://wa.me/${(s.phone || "").replace(/\D/g, "")}?text=${encodeURIComponent("Hi, I am interested in " + s.name)}"
                     target="_blank" rel="noopener" class="similar-btn-ghost">
                    <i class="fa-brands fa-whatsapp"></i>WhatsApp
                  </a>
                </div>
              </div>
            </article>`;
          })
          .join("")}
      </div>
    </section>
  </div>

  <!-- MOBILE BOTTOM BAR -->
  <div class="mobile-bar">
    <a href="tel:${(h.phone || "").replace(/\s/g, "")}" class="mobile-bar-btn mobile-bar-btn-primary"><i class="fa-solid fa-phone"></i>Call</a>
    <a href="https://wa.me/${(h.phone || "").replace(/\D/g, "")}?text=${encodeURIComponent("Hi, I am interested in " + h.name)}" target="_blank" rel="noopener" class="mobile-bar-btn mobile-bar-btn-wa"><i class="fa-brands fa-whatsapp"></i>WhatsApp</a>
    <button class="mobile-bar-btn mobile-bar-btn-ghost" id="mobileShareBtn"><i class="fa-solid fa-share-nodes"></i>Share</button>
  </div>
  `;

  $("#pageContent").innerHTML = html;
  wirePageEvents(h);
}

/* ─────────── WIRE EVENTS ─────────── */
function wirePageEvents(h) {
  /* Favorites */
  $$("[data-fav]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      toggleFav(Number(btn.dataset.fav), btn);
    });
  });

  /* Lightbox */
  initLightbox(h.gallery);

  /* Day tabs — switch food menu */
  $$(".day-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      $$(".day-tab").forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");

      const day = tab.dataset.day;
      const food = getFoodData(h);
      const container = $("#mealContainer");
      if (container) {
        container.innerHTML = renderMealsForDay(day, food.type);
        container.style.animation = "none";
        setTimeout(() => {
          container.style.animation = "";
        }, 10);
      }
    });
  });

  /* Share */
  const shareData = {
    title: h.name,
    text: `${h.name} — ${h.location}`,
    url: location.href,
  };
  const doShare = () => {
    if (navigator.share) navigator.share(shareData).catch(() => {});
    else
      navigator.clipboard?.writeText(location.href).then(
        () => toast("Link copied to clipboard!", "success"),
        () => toast("Unable to copy link", "error"),
      );
  };
  $("#shareBtn")?.addEventListener("click", doShare);
  $("#shareBtnSide")?.addEventListener("click", doShare);
  $("#mobileShareBtn")?.addEventListener("click", doShare);
  $("#shareLocationBtn")?.addEventListener("click", doShare);

  /* Location */
  $("#shareLocBtnHeader2")?.addEventListener("click", () => shareLocation());

  /* Room select */
  $$(".room-book").forEach((b) =>
    b.addEventListener("click", () => {
      toast(`${b.dataset.room} selected — owner notified!`, "success");
    }),
  );

  /* Enquiry */
  $("#enquiryBtn")?.addEventListener("click", () => {
    if (!STATE.user) {
      toast("Please login to send an enquiry", "warn");
      setTimeout(() => (location.href = "login.html"), 800);
      return;
    }
    toast("Enquiry sent! The owner will contact you shortly.", "success");
  });

  /* Review */
  $("#writeReview")?.addEventListener("click", () =>
    toast("Review form coming soon. Thanks for your feedback!", "info"),
  );
}

/* ─────────── INIT ─────────── */
document.addEventListener("DOMContentLoaded", () => {
  renderNav();
  renderMobileNav();
  renderPage();

  const nb = $("#navbar");
  window.addEventListener(
    "scroll",
    () => {
      nb.classList.toggle("scrolled", window.scrollY > 12);
    },
    { passive: true },
  );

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

  const burger = $("#burger");
  burger?.addEventListener("click", () =>
    menuOpen ? closeMobileMenu() : openMobileMenu(),
  );

  $("#navLocBtn")?.addEventListener("click", () =>
    shareLocation({ silent: true }),
  );

  window.addEventListener("resize", () => {
    if (window.innerWidth >= 1280 && menuOpen) closeMobileMenu();
  });
});
