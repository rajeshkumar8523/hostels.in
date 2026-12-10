/* ============================================
   MAISAMMAGUDA HOSTELS — Owner Admin Panel
   Focused: listing, editing, payment
   ============================================ */

/* ─────────── HELPERS ─────────── */
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));

const money = (n) => "₹" + Number(n).toLocaleString("en-IN");
const initials = (n) =>
  n.split(" ").map((x) => x[0]).slice(0, 2).join("").toUpperCase();
const FALLBACK = (seed, w, h) =>
  `onerror="this.onerror=null;this.src='https://picsum.photos/seed/${seed}/${w}/${h}'"`;

const formatDate = (ts) => {
  const d = new Date(ts);
  return d.toLocaleString("en-IN", {
    day: "2-digit", month: "short", year: "numeric",
    hour: "2-digit", minute: "2-digit"
  });
};

const uid = (p) => p + Math.random().toString(36).slice(2, 10).toUpperCase();

/* ─────────── STORAGE ─────────── */
const LS = {
  get(k, def) { try { return JSON.parse(localStorage.getItem(k)) ?? def; } catch { return def; } },
  set(k, v) { localStorage.setItem(k, JSON.stringify(v)); },
  del(k) { localStorage.removeItem(k); }
};

/* ─────────── STATE ─────────── */
const STATE = {
  user: LS.get("mmh_user", null),
  listings: LS.get("mmh_listings", []),
  payments: LS.get("mmh_payments", []),
  view: "hostels",
  editingId: null,          // ID of listing being edited
  pendingDraft: null,       // listing awaiting payment
  draftImages: {}           // images for current form
};

/* ─────────── 10 IMAGE SLOTS ─────────── */
const IMAGE_SLOTS = [
  { key: "bedroom1",  label: "Bedroom 1",      hint: "Main room",       icon: "fa-bed" },
  { key: "bedroom2",  label: "Bedroom 2",      hint: "Second room",     icon: "fa-bed" },
  { key: "bathroom1", label: "Bathroom 1",     hint: "Attached",        icon: "fa-shower" },
  { key: "bathroom2", label: "Bathroom 2",     hint: "Common",          icon: "fa-shower" },
  { key: "kitchen",   label: "Kitchen",        hint: "Cooking area",    icon: "fa-kitchen-set" },
  { key: "dining",    label: "Dining Hall",    hint: "Food area",       icon: "fa-utensils" },
  { key: "common",    label: "Common Area",    hint: "TV / lounge",     icon: "fa-couch" },
  { key: "study",     label: "Study Room",     hint: "Reading space",   icon: "fa-book-open" },
  { key: "exterior",  label: "Exterior",       hint: "Building view",   icon: "fa-building" },
  { key: "entrance",  label: "Main Entrance",  hint: "Gate / door",     icon: "fa-door-open" }
];

/* ─────────── COLLEGES ─────────── */
const COLLEGES = [
  { code: "MRCET", name: "Malla Reddy College of Engineering & Technology" },
  { code: "MRCE",  name: "Malla Reddy College of Engineering" },
  { code: "MRU",   name: "Malla Reddy University" },
  { code: "MREC",  name: "Malla Reddy Engineering College" },
  { code: "MRIT",  name: "Malla Reddy Institute of Technology" },
  { code: "MREW",  name: "Malla Reddy Engineering College for Women" },
  { code: "MRCW",  name: "Malla Reddy College for Women" },
  { code: "NRCM",  name: "Nalla Narasimha Reddy College" },
  { code: "SPEC",  name: "St. Peters Engineering College" },
  { code: "MRDU",  name: "Malla Reddy Dental University" }
];

const FACILITY_LIST = [
  "WiFi", "Food", "Laundry", "AC", "CCTV", "24/7 Security",
  "Parking", "Power Backup", "Housekeeping", "Study Room", "Gym", "Hot Water"
];

/* ─────────── PLANS ─────────── */
const PLANS = [
  {
    id: "basic", name: "Basic", price: 0, duration: 30, listings: 1,
    features: ["1 active listing", "30 days visibility", "Basic ranking", "Email support"]
  },
  {
    id: "standard", name: "Standard", price: 499, duration: 90, listings: 3,
    popular: true,
    features: ["3 active listings", "90 days visibility", "Higher ranking", "Verified badge eligible", "Priority support"]
  },
  {
    id: "premium", name: "Premium", price: 999, duration: 180, listings: 10,
    features: ["10 active listings", "180 days visibility", "Featured placement", "Top of search results", "Dedicated manager"]
  },
  {
    id: "enterprise", name: "Enterprise", price: 1999, duration: 365, listings: 999,
    features: ["Unlimited listings", "365 days visibility", "Homepage featured", "API access", "Dedicated account manager"]
  }
];

