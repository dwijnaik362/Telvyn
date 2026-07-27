/* ==========================================================================
   TELVYN — APPLICATION LOGIC & STATE MANAGEMENT
   ========================================================================== */

// --- PRODUCT CATALOG DATABASE ---
const DEFAULT_PRODUCTS = [
  {
    id: "kb-001",
    name: "Stealth Mechanical Keyboard",
    category: "keyboards",
    price: 349.00,
    rating: 4.9,
    desc: "A decibel-neutral 65% mechanical keyboard designed to keep your workspace silent and focused.",
    details: "Crafted for deep focus, the Stealth Keyboard is engineered with layered acoustic dampening, custom silent linear switches, and a hand-calibrated sound profile under 15 decibels. It features a heavy case that stays anchored on your desk, and keycaps that feel soft under the fingers with zero rattle. Truly a masterpiece of silent execution.",
    image: "assets/keyboard.png",
    specs: {
      "Case Material": "CNC-Milled Space Grade Aluminum",
      "Switch Type": "Bespoke Silent Linear Black",
      "Acoustics Profile": "Decibel Neutral (< 15 dB)",
      "Keys & Layout": "65% Compact Layout (67 Keys)",
      "Stabilizers": "Hand-lubricated Screw-In stabilizers",
      "Connectivity": "Detachable Braided USB-C to USB-A"
    },
    reviews: [
      { name: "Julian V.", rating: 5, comment: "Absolutely silent. My workspace feels like a library now. The key feel is extremely luxurious.", date: "July 12, 2026" },
      { name: "Clara S.", rating: 5, comment: "I write for 8 hours a day, and this has saved my focus. Best keyboard I have ever laid fingers on.", date: "June 28, 2026" },
      { name: "Marcus H.", rating: 4, comment: "Exceptional build quality. Quite heavy but that is what makes it feel so premium. Worth every dollar.", date: "May 15, 2026" }
    ]
  },
  {
    id: "blade-002",
    name: "Whisper Chef Knife",
    category: "cutlery",
    price: 279.00,
    rating: 4.8,
    desc: "Hand-forged 67-layer Damascus steel blade fitted with a stabilized bog oak handle.",
    details: "Forged in absolute concentration, this chef knife combines a super-hard VG-10 steel core with 66 layers of folded Damascus steel. The stabilized bog oak handle is capped with copper fittings. It slices through food with silent fluid grace, maintaining its razor edge through months of culinary creation.",
    image: "assets/knife.png",
    specs: {
      "Blade Material": "67-Layer Folded Damascus Steel",
      "Core Steel": "Ultra-hard VG-10 Core",
      "Handle Accent": "Stabilized ancient bog oak & copper collar",
      "Blade Length": "8 Inches (Standard Chef)",
      "Hardness Rating": "60-62 HRC (Rockwell)",
      "Balance point": "Centered on bolster for pinch grip"
    },
    reviews: [
      { name: "Chef Thomas", rating: 5, comment: "Balance is impeccable. It glides through raw root vegetables like butter. A work of art.", date: "July 20, 2026" },
      { name: "Helena B.", rating: 4, comment: "The Damascus pattern is gorgeous, almost looks liquid. Edge retention is superb.", date: "July 02, 2026" }
    ]
  },
  {
    id: "phones-003",
    name: "Void Planar Headphones",
    category: "audio",
    price: 699.00,
    rating: 4.9,
    desc: "High-fidelity open-back headphones utilizing ultra-thin planar magnetic drivers for pure silent-background audio.",
    details: "The Void headphones provide a black-background soundstage where the music rises out of absolute silence. Utilizing a 96mm planar magnetic transducer, they deliver extremely fast transient response, tight sub-bass, and crystal-clear high frequencies without fatigue. Fitted with breathable memory foam and sheepskin cushions for long sessions.",
    image: "assets/headphones.png",
    specs: {
      "Driver Type": "96mm Ultra-Thin Planar Magnetic",
      "Acoustic Style": "Open-Back Reference Design",
      "Frequency Response": "6Hz - 50,000Hz",
      "Impedance": "32 Ohms",
      "Earpad Material": "Perforated Sheepskin & Memory Foam",
      "Chassis Metal": "Brushed aircraft-grade steel band"
    },
    reviews: [
      { name: "Ethan L.", rating: 5, comment: "The soundstage is massive. You can hear every instrument positioning in space. Zero background noise.", date: "July 18, 2026" },
      { name: "Aria M.", rating: 5, comment: "Comfort is outstanding. Even with the planar magnets, they feel lightweight on the head. Masterful tuning.", date: "June 11, 2026" }
    ]
  },
  {
    id: "time-004",
    name: "Silent Chrono Timepiece",
    category: "timepieces",
    price: 1250.00,
    rating: 4.7,
    desc: "A brushed dark titanium mechanical chronograph with a custom silent sweep second hand.",
    details: "A tribute to silence, this automatic mechanical watch replaces the traditional audible tick with a high-frequency silent sweep second hand. Encased in bead-blasted dark titanium, it features a sapphire exhibition back showing the intricate micro-rotor. Limited registry item.",
    image: "assets/watch.png",
    specs: {
      "Movement": "Caliber TS-1 Silent Automatic Sweep",
      "Case Metal": "Sandblasted Dark Grade 5 Titanium",
      "Lens Crystal": "Sapphire Crystal with Dual Anti-Reflective coating",
      "Power Reserve": "42 Hours fully wound",
      "Water Resistance": "5 ATM (50 Meters / 165 Feet)",
      "Band Material": "Fluorocarbon vulcanized silent rubber"
    },
    reviews: [
      { name: "Adrian P.", rating: 5, comment: "An engineer's dream. Watch is totally silent, and the swept hand is smooth as silk. Very stealthy.", date: "July 15, 2026" },
      { name: "Viktor K.", rating: 4, comment: "Titanium feels so light. Very comfortable. The glass back showing the mechanical movements is beautiful.", date: "May 29, 2026" }
    ]
  },
  {
    id: "bag-005",
    name: "Onyx Leather Keeper Bag",
    category: "leather",
    price: 450.00,
    rating: 4.8,
    desc: "A hand-stitched full-grain black leather travel bag with dark forged steel hardware.",
    details: "The Onyx Keeper is crafted from select oil-tanned full-grain leather that will develop a rich personalized patina over decades. Every seam is double-hand-stitched with waxed linen thread. Solid forged steel hardware is coated in a matte black rust-resistant finish. Perfect for quiet weekend escapes.",
    image: "assets/bag.png",
    specs: {
      "Leather Type": "Full-Grain Italian Calfskin Leather",
      "Hardware": "Bespoke Forged Carbon Steel, Matte Black",
      "Stitching": "Hand-waxed heavy linen threads",
      "Volume Space": "40 Liters (Cabin Carry-On Approved)",
      "Pockets": "1 main compartment, 2 internal slots, 1 zippered pocket",
      "Weight": "1.8 kg empty"
    },
    reviews: [
      { name: "Sophia R.", rating: 5, comment: "Stitching is flawless. You can smell the premium quality. Big enough for a 4-day trip.", date: "July 22, 2026" },
      { name: "Lucas D.", rating: 4, comment: "Extremely heavy duty. The hardware is solid. I expect this to last the rest of my life.", date: "June 05, 2026" }
    ]
  },
  {
    id: "mouse-006",
    name: "Stealth Silent Mouse",
    category: "gear",
    price: 189.00,
    rating: 4.8,
    desc: "A silent mechanical mouse with magnesium alloy frame and carbon fiber grips.",
    details: "Featuring zero-acoustic mechanical switch actuators, the Stealth Silent Mouse gives you click tactile response without the distracting high-frequency noise. The lightweight magnesium alloy chassis keeps your movements fast and ergonomic, supported by high-grade PTFE gliding feet.",
    image: "assets/mouse.png",
    specs: {
      "Case Structure": "CNC Magnesium Alloy Frame",
      "Switches": "Zero-Acoustic Muted Microswitches",
      "Sensor DPI": "800 - 16,000 Adjustable Optical Sensor",
      "Battery Lifetime": "USB-C Rechargeable (Up to 80 Hours)",
      "Grip Material": "Hand-laid Carbon Fiber Side Panels"
    },
    reviews: [
      { name: "Valerie P.", rating: 5, comment: "Completely clickless but feels crisp! Incredible design.", date: "July 19, 2026" },
      { name: "Damian O.", rating: 4, comment: "Looks like a work of art on my desk. Ergonomics are solid.", date: "July 08, 2026" }
    ]
  },
  {
    id: "panel-007",
    name: "Acoustic Sanctuary Panel",
    category: "acoustics",
    price: 120.00,
    rating: 4.9,
    desc: "Basalt wool acoustic sound absorbing wall panels wrapped in raw organic linen.",
    details: "Designed to absorb noise reflections and create a quiet soundstage in any room. The Sanctuary Panel uses non-toxic volcanic basalt wool encased in a solid wood frame and wrapped in tight, rough-hewn organic Belgian linen. Installs easily with custom alignment hooks.",
    image: "assets/panel.png",
    specs: {
      "Core material": "High-density Volcanic Basalt Wool",
      "Cover fabric": "Raw Belgian Organic Linen",
      "Frame structure": "Hidden Solid Birch Support Frame",
      "Dimensions": "24 x 36 x 2 Inches",
      "Absorption rating": "NRC 0.95 (Noise Reduction Coefficient)",
      "Mounts included": "Z-Clip flush wall hooks"
    },
    reviews: [
      { name: "SoundGuy9", rating: 5, comment: "Killed the echo in my recording corner instantly. The linen looks extremely clean.", date: "July 21, 2026" },
      { name: "Sarah W.", rating: 5, comment: "Much more beautiful than ugly foam. Adds a nice neutral design to my walls.", date: "June 30, 2026" }
    ]
  },
  {
    id: "pencil-008",
    name: "Titanium Artisan Pencil",
    category: "writing",
    price: 145.00,
    rating: 4.6,
    desc: "A heavy machined titanium mechanical writing pencil with a silent click clutch.",
    details: "Precision-turned from a single block of Grade 5 titanium, this artisan writing instrument is balanced for long sketches or journal notes. It utilizes a custom internal brass clutch that advances lead silently and securely. Finished with a sandblasted non-slip micro-texture grip.",
    image: "assets/pencil.png",
    specs: {
      "Body Material": "Grade 5 Aerospace Machined Titanium",
      "Internal Clutch": "Bespoke Silent Lead Advancement mechanism",
      "Lead Size Support": "0.5mm or 0.7mm compatible",
      "Finish grip": "Matte sandblasted micro-texture",
      "Total Weight": "32g (balanced middle weight)"
    },
    reviews: [
      { name: "David E.", rating: 4, comment: "Solid heft, very comfortable. The lead click is practically inaudible.", date: "July 14, 2026" },
      { name: "Mila T.", rating: 5, comment: "I sketch constantly. The balance point is perfect. A lifetime companion.", date: "June 25, 2026" }
    ]
  }
];

