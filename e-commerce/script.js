const PRODUCTS = [
  { id: 1, name: "Gaming Keyboard", price: 1500, img: "https://wallpapers.com/images/hd/gaming-pictures-0m1qv7ljammtxkmn.jpg", desc: "RGB mechanical keys." },
  { id: 2, name: "Wireless Mouse", price: 950, img: "https://i5.walmartimages.com/seo/Wireless-Gaming-Mouse-Laptop-TSV-Rechargeable-USB-2-4G-PC-5-Adjustable-DPI-7-Colors-LED-Lights-6-Silent-Buttons-Ergonomic-Optical-Computer-Desktop-Ma_8c2707d9-286f-440f-8a7f-8639ccb6e247_1.6e24c983626322e82e3fb15f4ed7e13a.jpeg", desc: "Silent clicks, 7-LED." },
  { id: 3, name: "Gaming Headset", price: 1800, img: "https://m.media-amazon.com/images/I/61tl-Fi6-uL._AC_SL1500_.jpg", desc: "7.1 surround audio." },
  { id: 4, name: "Iphone 17 Pro Max", price: 100000, img: "https://static.digit.in/Apple-iPhone-17-Pro-Max-.png", desc: "Latest flagship phone." },
  { id: 5, name: "1080p Webcam", price: 1799, img: "https://phubao.com/uploads/products/800/1680671922_78_108050f89e0166c846d1ad4211c673.jpg", desc: "Auto-focus streaming cam." },
  { id: 6, name: "Bluetooth Speaker", price: 1299, img: "https://i5.walmartimages.com/asr/536ad9b4-cd11-460a-acc3-457bbf4b218d.ca8f4efe054cc9d1470ba872b656767a.jpeg?odnWidth=1000&odnHeight=1000&odnBg=ffffff", desc: "Portable, long battery." },
  { id: 7, name: "Laptop ASUS Vivobook", price: 45000, img: "https://www.iconicmicro.com/cdn/shop/files/k1703za-sb54-02_1024x.jpg?v=1683675604", desc: "Good for work & play." },
  { id: 8, name: "Laptop Cooling Stand", price: 1099, img: "https://images-na.ssl-images-amazon.com/images/I/81WclVePxES.jpg", desc: "Ergonomic stand." },
  { id: 9, name: "Glorious Mechanical Switches Pack Gateron Red (120 pcs)", price: 699, img: "https://4frag.ru/image/cache/data/product/glorious-mechanical-switches-pack-gateron-red-120-pcs-1-600x600.jpg", desc: "Tactile & smooth." },
  { id: 10, name: "Smartwatch (fitness)", price: 4699, img: "https://m.media-amazon.com/images/I/61uk6w0AO7L._AC_SL1500_.jpg", desc: "Heart-rate, GPS." },
  { id: 11, name: "Wireless Charger Pad", price: 599, img: "https://m.media-amazon.com/images/I/51pbKzrAd9L.jpg", desc: "Fast wireless charging." },
  { id: 12, name: "USB-C to HDMI Adapter", price: 499, img: "https://m.media-amazon.com/images/I/71TF5-eEZ8L._AC_.jpg", desc: "4K output." },
  { id: 13, name: "LED Desk Lamp", price: 899, img: "https://th.bing.com/th/id/R.d8fb4d0d94c8978fe1edc79537ac3b62?rik=3kmpSzSAgKg0hw&riu=http%3a%2f%2fwww.ikids.co.za%2fcdn%2fshop%2ffiles%2fO1CN015W9Xkh1oERdsZaB66__956575193-0-cib.jpg%3fv%3d1705993228%26width%3d1024&ehk=rQdt6Tr1bSQefcyALzttZ%2fAS7%2fqw9wEX0QxAvk8tkaA%3d&risl=&pid=ImgRaw&r=0", desc: "Bright, adjustable color." },
  { id: 14, name: "Noise Isolating Earbuds", price: 699, img: "https://lawnmowerpartsonline.ie/data/products-images/gallery/02/64/11/65e9ae1e4f9aa.png", desc: "Comfort fit." }
];

const DEFAULT_USERS = [
  { username: "admin", passwordHash: "240be518fabd2724ddb6f04eeb1da5967448d7e831c08c8fa822809f74c720a9", role: "admin" },
  { username: "staff", passwordHash: "10176e7b7b24d317acfcf8d2064cfd2f24e154f7b5a96603077d5ef813d6a6b6", role: "staff" },
  { username: "customer", passwordHash: "b041c0aeb35bb0fa4aa668ca5a920b590196fdaf9a00eb852c9b7f4d123cc6d6", role: "customer" }
];