/* ─────────── IMAGE POOL (for demo listings) ─────────── */
const IMG_POOL = [
  "1555854877-bab0e564b8d5", "1522708323590-d24dbb6b0267", "1595526114035-0d45ed16cfbf",
  "1560448204-e02f11c3d0e2", "1502672260266-1c1ef2d93688", "1493663284031-b7e3aefcae8e",
  "1631049307264-da0ec9d70304", "1522771739844-6a9f6d5f14af", "1560448075-bb485b067938",
  "1611892440504-42a792e24d32", "1590490360182-c33d57733427", "1584132967334-10e028bd69f7"
];
const U = (id, w = 900) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=70`;

/* ─────────── SEED LISTINGS ─────────── */
const SEED_LISTINGS = [
  {
    id: 9001,
    name: "Sri Sai Krishna Boys Hostel",
    gender: "Boys",
    room: "Triple",
    price: 7500,
    rating: 4.4,
    reviews: 128,
    college: "MRCET",
    address: "Near MRCET Main Gate, Maisammaguda, Hyderabad",
    totalRooms: 40,
    availRooms: 8,
    deposit: 10000,
    foodCharges: 2000,
    facilities: ["WiFi","Food","Laundry","CCTV","Power Backup","Study Room"],
    phone: "+91 98490 23451",
    email: "owner@demo.in",
    verified: true,
    status: "active",
    views: 1240,
    enquiries: 34,
    images: {
      bedroom1:  U(IMG_POOL[0]),
      bedroom2:  U(IMG_POOL[1]),
      bathroom1: U(IMG_POOL[2]),
      bathroom2: U(IMG_POOL[3]),
      kitchen:   U(IMG_POOL[4]),
      dining:    U(IMG_POOL[5]),
      common:    U(IMG_POOL[6]),
      study:     U(IMG_POOL[7]),
      exterior:  U(IMG_POOL[8]),
      entrance:  U(IMG_POOL[9])
    },
    createdAt: Date.now() - 45 * 864e5
  },
  {
    id: 9002,
    name: "Sai Ram Boys Hostel",
    gender: "Boys",
    room: "Triple",
    price: 6800,
    rating: 4.1,
    reviews: 83,
    college: "MRCET",
    address: "Near MRCET Back Gate, Maisammaguda, Hyderabad",
    totalRooms: 30,
    availRooms: 5,
    deposit: 9000,
    foodCharges: 1800,
    facilities: ["WiFi","Food","Laundry","CCTV","Power Backup","Study Room"],
    phone: "+91 93470 22119",
    email: "owner@demo.in",
    verified: true,
    status: "active",
    views: 890,
    enquiries: 21,
    images: {
      bedroom1:  U(IMG_POOL[10]),
      bedroom2:  U(IMG_POOL[11]),
      bathroom1: U(IMG_POOL[0]),
      bathroom2: U(IMG_POOL[1]),
      kitchen:   U(IMG_POOL[2]),
      dining:    U(IMG_POOL[3]),
      common:    U(IMG_POOL[4]),
      study:     U(IMG_POOL[5]),
      exterior:  U(IMG_POOL[6]),
      entrance:  U(IMG_POOL[7])
    },
    createdAt: Date.now() - 30 * 864e5
  },
  {
    id: 9003,
    name: "Sai Teja Boys Hostel",
    gender: "Boys",
    room: "4 Sharing",
    price: 6200,
    rating: 4.0,
    reviews: 74,
    college: "MRCE",
    address: "Sai Nagar, Maisammaguda, Hyderabad",
    totalRooms: 25,
    availRooms: 12,
    deposit: 8000,
    foodCharges: 1500,
    facilities: ["WiFi","Food","Laundry","CCTV","Parking"],
    phone: "+91 93910 77889",
    email: "owner@demo.in",
    verified: false,
    status: "pending",
    views: 420,
    enquiries: 8,
    images: {
      bedroom1:  U(IMG_POOL[8]),
      bedroom2:  U(IMG_POOL[9]),
      bathroom1: U(IMG_POOL[10]),
      bathroom2: U(IMG_POOL[11]),
      kitchen:   U(IMG_POOL[0]),
      dining:    U(IMG_POOL[1]),
      common:    U(IMG_POOL[2]),
      study:     U(IMG_POOL[3]),
      exterior:  U(IMG_POOL[4]),
      entrance:  U(IMG_POOL[5])
    },
    createdAt: Date.now() - 15 * 864e5
  },
  {
    id: 9004,
    name: "Campus View Boys Hostel",
    gender: "Boys",
    room: "4 Sharing",
    price: 6500,
    rating: 4.0,
    reviews: 69,
    college: "MRCE",
    address: "Ganesh Nagar, Maisammaguda, Hyderabad",
    totalRooms: 28,
    availRooms: 3,
    deposit: 8500,
    foodCharges: 1800,
    facilities: ["WiFi","Food","Laundry","Parking","Power Backup"],
    phone: "+91 90100 55883",
    email: "owner@demo.in",
    verified: true,
    status: "active",
    views: 650,
    enquiries: 15,
    images: {
      bedroom1:  U(IMG_POOL[6]),
      bedroom2:  U(IMG_POOL[7]),
      bathroom1: U(IMG_POOL[8]),
      bathroom2: U(IMG_POOL[9]),
      kitchen:   U(IMG_POOL[10]),
      dining:    U(IMG_POOL[11]),
      common:    U(IMG_POOL[0]),
      study:     U(IMG_POOL[1]),
      exterior:  U(IMG_POOL[2]),
      entrance:  U(IMG_POOL[3])
    },
    createdAt: Date.now() - 8 * 864e5
  }
];

/* ─────────── TOAST ─────────── */
function toast(msg, type = "success") {
  const icons = {
    success: "fa-circle-check",
    info: "fa-circle-info",
    error: "fa-circle-exclamation",
    warn: "fa-triangle-exclamation"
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

/* ─────────── LOGIN GATE ─────────── */
function checkAccess() {
  if (STATE.user && STATE.user.type === "owner") {
    showApp();
  } else {
    showGate();
  }
}

function showGate() {
  $("#loginGate")?.classList.remove("hidden");
  $("#adminApp")?.classList.add("hidden");
}

function showApp() {
  $("#loginGate")?.classList.add("hidden");
  $("#adminApp")?.classList.remove("hidden");

  const name = STATE.user.name || "Owner";
  const email = STATE.user.email || "owner@demo.in";
  const ini = initials(name);

  $("#sidebarAvatar").textContent = ini;
  $("#sidebarName").textContent = name;
  $("#topbarAvatar").textContent = ini;
  $("#topbarName").textContent = name;
  $("#topbarEmail").textContent = email;

  updateSidebarCounts();
}

/* Demo owner login */
$("#demoOwnerBtn")?.addEventListener("click", () => {
  const demo = {
    id: "U_DEMO_O",
    name: "Srinivas Naidu",
    email: "owner@demo.in",
    phone: "+91 98765 00001",
    type: "owner",
    password: "demo"
  };

  const users = LS.get("mmh_users", []);
  if (!users.find(u => u.email === demo.email)) {
    users.push(demo);
    LS.set("mmh_users", users);
  }

  STATE.user = demo;
  LS.set("mmh_user", demo);

  // Seed demo listings
  if (!STATE.listings.length) {
    STATE.listings = SEED_LISTINGS;
    LS.set("mmh_listings", STATE.listings);
  }

  toast("Welcome, Srinivas! Demo mode active.", "success");
  showApp();
  navigate("hostels");
});

/* ─────────── NAVIGATION ─────────── */
function navigate(view) {
  STATE.view = view;

  $$(".sidebar-link").forEach(link => {
    link.classList.toggle("active", link.dataset.view === view);
  });

  switch (view) {
    case "hostels":  renderHostels();  break;
    case "add":      renderAdd();      break;
    case "edit":     renderAdd();      break;   // uses editingId
    case "payment":  renderPayment();  break;
    case "success":  renderSuccess();  break;
    default:         renderHostels();
  }

  closeSidebar();
}

/* ─────────── SIDEBAR ─────────── */
function openSidebar() {
  $("#sidebar")?.classList.add("open");
  $("#sidebarOverlay")?.classList.add("open");
  document.body.style.overflow = "hidden";
}
function closeSidebar() {
  $("#sidebar")?.classList.remove("open");
  $("#sidebarOverlay")?.classList.remove("open");
  document.body.style.overflow = "";
}

$("#sidebarOpen")?.addEventListener("click", openSidebar);
$("#sidebarClose")?.addEventListener("click", closeSidebar);
$("#sidebarOverlay")?.addEventListener("click", closeSidebar);

/* ─────────── LOGOUT ─────────── */
$("#logoutBtn")?.addEventListener("click", () => {
  STATE.user = null;
  LS.del("mmh_user");
  toast("Logged out successfully", "info");
  setTimeout(() => showGate(), 500);
});

/* ─────────── SIDEBAR COUNTS ─────────── */
function updateSidebarCounts() {
  const active = STATE.listings.filter(l => l.status === "active").length;
  const $c = $("#navHostelsCount");
  if ($c) $c.textContent = active;
}

/* ─────────── STATUS PILL ─────────── */
function statusPill(status) {
  const map = {
    active:   ["pill-green", "Active"],
    pending:  ["pill-amber", "Pending"],
    rejected: ["pill-gray",  "Rejected"],
    draft:    ["pill-gray",  "Draft"]
  };
  const [cls, label] = map[status] || map.draft;
  return `<span class="pill ${cls}"><span class="pill-dot"></span>${label}</span>`;
}

/* ─────────── MY HOSTELS VIEW ─────────── */
function renderHostels() {
  updateSidebarCounts();

  const listings = STATE.listings;

  $("#adminContent").innerHTML = `
    <div>
      <div class="page-header">
        <div>
          <h1 class="page-title">My Hostels</h1>
          <p class="page-sub">Manage your listed properties — add, edit or remove listings.</p>
        </div>
        <button class="btn btn-primary" onclick="startAddNew()">
          <i class="fa-solid fa-circle-plus"></i>Add New Hostel
        </button>
      </div>

      ${listings.length ? `
        <div class="dash-card">
          <div class="dash-card-head">
            <h3 class="dash-card-title"><i class="fa-solid fa-building"></i>All Listings (${listings.length})</h3>
          </div>
          <div class="data-table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Hostel</th>
                  <th>Location</th>
                  <th>Rent</th>
                  <th>Rooms</th>
                  <th>Status</th>
                  <th style="text-align:right">Actions</th>
                </tr>
              </thead>
              <tbody>
                ${listings.map(l => `
                  <tr>
                    <td>
                      <div class="cell-hostel">
                        <img src="${l.images?.bedroom1 || l.img || ''}" ${FALLBACK("adm" + l.id, 80, 80)} alt="" class="cell-hostel-img"/>
                        <div>
                          <p class="cell-hostel-name">${l.name}</p>
                          <p class="cell-hostel-sub">${l.gender} · ${l.room}</p>
                        </div>
                      </div>
                    </td>
                    <td>${l.college}, Maisammaguda</td>
                    <td style="font-weight:800;color:#0e1b30">${money(l.price)}<span style="font-size:0.6875rem;font-weight:600;color:#9db2d1">/mo</span></td>
                    <td><strong>${l.availRooms}</strong> / ${l.totalRooms}</td>
                    <td>${statusPill(l.status)}</td>
                    <td>
                      <div class="row-actions">
                        <a href="../View/view.html?id=${l.id}" target="_blank" class="row-action" title="View public page">
                          <i class="fa-solid fa-eye"></i>
                        </a>
                        <button class="row-action" onclick="editListing(${l.id})" title="Edit">
                          <i class="fa-solid fa-pen"></i>
                        </button>
                        <button class="row-action danger" onclick="deleteListing(${l.id})" title="Delete">
                          <i class="fa-solid fa-trash"></i>
                        </button>
                      </div>
                    </td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        </div>
      ` : `
        <div class="dash-card">
          <div class="empty-block">
            <div class="empty-block-icon"><i class="fa-solid fa-building"></i></div>
            <h3 class="empty-block-title">No hostels yet</h3>
            <p class="empty-block-desc">Add your first hostel to start reaching thousands of students in Maisammaguda.</p>
            <button class="btn btn-primary" style="margin-top:1.25rem;" onclick="startAddNew()">
              <i class="fa-solid fa-circle-plus"></i>Add Your First Hostel
            </button>
          </div>
        </div>
      `}
    </div>
  `;
}