// --- CUSTOM FORGE SYSTEM DATA ---
const FORGE_PRODUCTS = {
  keyboard: {
    name: "Bespoke Custom Keyboard",
    image: "assets/keyboard.png",
    basePrice: 349.00,
    options1Title: "2. Case Material",
    options1: [
      { id: "alu", name: "CNC Space Aluminum", price: 0, desc: "Lightweight stealth gray", color: "#2d3033" },
      { id: "brass", name: "Brushed Brass Plate", price: 75.00, desc: "Acoustic golden weight", color: "#b89742" },
      { id: "obsidian", name: "Sandstone Obsidian", price: 150.00, desc: "Dense black matte feel", color: "#161719" }
    ],
    options2Title: "3. Switches Profile",
    options2: [
      { id: "linear", name: "Silent Linear Black", price: 0, desc: "Smooth linear travel" },
      { id: "tactile", name: "Silent Tactile Grey", price: 10.00, desc: "Subtle tactile bump" },
      { id: "silent-space", name: "Void Ultra Silent", price: 25.00, desc: "Double-buffered dampening" }
    ]
  },
  knife: {
    name: "Bespoke Damascus Knife",
    image: "assets/knife.png",
    basePrice: 279.00,
    options1Title: "2. Blade steel & Pattern",
    options1: [
      { id: "hc-dam", name: "High-Carbon Wave", price: 0, desc: "Classic organic waves", color: "#70747a" },
      { id: "rd-dam", name: "Raindrop Damascus", price: 60.00, desc: "Circular hammered spots", color: "#5a5d63" },
      { id: "ti-matte", name: "Matte Titanium Alloy", price: 110.00, desc: "Corrosion-free tactical", color: "#3d4044" }
    ],
    options2Title: "3. Handle Material",
    options2: [
      { id: "bog-oak", name: "Stabilized Bog Oak", price: 0, desc: "5000-year-old dark wood", color: "#3d2314" },
      { id: "ironwood", name: "Desert Ironwood", price: 25.00, desc: "Grained amber wood", color: "#6e3f20" },
      { id: "emerald", name: "Emerald Resin & Copper", price: 45.00, desc: "Cosmic green & copper dust", color: "#0c3b2e" }
    ]
  }
};