const ORDER_STATUSES = ["pending", "paid", "packed", "out-for-delivery", "completed", "cancelled"];

const PAYMENT_METHODS = {
  gcash: {
    label: "GCash",
    instructions: "Send to 0917 123 4567 (ProTech Store). Include the reference number.",
    requiresReference: true,
    placeholder: "GCash Ref #1234567890"
  },
  maya: {
    label: "Maya",
    instructions: "Scan the Maya QR or send to account name: ProTech Digital Hub.",
    requiresReference: true,
    placeholder: "Maya Ref #123456"
  },
  bank: {
    label: "Bank transfer",
    instructions: "BDO 1234-5678-90 | Account: ProTech Store. Include the depositor name.",
    requiresReference: true,
    placeholder: "e.g. Depositor name / txn code"
  },
  cod: {
    label: "Cash on delivery",
    instructions: "Prepare the exact amount upon delivery.",
    requiresReference: false,
    placeholder: ""
  }
};

// App state
let cart = JSON.parse(localStorage.getItem("pt_cart_v1")) || [];
let orders = JSON.parse(localStorage.getItem("pt_orders_v1")) || [];
let currentUser = JSON.parse(localStorage.getItem("pt_user_v1")) || null;
let userAccounts = JSON.parse(localStorage.getItem("pt_users_v1")) || DEFAULT_USERS.slice();

// DOM refs
const productGrid = document.getElementById("productGrid");
const cartItemsEl = document.getElementById("cartItems");
const cartCountEl = document.getElementById("cartCount");
const cartTotalEl = document.getElementById("cartTotal");
const orderHistoryEl = document.getElementById("orderHistory");
const searchInput = document.getElementById("searchInput");
const sortSelect = document.getElementById("sortSelect");
const cartPanel = document.getElementById("cartPanel");
const cartToggle = document.getElementById("cartToggle");
const closeCartBtn = document.getElementById("closeCart");
const clearCartBtn = document.getElementById("clearCartBtn");
const checkoutBtn = document.getElementById("checkoutBtn");
const customerNameInput = document.getElementById("customerName");
const customerPhoneInput = document.getElementById("customerPhone");
const customerAddressInput = document.getElementById("customerAddress");
const paymentInstructions = document.getElementById("paymentInstructions");
const paymentReferenceWrap = document.getElementById("paymentReferenceWrap");
const paymentReferenceInput = document.getElementById("paymentReference");
const paymentRadios = document.querySelectorAll("input[name='paymentMethod']");
const authGate = document.getElementById("authGate");
const customerView = document.getElementById("customerView");
const adminView = document.getElementById("adminView");
const staffView = document.getElementById("staffView");
const adminSummaryList = document.getElementById("adminSummaryList");
const adminOrdersList = document.getElementById("adminOrdersList");
const staffOrdersList = document.getElementById("staffOrdersList");
const loginBtn = document.getElementById("loginBtn");
const logoutBtn = document.getElementById("logoutBtn");
const gateLoginBtn = document.getElementById("gateLoginBtn");
const gateRegisterBtn = document.getElementById("gateRegisterBtn");
const operationsLogoutButtons = document.querySelectorAll(".operations-logout");
const currentUserLabel = document.getElementById("currentUserLabel");
const authModal = document.getElementById("authModal");
const registerModal = document.getElementById("registerModal");
const modalBackdrop = document.getElementById("modalBackdrop");
const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");
const loginUsernameInput = document.getElementById("loginUsername");
const loginPasswordInput = document.getElementById("loginPassword");
const registerUsernameInput = document.getElementById("registerUsername");
const registerPasswordInput = document.getElementById("registerPassword");
const registerRoleSelect = document.getElementById("registerRole");
const closeAuthModalBtn = document.getElementById("closeAuthModal");
const closeRegisterModalBtn = document.getElementById("closeRegisterModal");
const adminRoleLabel = document.getElementById("adminRoleLabel");
const staffRoleLabel = document.getElementById("staffRoleLabel");
const yearEl = document.getElementById("year");

// set footer year
if(yearEl) yearEl.textContent = new Date().getFullYear();
if(!localStorage.getItem("pt_users_v1")) saveUsers();