function deleteListing(id) {
  if (!confirm("Delete this listing? This cannot be undone.")) return;
  STATE.listings = STATE.listings.filter(l => l.id !== id);
  LS.set("mmh_listings", STATE.listings);
  toast("Listing deleted", "info");
  renderHostels();
}

/* ─────────── ADD / EDIT VIEW ─────────── */
function startAddNew() {
  STATE.editingId = null;
  STATE.draftImages = {};
  navigate("add");
}

function editListing(id) {
  const listing = STATE.listings.find(l => l.id === id);
  if (!listing) return;
  STATE.editingId = id;
  STATE.draftImages = { ...(listing.images || {}) };
  navigate("edit");
}

function renderAdd() {
  const isEdit = STATE.editingId !== null;
  const existing = isEdit ? STATE.listings.find(l => l.id === STATE.editingId) : null;

  const prefill = existing || {
    name: "", gender: "Boys", room: "Triple", price: "", college: "MRCET",
    address: "", totalRooms: "", availRooms: "", deposit: "", foodCharges: "",
    facilities: [], phone: STATE.user.phone, email: STATE.user.email
  };

  const userIni = initials(STATE.user.name);

  $("#adminContent").innerHTML = `
    <div>
      <div class="page-header">
        <div>
          <h1 class="page-title">${isEdit ? "Edit Hostel" : "Add New Hostel"}</h1>
          <p class="page-sub">${isEdit ? "Update the details of your listing." : "Fill in all details below. Payment is required to publish."}</p>
        </div>
        <button class="btn btn-ghost" onclick="navigate('hostels')">
          <i class="fa-solid fa-arrow-left"></i>Back to Listings
        </button>
      </div>

      <form id="hostelForm" class="form-card">

        <!-- BASIC -->
        <div class="form-section">
          <div class="form-section-head">
            <span class="form-section-icon"><i class="fa-solid fa-circle-info"></i></span>
            <div>
              <h3 class="form-section-title">Basic Information</h3>
              <p class="form-section-sub">Hostel name, type and contact details</p>
            </div>
          </div>
          <div class="form-grid">
            <div class="form-field full">
              <label class="form-label">Hostel Name <span class="req">*</span></label>
              <input type="text" name="name" class="form-input" placeholder="e.g. Sri Sai Krishna Boys Hostel" value="${prefill.name}" required/>
            </div>
            <div class="form-field">
              <label class="form-label">Hostel Type <span class="req">*</span></label>
              <select name="gender" class="form-select" required>
                <option value="Boys" ${prefill.gender === "Boys" ? "selected" : ""}>Boys Hostel</option>
                <option value="Girls" ${prefill.gender === "Girls" ? "selected" : ""}>Girls Hostel</option>
              </select>
            </div>
            <div class="form-field">
              <label class="form-label">Primary Room Type <span class="req">*</span></label>
              <select name="room" class="form-select" required>
                ${["Single","Double","Triple","4 Sharing","5 Sharing"].map(r =>
                  `<option value="${r}" ${prefill.room === r ? "selected" : ""}>${r === "Single" ? "Single Room" : r + " Sharing"}</option>`
                ).join("")}
              </select>
            </div>
            <div class="form-field">
              <label class="form-label">Phone <span class="req">*</span></label>
              <input type="tel" name="phone" class="form-input" value="${prefill.phone || ""}" required/>
            </div>
            <div class="form-field">
              <label class="form-label">Email <span class="req">*</span></label>
              <input type="email" name="email" class="form-input" value="${prefill.email || ""}" required/>
            </div>
          </div>
        </div>

        <!-- LOCATION -->
        <div class="form-section">
          <div class="form-section-head">
            <span class="form-section-icon"><i class="fa-solid fa-location-dot"></i></span>
            <div>
              <h3 class="form-section-title">Location</h3>
              <p class="form-section-sub">Where the property is situated</p>
            </div>
          </div>
          <div class="form-grid">
            <div class="form-field">
              <label class="form-label">Nearby College <span class="req">*</span></label>
              <select name="college" class="form-select" required>
                ${COLLEGES.map(c => `<option value="${c.code}" ${prefill.college === c.code ? "selected" : ""}>${c.code} — ${c.name}</option>`).join("")}
              </select>
            </div>
            <div class="form-field">
              <label class="form-label">Area</label>
              <input type="text" class="form-input" value="Maisammaguda, Hyderabad" readonly/>
            </div>
            <div class="form-field full">
              <label class="form-label">Full Address <span class="req">*</span></label>
              <textarea name="address" class="form-textarea" placeholder="House no, street, landmark…" required>${prefill.address || ""}</textarea>
            </div>
          </div>
        </div>

        <!-- PROPERTY -->
        <div class="form-section">
          <div class="form-section-head">
            <span class="form-section-icon"><i class="fa-solid fa-bed"></i></span>
            <div>
              <h3 class="form-section-title">Property Details</h3>
              <p class="form-section-sub">Rooms, capacity and room types offered</p>
            </div>
          </div>
          <div class="form-grid">
            <div class="form-field">
              <label class="form-label">Total Rooms <span class="req">*</span></label>
              <input type="number" name="totalRooms" class="form-input" placeholder="e.g. 40" min="1" value="${prefill.totalRooms || ""}" required/>
            </div>
            <div class="form-field">
              <label class="form-label">Available Rooms <span class="req">*</span></label>
              <input type="number" name="availRooms" class="form-input" placeholder="e.g. 12" min="0" value="${prefill.availRooms || ""}" required/>
            </div>
            <div class="form-field full">
              <label class="form-label">Room Types Offered <span class="req">*</span></label>
              <div class="chk-grid">
                ${["Single","Double","Triple","4 Sharing","5 Sharing"].map(r => `
                  <label class="chk-item">
                    <input type="checkbox" name="roomTypes" value="${r}" ${prefill.room === r ? "checked" : ""}/>
                    <span>${r === "Single" ? "Single Room" : r + " Sharing"}</span>
                  </label>
                `).join("")}
              </div>
            </div>
          </div>
        </div>

        <!-- PRICING -->
        <div class="form-section">
          <div class="form-section-head">
            <span class="form-section-icon"><i class="fa-solid fa-indian-rupee-sign"></i></span>
            <div>
              <h3 class="form-section-title">Pricing</h3>
              <p class="form-section-sub">Set monthly rent and charges</p>
            </div>
          </div>
          <div class="form-grid">
            <div class="form-field">
              <label class="form-label">Monthly Rent (₹) <span class="req">*</span></label>
              <input type="number" name="price" class="form-input" placeholder="e.g. 7500" min="1000" value="${prefill.price || ""}" required/>
            </div>
            <div class="form-field">
              <label class="form-label">Security Deposit (₹)</label>
              <input type="number" name="deposit" class="form-input" placeholder="e.g. 10000" value="${prefill.deposit || ""}"/>
            </div>
            <div class="form-field">
              <label class="form-label">Food Charges (₹/month)</label>
              <input type="number" name="foodCharges" class="form-input" placeholder="e.g. 2000" value="${prefill.foodCharges || ""}"/>
            </div>
          </div>
        </div>

        <!-- FACILITIES -->
        <div class="form-section">
          <div class="form-section-head">
            <span class="form-section-icon"><i class="fa-solid fa-list-check"></i></span>
            <div>
              <h3 class="form-section-title">Facilities</h3>
              <p class="form-section-sub">Select all available amenities</p>
            </div>
          </div>
          <div class="chk-grid">
            ${FACILITY_LIST.map(f => `
              <label class="chk-item">
                <input type="checkbox" name="facility" value="${f}" ${prefill.facilities?.includes(f) ? "checked" : ""}/>
                <span>${f}</span>
              </label>
            `).join("")}
          </div>
        </div>

        <!-- IMAGES -->
        <div class="form-section">
          <div class="form-section-head">
            <span class="form-section-icon"><i class="fa-solid fa-images"></i></span>
            <div>
              <h3 class="form-section-title">Photos (10 images)</h3>
              <p class="form-section-sub">Upload photos of every area — listings with all 10 photos get 4× more enquiries</p>
            </div>
          </div>
          <div class="upload-grid" id="uploadGrid">
            ${IMAGE_SLOTS.map(slot => `
              <label class="upload-slot ${STATE.draftImages[slot.key] ? "filled" : ""}" data-slot="${slot.key}">
                <input type="file" accept="image/*" data-slot-input="${slot.key}"/>
                ${STATE.draftImages[slot.key] ? `
                  <img src="${STATE.draftImages[slot.key]}" alt="${slot.label}"/>
                  <span class="upload-slot-check"><i class="fa-solid fa-check"></i></span>
                  <div class="upload-slot-overlay">
                    <span style="color:#fff;font-size:0.6875rem;font-weight:800;text-align:left;padding:0.25rem;">${slot.label}</span>
                    <button type="button" onclick="event.preventDefault(); removeImage('${slot.key}')" title="Remove">
                      <i class="fa-solid fa-xmark"></i>
                    </button>
                  </div>
                ` : `
                  <span class="upload-slot-icon"><i class="fa-solid ${slot.icon}"></i></span>
                  <p class="upload-slot-title">${slot.label}</p>
                  <p class="upload-slot-hint">${slot.hint}</p>
                `}
              </label>
            `).join("")}
          </div>
        </div>

        <!-- ACTIONS -->
        <div class="form-actions">
          <button type="button" class="btn btn-ghost" onclick="navigate('hostels')">
            Cancel
          </button>
          <button type="submit" class="btn btn-primary btn-lg">
            <i class="fa-solid ${isEdit ? "fa-circle-check" : "fa-credit-card"}"></i>
            ${isEdit ? "Save Changes" : "Continue to Payment"}
          </button>
        </div>
      </form>
    </div>
  `;

  // Wire up image uploads
  wireImageUploads();

  // Handle checkbox highlighting
  $$(".chk-item input").forEach(inp => {
    const update = () => inp.closest(".chk-item").classList.toggle("checked", inp.checked);
    inp.addEventListener("change", update);
    update();
  });

  // Handle form submit
  $("#hostelForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const f = e.target;
    const roomTypes = $$('input[name="roomTypes"]:checked', f).map(i => i.value);
    const facilities = $$('input[name="facility"]:checked', f).map(i => i.value);

    if (!roomTypes.length) { toast("Please select at least one room type", "warn"); return; }
    if (!facilities.length) { toast("Please select at least one facility", "warn"); return; }

    const filledImages = Object.keys(STATE.draftImages).length;
    if (filledImages < 10) {
      toast(`Please upload all 10 photos (${filledImages}/10 done)`, "warn");
      return;
    }

    const payload = {
      id: STATE.editingId || Date.now(),
      name: f.name.value.trim(),
      gender: f.gender.value,
      room: f.room.value,
      phone: f.phone.value.trim(),
      email: f.email.value.trim(),
      college: f.college.value,
      address: f.address.value.trim(),
      totalRooms: +f.totalRooms.value,
      availRooms: +f.availRooms.value,
      roomTypes,
      price: +f.price.value,
      deposit: +f.deposit.value || 0,
      foodCharges: +f.foodCharges.value || 0,
      facilities,
      images: { ...STATE.draftImages },
      rating: existing?.rating || 0,
      reviews: existing?.reviews || 0,
      verified: existing?.verified || false,
      status: existing?.status || "pending",
      views: existing?.views || 0,
      enquiries: existing?.enquiries || 0,
      createdAt: existing?.createdAt || Date.now()
    };

    if (isEdit) {
      // Editing — save directly without payment
      const idx = STATE.listings.findIndex(l => l.id === STATE.editingId);
      if (idx > -1) STATE.listings[idx] = payload;
      LS.set("mmh_listings", STATE.listings);
      toast("Listing updated successfully!", "success");
      STATE.editingId = null;
      STATE.draftImages = {};
      setTimeout(() => navigate("hostels"), 600);
    } else {
      // New listing — go to payment
      STATE.pendingDraft = payload;
      navigate("payment");
    }
  });
}