// --- APPLICATION STATE ---
const API_BASE_URL = "http://127.0.0.1:8000/api";
let isBackendConnected = false;
let apiOrderReceipt = null;

let products = [...DEFAULT_PRODUCTS];
let cart = [];
let currentFilter = "all";
let currentSort = "featured";
let searchQuery = "";

async function checkBackendConnection() {
  try {
    const res = await fetch(`${API_BASE_URL}/products`);
    if (res.ok) {
      isBackendConnected = true;
      return true;
    }
  } catch (err) {
    // Graceful silence trace
  }
  isBackendConnected = false;
  return false;
}

// Configurator State
let forgeState = {
  product: "keyboard",
  option1: "alu", // Selected option1 ID
  option2: "linear", // Selected option2 ID
  engraving: ""
};

// --- INITIALIZATION ---
document.addEventListener("DOMContentLoaded", async () => {
  // Render Configurator Options
  renderForgeOptions();
  updateForgePreview();

  // Setup Event Listeners
  setupEventListeners();
  
  // Load products (handles render internally)
  await loadSavedData();
  
  // Synchronize UI
  updateCartBadge();
  checkHeaderScroll();
  
  // Interactive CSS/JS Effects
  setupScrollReveal();
  setupCursorGlow();
});

// --- LOCAL STORAGE MANAGER ---
async function loadSavedData() {
  const connected = await checkBackendConnection();
  if (connected) {
    try {
      const res = await fetch(`${API_BASE_URL}/products`);
      if (res.ok) {
        products = await res.json();
      }
    } catch (err) {
      console.warn("Could not fetch products from FastAPI server. Reverting to local store.");
    }
  } else {
    const savedProducts = localStorage.getItem("telvyn_products");
    if (savedProducts) {
      products = JSON.parse(savedProducts);
    }
  }
  
  // Render after loading products
  renderProducts();

  const savedCart = localStorage.getItem("telvyn_cart");
  if (savedCart) {
    cart = JSON.parse(savedCart);
  }
  renderCart();
}

function saveData() {
  localStorage.setItem("telvyn_products", JSON.stringify(products));
  localStorage.setItem("telvyn_cart", JSON.stringify(cart));
}