ensureOrderShape();
updateAuthUI();
updatePaymentUI(getSelectedPaymentMethod() || "cod");

// ---------- Helpers & Auth ----------
function ensureOrderShape(){
  let changed = false;
  orders = orders.map(order => {
    const next = { ...order };
    if(!ORDER_STATUSES.includes(next.status)){
      next.status = "pending";
      changed = true;
    }
    if(!next.paymentMethod){
      next.paymentMethod = "cod";
      changed = true;
    }
    if(!next.paymentLabel){
      next.paymentLabel = PAYMENT_METHODS[next.paymentMethod]?.label || "Payment";
      changed = true;
    }
    if(typeof next.paymentReference !== "string"){
      next.paymentReference = next.paymentReference ? String(next.paymentReference) : "";
      changed = true;
    }
    if(!next.createdBy){
      next.createdBy = next.name;
      changed = true;
    }
    if(!Array.isArray(next.items)){
      next.items = [];
      changed = true;
    }
    if(typeof next.phone !== "string"){
      next.phone = next.phone ? String(next.phone) : "";
      changed = true;
    }
    return next;
  });
  if(changed) saveOrders();
}

function saveCurrentUser(){
  if(currentUser){
    localStorage.setItem("pt_user_v1", JSON.stringify(currentUser));
  } else {
    localStorage.removeItem("pt_user_v1");
  }
}

function updateAuthUI(){
  const roleText = currentUser ? `${currentUser.username} (${currentUser.role})` : "Guest mode";
  if(currentUserLabel) currentUserLabel.textContent = roleText;
  const isCustomer = currentUser?.role === "customer";
  const isOperations = currentUser && currentUser.role !== "customer";
  if(loginBtn) loginBtn.hidden = Boolean(currentUser);
  if(logoutBtn) logoutBtn.hidden = !isCustomer;
  if(gateLoginBtn) gateLoginBtn.hidden = Boolean(currentUser);
  if(gateRegisterBtn) gateRegisterBtn.hidden = Boolean(currentUser);
  operationsLogoutButtons?.forEach(btn => btn.hidden = !isOperations);
  if(adminRoleLabel) adminRoleLabel.textContent = currentUser && currentUser.role === "admin" ? `${currentUser.username} (Admin)` : "Admin";
  if(staffRoleLabel) staffRoleLabel.textContent = currentUser && currentUser.role === "staff" ? `${currentUser.username} (Staff)` : "Staff";
  updateRoleViews();
  renderOperations();
}

function updateRoleViews(){
  const isLoggedIn = Boolean(currentUser);
  const showCustomer = currentUser?.role === "customer";
  const showAdmin = currentUser?.role === "admin";
  const showStaff = currentUser?.role === "staff";

  authGate?.classList.toggle("hidden", isLoggedIn);
  customerView?.classList.toggle("hidden", !showCustomer);
  adminView?.classList.toggle("hidden", !showAdmin);
  staffView?.classList.toggle("hidden", !showStaff);
}

function toggleAuthModal(show){
  if(!authModal || !modalBackdrop) return;
  if(show){
    authModal.classList.remove("hidden");
    registerModal?.classList.add("hidden");
    modalBackdrop.classList.remove("hidden");
    setTimeout(()=> loginUsernameInput?.focus(), 50);
  } else {
    authModal.classList.add("hidden");
    if(registerModal?.classList.contains("hidden")) modalBackdrop.classList.add("hidden");
  }
}

function toggleRegisterModal(show){
  if(!registerModal || !modalBackdrop) return;
  if(show){
    registerModal.classList.remove("hidden");
    authModal?.classList.add("hidden");
    modalBackdrop.classList.remove("hidden");
    setTimeout(()=> registerUsernameInput?.focus(), 50);
  } else {
    registerModal.classList.add("hidden");
    if(authModal?.classList.contains("hidden")) modalBackdrop.classList.add("hidden");
  }
}

async function handleLoginSubmit(event){
  event.preventDefault();
  const username = (loginUsernameInput?.value || "").trim();
  const password = (loginPasswordInput?.value || "").trim();
  if(!username || !password){
    alert("Please enter username and password.");
    return;
  }
  try {
    const authenticated = await verifyCredentials(username, password);
    if(!authenticated){
      alert("Invalid credentials. Try admin/admin123, staff/staff123, or customer/customer123.");
      return;
    }
    currentUser = authenticated;
    saveCurrentUser();
    updateAuthUI();
    toggleAuthModal(false);
    loginForm?.reset();
  } catch (err){
    console.error("Login hashing error", err);
    alert("Secure login needs a modern browser that supports the Web Crypto API.");
  }
}