/* ─────────── IMAGE UPLOAD HANDLERS ─────────── */
function wireImageUploads() {
  $$("[data-slot-input]").forEach(inp => {
    inp.addEventListener("change", (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      if (!file.type.startsWith("image/")) {
        toast("Please select a valid image file", "error");
        return;
      }
      if (file.size > 5 * 1024 * 1024) {
        toast("Image must be under 5 MB", "error");
        return;
      }
      const reader = new FileReader();
      reader.onload = (ev) => {
        STATE.draftImages[inp.dataset.slotInput] = ev.target.result;
        toast(`${IMAGE_SLOTS.find(s => s.key === inp.dataset.slotInput).label} added`, "success");
        renderAdd();
      };
      reader.readAsDataURL(file);
    });
  });
}

function removeImage(key) {
  delete STATE.draftImages[key];
  renderAdd();
}

/* ─────────── PAYMENT VIEW ─────────── */
const PAY_STATE = {
  plan: "standard",     // default plan
  method: "upi"         // default method
};

function renderPayment() {
  const draft = STATE.pendingDraft;
  if (!draft) {
    toast("No pending listing — please add a hostel first", "warn");
    navigate("hostels");
    return;
  }

  const plan = PLANS.find(p => p.id === PAY_STATE.plan) || PLANS[1];
  const subtotal = plan.price;
  const gst = +(subtotal * 0.18).toFixed(2);
  const total = +(subtotal + gst).toFixed(2);

  $("#adminContent").innerHTML = `
    <div>
      <div class="page-header">
        <div>
          <h1 class="page-title">Complete Payment</h1>
          <p class="page-sub">Choose a plan and pay securely. Your listing goes live instantly after payment.</p>
        </div>
        <button class="btn btn-ghost" onclick="navigate('add')">
          <i class="fa-solid fa-arrow-left"></i>Back
        </button>
      </div>

      <div class="payment-layout">

        <!-- LEFT -->
        <div style="display:flex;flex-direction:column;gap:1.25rem;">

          <!-- Plans -->
          <div class="form-card">
            <div class="form-section-head" style="margin-bottom:1.5rem;">
              <span class="form-section-icon"><i class="fa-solid fa-layer-group"></i></span>
              <div>
                <h3 class="form-section-title">Choose Your Plan</h3>
                <p class="form-section-sub">Select the plan that fits your listing needs</p>
              </div>
            </div>

            <div class="plan-grid" id="planGrid">
              ${PLANS.map(p => `
                <div class="plan-card ${PAY_STATE.plan === p.id ? "selected" : ""} ${p.popular ? "popular" : ""}" data-plan="${p.id}">
                  <div class="plan-head">
                    <div>
                      <h4 class="plan-name">${p.name}</h4>
                      <p class="plan-meta">${p.duration} days · ${p.listings === 999 ? "Unlimited" : p.listings} listing${p.listings > 1 ? "s" : ""}</p>
                    </div>
                    <span class="plan-radio"><i class="fa-solid fa-check"></i></span>
                  </div>
                  <div class="plan-price-row">
                    ${p.price === 0
                      ? `<span class="plan-price-free">Free</span>`
                      : `<span class="plan-price">${money(p.price)}</span><span class="plan-price-period">+ GST</span>`
                    }
                  </div>
                  <ul class="plan-features">
                    ${p.features.map(f => `<li><i class="fa-solid fa-circle-check"></i>${f}</li>`).join("")}
                  </ul>
                </div>
              `).join("")}
            </div>
          </div>

          <!-- Payment method -->
          <div class="form-card">
            <div class="form-section-head" style="margin-bottom:1.25rem;">
              <span class="form-section-icon"><i class="fa-solid fa-wallet"></i></span>
              <div>
                <h3 class="form-section-title">Payment Method</h3>
                <p class="form-section-sub">How would you like to pay?</p>
              </div>
            </div>

            <div class="pay-tabs">
              <button type="button" class="pay-tab ${PAY_STATE.method === "upi" ? "active" : ""}" data-pay="upi">
                <i class="fa-solid fa-mobile-screen-button"></i>UPI
              </button>
              <button type="button" class="pay-tab ${PAY_STATE.method === "card" ? "active" : ""}" data-pay="card">
                <i class="fa-solid fa-credit-card"></i>Card
              </button>
              <button type="button" class="pay-tab ${PAY_STATE.method === "netbanking" ? "active" : ""}" data-pay="netbanking">
                <i class="fa-solid fa-building-columns"></i>Net Banking
              </button>
              <button type="button" class="pay-tab ${PAY_STATE.method === "wallet" ? "active" : ""}" data-pay="wallet">
                <i class="fa-solid fa-wallet"></i>Wallet
              </button>
            </div>

            <!-- UPI -->
            <div class="pay-panel ${PAY_STATE.method === "upi" ? "active" : ""}" data-panel="upi">
              <div class="qr-wrap">
                <div>
                  <label class="form-label">UPI ID / VPA</label>
                  <input type="text" id="upiId" class="form-input" placeholder="yourname@upi" value="owner@ybl"/>
                  <p style="font-size:0.6875rem;color:#9db2d1;margin-top:0.5rem;font-weight:600;">
                    e.g. 9876543210@ybl · name@okhdfcbank
                  </p>
                  <div class="upi-apps">
                    <span class="upi-app">GPay</span>
                    <span class="upi-app">PhonePe</span>
                    <span class="upi-app">Paytm</span>
                    <span class="upi-app">BHIM</span>
                  </div>
                </div>
                <div style="text-align:center;">
                  <p style="font-size:0.6875rem;font-weight:800;letter-spacing:0.06em;text-transform:uppercase;color:#9db2d1;margin:0 0 0.5rem;">Or scan QR</p>
                  <div class="qr-code" id="qrCode"></div>
                  <p style="font-size:0.6875rem;color:#9db2d1;margin-top:0.5rem;font-weight:600;">Scan with any UPI app</p>
                </div>
              </div>
            </div>

            <!-- CARD -->
            <div class="pay-panel ${PAY_STATE.method === "card" ? "active" : ""}" data-panel="card">
              <div class="card-visual">
                <div class="card-chip"></div>
                <div class="card-num" id="cardVisualNum">•••• •••• •••• ••••</div>
                <div class="card-bottom">
                  <div>
                    <div class="card-label">Card Holder</div>
                    <div class="card-value" id="cardVisualName">YOUR NAME</div>
                  </div>
                  <div>
                    <div class="card-label">Expires</div>
                    <div class="card-value" id="cardVisualExp">MM/YY</div>
                  </div>
                </div>
              </div>
              <div class="form-grid">
                <div class="form-field full">
                  <label class="form-label">Card Number</label>
                  <input type="text" id="cardNum" class="form-input" placeholder="1234 5678 9012 3456" maxlength="19" inputmode="numeric"/>
                </div>
                <div class="form-field">
                  <label class="form-label">Expiry</label>
                  <input type="text" id="cardExp" class="form-input" placeholder="MM / YY" maxlength="7"/>
                </div>
                <div class="form-field">
                  <label class="form-label">CVV</label>
                  <input type="password" id="cardCvv" class="form-input" placeholder="•••" maxlength="4" inputmode="numeric"/>
                </div>
                <div class="form-field full">
                  <label class="form-label">Name on Card</label>
                  <input type="text" id="cardName" class="form-input" placeholder="As printed on card"/>
                </div>
              </div>
            </div>

            <!-- NET BANKING -->
            <div class="pay-panel ${PAY_STATE.method === "netbanking" ? "active" : ""}" data-panel="netbanking">
              <label class="form-label">Select Your Bank</label>
              <div class="bank-grid">
                ${["HDFC Bank","ICICI Bank","State Bank of India","Axis Bank","Kotak Mahindra","Yes Bank"].map(b => `
                  <label class="bank-item">
                    <input type="radio" name="bank" value="${b}"/>
                    <span>${b}</span>
                  </label>
                `).join("")}
              </div>
            </div>

            <!-- WALLET -->
            <div class="pay-panel ${PAY_STATE.method === "wallet" ? "active" : ""}" data-panel="wallet">
              <label class="form-label">Select Wallet</label>
              <div class="wallet-grid">
                ${["Paytm","PhonePe","Amazon Pay"].map(w => `
                  <label class="bank-item">
                    <input type="radio" name="wallet" value="${w}"/>
                    <span>${w}</span>
                  </label>
                `).join("")}
              </div>
            </div>

            <div style="margin-top:1.5rem;padding:1rem;border-radius:0.75rem;background:#ecfdf5;border:1px solid #a7f3d0;display:flex;gap:0.75rem;align-items:flex-start;">
              <i class="fa-solid fa-shield-halved" style="color:#059669;margin-top:0.125rem;"></i>
              <p style="font-size:0.75rem;color:#065f46;margin:0;line-height:1.55;font-weight:500;">
                Payments are processed securely. Your listing goes live <strong>immediately after successful payment</strong>. A GST invoice is emailed to you.
              </p>
            </div>
          </div>
        </div>

        <!-- RIGHT: SUMMARY -->
        <aside>
          <div class="summary-card">
            <h3 style="font-size:1rem;font-weight:800;color:#0e1b30;margin:0 0 1rem;">Order Summary</h3>

            <div class="summary-hostel">
              <p class="summary-hostel-label">Listing</p>
              <p class="summary-hostel-name">${draft.name}</p>
              <p class="summary-hostel-area">${draft.college}, Maisammaguda</p>
            </div>

            <div class="summary-row">
              <span class="summary-row-label">Plan</span>
              <span class="summary-row-value" id="sumPlan">${plan.name}</span>
            </div>
            <div class="summary-row">
              <span class="summary-row-label">Duration</span>
              <span class="summary-row-value" id="sumDuration">${plan.duration} days</span>
            </div>
            <div class="summary-row">
              <span class="summary-row-label">Listings</span>
              <span class="summary-row-value" id="sumListings">${plan.listings === 999 ? "Unlimited" : plan.listings}</span>
            </div>

            <div class="summary-divider"></div>

            <div class="summary-row">
              <span class="summary-row-label">Subtotal</span>
              <span class="summary-row-value" id="sumSubtotal">${subtotal === 0 ? "Free" : money(subtotal)}</span>
            </div>
            <div class="summary-row">
              <span class="summary-row-label">GST (18%)</span>
              <span class="summary-row-value" id="sumGst">${subtotal === 0 ? "₹0" : money(gst)}</span>
            </div>
            <div class="summary-row">
              <span class="summary-row-label">Platform Fee</span>
              <span class="summary-row-value free">FREE</span>
            </div>

            <div class="summary-divider"></div>

            <div class="summary-total">
              <span class="summary-total-label">Total Payable</span>
              <span class="summary-total-value" id="sumTotal">${total === 0 ? "₹0" : money(total)}</span>
            </div>

            <button id="payNowBtn" class="btn btn-primary btn-lg" style="width:100%;">
              <i class="fa-solid fa-lock"></i>Pay Securely ${total === 0 ? "" : money(total)}
            </button>

            <div class="trust-row">
              <span><i class="fa-solid fa-lock"></i>256-bit SSL</span>
              <span><i class="fa-solid fa-shield-halved"></i>PCI-DSS</span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  `;

  // Wire plan selection
  $$("[data-plan]").forEach(card => {
    card.addEventListener("click", () => {
      PAY_STATE.plan = card.dataset.plan;
      renderPayment();
    });
  });

  // Wire payment tabs
  $$("[data-pay]").forEach(tab => {
    tab.addEventListener("click", () => {
      PAY_STATE.method = tab.dataset.pay;
      $$("[data-pay]").forEach(t => t.classList.toggle("active", t.dataset.pay === PAY_STATE.method));
      $$(".pay-panel").forEach(p => p.classList.toggle("active", p.dataset.panel === PAY_STATE.method));
    });
  });

  // QR code (deterministic pattern)
  renderQR();

  // Card visual update
  wireCardInput();

  // Pay button
  $("#payNowBtn")?.addEventListener("click", () => processPayment(draft, plan));
}