// --- PRODUCT GRID RENDERING ---
function renderProducts() {
  const grid = document.getElementById("product-grid");
  if (!grid) return;
  
  // Apply filtering
  let filtered = products.filter(p => {
    const matchesCategory = currentFilter === "all" || p.category === currentFilter;
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.desc.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });
  
  // Apply sorting
  if (currentSort === "price-low") {
    filtered.sort((a, b) => a.price - b.price);
  } else if (currentSort === "price-high") {
    filtered.sort((a, b) => b.price - a.price);
  } else if (currentSort === "rating") {
    filtered.sort((a, b) => b.rating - a.rating);
  }
  
  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="cart-empty-state" style="grid-column: 1 / -1; padding: 60px 0;">
        <i class="fa-solid fa-ban"></i>
        <p>No quiet relics matching search/filters found.</p>
      </div>
    `;
    return;
  }
  
  grid.innerHTML = filtered.map(product => {
    // Calculate average rating
    const avgRating = calculateAverageRating(product);
    
    return `
      <article class="product-card" data-id="${product.id}">
        <div class="card-img-box">
          <img src="${product.image}" alt="${product.name}" loading="lazy">
          <span class="card-tag">${product.category}</span>
        </div>
        <div class="card-info">
          <div class="card-title-row">
            <h3 class="card-title">${product.name}</h3>
            <span class="card-price">$${product.price.toFixed(2)}</span>
          </div>
          <p class="card-desc">${product.desc}</p>
          <div class="card-footer">
            <span class="card-rating">
              <i class="fa-solid fa-star"></i> <span>${avgRating.toFixed(1)}</span>
            </span>
            <button class="card-action-btn view-details-trigger">
              Inspect Artifact <i class="fa-solid fa-arrow-right"></i>
            </button>
          </div>
        </div>
      </article>
    `;
  }).join("");
  
  // Add listeners to new card buttons
  document.querySelectorAll(".view-details-trigger").forEach(btn => {
    btn.addEventListener("click", (e) => {
      const card = e.target.closest(".product-card");
      if (card) {
        const id = card.getAttribute("data-id");
        openProductModal(id);
      }
    });
  });
}

function calculateAverageRating(product) {
  if (!product.reviews || product.reviews.length === 0) return product.rating || 5.0;
  const sum = product.reviews.reduce((acc, curr) => acc + curr.rating, 0);
  return sum / product.reviews.length;
}

// --- CUSTOM FORGE CONTROLLER ---
function renderForgeOptions() {
  const prodData = FORGE_PRODUCTS[forgeState.product];
  
  // Update section titles
  document.getElementById("options-group-1-title").innerText = prodData.options1Title;
  document.getElementById("options-group-2-title").innerText = prodData.options2Title;
  
  // Populate Options 1 (Case / Blade)
  const container1 = document.getElementById("options-group-1-container");
  container1.innerHTML = prodData.options1.map(opt => `
    <div class="option-card ${forgeState.option1 === opt.id ? 'active' : ''}" data-type="option1" data-id="${opt.id}">
      <div class="option-card-title">${opt.name}</div>
      <div class="option-card-desc">${opt.price > 0 ? `+$${opt.price.toFixed(2)}` : 'Standard'}</div>
      <div class="option-card-desc" style="font-size: 9px; margin-top: 4px; color: var(--color-text-muted);">${opt.desc}</div>
    </div>
  `).join("");
  
  // Populate Options 2 (Switches / Handle)
  const container2 = document.getElementById("options-group-2-container");
  container2.innerHTML = prodData.options2.map(opt => `
    <div class="option-card ${forgeState.option2 === opt.id ? 'active' : ''}" data-type="option2" data-id="${opt.id}">
      <div class="option-card-title">${opt.name}</div>
      <div class="option-card-desc">${opt.price > 0 ? `+$${opt.price.toFixed(2)}` : 'Standard'}</div>
      <div class="option-card-desc" style="font-size: 9px; margin-top: 4px; color: var(--color-text-muted);">${opt.desc}</div>
    </div>
  `).join("");
  
  // Bind clicks
  document.querySelectorAll(".option-card[data-type]").forEach(card => {
    card.addEventListener("click", () => {
      const type = card.getAttribute("data-type");
      const id = card.getAttribute("data-id");
      
      if (type === "option1") {
        forgeState.option1 = id;
      } else {
        forgeState.option2 = id;
      }
      
      // Play sound synthesis matching product
      if (forgeState.product === "keyboard") {
        synth.playKeyClick();
      } else {
        synth.playAnvilChime();
      }
      
      renderForgeOptions();
      updateForgePreview();
    });
  });
}

function updateForgePreview() {
  const prod = FORGE_PRODUCTS[forgeState.product];
  
  // Get active option details
  const opt1 = prod.options1.find(o => o.id === forgeState.option1);
  const opt2 = prod.options2.find(o => o.id === forgeState.option2);
  
  if (!opt1 || !opt2) return;
  
  // Switch models displays
  const kbModel = document.getElementById("keyboard-vector");
  const knifeModel = document.getElementById("knife-vector");
  
  if (forgeState.product === "keyboard") {
    kbModel.style.display = "block";
    knifeModel.style.display = "none";
    
    // Update vector properties
    const kbCaseEl = document.getElementById("kb-case");
    const kbSpaceEl = document.getElementById("kb-space");
    const kbArrowDownEl = document.getElementById("kb-arrow-down");
    const kbEngraveEl = document.getElementById("kb-engraving");
    
    // Set case color
    if (kbCaseEl) kbCaseEl.setAttribute("fill", opt1.color || "#2d3033");
    
    // Set accent keys styling
    let accentColor = "#C5A880"; // Default gold accent
    if (opt1.id === "brass") accentColor = "#e6c387";
    if (opt1.id === "obsidian") accentColor = "#444";
    if (kbSpaceEl) kbSpaceEl.setAttribute("fill", accentColor);
    if (kbArrowDownEl) kbArrowDownEl.setAttribute("fill", accentColor);
    
    // Engraving
    if (kbEngraveEl) {
      kbEngraveEl.textContent = forgeState.engraving ? `ENGRAVED: ${forgeState.engraving.toUpperCase()}` : "";
    }
    
    // Update specifications printout
    document.getElementById("spec-base-name").innerText = "Bespoke Silent Keyboard";
    document.getElementById("spec-body-mat").innerText = opt1.name;
    document.getElementById("spec-accent-mat").innerText = opt2.name;
    
  } else if (forgeState.product === "knife") {
    kbModel.style.display = "none";
    knifeModel.style.display = "block";
    
    const kBladeEl = document.getElementById("k-blade");
    const kHandleEl = document.getElementById("k-handle");
    const kBolsterEl = document.getElementById("k-bolster");
    const kEngraveEl = document.getElementById("k-engraving");
    
    // Set blade tint
    if (kBladeEl) {
      if (opt1.id === "ti-matte") {
        kBladeEl.setAttribute("fill", "#4e5156");
        document.getElementById("k-blade-damascus").style.display = "none"; // Hide damascus wave
      } else if (opt1.id === "rd-dam") {
        kBladeEl.setAttribute("fill", "url(#blade-grad)");
        document.getElementById("k-blade-damascus").style.display = "block";
        document.getElementById("k-blade-damascus").setAttribute("opacity", "0.6");
      } else {
        kBladeEl.setAttribute("fill", "url(#blade-grad)");
        document.getElementById("k-blade-damascus").style.display = "block";
        document.getElementById("k-blade-damascus").setAttribute("opacity", "0.3");
      }
    }
    
    // Set handle wood color
    if (kHandleEl) {
      kHandleEl.setAttribute("fill", opt2.color || "#3d2314");
    }
    
    // Bolster accent
    if (kBolsterEl) {
      if (opt2.id === "emerald") {
        kBolsterEl.setAttribute("fill", "#ea8a47"); // Copper-ish
      } else {
        kBolsterEl.setAttribute("fill", "#d4af37"); // Gold brass
      }
    }
    
    // Engraving
    if (kEngraveEl) {
      kEngraveEl.textContent = forgeState.engraving ? forgeState.engraving.toUpperCase() : "";
    }
    
    // Update specifications printout
    document.getElementById("spec-base-name").innerText = "Bespoke Chef Knife";
    document.getElementById("spec-body-mat").innerText = opt1.name;
    document.getElementById("spec-accent-mat").innerText = opt2.name;
  }
  
  // Update engraving spec label
  document.getElementById("spec-engrave-text").innerText = forgeState.engraving ? `"${forgeState.engraving.toUpperCase()}"` : "None";
  
  // Calculate price
  const total = prod.basePrice + opt1.price + opt2.price + (forgeState.engraving ? 20.00 : 0.00);
  document.getElementById("forge-total-price").innerText = `$${total.toFixed(2)}`;
}

// --- SHOPPING CART MANAGEMENT ---
function addToCart(productId, quantity = 1, customData = null) {
  if (customData) {
    // Custom forged items are unique objects in the cart
    cart.push({
      id: customData.id,
      name: customData.name,
      price: customData.price,
      image: customData.image,
      isCustom: true,
      specsSummary: customData.specsSummary,
      quantity: 1
    });
  } else {
    // Check if item exists in catalog
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    // Check if item already exists in cart
    const existing = cart.find(item => item.id === productId && !item.isCustom);
    if (existing) {
      existing.quantity += quantity;
    } else {
      cart.push({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        isCustom: false,
        quantity: quantity
      });
    }
  }
  
  saveData();
  updateCartBadge();
  renderCart();
  openCartDrawer();
}

function updateCartQty(cartItemId, delta) {
  const item = cart.find(i => i.id === cartItemId);
  if (!item) return;
  
  item.quantity += delta;
  if (item.quantity <= 0) {
    cart = cart.filter(i => i.id !== cartItemId);
  }
  
  saveData();
  updateCartBadge();
  renderCart();
}

function removeFromCart(cartItemId) {
  cart = cart.filter(i => i.id !== cartItemId);
  saveData();
  updateCartBadge();
  renderCart();
}

function updateCartBadge() {
  const badge = document.getElementById("cart-count");
  if (!badge) return;
  
  const count = cart.reduce((acc, curr) => acc + curr.quantity, 0);
  badge.textContent = count;
  
  if (count > 0) {
    badge.style.display = "flex";
  } else {
    badge.style.display = "none";
  }
}

function calculateSubtotal() {
  return cart.reduce((acc, curr) => acc + (curr.price * curr.quantity), 0);
}

function renderCart() {
  const container = document.getElementById("cart-items-container");
  const subtotalVal = document.getElementById("cart-subtotal-val");
  
  if (!container || !subtotalVal) return;
  
  const subtotal = calculateSubtotal();
  subtotalVal.textContent = `$${subtotal.toFixed(2)}`;
  
  if (cart.length === 0) {
    container.innerHTML = `
      <div class="cart-empty-state">
        <i class="fa-solid fa-briefcase"></i>
        <p>Your collection is currently vacant.</p>
      </div>
    `;
    // Disable Checkout Trigger
    document.getElementById("checkout-trigger-btn").disabled = true;
    return;
  }
  
  // Enable Checkout Trigger
  document.getElementById("checkout-trigger-btn").disabled = false;
  
  container.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div class="cart-item-img">
        <img src="${item.image}" alt="${item.name}">
      </div>
      <div class="cart-item-detail">
        <h4 class="cart-item-title">${item.name}</h4>
        <p class="cart-item-specs">${item.isCustom ? item.specsSummary : 'Standard Issue'}</p>
        <span class="cart-item-price">$${item.price.toFixed(2)}</span>
      </div>
      <div class="cart-item-actions">
        <div class="qty-selector">
          <button class="qty-btn qty-minus-trigger" data-id="${item.id}"><i class="fa-solid fa-minus"></i></button>
          <span class="qty-num">${item.quantity}</span>
          <button class="qty-btn qty-plus-trigger" data-id="${item.id}"><i class="fa-solid fa-plus"></i></button>
        </div>
        <button class="cart-item-remove remove-trigger" data-id="${item.id}" aria-label="Remove item">
          <i class="fa-solid fa-trash-can"></i> Remove
        </button>
      </div>
    </div>
  `).join("");
  
  // Bind actions
  container.querySelectorAll(".qty-minus-trigger").forEach(btn => {
    btn.addEventListener("click", () => updateCartQty(btn.getAttribute("data-id"), -1));
  });
  
  container.querySelectorAll(".qty-plus-trigger").forEach(btn => {
    btn.addEventListener("click", () => updateCartQty(btn.getAttribute("data-id"), 1));
  });
  
  container.querySelectorAll(".remove-trigger").forEach(btn => {
    btn.addEventListener("click", () => removeFromCart(btn.getAttribute("data-id")));
  });
}