async function handleRegisterSubmit(event){
  event.preventDefault();
  const username = (registerUsernameInput?.value || "").trim();
  const password = (registerPasswordInput?.value || "").trim();
  const role = registerRoleSelect?.value || "customer";

  if(username.length < 3){
    alert("Username must be at least 3 characters.");
    return;
  }
  if(password.length < 6){
    alert("Password must be at least 6 characters.");
    return;
  }
  const exists = userAccounts.some(u => u.username.toLowerCase() === username.toLowerCase());
  if(exists){
    alert("Username already exists. Please choose another.");
    return;
  }
  try{
    const hash = await hashString(password);
    userAccounts.push({ username, passwordHash: hash, role });
    saveUsers();
    registerForm?.reset();
    toggleRegisterModal(false);
    toggleAuthModal(true);
  } catch(err){
    console.error("Registration hashing error", err);
    alert("Secure registration needs a modern browser that supports the Web Crypto API.");
  }
}

function handleLogout(){
  currentUser = null;
  saveCurrentUser();
  updateAuthUI();
}

function canManageOrders(){
  return Boolean(currentUser && (currentUser.role === "admin" || currentUser.role === "staff"));
}

function formatStatus(status){
  const labels = {
    pending: "Pending",
    paid: "Paid",
    packed: "Packed",
    "out-for-delivery": "Out for delivery",
    completed: "Completed",
    cancelled: "Cancelled"
  };
  return labels[status] || status;
}

function getSelectedPaymentMethod(){
  const checked = document.querySelector("input[name='paymentMethod']:checked");
  return checked?.value || null;
}

function updatePaymentUI(methodKey){
  const config = PAYMENT_METHODS[methodKey] || PAYMENT_METHODS.cod;
  if(paymentInstructions) paymentInstructions.textContent = config.instructions;
  if(paymentReferenceWrap){
    if(config.requiresReference){
      paymentReferenceWrap.classList.remove("hidden");
      if(paymentReferenceInput) paymentReferenceInput.placeholder = config.placeholder || "Payment reference";
    } else {
      paymentReferenceWrap.classList.add("hidden");
      if(paymentReferenceInput) paymentReferenceInput.value = "";
    }
  }
}

async function hashString(value){
  if(!(window.crypto?.subtle)){
    throw new Error("Secure hashing requires a modern browser.");
  }
  if(typeof TextEncoder === "undefined"){
    throw new Error("Secure hashing requires TextEncoder support.");
  }
  const encoder = new TextEncoder();
  const data = encoder.encode(value);
  const hashBuffer = await window.crypto.subtle.digest("SHA-256", data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, "0")).join("");
}

async function verifyCredentials(username, password){
  const user = userAccounts.find(u => u.username.toLowerCase() === username.toLowerCase());
  if(!user) return null;
  const inputHash = await hashString(password);
  if(inputHash !== user.passwordHash) return null;
  return { username: user.username, role: user.role };
}

function updateOrderStatus(orderId, newStatus){
  if(!ORDER_STATUSES.includes(newStatus)) return;
  if(!canManageOrders()){
    alert("Only admin or staff can change order statuses.");
    return;
  }
  const order = orders.find(o => o.id === orderId);
  if(!order) return;
  order.status = newStatus;
  saveOrders();
  renderOrderHistory();
  renderOperations();
}

// ---------- Render products ----------
function renderProducts(list = PRODUCTS) {
  productGrid.innerHTML = "";
  if(!list.length){
    productGrid.innerHTML = `<div class="muted">No products found.</div>`;
    return;
  }
  list.forEach(p => {
    const card = document.createElement("article");
    card.className = "card";
    const safeDesc = escapeHtml(p.desc || "Top-rated gadget for your setup.");
    card.innerHTML = `
      <img src="${p.img}" alt="${escapeHtml(p.name)}" loading="lazy">
      <h4>${escapeHtml(p.name)}</h4>
      <div class="desc">${safeDesc}</div>
      <div class="meta">
        <div class="price">₱${p.price.toLocaleString()}</div>
        <button class="add-btn" data-id="${p.id}">Add</button>
      </div>
    `;
    productGrid.appendChild(card);
  });
}