function renderQR() {
  const el = $("#qrCode");
  if (!el) return;
  let html = "";
  for (let i = 0; i < 64; i++) {
    const on = (i * 13 + 7) % 3 !== 0;
    html += `<div style="background:${on ? "#0e1b30" : "#fff"};width:100%;aspect-ratio:1/1;"></div>`;
  }
  el.innerHTML = html;
}

function wireCardInput() {
  const num = $("#cardNum");
  const exp = $("#cardExp");
  const nm = $("#cardName");

  num?.addEventListener("input", () => {
    num.value = num.value.replace(/\D/g, "").slice(0, 16).replace(/(.{4})/g, "$1 ").trim();
    const visual = $("#cardVisualNum");
    const digits = num.value.replace(/\s/g, "");
    const masked = digits.padEnd(16, "•").match(/.{1,4}/g).join(" ");
    if (visual) visual.textContent = masked;
  });

  exp?.addEventListener("input", () => {
    let v = exp.value.replace(/\D/g, "").slice(0, 4);
    if (v.length > 2) v = v.slice(0, 2) + " / " + v.slice(2);
    exp.value = v;
    const visual = $("#cardVisualExp");
    if (visual) visual.textContent = v || "MM/YY";
  });

  nm?.addEventListener("input", () => {
    const visual = $("#cardVisualName");
    if (visual) visual.textContent = nm.value.toUpperCase() || "YOUR NAME";
  });
}