// --- DRAWER / MODAL HANDLERS ---
function openCartDrawer() {
  document.getElementById("cart-drawer").classList.add("active");
  document.getElementById("cart-overlay").classList.add("active");
}

function closeCartDrawer() {
  document.getElementById("cart-drawer").classList.remove("active");
  document.getElementById("cart-overlay").classList.remove("active");
}

function openProductModal(productId) {
  const product = products.find(p => p.id === productId);
  if (!product) return;
  
  const content = document.getElementById("modal-product-content");
  if (!content) return;
  
  const avgRating = calculateAverageRating(product);
  
  content.innerHTML = `
    <!-- Gallery -->
    <div class="modal-gallery-panel">
      <div class="modal-main-img">
        <img src="${product.image}" alt="${product.name}">
      </div>
    </div>
    
    <!-- Info -->
    <div class="modal-info-panel">
      <div class="modal-meta">
        <span class="modal-tag">${product.category}</span>
        <span class="modal-rating-badge">
          <i class="fa-solid fa-star"></i> <strong>${avgRating.toFixed(1)}</strong> (${product.reviews.length} reviews)
        </span>
      </div>
      
      <h2 class="modal-title">${product.name}</h2>
      <div class="modal-price">$${product.price.toFixed(2)}</div>
      <p class="modal-desc">${product.details}</p>
      
      <div class="specs-table">
        <h3 style="font-size: 11px; color: var(--color-accent-gold); letter-spacing: 1.5px; text-transform: uppercase; margin-bottom: 10px;">Technical Blueprint</h3>
        ${Object.entries(product.specs).map(([key, val]) => `
          <div class="specs-row">
            <span>${key}</span>
            <span>${val}</span>
          </div>
        `).join("")}
      </div>
      
      <button class="btn btn-primary btn-block btn-glow add-to-cart-modal-btn" data-id="${product.id}">
        Add to Collection
      </button>
      
      <!-- Review Panel -->
      <div class="reviews-tab-box">
        <div class="reviews-tab-header">
          <button class="tab-btn active" id="tab-read-btn">Reviews (${product.reviews.length})</button>
          <button class="tab-btn" id="tab-write-btn">Write a Review</button>
        </div>
        
        <!-- Read Reviews -->
        <div class="reviews-list-container" id="reviews-list-panel">
          ${product.reviews.map(rev => `
            <div class="review-item">
              <div class="review-meta">
                <span class="review-author">${rev.name}</span>
                <span class="review-date">${rev.date}</span>
              </div>
              <div class="review-stars">
                ${Array(5).fill("").map((_, i) => `<i class="fa-${i < rev.rating ? 'solid' : 'regular'} fa-star"></i>`).join("")}
              </div>
              <p class="review-text">"${rev.comment}"</p>
            </div>
          `).join("")}
        </div>
        
        <!-- Write Review Form -->
        <div class="review-form" id="reviews-form-panel" style="display: none;">
          <form id="new-review-form" data-product-id="${product.id}">
            <div class="form-row-2">
              <div class="form-group">
                <label for="rev-name">Collector Name</label>
                <input type="text" id="rev-name" placeholder="Johnathan Doe" required>
              </div>
              <div class="form-group">
                <label>Rating Evaluation</label>
                <div class="star-rating-select" id="star-selector">
                  <i class="fa-solid fa-star active" data-rating="1"></i>
                  <i class="fa-solid fa-star active" data-rating="2"></i>
                  <i class="fa-solid fa-star active" data-rating="3"></i>
                  <i class="fa-solid fa-star active" data-rating="4"></i>
                  <i class="fa-solid fa-star active" data-rating="5"></i>
                </div>
              </div>
            </div>
            <div class="form-group" style="margin-top: 15px;">
              <label for="rev-comment">Critical Assessment</label>
              <textarea id="rev-comment" rows="4" placeholder="How has the silence performed in your environment?" required></textarea>
            </div>
            <button type="submit" class="btn btn-secondary btn-block" style="margin-top: 15px;">
              Inscribe Review
            </button>
          </form>
        </div>
      </div>
    </div>
  `;
  
  // Set modal active
  document.getElementById("product-modal").classList.add("active");
  
  // Bind add-to-cart button
  content.querySelector(".add-to-cart-modal-btn").addEventListener("click", () => {
    addToCart(product.id);
    document.getElementById("product-modal").classList.remove("active");
  });
  
  // Bind Review Tabs Toggling
  const tabRead = content.querySelector("#tab-read-btn");
  const tabWrite = content.querySelector("#tab-write-btn");
  const panelList = content.querySelector("#reviews-list-panel");
  const panelForm = content.querySelector("#reviews-form-panel");
  
  tabRead.addEventListener("click", () => {
    tabRead.classList.add("active");
    tabWrite.classList.remove("active");
    panelList.style.display = "flex";
    panelForm.style.display = "none";
  });
  
  tabWrite.addEventListener("click", () => {
    tabWrite.classList.add("active");
    tabRead.classList.remove("active");
    panelForm.style.display = "flex";
    panelList.style.display = "none";
  });
  
  // Star rating selector interactiveness
  const stars = content.querySelectorAll("#star-selector i");
  let chosenRating = 5;
  
  stars.forEach(star => {
    star.addEventListener("click", () => {
      chosenRating = parseInt(star.getAttribute("data-rating"));
      stars.forEach((s, idx) => {
        if (idx < chosenRating) {
          s.classList.add("active");
          s.classList.replace("fa-regular", "fa-solid");
        } else {
          s.classList.remove("active");
          s.classList.replace("fa-solid", "fa-regular");
        }
      });
    });
  });
  
  // Submit new review form
  content.querySelector("#new-review-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const reviewerName = content.querySelector("#rev-name").value;
    const reviewerComment = content.querySelector("#rev-comment").value;
    
    if (isBackendConnected) {
      try {
        const res = await fetch(`${API_BASE_URL}/products/${productId}/reviews`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: reviewerName,
            rating: chosenRating,
            comment: reviewerComment
          })
        });
        if (res.ok) {
          // Reload products database
          const prodRes = await fetch(`${API_BASE_URL}/products`);
          if (prodRes.ok) {
            products = await prodRes.json();
          }
          openProductModal(productId);
          renderProducts();
          return;
        }
      } catch (err) {
        console.warn("API Review write failed, running local review insert fallback.");
      }
    }
    
    // Append review locally
    const targetProduct = products.find(p => p.id === productId);
    if (targetProduct) {
      const today = new Date();
      const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
      const formattedDate = `${monthNames[today.getMonth()]} ${String(today.getDate()).padStart(2, '0')}, ${today.getFullYear()}`;
      
      targetProduct.reviews.push({
        name: reviewerName,
        rating: chosenRating,
        comment: reviewerComment,
        date: formattedDate
      });
      
      saveData();
      openProductModal(productId);
      renderProducts();
    }
  });
}