// ---------- Utility: escape HTML ----------
function escapeHtml(s){ return String(s).replace(/[&<>"']/g, c=>({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c])); }

// ---------- Cart operations ----------
function saveCart(){ localStorage.setItem("pt_cart_v1", JSON.stringify(cart)); }
function saveOrders(){ localStorage.setItem("pt_orders_v1", JSON.stringify(orders)); }
function saveUsers(){ localStorage.setItem("pt_users_v1", JSON.stringify(userAccounts)); }

function addToCart(id){
  const p = PRODUCTS.find(x => x.id === id);
  if(!p) return;
  const existing = cart.find(i => i.id === id);
  if(existing) existing.qty++;
  else cart.push({...p, qty:1});
  saveCart(); renderCart();
}

function updateQty(id, delta){
  const item = cart.find(i=>i.id===id);
  if(!item) return;
  item.qty += delta;
  if(item.qty <= 0){
    cart = cart.filter(i=>i.id !== id);
  }
  saveCart(); renderCart();
}

function removeFromCart(id){
  cart = cart.filter(i=>i.id !== id);
  saveCart(); renderCart();
}

function clearCart(){
  if(!confirm("Clear all items from your cart?")) return;
  cart = []; saveCart(); renderCart();
}

// ---------- Render cart ----------
function renderCart(){
  // cart items list
  cartItemsEl.innerHTML = "";
  if(cart.length === 0){
    cartItemsEl.innerHTML = `<div class="muted">Your cart is empty.</div>`;
  } else {
    cart.forEach(item => {
      const el = document.createElement("div");
      el.className = "cart-item";
      el.innerHTML = `
        <div>
          <strong>${escapeHtml(item.name)}</strong><div class="muted">₱${(item.price).toLocaleString()}</div>
        </div>
        <div style="display:flex;align-items:center;gap:8px;">
          <div class="qty-controls">
            <button aria-label="Decrease" class="qty-decrease" data-id="${item.id}">−</button>
            <span>${item.qty}</span>
            <button aria-label="Increase" class="qty-increase" data-id="${item.id}">+</button>
          </div>
          <div style="text-align:right">
            <div>₱${(item.price * item.qty).toLocaleString()}</div>
            <button class="remove-btn" data-id="${item.id}">Remove</button>
          </div>
        </div>
      `;
      cartItemsEl.appendChild(el);
    });
  }

  // cart meta
  const total = cart.reduce((s,i)=> s + i.price * i.qty, 0);
  cartTotalEl.textContent = total.toLocaleString();
  cartCountEl.textContent = cart.reduce((s,i)=> s + i.qty, 0);

  // order history refresh
  renderOrderHistory();
  renderOperations();
}

// ---------- Order placement ----------
function placeOrder(){
  const name = (customerNameInput?.value || "").trim();
  const phone = (customerPhoneInput?.value || "").trim();
  const address = (customerAddressInput?.value || "").trim();
  const paymentMethod = getSelectedPaymentMethod();
  const paymentConfig = PAYMENT_METHODS[paymentMethod] || PAYMENT_METHODS.cod;
  const paymentRef = (paymentReferenceInput?.value || "").trim();

  if(!name) { alert("Please enter your full name."); customerNameInput.focus(); return; }
  if(!phone) { alert("Please enter a contact number."); customerPhoneInput.focus(); return; }
  if(!address) { alert("Please enter delivery address."); customerAddressInput.focus(); return; }
  if(cart.length === 0){ alert("Your cart is empty."); return; }
  if(!currentUser){
    alert("You need to be logged in before placing an order.");
    toggleAuthModal(true);
    return;
  }
  if(!paymentMethod){
    alert("Please select a payment method.");
    return;
  }
  if(paymentConfig.requiresReference && !paymentRef){
    alert(`Enter the reference details for ${paymentConfig.label}.`);
    paymentReferenceInput?.focus();
    return;
  }

  // timestamp
  const now = new Date();
  const timestamp = now.toLocaleString(undefined, { dateStyle:'medium', timeStyle:'short' });
  const total = cart.reduce((s,i)=> s + i.price * i.qty, 0);

  const order = {
    id: 'ORD-'+Date.now(),
    name,
    address,
    phone,
    items: cart.map(i=>({ id:i.id, name:i.name, qty:i.qty, price:i.price })),
    total,
    time: timestamp,
    paymentMethod,
    paymentLabel: paymentConfig.label,
    paymentReference: paymentConfig.requiresReference ? paymentRef : "",
    status: "pending",
    createdBy: currentUser.username,
    createdByRole: currentUser.role
  };

  orders.push(order);
  saveOrders();

  // reset cart & form
  cart = []; saveCart();
  if(customerNameInput) customerNameInput.value = "";
  if(customerAddressInput) customerAddressInput.value = "";
  if(customerPhoneInput) customerPhoneInput.value = "";
  if(paymentReferenceInput) paymentReferenceInput.value = "";
  renderCart();
  renderOperations();
}

// ---------- Render order history (inside cart) ----------
function renderOrderHistory(){
  orderHistoryEl.innerHTML = "";
  if(orders.length === 0){
    orderHistoryEl.innerHTML = `<div class="muted">No orders yet.</div>`;
    return;
  }

  // most recent first
  orders.slice().reverse().forEach(o => {
    const card = document.createElement("div");
    card.className = "history-card";
    const itemsText = (o.items || []).map(it => `${escapeHtml(it.name)} x${it.qty}`).join(", ");
    const paymentLabel = escapeHtml(o.paymentLabel || PAYMENT_METHODS[o.paymentMethod]?.label || "Payment");
    const paymentRefText = o.paymentReference ? ` • Ref: ${escapeHtml(o.paymentReference)}` : "";
    card.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center">
        <div style="font-weight:700">${escapeHtml(o.name)}</div>
        <div class="muted">${escapeHtml(o.time)}</div>
      </div>
      <div class="history-meta">
        <div class="muted">${escapeHtml(o.address)}</div>
        <div><strong>₱${o.total.toLocaleString()}</strong></div>
      </div>
      <div class="history-meta">
        <div class="muted">📞 ${escapeHtml(o.phone || "N/A")}</div>
        <span class="muted">${paymentLabel}${paymentRefText}</span>
      </div>
      <div style="margin-top:6px"><span class="badge ${o.status}">${formatStatus(o.status)}</span></div>
      <div style="margin-top:8px;font-size:.95rem">${itemsText}</div>
    `;
    orderHistoryEl.appendChild(card);
  });
}

// ---------- Admin / Staff dashboards ----------
function renderAdminConsole(){
  if(!adminView) return;
  if(!(currentUser && currentUser.role === "admin")){
    if(adminSummaryList) adminSummaryList.innerHTML = "";
    if(adminOrdersList) adminOrdersList.innerHTML = "";
    return;
  }

  const totalSales = orders.reduce((sum,o)=> sum + o.total, 0);
  if(adminSummaryList){
    const parts = [
      `<li><span>Total orders</span><strong>${orders.length}</strong></li>`,
      `<li><span>Total sales</span><strong>₱${totalSales.toLocaleString()}</strong></li>`
    ];
    ORDER_STATUSES.forEach(status => {
      const count = orders.filter(o => o.status === status).length;
      parts.push(`<li><span>${formatStatus(status)}</span><strong>${count}</strong></li>`);
    });
    adminSummaryList.innerHTML = parts.join("");
  }

  if(adminOrdersList){
    if(orders.length === 0){
      adminOrdersList.innerHTML = `<div class="muted">No orders yet.</div>`;
      return;
    }
    const cards = orders.slice().reverse().map(o => renderOrderCard(o)).join("");
    adminOrdersList.innerHTML = cards;
  }
}

function renderStaffConsole(){
  if(!staffView) return;
  if(!(currentUser && currentUser.role === "staff")){
    if(staffOrdersList) staffOrdersList.innerHTML = "";
    return;
  }

  if(staffOrdersList){
    if(orders.length === 0){
      staffOrdersList.innerHTML = `<div class="muted">No orders yet.</div>`;
      return;
    }
    // For demo, staff sees same order list but scoped UI.
    const cards = orders.slice().reverse().map(o => renderOrderCard(o, true)).join("");
    staffOrdersList.innerHTML = cards;
  }
}

function renderOrderCard(order, compact = false){
  const paymentLabel = escapeHtml(order.paymentLabel || PAYMENT_METHODS[order.paymentMethod]?.label || "Payment");
  const paymentRefText = order.paymentReference ? ` • Ref: ${escapeHtml(order.paymentReference)}` : "";
  const itemsText = (order.items || []).map(it => `${escapeHtml(it.name)} x${it.qty}`).join(", ");
  const options = ORDER_STATUSES.map(status => `<option value="${status}" ${order.status === status ? "selected" : ""}>${formatStatus(status)}</option>`).join("");
  return `
    <div class="manage-order">
      <div class="order-head">
        <strong>${escapeHtml(order.id)}</strong>
        <span>${escapeHtml(order.time)}</span>
      </div>
      <div class="order-body">
        <div>
          <div><strong>${escapeHtml(order.name)}</strong> • ${escapeHtml(order.address)}</div>
          <div class="muted">📞 ${escapeHtml(order.phone || "N/A")} • By ${escapeHtml(order.createdBy || "unknown")} • ${paymentLabel}${paymentRefText}</div>
        </div>
        <div>
          <label>Status
            <select class="status-select" data-id="${escapeHtml(order.id)}">
              ${options}
            </select>
          </label>
        </div>
      </div>
      <div class="muted">Items: ${itemsText}</div>
      <div><strong>₱${order.total.toLocaleString()}</strong> • <span class="badge ${order.status}">${formatStatus(order.status)}</span></div>
    </div>
  `;
}

function renderOperations(){
  renderAdminConsole();
  renderStaffConsole();
}

// ---------- Search & Sort ----------
function applySearchAndSort(){
  const q = (searchInput?.value || "").trim().toLowerCase();
  let result = PRODUCTS.filter(p => {
    const desc = (p.desc || "").toLowerCase();
    return p.name.toLowerCase().includes(q) || desc.includes(q);
  });
  const sort = sortSelect?.value;
  if(sort === 'price-asc') result.sort((a,b)=>a.price - b.price);
  if(sort === 'price-desc') result.sort((a,b)=>b.price - a.price);
  renderProducts(result);
}

// ---------- Event Delegation ----------
document.addEventListener('click', (e) => {
  // add to cart
  if(e.target.matches('.add-btn')) {
    const id = Number(e.target.dataset.id);
    addToCart(id);
    return;
  }

  // qty increase
  if(e.target.matches('.qty-increase')) {
    const id = Number(e.target.dataset.id);
    updateQty(id, 1);
    return;
  }

  // qty decrease
  if(e.target.matches('.qty-decrease')) {
    const id = Number(e.target.dataset.id);
    updateQty(id, -1);
    return;
  }

  // remove
  if(e.target.matches('.remove-btn')) {
    const id = Number(e.target.dataset.id);
    removeFromCart(id);
    return;
  }
});

// UI buttons
cartToggle?.addEventListener('click', () => {
  cartPanel?.classList.toggle('open');
  // scroll to top of cart when opened
  if(cartPanel?.classList.contains('open')) cartPanel.scrollTop = 0;
});
closeCartBtn?.addEventListener('click', ()=> cartPanel?.classList.remove('open'));
clearCartBtn?.addEventListener('click', clearCart);
checkoutBtn?.addEventListener('click', placeOrder);
loginBtn?.addEventListener('click', () => toggleAuthModal(true));
logoutBtn?.addEventListener('click', handleLogout);
gateLoginBtn?.addEventListener('click', () => toggleAuthModal(true));
gateRegisterBtn?.addEventListener('click', () => toggleRegisterModal(true));
operationsLogoutButtons?.forEach(btn => btn.addEventListener('click', handleLogout));
modalBackdrop?.addEventListener('click', () => {
  toggleAuthModal(false);
  toggleRegisterModal(false);
});
closeAuthModalBtn?.addEventListener('click', () => toggleAuthModal(false));
closeRegisterModalBtn?.addEventListener('click', () => toggleRegisterModal(false));
loginForm?.addEventListener('submit', handleLoginSubmit);
registerForm?.addEventListener('submit', handleRegisterSubmit);
paymentRadios?.forEach(radio => radio.addEventListener('change', () => updatePaymentUI(radio.value)));
document.addEventListener('keydown', (e) => {
  if(e.key === 'Escape'){
    toggleAuthModal(false);
    toggleRegisterModal(false);
  }
});
document.addEventListener('change', (e) => {
  if(e.target.matches('.status-select')){
    updateOrderStatus(e.target.dataset.id, e.target.value);
  }
});

// search & sort events
searchInput?.addEventListener('input', applySearchAndSort);
sortSelect?.addEventListener('change', applySearchAndSort);

// initial render
renderProducts(PRODUCTS);
renderCart();
renderOrderHistory();