/* ─────────── PROCESS PAYMENT ─────────── */
function processPayment(draft, plan) {
  // Validation per method
  if (PAY_STATE.method === "upi") {
    const v = $("#upiId")?.value?.trim() || "";
    if (!v || !v.includes("@")) { toast("Enter a valid UPI ID (e.g. name@upi)", "warn"); return; }
  }
  if (PAY_STATE.method === "card") {
    const n = $("#cardNum")?.value?.replace(/\s/g, "") || "";
    const e = $("#cardExp")?.value || "";
    const c = $("#cardCvv")?.value || "";
    const nm = $("#cardName")?.value?.trim() || "";
    if (n.length < 16 || !e || c.length < 3 || !nm) {
      toast("Complete all card details", "warn");
      return;
    }
  }
  if (PAY_STATE.method === "netbanking" && !$('input[name="bank"]:checked')) {
    toast("Select a bank", "warn"); return;
  }
  if (PAY_STATE.method === "wallet" && !$('input[name="wallet"]:checked')) {
    toast("Select a wallet", "warn"); return;
  }

  // Show processing overlay
  const overlay = document.createElement("div");
  overlay.className = "processing-overlay open";
  overlay.innerHTML = `
    <div class="processing-card">
      <div class="processing-spinner"><i class="fa-solid fa-spinner"></i></div>
      <h3 class="processing-title">Processing Payment…</h3>
      <p class="processing-msg">Please don't close this window</p>
      <div class="processing-bar"><div class="processing-bar-fill"></div></div>
      <div class="processing-steps" id="procSteps"></div>
    </div>
  `;
  document.body.appendChild(overlay);

  const steps = [
    "Establishing secure connection…",
    `Sending ${money(total)} to payment gateway…`,
    "Awaiting bank authorisation…",
    "Payment approved ✓",
    "Publishing your listing…"
  ];

  const stepList = overlay.querySelector("#procSteps");
  const bar = overlay.querySelector(".processing-bar-fill");
  let i = 0, pct = 5;

  const total = (() => {
    const sub = plan.price;
    return +(sub + sub * 0.18).toFixed(2);
  })();

  const run = () => {
    if (i >= steps.length) return finish();
    const s = steps[i];
    const el = document.createElement("div");
    el.className = "processing-step";
    el.innerHTML = `<i class="fa-solid fa-circle"></i>${s}`;
    stepList.appendChild(el);
    pct = Math.min(100, pct + 100 / steps.length);
    bar.style.width = pct + "%";
    i++;
    setTimeout(run, 700 + Math.random() * 400);
  };
  run();

  function finish() {
    setTimeout(() => {
      overlay.remove();
      commitListing(draft, plan);
    }, 500);
  }
}