// --- CHECKOUT WIZARD FLOW ---
let currentCheckoutStep = 1;

function openCheckoutModal() {
  currentCheckoutStep = 1;
  updateCheckoutWizard();
  document.getElementById("checkout-modal").classList.add("active");
  closeCartDrawer();
}

function updateCheckoutWizard() {
  // Update step badges
  for (let i = 1; i <= 4; i++) {
    const badge = document.getElementById(`badge-step-${i}`);
    const panel = document.getElementById(`panel-step-${i}`);
    
    if (i === currentCheckoutStep) {
      badge.classList.add("active");
      panel.classList.add("active");
    } else {
      badge.classList.remove("active");
      panel.classList.remove("active");
    }
    
    // Complete visual lines
    if (i < currentCheckoutStep) {
      badge.style.color = "var(--color-accent-gold)";
    } else if (i > currentCheckoutStep) {
      badge.style.color = "var(--color-text-muted)";
    }
  }
  
  // Step specifics
  if (currentCheckoutStep === 1) {
    // Review Summary
    const listContainer = document.getElementById("checkout-items-list");
    listContainer.innerHTML = cart.map(item => `
      <div class="checkout-summary-item">
        <span>${item.name} x${item.quantity}</span>
        <span>$${(item.price * item.quantity).toFixed(2)}</span>
      </div>
    `).join("");
    
    const subtotal = calculateSubtotal();
    document.getElementById("checkout-total-price-1").textContent = `$${subtotal.toFixed(2)}`;
    
  } else if (currentCheckoutStep === 4) {
    if (apiOrderReceipt) {
      // Use API database returned receipt
      document.getElementById("receipt-id-val").innerText = `#${apiOrderReceipt.id}`;
      document.getElementById("receipt-date").innerText = apiOrderReceipt.date;
      document.getElementById("receipt-name").innerText = apiOrderReceipt.client_name;
      document.getElementById("receipt-address").innerText = apiOrderReceipt.address;
      
      const receiptItemsContainer = document.getElementById("receipt-items-container");
      receiptItemsContainer.innerHTML = apiOrderReceipt.items.map(item => `
        <div class="receipt-item-row">
          <span>${item.name} x${item.quantity}</span>
          <span>$${(item.price * item.quantity).toFixed(2)}</span>
        </div>
      `).join("");
      
      document.getElementById("receipt-total-val").textContent = `$${apiOrderReceipt.total_price.toFixed(2)}`;
    } else {
      // Successful placement local fallback
      const receiptId = "T-" + Math.floor(1000000 + Math.random() * 9000000);
      document.getElementById("receipt-id-val").innerText = `#${receiptId}`;
      
      // Date
      const today = new Date();
      const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
      document.getElementById("receipt-date").innerText = `${monthNames[today.getMonth()]} ${today.getDate()}, ${today.getFullYear()}`;
      
      // Shipping data summary
      const clientName = document.getElementById("ship-name").value;
      const clientAddress = document.getElementById("ship-address").value;
      const clientCity = document.getElementById("ship-city").value;
      document.getElementById("receipt-name").innerText = clientName;
      document.getElementById("receipt-address").innerText = `${clientAddress}, ${clientCity}`;
      
      // Build items rows
      const receiptItemsContainer = document.getElementById("receipt-items-container");
      receiptItemsContainer.innerHTML = cart.map(item => `
        <div class="receipt-item-row">
          <span>${item.name} x${item.quantity}</span>
          <span>$${(item.price * item.quantity).toFixed(2)}</span>
        </div>
      `).join("");
      
      const subtotal = calculateSubtotal();
      document.getElementById("receipt-total-val").textContent = `$${subtotal.toFixed(2)}`;
    }
    
    // WIPE CART
    cart = [];
    saveData();
    updateCartBadge();
    renderCart();
  }
}

// --- EVENT BINDERS ---
function setupEventListeners() {
  
  // Close Modals
  document.getElementById("modal-close-btn").addEventListener("click", () => {
    document.getElementById("product-modal").classList.remove("active");
  });
  
  document.getElementById("checkout-close-btn").addEventListener("click", () => {
    document.getElementById("checkout-modal").classList.remove("active");
  });
  
  // Mobile Nav Toggle
  const mobileToggle = document.getElementById("mobile-toggle");
  const navMenu = document.getElementById("nav-menu");
  
  mobileToggle.addEventListener("click", () => {
    mobileToggle.classList.toggle("active");
    navMenu.classList.toggle("active");
  });
  
  // Close mobile nav when clicking nav items
  document.querySelectorAll(".nav-item").forEach(item => {
    item.addEventListener("click", () => {
      mobileToggle.classList.remove("active");
      navMenu.classList.remove("active");
      
      // Update active nav links
      document.querySelectorAll(".nav-item").forEach(i => i.classList.remove("active"));
      item.classList.add("active");
    });
  });
  
  // Click on logo
  document.getElementById("logo-trigger").addEventListener("click", (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // Scroll Header Effect
  window.addEventListener("scroll", checkHeaderScroll);
  
  // Cart Draw Open/Close
  document.getElementById("cart-btn").addEventListener("click", openCartDrawer);
  document.getElementById("cart-close-btn").addEventListener("click", closeCartDrawer);
  document.getElementById("cart-overlay").addEventListener("click", closeCartDrawer);
  
  // Category Filter Chips
  document.querySelectorAll(".filter-chip").forEach(chip => {
    chip.addEventListener("click", (e) => {
      synth.playTick();
      document.querySelectorAll(".filter-chip").forEach(c => c.classList.remove("active"));
      chip.classList.add("active");
      currentFilter = chip.getAttribute("data-category");
      renderProducts();
    });
  });
  
  // Sorting Selector
  document.getElementById("sort-select").addEventListener("change", (e) => {
    synth.playTick();
    currentSort = e.target.value;
    renderProducts();
  });
  
  // Instant Search
  document.getElementById("search-input").addEventListener("input", (e) => {
    searchQuery = e.target.value;
    renderProducts();
  });
  
  // Configurator Product Selection Cards
  document.querySelectorAll(".option-card[data-product]").forEach(card => {
    card.addEventListener("click", () => {
      document.querySelectorAll(".option-card[data-product]").forEach(c => c.classList.remove("active"));
      card.classList.add("active");
      
      const selectedProduct = card.getAttribute("data-product");
      forgeState.product = selectedProduct;
      
      // Play sound evaluation
      if (selectedProduct === "keyboard") {
        synth.playKeyClick();
      } else {
        synth.playAnvilChime();
      }
      
      // Reset selections to first options
      if (selectedProduct === "keyboard") {
        forgeState.option1 = "alu";
        forgeState.option2 = "linear";
      } else {
        forgeState.option1 = "hc-dam";
        forgeState.option2 = "bog-oak";
      }
      
      renderForgeOptions();
      updateForgePreview();
    });
  });
  
  // Configurator Engraving Input
  const engraveInput = document.getElementById("engrave-input");
  const charCountLabel = document.getElementById("engrave-char-count");
  
  engraveInput.addEventListener("input", (e) => {
    // Force uppercase and remove non-alphabetic/numeric characters
    let val = e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, "");
    e.target.value = val;
    
    forgeState.engraving = val;
    charCountLabel.innerText = `${val.length}/6`;
    updateForgePreview();
  });
  
  // Configurator Add to Collection
  document.getElementById("forge-add-cart").addEventListener("click", () => {
    synth.playAnvilChime();
    const prod = FORGE_PRODUCTS[forgeState.product];
    const opt1 = prod.options1.find(o => o.id === forgeState.option1);
    const opt2 = prod.options2.find(o => o.id === forgeState.option2);
    
    const calculatedPrice = prod.basePrice + opt1.price + opt2.price + (forgeState.engraving ? 20.00 : 0.00);
    
    // Generate summary string
    let summary = `Base: ${opt1.name}, Accent: ${opt2.name}`;
    if (forgeState.engraving) {
      summary += `, Engraving: "${forgeState.engraving.toUpperCase()}"`;
    }
    
    const customItem = {
      id: "custom-" + Date.now(),
      name: `Bespoke ${forgeState.product === 'keyboard' ? 'Silent Keyboard' : 'Damascus Knife'}`,
      price: calculatedPrice,
      image: prod.image,
      specsSummary: summary
    };
    
    addToCart(null, 1, customItem);
    
    // Reset engraving input field
    engraveInput.value = "";
    forgeState.engraving = "";
    charCountLabel.innerText = "0/6";
    updateForgePreview();
  });
  
  // Checkout triggers
  document.getElementById("checkout-trigger-btn").addEventListener("click", openCheckoutModal);
  
  // Checkout step triggers
  document.getElementById("checkout-cancel-1").addEventListener("click", () => {
    document.getElementById("checkout-modal").classList.remove("active");
  });
  
  document.getElementById("checkout-next-1").addEventListener("click", () => {
    currentCheckoutStep = 2;
    updateCheckoutWizard();
  });
  
  document.getElementById("checkout-prev-2").addEventListener("click", () => {
    currentCheckoutStep = 1;
    updateCheckoutWizard();
  });
  
  // Step 2 Form Submit (Shipping)
  document.getElementById("panel-step-2").addEventListener("submit", (e) => {
    e.preventDefault();
    currentCheckoutStep = 3;
    updateCheckoutWizard();
  });
  
  document.getElementById("checkout-prev-3").addEventListener("click", () => {
    currentCheckoutStep = 2;
    updateCheckoutWizard();
  });
  
  // Step 3 Live Card visual updating
  const payCardInput = document.getElementById("pay-card");
  const payNameInput = document.getElementById("pay-name");
  const payExpiryInput = document.getElementById("pay-expiry");
  
  payCardInput.addEventListener("input", (e) => {
    // Format card number: xxxx xxxx xxxx xxxx
    let val = e.target.value.replace(/\D/g, "");
    let formatted = "";
    for (let i = 0; i < val.length; i++) {
      if (i > 0 && i % 4 === 0) formatted += " ";
      formatted += val[i];
    }
    e.target.value = formatted;
    
    document.getElementById("card-num-preview").innerText = formatted || "•••• •••• •••• ••••";
  });
  
  payNameInput.addEventListener("input", (e) => {
    document.getElementById("card-holder-preview").innerText = e.target.value.toUpperCase() || "COLLECTOR NAME";
  });
  
  payExpiryInput.addEventListener("input", (e) => {
    // Format expiration date: MM/YY
    let val = e.target.value.replace(/\D/g, "");
    if (val.length > 2) {
      val = val.substring(0, 2) + "/" + val.substring(2, 4);
    }
    e.target.value = val;
    document.getElementById("card-expiry-preview").innerText = val || "MM/YY";
  });
  
  // Step 3 Form Submit (Payment authorized)
  document.getElementById("panel-step-3").addEventListener("submit", async (e) => {
    e.preventDefault();
    
    const submitBtn = document.getElementById("checkout-submit-btn");
    submitBtn.disabled = true;
    submitBtn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> Contacting Registry...`;
    
    const clientName = document.getElementById("ship-name").value;
    const clientEmail = document.getElementById("ship-email").value;
    const address = document.getElementById("ship-address").value;
    const city = document.getElementById("ship-city").value;
    const postalCode = document.getElementById("ship-postal").value;
    const country = document.getElementById("ship-country").value;
    const total = calculateSubtotal();

    const orderItems = cart.map(item => ({
      id: item.id,
      name: item.name,
      price: item.price,
      quantity: item.quantity,
      isCustom: !!item.isCustom,
      specsSummary: item.specsSummary || ""
    }));

    if (isBackendConnected) {
      try {
        const res = await fetch(`${API_BASE_URL}/orders`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            client_name: clientName,
            client_email: clientEmail,
            address: address,
            city: city,
            postal_code: postalCode,
            country: country,
            items: orderItems,
            total_price: total
          })
        });
        if (res.ok) {
          apiOrderReceipt = await res.json();
          submitBtn.disabled = false;
          submitBtn.innerHTML = `<i class="fa-solid fa-lock"></i> Inscribe & Authorize`;
          currentCheckoutStep = 4;
          updateCheckoutWizard();
          return;
        }
      } catch (err) {
        console.warn("API Order write failed, running local order simulation fallback.");
      }
    }

    // Local Fallback simulation
    apiOrderReceipt = null;
    setTimeout(() => {
      submitBtn.disabled = false;
      submitBtn.innerHTML = `<i class="fa-solid fa-lock"></i> Inscribe & Authorize`;
      
      currentCheckoutStep = 4;
      updateCheckoutWizard();
    }, 1200);
  });
  
  // Checkout Return to Sanctuary
  document.getElementById("checkout-finish-btn").addEventListener("click", () => {
    document.getElementById("checkout-modal").classList.remove("active");
  });
  
  // Newsletter Form
  document.getElementById("newsletter-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const emailInput = document.getElementById("newsletter-email");
    emailInput.value = "";
    emailInput.disabled = true;
    
    document.getElementById("newsletter-success").style.display = "block";
  });
}

function checkHeaderScroll() {
  const header = document.getElementById("main-header");
  if (!header) return;
  if (window.scrollY > 50) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
}

// --- WEB AUDIO API SYNTHESIZER ---
class TelvynSynth {
  constructor() {
    this.ctx = null;
  }
  init() {
    if (!this.ctx) {
      this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    }
  }
  playKeyClick() {
    this.init();
    if (this.ctx.state === 'suspended') this.ctx.resume();
    
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(110, now);
    osc.frequency.exponentialRampToValueAtTime(35, now + 0.08);
    
    gain.gain.setValueAtTime(0.12, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
    
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    
    osc.start();
    osc.stop(now + 0.08);
    
    // High click sound
    const clickOsc = this.ctx.createOscillator();
    const clickGain = this.ctx.createGain();
    clickOsc.type = 'sine';
    clickOsc.frequency.setValueAtTime(1200, now);
    clickGain.gain.setValueAtTime(0.02, now);
    clickGain.gain.exponentialRampToValueAtTime(0.001, now + 0.012);
    clickOsc.connect(clickGain);
    clickGain.connect(this.ctx.destination);
    clickOsc.start();
    clickOsc.stop(now + 0.012);
  }
  
  playAnvilChime() {
    this.init();
    if (this.ctx.state === 'suspended') this.ctx.resume();
    
    const now = this.ctx.currentTime;
    const frequencies = [880, 1174, 1396]; // D-minor harmonic vibe
    frequencies.forEach((freq, idx) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);
      
      const decay = 0.5 + (idx * 0.1);
      gain.gain.setValueAtTime(0.03, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + decay);
      
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      
      osc.start();
      osc.stop(now + decay);
    });
  }
  
  playTick() {
    this.init();
    if (this.ctx.state === 'suspended') this.ctx.resume();
    
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    
    osc.type = 'sine';
    osc.frequency.setValueAtTime(650, now);
    osc.frequency.exponentialRampToValueAtTime(150, now + 0.02);
    
    gain.gain.setValueAtTime(0.02, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.02);
    
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    
    osc.start();
    osc.stop(now + 0.02);
  }
}

const synth = new TelvynSynth();

// --- SCROLL REVEAL UTILITIES ---
function setupScrollReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("revealed");
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12
  });
  
  document.querySelectorAll(".reveal-on-scroll").forEach(section => {
    observer.observe(section);
  });
}

// --- CURSOR GLOW COORDINATOR ---
function setupCursorGlow() {
  const glow = document.getElementById("cursor-glow");
  if (!glow) return;
  
  document.addEventListener("mousemove", (e) => {
    glow.style.left = `${e.clientX}px`;
    glow.style.top = `${e.clientY}px`;
  });
}