/* ─────────── COMMIT LISTING ─────────── */
function commitListing(draft, plan) {
  const txnId = uid("TXN");
  const sub = plan.price;
  const gst = +(sub * 0.18).toFixed(2);
  const total = +(sub + gst).toFixed(2);

  // Attach payment to listing
  draft.status = "active";
  draft.verified = true;
  draft.paidAt = Date.now();
  draft.payment = {
    txnId,
    plan: plan.id,
    planName: plan.name,
    amount: total,
    method: PAY_STATE.method,
    at: Date.now()
  };

  // Save listing
  STATE.listings.unshift(draft);
  LS.set("mmh_listings", STATE.listings);

  // Save payment record
  STATE.payments.push({
    txnId,
    listingId: draft.id,
    listingName: draft.name,
    planId: plan.id,
    planName: plan.name,
    amount: total,
    method: PAY_STATE.method,
    at: Date.now()
  });
  LS.set("mmh_payments", STATE.payments);

  // Prepare success data
  STATE.successData = {
    txnId,
    listing: draft,
    plan,
    amount: total,
    method: PAY_STATE.method,
    at: Date.now()
  };

  toast("Payment successful! Listing is live 🎉", "success");

  // Clear draft
  STATE.pendingDraft = null;
  STATE.draftImages = {};
  STATE.editingId = null;

  navigate("success");
}

/* ─────────── SUCCESS VIEW ─────────── */
function renderSuccess() {
  const d = STATE.successData;
  if (!d) { navigate("hostels"); return; }

  const methodLabel = {
    upi: "UPI",
    card: "Credit / Debit Card",
    netbanking: "Net Banking",
    wallet: "Wallet"
  }[d.method] || d.method;

  $("#adminContent").innerHTML = `
    <div class="success-screen">
      <div class="success-hero">
        <div class="success-icon"><i class="fa-solid fa-check"></i></div>
        <h2 class="success-title">Payment Successful!</h2>
        <p class="success-sub">Your hostel listing is now LIVE 🎉</p>
      </div>
      <div class="success-body">
        <div class="success-details">
          <div class="success-detail">
            <p class="success-detail-label">Transaction ID</p>
            <p class="success-detail-value">${d.txnId}</p>
          </div>
          <div class="success-detail">
            <p class="success-detail-label">Date &amp; Time</p>
            <p class="success-detail-value">${formatDate(d.at)}</p>
          </div>
          <div class="success-detail">
            <p class="success-detail-label">Plan</p>
            <p class="success-detail-value">${d.plan.name} · ${d.plan.duration} days</p>
          </div>
          <div class="success-detail">
            <p class="success-detail-label">Payment Method</p>
            <p class="success-detail-value">${methodLabel}</p>
          </div>
          <div class="success-detail">
            <p class="success-detail-label">Hostel</p>
            <p class="success-detail-value">${d.listing.name}</p>
          </div>
          <div class="success-detail">
            <p class="success-detail-label">Amount Paid</p>
            <p class="success-detail-value green">${money(d.amount)}</p>
          </div>
        </div>

        <div style="margin-top:1.5rem;padding:1rem;border-radius:0.75rem;background:#f8fafc;border:1px solid #e2e8f0;display:flex;gap:0.75rem;align-items:flex-start;">
          <i class="fa-solid fa-circle-info" style="color:#3f47e8;margin-top:0.125rem;"></i>
          <p style="font-size:0.75rem;color:#4a6794;margin:0;line-height:1.6;font-weight:500;">
            A GST invoice has been emailed to your registered email. Your listing appears in search results within 2 minutes.
          </p>
        </div>

        <div class="success-actions">
          <a href="../View/view.html?id=${d.listing.id}" target="_blank" class="btn btn-primary btn-lg">
            <i class="fa-solid fa-eye"></i>View My Listing
          </a>
          <button class="btn btn-ghost btn-lg" onclick="navigate('hostels')">
            <i class="fa-solid fa-gauge-high"></i>Back to My Hostels
          </button>
        </div>
      </div>
    </div>
  `;
}

/* ─────────── INIT ─────────── */
document.addEventListener("DOMContentLoaded", () => {
  $$(".sidebar-link").forEach(link => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      if (link.dataset.view === "add") {
        STATE.editingId = null;
        STATE.draftImages = {};
      }
      navigate(link.dataset.view);
    });
  });

  // Load seed data if logged in
  if (STATE.user && STATE.user.type === "owner") {
    if (!LS.get("mmh_listings", null)) {
      LS.set("mmh_listings", SEED_LISTINGS);
      STATE.listings = SEED_LISTINGS;
    }
  }

  checkAccess();

  if (STATE.user && STATE.user.type === "owner") {
    navigate("hostels");
  }
});