(() => {
  "use strict";

  const STORAGE_KEY = "hk_shop_website_state_v1";
  const CATEGORIES = ["All", "Produce", "Dairy", "Bakery", "Snacks", "Staples", "Home", "Saved"];
  const ORDER_STEPS = ["PLACED", "PACKING", "PICKED_UP", "OUT_FOR_DELIVERY", "DELIVERED"];
  const STEP_LABELS = {
    PLACED: "Order Placed",
    PACKING: "Packing at Store",
    PICKED_UP: "Picked Up",
    OUT_FOR_DELIVERY: "Out for Delivery",
    DELIVERED: "Delivered",
    CANCELLED: "Cancelled"
  };

  const IMAGE_PRESETS = {
    produce: "assets/img_cat_produce.jpg",
    dairy: "assets/img_cat_dairy.jpg",
    snacks: "assets/img_cat_snacks.jpg",
    hero: "assets/img_hero_groceries.jpg",
    staples: "assets/img_hero_groceries.jpg",
    home: "assets/img_cat_snacks.jpg"
  };

  const SEED_PRODUCTS = [
    { id: 1, name: "Organic Hass Avocado", unit: "2 pcs (320 g)", category: "Produce", price: 149, mrp: 199, stockQty: 18, lowStock: 6, imageKey: "produce", description: "Creamy, hand-selected Hass avocados ready for toast or guacamole.", rating: 4.9, badge: "Best Seller", featured: true },
    { id: 2, name: "Farm Fresh Baby Spinach", unit: "250 g pack", category: "Produce", price: 42, mrp: 55, stockQty: 24, lowStock: 6, imageKey: "produce", description: "Triple-washed crisp tender baby spinach picked early morning.", rating: 4.8, badge: "Farm Fresh", featured: true },
    { id: 3, name: "Alphonso Ripe Mangoes", unit: "1 kg (4 pcs)", category: "Produce", price: 285, mrp: 360, stockQty: 5, lowStock: 6, imageKey: "produce", description: "Naturally ripened Ratnagiri Alphonso mangoes bursting with sweetness.", rating: 4.9, badge: "Seasonal", featured: true },
    { id: 4, name: "Robusta Yellow Bananas", unit: "6 pcs", category: "Produce", price: 38, mrp: 48, stockQty: 35, lowStock: 6, imageKey: "produce", description: "Energy-packed ripe bananas ideal for smoothies and quick breakfasts.", rating: 4.6 },
    { id: 5, name: "Vine Cherry Tomatoes", unit: "250 g box", category: "Produce", price: 64, mrp: 80, stockQty: 14, lowStock: 6, imageKey: "produce", description: "Sweet red cherry tomatoes harvested on the vine for salads & roasting.", rating: 4.7 },
    { id: 6, name: "Crisp Green Broccoli", unit: "1 floret (350 g)", category: "Produce", price: 79, mrp: 99, stockQty: 4, lowStock: 6, imageKey: "produce", description: "Tight, vibrant green broccoli heads rich in vitamin C and fiber.", rating: 4.6 },
    { id: 7, name: "A2 Full Cream Farm Milk", unit: "1 L glass bottle", category: "Dairy", price: 88, mrp: 98, stockQty: 22, lowStock: 6, imageKey: "dairy", description: "Chilled single-origin A2 milk delivered straight from partner farms.", rating: 4.9, badge: "Chilled", featured: true },
    { id: 8, name: "Greek Strained Yogurt", unit: "400 g tub", category: "Dairy", price: 115, mrp: 140, stockQty: 16, lowStock: 6, imageKey: "dairy", description: "Thick, creamy high-protein plain Greek yogurt with live cultures.", rating: 4.8, featured: true },
    { id: 9, name: "Free-Range Brown Eggs", unit: "6 pcs pack", category: "Dairy", price: 76, mrp: 92, stockQty: 28, lowStock: 6, imageKey: "dairy", description: "Omega-3 enriched brown farm eggs from pasture-raised hens.", rating: 4.8 },
    { id: 10, name: "Aged Cheddar Cheese Block", unit: "200 g", category: "Dairy", price: 219, mrp: 265, stockQty: 3, lowStock: 6, imageKey: "dairy", description: "Sharp, rich 12-month aged artisan cheddar ideal for melts and boards.", rating: 4.7, badge: "Artisan" },
    { id: 11, name: "Cultured Salted Butter", unit: "200 g", category: "Dairy", price: 128, mrp: 145, stockQty: 0, lowStock: 6, imageKey: "dairy", description: "Slow-churned creamy table butter with a delicate flaky sea salt finish.", rating: 4.9 },
    { id: 12, name: "Artisan Sourdough Loaf", unit: "450 g sliced", category: "Bakery", price: 135, mrp: 165, stockQty: 11, lowStock: 6, imageKey: "hero", description: "24-hour fermented crusty golden sourdough baked fresh this morning.", rating: 4.9, badge: "Warm Oven", featured: true },
    { id: 13, name: "Butter Croissants", unit: "2 pcs", category: "Bakery", price: 119, mrp: 150, stockQty: 9, lowStock: 6, imageKey: "hero", description: "Flaky laminated French-style croissants made with cultured butter.", rating: 4.7 },
    { id: 14, name: "Sea Salt Kettle Chips", unit: "150 g bag", category: "Snacks", price: 75, mrp: 99, stockQty: 31, lowStock: 6, imageKey: "snacks", description: "Thick-cut crunch potatoes slow-cooked in cold-pressed sunflower oil.", rating: 4.8, badge: "24% Off", featured: true },
    { id: 15, name: "70% Dark Chocolate Bar", unit: "100 g bar", category: "Snacks", price: 165, mrp: 210, stockQty: 19, lowStock: 6, imageKey: "snacks", description: "Single-estate silky dark chocolate with bright roasted cocoa notes.", rating: 4.9 },
    { id: 16, name: "Roasted California Almonds", unit: "250 g pouch", category: "Snacks", price: 239, mrp: 299, stockQty: 12, lowStock: 6, imageKey: "snacks", description: "Lightly dry-roasted crunchy whole almonds with zero added oil.", rating: 4.8 },
    { id: 17, name: "Sparkling Citrus Fizz", unit: "330 ml chilled", category: "Snacks", price: 59, mrp: 75, stockQty: 27, lowStock: 6, imageKey: "snacks", description: "Ice-cold sparkling yuzu and lemon botanical refresher.", rating: 4.7, badge: "Ice Cold" },
    { id: 18, name: "Aged Basmati Rice", unit: "1 kg pack", category: "Staples", price: 169, mrp: 210, stockQty: 20, lowStock: 6, imageKey: "staples", description: "Extra-long aromatic Himalayan basmati grains aged for 18 months.", rating: 4.8 },
    { id: 19, name: "Cold-Pressed Olive Oil", unit: "500 ml bottle", category: "Staples", price: 549, mrp: 699, stockQty: 7, lowStock: 6, imageKey: "staples", description: "First cold-pressed extra virgin olive oil for dressings and sautéing.", rating: 4.9 },
    { id: 20, name: "Wildflower Raw Honey", unit: "350 g jar", category: "Staples", price: 215, mrp: 260, stockQty: 15, lowStock: 6, imageKey: "staples", description: "Unfiltered golden raw honey packed with natural floral sweetness.", rating: 4.8 },
    { id: 21, name: "Plant Dishwash Liquid", unit: "500 ml pump", category: "Home", price: 145, mrp: 175, stockQty: 18, lowStock: 6, imageKey: "home", description: "Gentle lemon-verbena grease-cutting liquid safe for baby bottles.", rating: 4.6 },
    { id: 22, name: "Bamboo Kitchen Towels", unit: "2 jumbo rolls", category: "Home", price: 129, mrp: 160, stockQty: 5, lowStock: 6, imageKey: "home", description: "Ultra-absorbent plastic-free bamboo kitchen paper rolls.", rating: 4.7 }
  ];

  const SEED_ADDRESSES = [
    { id: 1, label: "Home", recipientName: "Himanshu", street: "42 Emerald Heights, Sector 18", landmark: "Near Metro Gate 3", etaMins: 10 },
    { id: 2, label: "Work", recipientName: "Himanshu", street: "Tower B, Cyber Hub Park, DLF Ph-2", landmark: "Reception Lobby", etaMins: 12 },
    { id: 3, label: "Studio", recipientName: "Himanshu", street: "19 Maple Lane, Indiranagar", landmark: "Opposite Corner Park", etaMins: 8 }
  ];

  const SEED_ORDERS = [
    {
      id: 1,
      orderNumber: "HK-4821",
      items: [{ productId: 1, qty: 1 }, { productId: 7, qty: 2 }, { productId: 12, qty: 1 }],
      itemsSummary: "Organic Hass Avocado ×1, A2 Full Cream Farm Milk ×2, Artisan Sourdough Loaf ×1",
      total: 439,
      paymentMethod: "COD",
      paymentLabel: "Cash on Delivery (COD)",
      paymentStatus: "PAY ON DELIVERY",
      paymentRef: "COD-HK-4821",
      address: "Home • 42 Emerald Heights, Sector 18",
      instructions: "Ring doorbell once, leave at door if no answer • COD: Exact cash",
      status: "PICKED_UP",
      driverName: "Arjun Mehta",
      driverVehicle: "E-Scooter • DL 8S HK 409",
      otp: "4821",
      progress: 0.42,
      etaMinutes: 6
    }
  ];

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.products) && Array.isArray(parsed.orders)) {
          return parsed;
        }
      }
    } catch (_) {
      // Ignore corrupt storage
    }
    return {
      theme: "light",
      products: structuredClone(SEED_PRODUCTS),
      addresses: structuredClone(SEED_ADDRESSES),
      activeAddressId: 1,
      cart: {},
      favorites: [1, 7, 12],
      orders: structuredClone(SEED_ORDERS),
      selectedOrderId: 1,
      driverOnline: true,
      promoApplied: false,
      tipAmount: 0,
      paymentMethod: "COD",
      codPreference: "Exact cash",
      instructions: ""
    };
  }

  let state = loadState();
  let activeView = "shop";
  let activeCategory = "All";
  let searchQuery = "";
  let sortMode = "featured";
  let inventoryQuery = "";
  let editingProductId = null;
  let uploadedImageDataUrl = "";
  let simTimer = null;
  let toastTimer = null;

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {
      // Storage quota fallback
    }
  }

  function formatInr(amount) {
    return "₹" + Number(amount || 0).toFixed(0);
  }

  function resolveImage(key) {
    if (!key || typeof key !== "string") return IMAGE_PRESETS.produce;
    if (key.startsWith("data:image/") || key.startsWith("https://") || key.startsWith("http://") || key.startsWith("assets/")) {
      return key;
    }
    return IMAGE_PRESETS[key] || IMAGE_PRESETS.produce;
  }

  function el(tag, attrs = {}, children = []) {
    const node = document.createElement(tag);
    Object.entries(attrs).forEach(([k, v]) => {
      if (v === null || v === undefined || v === false) return;
      if (k === "className") node.className = v;
      else if (k === "text") node.textContent = v;
      else if (k.startsWith("on") && typeof v === "function") node.addEventListener(k.slice(2).toLowerCase(), v);
      else if (k === "disabled") node.disabled = Boolean(v);
      else node.setAttribute(k, String(v));
    });
    const list = Array.isArray(children) ? children : [children];
    list.forEach((child) => {
      if (child === null || child === undefined || child === false) return;
      node.appendChild(typeof child === "string" ? document.createTextNode(child) : child);
    });
    return node;
  }

  function showToast(msg) {
    const t = document.getElementById("toast");
    t.textContent = msg;
    t.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.add("hidden"), 2800);
  }

  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    document.getElementById("themeIcon").textContent = state.theme === "dark" ? "☀️" : "🌙";
    drawMap();
  }

  function getActiveAddress() {
    return state.addresses.find((a) => a.id === state.activeAddressId) || state.addresses[0];
  }

  function getCartLines() {
    return Object.entries(state.cart)
      .map(([id, qty]) => {
        const product = state.products.find((p) => p.id === Number(id));
        return product && qty > 0 ? { product, qty } : null;
      })
      .filter(Boolean);
  }

  function computePricing(lines) {
    const subtotal = lines.reduce((sum, l) => sum + l.product.price * l.qty, 0);
    const mrpTotal = lines.reduce((sum, l) => sum + l.product.mrp * l.qty, 0);
    const freeThreshold = 299;
    const deliveryFee = subtotal === 0 || subtotal >= freeThreshold ? 0 : 25;
    const handlingFee = subtotal === 0 ? 0 : 5;
    const promoDiscount = state.promoApplied ? Math.round(subtotal * 0.1) : 0;
    const tip = subtotal === 0 ? 0 : Number(state.tipAmount || 0);
    const total = Math.max(0, subtotal + deliveryFee + handlingFee - promoDiscount + tip);
    const savings = Math.max(0, mrpTotal - subtotal) + promoDiscount + (subtotal >= freeThreshold ? 25 : 0);
    return {
      subtotal,
      deliveryFee,
      handlingFee,
      promoDiscount,
      tip,
      total,
      savings,
      freeRemaining: Math.max(0, freeThreshold - subtotal),
      freeProgress: Math.min(100, (subtotal / freeThreshold) * 100)
    };
  }

  function switchView(viewName) {
    activeView = viewName;
    document.querySelectorAll(".view").forEach((v) => v.classList.remove("active"));
    const target = document.getElementById("view-" + viewName);
    if (target) target.classList.add("active");
    document.querySelectorAll("[data-nav]").forEach((btn) => {
      if (btn.classList.contains("nav-link") || btn.classList.contains("mobile-nav-btn")) {
        btn.classList.toggle("active", btn.getAttribute("data-nav") === viewName);
      }
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
    if (viewName === "track") {
      renderTrackView();
    } else if (viewName === "driver") {
      renderDriverView();
    } else if (viewName === "inventory") {
      renderInventoryView();
    }
  }

  function updateHeader() {
    const addr = getActiveAddress();
    document.getElementById("activeAddressLabel").textContent = addr ? `${addr.label} • ${addr.street}` : "Select address";
    document.getElementById("drawerEtaLine").textContent = addr ? `⚡ Delivery in ${addr.etaMins} mins to ${addr.label}` : "⚡ Delivery in 10 mins";

    const lines = getCartLines();
    const qtyCount = lines.reduce((s, l) => s + l.qty, 0);
    const pricing = computePricing(lines);
    document.getElementById("cartCountBadge").textContent = String(qtyCount);
    document.getElementById("cartBtnLabel").textContent = qtyCount > 0 ? formatInr(pricing.total) : "Cart";

    const activeOrders = state.orders.filter((o) => o.status !== "DELIVERED" && o.status !== "CANCELLED").length;
    const orderBadge = document.getElementById("activeOrderBadge");
    orderBadge.textContent = String(activeOrders);
    orderBadge.style.display = activeOrders > 0 ? "inline-flex" : "none";

    const lowCount = state.products.filter((p) => p.stockQty <= p.lowStock).length;
    const lowBadge = document.getElementById("lowStockBadge");
    lowBadge.textContent = String(lowCount);
    lowBadge.style.display = lowCount > 0 ? "inline-flex" : "none";
  }

  function addToCart(productId) {
    const product = state.products.find((p) => p.id === productId);
    if (!product || product.stockQty <= 0) return;
    const current = state.cart[productId] || 0;
    if (current >= product.stockQty) {
      showToast(`Only ${product.stockQty} left in stock`);
      return;
    }
    state.cart[productId] = current + 1;
    saveState();
    renderShopAll();
    updateHeader();
    if (!document.getElementById("cartDrawerBackdrop").classList.contains("hidden")) {
      renderCartDrawer();
    }
  }

  function decrementCart(productId) {
    const current = state.cart[productId] || 0;
    if (current <= 1) delete state.cart[productId];
    else state.cart[productId] = current - 1;
    saveState();
    renderShopAll();
    updateHeader();
    if (!document.getElementById("cartDrawerBackdrop").classList.contains("hidden")) {
      renderCartDrawer();
    }
  }

  function toggleFavorite(productId) {
    const idx = state.favorites.indexOf(productId);
    if (idx >= 0) {
      state.favorites.splice(idx, 1);
      showToast("Removed from Saved");
    } else {
      state.favorites.push(productId);
      showToast("Saved to favorites");
    }
    saveState();
    renderShopAll();
  }

  function createProductCard(product) {
    const qty = state.cart[product.id] || 0;
    const isFav = state.favorites.includes(product.id);
    const discountPct = product.mrp > product.price ? Math.round(((product.mrp - product.price) / product.mrp) * 100) : 0;

    const actionControl = product.stockQty <= 0
      ? el("button", { type: "button", className: "add-btn", disabled: true, text: "OUT" })
      : qty > 0
        ? el("div", { className: "qty-stepper" }, [
            el("button", { type: "button", "aria-label": `Remove one ${product.name}`, text: "−", onClick: () => decrementCart(product.id) }),
            el("span", { text: String(qty) }),
            el("button", { type: "button", "aria-label": `Add one ${product.name}`, text: "+", onClick: () => addToCart(product.id) })
          ])
        : el("button", { type: "button", className: "add-btn", text: "ADD", onClick: () => addToCart(product.id) });

    return el("article", { className: "product-card" }, [
      el("div", { className: "product-img-wrap" }, [
        el("img", { src: resolveImage(product.imageKey), alt: product.name, loading: "lazy" }),
        discountPct >= 15
          ? el("span", { className: "tag-badge solar", text: `${discountPct}% OFF` })
          : product.badge
            ? el("span", { className: "tag-badge", text: product.badge })
            : null,
        el("button", {
          type: "button",
          className: "fav-btn",
          "aria-label": isFav ? "Remove favorite" : "Save favorite",
          text: isFav ? "♥" : "♡",
          onClick: () => toggleFavorite(product.id)
        })
      ]),
      el("div", { className: "product-meta" }, [
        el("span", { text: product.category }),
        el("span", { text: `★ ${product.rating.toFixed(1)}` })
      ]),
      el("h3", { className: "product-title", text: product.name }),
      el("div", { className: "product-unit", text: `${product.unit} • ${product.stockQty === 0 ? "Out of stock" : product.stockQty <= product.lowStock ? `Only ${product.stockQty} left` : "In stock"}` }),
      el("div", { className: "product-foot" }, [
        el("div", { className: "price-col" }, [
          el("strong", { text: formatInr(product.price) }),
          product.mrp > product.price ? el("s", { text: formatInr(product.mrp) }) : null
        ]),
        actionControl
      ])
    ]);
  }

  function renderCategoryChips() {
    const wrap = document.getElementById("categoryChips");
    wrap.replaceChildren();
    CATEGORIES.forEach((cat) => {
      wrap.appendChild(el("button", {
        type: "button",
        className: `chip ${activeCategory === cat ? "active" : ""}`,
        role: "tab",
        "aria-selected": String(activeCategory === cat),
        text: cat === "Saved" ? `♥ Saved (${state.favorites.length})` : cat,
        onClick: () => {
          activeCategory = cat;
          renderShopAll();
        }
      }));
    });
  }

  function renderShopAll() {
    renderCategoryChips();

    const dealsRow = document.getElementById("dealsRow");
    dealsRow.replaceChildren();
    state.products.filter((p) => p.featured || (p.mrp - p.price) / p.mrp >= 0.2).slice(0, 7).forEach((p) => {
      dealsRow.appendChild(createProductCard(p));
    });

    const q = searchQuery.trim().toLowerCase();
    let list = state.products.filter((p) => {
      if (activeCategory === "Saved" && !state.favorites.includes(p.id)) return false;
      if (activeCategory !== "All" && activeCategory !== "Saved" && p.category !== activeCategory) return false;
      if (q && !(`${p.name} ${p.category} ${p.description}`.toLowerCase().includes(q))) return false;
      return true;
    });

    if (sortMode === "price_asc") list.sort((a, b) => a.price - b.price);
    else if (sortMode === "price_desc") list.sort((a, b) => b.price - a.price);
    else if (sortMode === "discount") {
      list.sort((a, b) => ((b.mrp - b.price) / b.mrp) - ((a.mrp - a.price) / a.mrp));
    } else {
      list.sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
    }

    const grid = document.getElementById("productGrid");
    grid.replaceChildren();
    if (list.length === 0) {
      grid.appendChild(el("div", { className: "card" }, [
        el("h3", { text: "No matching items" }),
        el("p", { className: "section-sub", text: "Try another search or switch category filters." })
      ]));
      return;
    }
    list.forEach((p) => grid.appendChild(createProductCard(p)));
  }

  // Cart & Checkout Drawer
  function openCartDrawer() {
    document.getElementById("cartDrawerBackdrop").classList.remove("hidden");
    renderCartDrawer();
  }

  function closeCartDrawer() {
    document.getElementById("cartDrawerBackdrop").classList.add("hidden");
  }

  function renderCartDrawer() {
    const body = document.getElementById("cartDrawerBody");
    const footer = document.getElementById("cartDrawerFooter");
    body.replaceChildren();
    footer.replaceChildren();

    const lines = getCartLines();
    if (lines.length === 0) {
      body.appendChild(el("div", { className: "card" }, [
        el("h3", { text: "Your cart is empty" }),
        el("p", { className: "section-sub", text: "Add fresh essentials for lightning-fast 10-minute delivery." }),
        el("button", { type: "button", className: "btn btn-primary full", style: "margin-top:12px", text: "Browse Store", onClick: closeCartDrawer })
      ]));
      return;
    }

    const pricing = computePricing(lines);
    const addr = getActiveAddress();

    // Free Delivery bar
    body.appendChild(el("div", { className: "card", style: "background:var(--primary-container);color:var(--on-primary-container);border:none;" }, [
      el("strong", {
        text: pricing.freeRemaining <= 0
          ? "FREE 10-min delivery unlocked! You saved ₹25."
          : `Add ${formatInr(pricing.freeRemaining)} more for FREE 10-min delivery`
      }),
      el("div", { className: "progress-bar", style: "margin-bottom:0;background:rgba(255,255,255,0.6);" }, [
        el("div", { className: "progress-fill", style: `width:${pricing.freeProgress}%` })
      ])
    ]));

    // Delivering to card
    body.appendChild(el("div", { className: "card", style: "display:flex;justify-content:space-between;align-items:center;gap:10px;" }, [
      el("div", {}, [
        el("strong", { text: `Delivering to ${addr.label} • ${addr.etaMins} min` }),
        el("div", { className: "product-unit", text: addr.street })
      ]),
      el("button", { type: "button", className: "link-btn", text: "Change", onClick: openAddressModal })
    ]));

    // Basket items
    const basketCard = el("div", { className: "card stack-list" }, [
      el("strong", { text: `Your Basket (${lines.reduce((s, l) => s + l.qty, 0)})` })
    ]);
    lines.forEach(({ product, qty }) => {
      basketCard.appendChild(el("div", { style: "display:flex;justify-content:space-between;align-items:center;gap:10px;" }, [
        el("div", { style: "min-width:0;flex:1;" }, [
          el("div", { style: "font-weight:700;font-size:0.9rem;", text: product.name }),
          el("div", { className: "product-unit", text: `${product.unit} • ${formatInr(product.price)}` })
        ]),
        el("div", { className: "qty-stepper" }, [
          el("button", { type: "button", text: "−", onClick: () => decrementCart(product.id) }),
          el("span", { text: String(qty) }),
          el("button", { type: "button", text: "+", onClick: () => addToCart(product.id) })
        ])
      ]));
    });
    body.appendChild(basketCard);

    // Promo code
    const promoInput = el("input", { type: "text", placeholder: "Enter HK10", style: "flex:1;height:40px;padding:0 12px;border-radius:10px;border:1px solid var(--border);background:var(--bg);" });
    body.appendChild(el("div", { className: "card" }, [
      el("strong", { text: "Promo Code" }),
      state.promoApplied
        ? el("div", { style: "display:flex;justify-content:space-between;align-items:center;margin-top:8px;background:var(--primary-container);color:var(--on-primary-container);padding:8px 12px;border-radius:10px;" }, [
            el("strong", { text: `HK10 applied • Saving ${formatInr(pricing.promoDiscount)}` }),
            el("button", { type: "button", className: "link-btn", text: "Remove", onClick: () => { state.promoApplied = false; saveState(); renderCartDrawer(); updateHeader(); } })
          ])
        : el("div", { style: "display:flex;gap:8px;margin-top:8px;" }, [
            promoInput,
            el("button", {
              type: "button",
              className: "btn btn-primary",
              text: "Apply",
              onClick: () => {
                if (promoInput.value.trim().toUpperCase() === "HK10") {
                  state.promoApplied = true;
                  saveState();
                  showToast("HK10 applied — 10% off!");
                  renderCartDrawer();
                  updateHeader();
                } else {
                  showToast("Try code HK10 for 10% off");
                }
              }
            })
          ])
    ]));

    // Tips & instructions
    const tipRow = el("div", { className: "chip-row", style: "margin-top:8px;margin-bottom:8px;" });
    [0, 20, 30, 50].forEach((amt) => {
      tipRow.appendChild(el("button", {
        type: "button",
        className: `chip ${state.tipAmount === amt ? "active" : ""}`,
        text: amt === 0 ? "None" : `₹${amt}`,
        onClick: () => { state.tipAmount = amt; saveState(); renderCartDrawer(); updateHeader(); }
      }));
    });
    const instrInput = el("input", {
      type: "text",
      placeholder: "Delivery instructions (optional)",
      value: state.instructions || "",
      style: "width:100%;height:40px;padding:0 12px;border-radius:10px;border:1px solid var(--border);background:var(--bg);",
      onInput: (e) => { state.instructions = e.target.value; }
    });
    body.appendChild(el("div", { className: "card" }, [
      el("strong", { text: "Tip your delivery partner" }),
      tipRow,
      instrInput
    ]));

    // Payment Section — Cash on Delivery (COD) first & default (no UPI ID input!)
    const payCard = el("div", { className: "card stack-list" }, [
      el("div", { style: "display:flex;justify-content:space-between;align-items:center;" }, [
        el("strong", { text: "Payment Method" }),
        el("span", { className: "status-pill warn", text: "SANDBOX" })
      ])
    ]);
    [
      { id: "COD", title: "Cash on Delivery (COD)", sub: "Pay cash or QR at doorstep" },
      { id: "CARD", title: "Credit / Debit Card", sub: "Visa, Mastercard, RuPay" },
      { id: "WALLET", title: "HK Wallet", sub: "Instant 1-tap balance (₹1,250)" }
    ].forEach((m) => {
      const selected = state.paymentMethod === m.id;
      payCard.appendChild(el("label", {
        className: `pay-option ${selected ? "selected" : ""}`,
        onClick: () => { state.paymentMethod = m.id; saveState(); renderCartDrawer(); }
      }, [
        el("input", { type: "radio", name: "payMethod", checked: selected ? "checked" : null }),
        el("div", { style: "flex:1;" }, [
          el("strong", { text: m.title }),
          el("small", { text: m.sub })
        ])
      ]));
    });

    if (state.paymentMethod === "COD") {
      const prefRow = el("div", { className: "chip-row", style: "margin-bottom:0;" });
      ["Exact cash", "Change ₹500", "Pay via QR"].forEach((opt) => {
        prefRow.appendChild(el("button", {
          type: "button",
          className: `chip ${state.codPreference === opt ? "active" : ""}`,
          text: opt,
          onClick: () => { state.codPreference = opt; saveState(); renderCartDrawer(); }
        }));
      });
      payCard.appendChild(el("div", { className: "cod-panel" }, [
        el("span", { text: `No online charge now. Pay ${formatInr(pricing.total)} to your rider when the order arrives.` }),
        prefRow
      ]));
    }
    body.appendChild(payCard);

    // Bill Summary
    body.appendChild(el("div", { className: "card stack-list", style: "gap:6px;" }, [
      el("strong", { text: "Bill Details" }),
      el("div", { className: "bill-row" }, [el("span", { text: "Items total" }), el("span", { text: formatInr(pricing.subtotal) })]),
      el("div", { className: "bill-row" }, [el("span", { text: "Delivery fee" }), el("span", { text: pricing.deliveryFee === 0 ? "FREE" : formatInr(pricing.deliveryFee) })]),
      el("div", { className: "bill-row" }, [el("span", { text: "Handling fee" }), el("span", { text: formatInr(pricing.handlingFee) })]),
      pricing.promoDiscount > 0 ? el("div", { className: "bill-row" }, [el("span", { text: "Promo discount" }), el("span", { text: `-${formatInr(pricing.promoDiscount)}` })]) : null,
      pricing.tip > 0 ? el("div", { className: "bill-row" }, [el("span", { text: "Partner tip" }), el("span", { text: formatInr(pricing.tip) })]) : null,
      el("div", { className: "bill-row total" }, [el("span", { text: "Grand Total" }), el("span", { text: formatInr(pricing.total) })]),
      pricing.savings > 0 ? el("div", { style: "margin-top:6px;background:var(--primary-container);color:var(--on-primary-container);padding:8px 10px;border-radius:10px;font-size:0.82rem;font-weight:700;", text: `You're saving ${formatInr(pricing.savings)} on this order!` }) : null
    ]));

    footer.appendChild(el("button", {
      type: "button",
      className: "btn btn-primary full",
      text: state.paymentMethod === "COD"
        ? `Place Order (COD) • ${formatInr(pricing.total)}`
        : `Pay ${formatInr(pricing.total)} & Place Order`,
      onClick: () => placeOrder(lines, pricing)
    }));
  }

  function placeOrder(lines, pricing) {
    const addr = getActiveAddress();
    const orderNum = "HK-" + Math.floor(1000 + Math.random() * 9000);
    const id = Date.now();
    const isCod = state.paymentMethod === "COD";
    const payLabel = isCod ? "Cash on Delivery (COD)" : state.paymentMethod === "CARD" ? "Credit / Debit Card" : "HK Wallet";

    // Deduct stock
    lines.forEach(({ product, qty }) => {
      product.stockQty = Math.max(0, product.stockQty - qty);
    });

    const newOrder = {
      id,
      orderNumber: orderNum,
      items: lines.map(({ product, qty }) => ({ productId: product.id, qty })),
      itemsSummary: lines.map(({ product, qty }) => `${product.name} ×${qty}`).join(", "),
      total: pricing.total,
      paymentMethod: state.paymentMethod,
      paymentLabel: payLabel,
      paymentStatus: isCod ? "PAY ON DELIVERY" : "PAID",
      paymentRef: (isCod ? "COD-" : "TXN-") + orderNum,
      address: `${addr.label} • ${addr.street}`,
      instructions: isCod
        ? (state.instructions ? `${state.instructions} • COD: ${state.codPreference}` : `COD: ${state.codPreference}`)
        : (state.instructions || "Leave at doorstep"),
      status: "PLACED",
      driverName: "Arjun Mehta",
      driverVehicle: "E-Scooter • DL 8S HK 409",
      otp: String(Math.floor(1000 + Math.random() * 9000)),
      progress: 0.08,
      etaMinutes: addr.etaMins
    };

    state.orders.unshift(newOrder);
    state.selectedOrderId = id;
    state.cart = {};
    state.promoApplied = false;
    state.tipAmount = 0;
    state.instructions = "";
    saveState();
    closeCartDrawer();
    renderShopAll();
    updateHeader();
    showToast(`Order #${orderNum} placed (${payLabel})!`);
    switchView("track");
  }

  // Live Vector Map Canvas
  function drawMap() {
    const canvas = document.getElementById("deliveryMapCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(300, rect.width || 600);
    const h = rect.height || 360;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.scale(dpr, dpr);

    const cs = getComputedStyle(document.documentElement);
    const land = cs.getPropertyValue("--map-land").trim();
    const park = cs.getPropertyValue("--map-park").trim();
    const water = cs.getPropertyValue("--map-water").trim();
    const block = cs.getPropertyValue("--map-block").trim();
    const road = cs.getPropertyValue("--map-road").trim();
    const primary = cs.getPropertyValue("--primary").trim();

    ctx.fillStyle = land;
    ctx.fillRect(0, 0, w, h);

    // Park & lake
    ctx.fillStyle = park;
    ctx.beginPath();
    ctx.roundRect(w * 0.06, h * 0.14, w * 0.24, h * 0.28, 16);
    ctx.fill();
    ctx.beginPath();
    ctx.roundRect(w * 0.62, h * 0.56, w * 0.26, h * 0.26, 18);
    ctx.fill();

    ctx.fillStyle = water;
    ctx.beginPath();
    ctx.ellipse(w * 0.85, h * 0.22, w * 0.12, h * 0.11, 0, 0, Math.PI * 2);
    ctx.fill();

    // City blocks
    ctx.fillStyle = block;
    [[0.36, 0.08, 0.18, 0.18], [0.36, 0.34, 0.2, 0.2], [0.1, 0.52, 0.18, 0.24], [0.38, 0.64, 0.18, 0.2]].forEach(([x, y, bw, bh]) => {
      ctx.beginPath();
      ctx.roundRect(w * x, h * y, w * bw, h * bh, 8);
      ctx.fill();
    });

    // Roads
    ctx.strokeStyle = road;
    ctx.lineCap = "round";
    ctx.lineWidth = 14;
    ctx.beginPath();
    ctx.moveTo(0, h * 0.46); ctx.lineTo(w, h * 0.46);
    ctx.moveTo(w * 0.32, 0); ctx.lineTo(w * 0.32, h);
    ctx.moveTo(w * 0.62, 0); ctx.lineTo(w * 0.62, h);
    ctx.moveTo(0, h * 0.78); ctx.lineTo(w, h * 0.78);
    ctx.stroke();

    // Route curve from Dark Store #4 to Customer Drop
    const order = state.orders.find((o) => o.id === state.selectedOrderId) || state.orders[0];
    const progress = order ? Math.max(0.02, Math.min(1, order.progress || 0)) : 0.4;

    const pts = [
      [w * 0.18, h * 0.78],
      [w * 0.32, h * 0.78],
      [w * 0.32, h * 0.46],
      [w * 0.62, h * 0.46],
      [w * 0.62, h * 0.26],
      [w * 0.76, h * 0.26]
    ];

    ctx.strokeStyle = primary;
    ctx.globalAlpha = 0.28;
    ctx.lineWidth = 7;
    ctx.setLineDash([10, 8]);
    ctx.beginPath();
    pts.forEach(([px, py], i) => (i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py)));
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.globalAlpha = 1;

    // Interpolated scooter point
    const totalSegs = pts.length - 1;
    const scaled = progress * totalSegs;
    const segIdx = Math.min(totalSegs - 1, Math.floor(scaled));
    const localT = scaled - segIdx;
    const sx = pts[segIdx][0] + (pts[segIdx + 1][0] - pts[segIdx][0]) * localT;
    const sy = pts[segIdx][1] + (pts[segIdx + 1][1] - pts[segIdx][1]) * localT;

    // Active completed path
    ctx.strokeStyle = primary;
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i <= segIdx; i++) ctx.lineTo(pts[i][0], pts[i][1]);
    ctx.lineTo(sx, sy);
    ctx.stroke();

    // Street label
    ctx.fillStyle = cs.getPropertyValue("--text-muted").trim();
    ctx.font = "600 11px Plus Jakarta Sans, sans-serif";
    ctx.fillText("Emerald Ave", w * 0.41, h * 0.44);
    ctx.fillText("Central Park", w * 0.1, h * 0.29);

    // Store pin
    ctx.fillStyle = "#141815";
    ctx.beginPath(); ctx.arc(pts[0][0], pts[0][1], 13, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#facc15";
    ctx.font = "700 11px Outfit, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("HK", pts[0][0], pts[0][1] + 4);
    ctx.fillStyle = cs.getPropertyValue("--text").trim();
    ctx.fillText("Dark Store #4", pts[0][0], pts[0][1] + 28);

    // Drop pin
    ctx.fillStyle = primary;
    ctx.beginPath(); ctx.arc(pts[pts.length - 1][0], pts[pts.length - 1][1], 13, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#fff";
    ctx.fillText("🏠", pts[pts.length - 1][0], pts[pts.length - 1][1] + 4);
    ctx.fillStyle = cs.getPropertyValue("--text").trim();
    ctx.fillText("DROP", pts[pts.length - 1][0], pts[pts.length - 1][1] - 18);

    // Rider scooter marker
    ctx.fillStyle = "rgba(11, 143, 58, 0.22)";
    ctx.beginPath(); ctx.arc(sx, sy, 22, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#facc15";
    ctx.beginPath(); ctx.arc(sx, sy, 13, 0, Math.PI * 2); ctx.fill();
    ctx.fillText("🛵", sx, sy + 5);
    ctx.textAlign = "left";
  }

  function advanceOrder(orderId) {
    const order = state.orders.find((o) => o.id === orderId);
    if (!order || order.status === "DELIVERED" || order.status === "CANCELLED") return;
    const idx = ORDER_STEPS.indexOf(order.status);
    if (idx < ORDER_STEPS.length - 1) {
      order.status = ORDER_STEPS[idx + 1];
      order.progress = Math.min(1, (idx + 1) / (ORDER_STEPS.length - 1));
      order.etaMinutes = Math.max(0, 10 - (idx + 1) * 2.5);
      if (order.status === "DELIVERED") order.paymentStatus = "PAID";
      saveState();
      updateHeader();
      renderTrackView();
      renderDriverView();
      showToast(`Order #${order.orderNumber} → ${STEP_LABELS[order.status]}`);
    }
  }

  function cancelOrder(orderId) {
    const order = state.orders.find((o) => o.id === orderId);
    if (!order || order.status === "DELIVERED" || order.status === "CANCELLED") return;
    order.status = "CANCELLED";
    order.paymentStatus = order.paymentMethod === "COD" ? "CANCELLED" : "REFUND INITIATED";
    if (Array.isArray(order.items)) {
      order.items.forEach(({ productId, qty }) => {
        const prod = state.products.find((p) => p.id === productId);
        if (prod) prod.stockQty += qty;
      });
    }
    saveState();
    updateHeader();
    renderShopAll();
    renderTrackView();
    renderDriverView();
    showToast(`Order #${order.orderNumber} cancelled & items restocked`);
  }

  function toggleSimulation(orderId) {
    if (simTimer) {
      clearInterval(simTimer);
      simTimer = null;
      renderTrackView();
      return;
    }
    const order = state.orders.find((o) => o.id === orderId);
    if (!order || order.status === "DELIVERED" || order.status === "CANCELLED") return;
    simTimer = setInterval(() => {
      order.progress = Math.min(1, (order.progress || 0) + 0.08);
      order.etaMinutes = Math.max(0, Math.round((1 - order.progress) * 10));
      if (order.progress >= 1) {
        order.status = "DELIVERED";
        order.paymentStatus = "PAID";
        clearInterval(simTimer);
        simTimer = null;
        showToast(`Order #${order.orderNumber} delivered!`);
      } else if (order.progress >= 0.68) {
        order.status = "OUT_FOR_DELIVERY";
      } else if (order.progress >= 0.35) {
        order.status = "PICKED_UP";
      }
      saveState();
      updateHeader();
      renderTrackView();
    }, 900);
    renderTrackView();
  }

  function renderTrackView() {
    const selector = document.getElementById("orderSelectorRow");
    selector.replaceChildren();
    state.orders.forEach((o) => {
      selector.appendChild(el("button", {
        type: "button",
        className: `chip ${state.selectedOrderId === o.id ? "active" : ""}`,
        text: `#${o.orderNumber} • ${STEP_LABELS[o.status]}`,
        onClick: () => { state.selectedOrderId = o.id; saveState(); renderTrackView(); }
      }));
    });

    const wrap = document.getElementById("trackContent");
    wrap.replaceChildren();
    const order = state.orders.find((o) => o.id === state.selectedOrderId) || state.orders[0];
    if (!order) {
      wrap.appendChild(el("div", { className: "card" }, [
        el("h3", { text: "No active delivery" }),
        el("p", { className: "section-sub", text: "Place an order from the Shop tab to track your rider live." }),
        el("button", { type: "button", className: "btn btn-primary", style: "margin-top:12px", text: "Go to Shop", onClick: () => switchView("shop") })
      ]));
      return;
    }

    const activeIdx = ORDER_STEPS.indexOf(order.status);
    const mapCard = el("div", { className: "card" }, [
      el("div", { style: "display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;gap:8px;flex-wrap:wrap;" }, [
        el("div", {}, [
          el("h3", { text: `Order #${order.orderNumber}` }),
          el("span", { className: "section-sub", text: order.status === "DELIVERED" ? "Delivered to doorstep" : order.status === "CANCELLED" ? "Order cancelled" : `Arriving in ~${Math.ceil(order.etaMinutes)} mins` })
        ]),
        el("span", { className: `status-pill ${order.status === "CANCELLED" ? "danger" : order.paymentMethod === "COD" && order.status !== "DELIVERED" ? "warn" : ""}`, text: STEP_LABELS[order.status] })
      ]),
      el("canvas", { id: "deliveryMapCanvas", className: "map-canvas" }),
      el("div", { className: "progress-bar" }, [el("div", { className: "progress-fill", style: `width:${Math.round((order.progress || 0) * 100)}%` })]),
      el("div", { style: "display:flex;gap:10px;flex-wrap:wrap;" }, [
        order.status !== "DELIVERED" && order.status !== "CANCELLED"
          ? el("button", { type: "button", className: "btn btn-primary", text: simTimer ? "Pause Live Ride" : "▶ Play Live Ride", onClick: () => toggleSimulation(order.id) })
          : null,
        order.status !== "DELIVERED" && order.status !== "CANCELLED"
          ? el("button", { type: "button", className: "btn btn-outline", text: "Advance Status", onClick: () => advanceOrder(order.id) })
          : null,
        order.status !== "DELIVERED" && order.status !== "CANCELLED"
          ? el("button", { type: "button", className: "btn btn-danger", text: "Cancel Order", onClick: () => cancelOrder(order.id) })
          : null
      ])
    ]);

    const timeline = el("div", { className: "timeline" });
    ORDER_STEPS.forEach((step, idx) => {
      timeline.appendChild(el("div", { className: `timeline-step ${idx <= activeIdx ? "done" : ""} ${idx === activeIdx ? "current" : ""}` }, [
        el("span", { className: "step-dot" }),
        el("span", { text: STEP_LABELS[step] })
      ]));
    });

    const isPendingCod = order.paymentMethod === "COD" && order.paymentStatus === "PAY ON DELIVERY";
    const side = el("div", { className: "stack-list" }, [
      el("div", { className: "card" }, [
        el("h3", { text: "Delivery Partner" }),
        el("p", { style: "font-weight:700;margin-top:6px;", text: `${order.driverName} • ${order.driverVehicle}` }),
        el("p", { className: "section-sub", text: `Doorstep OTP: ${order.otp}` }),
        timeline
      ]),
      el("div", { className: "card stack-list", style: "gap:8px;" }, [
        el("h3", { text: "Order Receipt" }),
        el("p", { style: "font-size:0.9rem;", text: order.itemsSummary }),
        el("p", { className: "section-sub", text: `Deliver to: ${order.address}` }),
        el("div", { style: "display:flex;justify-content:space-between;align-items:center;border-top:1px solid var(--border);padding-top:10px;" }, [
          el("span", {
            className: `status-pill ${isPendingCod ? "warn" : ""}`,
            text: isPendingCod ? order.paymentLabel : `${order.paymentLabel} • ${order.paymentStatus}`
          }),
          el("strong", { text: formatInr(order.total) })
        ]),
        el("small", { className: "section-sub", text: `Ref: ${order.paymentRef}` })
      ])
    ]);

    wrap.appendChild(mapCard);
    wrap.appendChild(side);
    requestAnimationFrame(drawMap);
  }

  // Driver View
  function renderDriverView() {
    const toggle = document.getElementById("driverOnlineToggle");
    toggle.checked = state.driverOnline;
    document.getElementById("driverStatusLabel").textContent = state.driverOnline ? "Online" : "Offline";

    const active = state.orders.filter((o) => o.status !== "DELIVERED" && o.status !== "CANCELLED");
    const delivered = state.orders.filter((o) => o.status === "DELIVERED");
    const stats = document.getElementById("driverStats");
    stats.replaceChildren(
      el("div", { className: "stat-card" }, [el("small", { text: "Active Stops" }), el("strong", { text: String(active.length) })]),
      el("div", { className: "stat-card" }, [el("small", { text: "Completed Today" }), el("strong", { text: String(delivered.length) })]),
      el("div", { className: "stat-card" }, [el("small", { text: "COD To Collect" }), el("strong", { text: formatInr(active.filter((o) => o.paymentMethod === "COD").reduce((s, o) => s + o.total, 0)) })])
    );

    const list = document.getElementById("driverOrdersList");
    list.replaceChildren();
    if (active.length === 0) {
      list.appendChild(el("div", { className: "card" }, [
        el("h3", { text: "All caught up!" }),
        el("p", { className: "section-sub", text: "New grocery dispatch requests will appear here automatically." })
      ]));
      return;
    }

    active.forEach((order) => {
      const nextLabel = { PLACED: "Start Packing", PACKING: "Mark Picked Up", PICKED_UP: "Out for Delivery", OUT_FOR_DELIVERY: "Mark Delivered" }[order.status] || "Advance";
      list.appendChild(el("div", { className: "card stack-list", style: "gap:8px;" }, [
        el("div", { style: "display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;" }, [
          el("strong", { text: `Order #${order.orderNumber} • ${order.address}` }),
          el("span", { className: "status-pill", text: STEP_LABELS[order.status] })
        ]),
        el("p", { className: "section-sub", text: order.itemsSummary }),
        el("div", { className: `status-pill ${order.paymentMethod === "COD" ? "warn" : ""}`, text: order.paymentMethod === "COD" ? `Collect ${formatInr(order.total)} (Cash / QR)` : `PREPAID • ${formatInr(order.total)}` }),
        el("p", { style: "font-size:0.84rem;", text: `Notes: ${order.instructions || "None"}` }),
        el("div", { style: "display:flex;gap:10px;flex-wrap:wrap;" }, [
          el("button", { type: "button", className: "btn btn-primary", text: nextLabel, onClick: () => advanceOrder(order.id) }),
          el("button", { type: "button", className: "btn btn-outline", text: "Open Live Map", onClick: () => { state.selectedOrderId = order.id; saveState(); switchView("track"); } })
        ])
      ]));
    });
  }

  // Inventory View
  function renderInventoryView() {
    const low = state.products.filter((p) => p.stockQty > 0 && p.stockQty <= p.lowStock).length;
    const oos = state.products.filter((p) => p.stockQty === 0).length;
    const value = state.products.reduce((s, p) => s + p.price * p.stockQty, 0);

    document.getElementById("inventoryStats").replaceChildren(
      el("div", { className: "stat-card" }, [el("small", { text: "Total SKUs" }), el("strong", { text: String(state.products.length) })]),
      el("div", { className: "stat-card" }, [el("small", { text: "Low Stock" }), el("strong", { text: String(low) })]),
      el("div", { className: "stat-card" }, [el("small", { text: "Out of Stock" }), el("strong", { text: String(oos) })]),
      el("div", { className: "stat-card" }, [el("small", { text: "Stock Value" }), el("strong", { text: formatInr(value) })])
    );

    const q = inventoryQuery.trim().toLowerCase();
    const list = document.getElementById("inventoryList");
    list.replaceChildren();
    state.products
      .filter((p) => !q || `${p.name} ${p.category}`.toLowerCase().includes(q))
      .forEach((p) => {
        const badgeCls = p.stockQty === 0 ? "status-pill danger" : p.stockQty <= p.lowStock ? "status-pill warn" : "status-pill";
        const badgeTxt = p.stockQty === 0 ? "Out" : p.stockQty <= p.lowStock ? `Low (${p.stockQty})` : `${p.stockQty} in stock`;
        list.appendChild(el("div", { className: "inv-card" }, [
          el("img", { src: resolveImage(p.imageKey), alt: p.name, className: "inv-thumb", title: "Click to edit image & details", onClick: () => openProductModal(p) }),
          el("div", { className: "inv-body" }, [
            el("strong", { text: p.name }),
            el("div", { className: "product-unit", text: `${p.category} • ${formatInr(p.price)} • ${p.unit}` }),
            el("div", { className: "inv-actions" }, [
              el("span", { className: badgeCls, text: badgeTxt }),
              el("button", { type: "button", className: "mini-btn", text: "−", "aria-label": "Decrease stock", onClick: () => adjustStock(p.id, -1) }),
              el("button", { type: "button", className: "mini-btn", text: "+", "aria-label": "Increase stock", onClick: () => adjustStock(p.id, 1) }),
              el("button", { type: "button", className: "mini-btn", text: "Edit", onClick: () => openProductModal(p) })
            ])
          ])
        ]));
      });
  }

  function adjustStock(id, delta) {
    const p = state.products.find((x) => x.id === id);
    if (!p) return;
    p.stockQty = Math.max(0, p.stockQty + delta);
    saveState();
    updateHeader();
    renderInventoryView();
    renderShopAll();
  }

  // Address Modal
  function deleteAddress(addrId) {
    if (state.addresses.length <= 1) {
      showToast("Keep at least 1 delivery address");
      return;
    }
    const target = state.addresses.find((x) => x.id === addrId);
    state.addresses = state.addresses.filter((x) => x.id !== addrId);
    if (state.activeAddressId === addrId) {
      state.activeAddressId = state.addresses[0].id;
    }
    saveState();
    updateHeader();
    openAddressModal();
    if (!document.getElementById("cartDrawerBackdrop").classList.contains("hidden")) renderCartDrawer();
    showToast(target ? `Deleted ${target.label}` : "Address deleted");
  }

  function openAddressModal() {
    document.getElementById("addressModalBackdrop").classList.remove("hidden");
    const list = document.getElementById("addressList");
    list.replaceChildren();
    state.addresses.forEach((a) => {
      const isActive = a.id === state.activeAddressId;
      const canDelete = state.addresses.length > 1;
      list.appendChild(el("div", {
        className: `pay-option ${isActive ? "selected" : ""}`,
        style: "width:100%;align-items:center;"
      }, [
        el("button", {
          type: "button",
          style: "flex:1;text-align:left;min-width:0;display:flex;align-items:center;gap:10px;",
          onClick: () => {
            state.activeAddressId = a.id;
            saveState();
            updateHeader();
            document.getElementById("addressModalBackdrop").classList.add("hidden");
            if (!document.getElementById("cartDrawerBackdrop").classList.contains("hidden")) renderCartDrawer();
            showToast(`Delivering to ${a.label}`);
          }
        }, [
          el("div", { style: "flex:1;min-width:0;" }, [
            el("strong", { text: `${a.label} • ${a.etaMins} mins` }),
            el("small", { text: `${a.recipientName} — ${a.street}` })
          ]),
          el("span", { className: isActive ? "status-pill" : "product-unit", text: isActive ? "Active" : "Select" })
        ]),
        canDelete
          ? el("button", {
              type: "button",
              className: "mini-btn",
              style: "color:var(--danger);border-color:color-mix(in srgb, var(--danger) 35%, transparent);background:var(--danger-container);min-height:36px;",
              "aria-label": `Delete ${a.label} address`,
              title: "Delete address",
              text: "Delete",
              onClick: (e) => {
                e.stopPropagation();
                deleteAddress(a.id);
              }
            })
          : null
      ]));
    });
  }

  // Product Editor Modal (with Image Upload + URL + Presets)
  function openProductModal(product) {
    editingProductId = product ? product.id : null;
    uploadedImageDataUrl = product && product.imageKey && product.imageKey.startsWith("data:image/") ? product.imageKey : "";
    document.getElementById("productModalTitle").textContent = product ? "Edit SKU" : "Add New SKU";
    document.getElementById("prodNameInput").value = product ? product.name : "";
    document.getElementById("prodUnitInput").value = product ? product.unit : "500 g";
    document.getElementById("prodCategorySelect").value = product ? product.category : "Produce";
    document.getElementById("prodStockInput").value = product ? product.stockQty : 12;
    document.getElementById("prodPriceInput").value = product ? product.price : 99;
    document.getElementById("prodMrpInput").value = product ? product.mrp : 120;
    document.getElementById("prodDescInput").value = product ? product.description : "";
    document.getElementById("prodImageUrlInput").value = product && product.imageKey && product.imageKey.startsWith("http") ? product.imageKey : "";
    document.getElementById("prodPresetSelect").value = product && IMAGE_PRESETS[product.imageKey] ? product.imageKey : "produce";
    document.getElementById("prodImgPreview").src = resolveImage(product ? product.imageKey : "produce");
    document.getElementById("productDeleteBtn").classList.toggle("hidden", !product);
    document.getElementById("productModalBackdrop").classList.remove("hidden");
  }

  // Wire Event Listeners
  function initEvents() {
    document.querySelectorAll("[data-nav]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        switchView(btn.getAttribute("data-nav"));
      });
    });

    document.querySelectorAll("[data-category-jump]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCategory = btn.getAttribute("data-category-jump");
        renderShopAll();
        document.getElementById("searchInput").scrollIntoView({ behavior: "smooth", block: "center" });
      });
    });

    document.getElementById("heroDealsBtn").addEventListener("click", () => {
      document.getElementById("lightning-deals").scrollIntoView({ behavior: "smooth" });
    });
    document.getElementById("heroTrackBtn").addEventListener("click", () => switchView("track"));

    document.getElementById("themeToggleBtn").addEventListener("click", () => {
      state.theme = state.theme === "dark" ? "light" : "dark";
      saveState();
      applyTheme();
    });

    document.getElementById("searchInput").addEventListener("input", (e) => {
      searchQuery = e.target.value;
      renderShopAll();
    });
    document.getElementById("sortSelect").addEventListener("change", (e) => {
      sortMode = e.target.value;
      renderShopAll();
    });

    document.getElementById("cartOpenBtn").addEventListener("click", openCartDrawer);
    document.getElementById("cartCloseBtn").addEventListener("click", closeCartDrawer);
    document.getElementById("cartDrawerBackdrop").addEventListener("click", (e) => {
      if (e.target.id === "cartDrawerBackdrop") closeCartDrawer();
    });

    document.getElementById("addressTriggerBtn").addEventListener("click", openAddressModal);
    document.getElementById("addressCloseBtn").addEventListener("click", () => document.getElementById("addressModalBackdrop").classList.add("hidden"));
    document.getElementById("addressModalBackdrop").addEventListener("click", (e) => {
      if (e.target.id === "addressModalBackdrop") document.getElementById("addressModalBackdrop").classList.add("hidden");
    });
    document.getElementById("newAddressForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const newAddr = {
        id: Date.now(),
        label: document.getElementById("addrLabelInput").value.trim(),
        recipientName: document.getElementById("addrNameInput").value.trim(),
        street: document.getElementById("addrStreetInput").value.trim(),
        landmark: document.getElementById("addrLandmarkInput").value.trim(),
        etaMins: 10
      };
      state.addresses.push(newAddr);
      state.activeAddressId = newAddr.id;
      saveState();
      e.target.reset();
      updateHeader();
      document.getElementById("addressModalBackdrop").classList.add("hidden");
      showToast(`Added ${newAddr.label} address`);
    });

    document.getElementById("driverOnlineToggle").addEventListener("change", (e) => {
      state.driverOnline = e.target.checked;
      saveState();
      document.getElementById("driverStatusLabel").textContent = state.driverOnline ? "Online" : "Offline";
      showToast(state.driverOnline ? "Driver is Online" : "Driver is Offline");
    });

    document.getElementById("inventorySearchInput").addEventListener("input", (e) => {
      inventoryQuery = e.target.value;
      renderInventoryView();
    });
    document.getElementById("restockLowBtn").addEventListener("click", () => {
      let count = 0;
      state.products.forEach((p) => {
        if (p.stockQty <= p.lowStock) {
          p.stockQty += 15;
          count++;
        }
      });
      saveState();
      updateHeader();
      renderInventoryView();
      renderShopAll();
      showToast(count > 0 ? `Restocked ${count} low-stock SKUs (+15 each)` : "All SKUs already stocked!");
    });
    document.getElementById("addProductBtn").addEventListener("click", () => openProductModal(null));
    document.getElementById("productCloseBtn").addEventListener("click", () => document.getElementById("productModalBackdrop").classList.add("hidden"));
    document.getElementById("productModalBackdrop").addEventListener("click", (e) => {
      if (e.target.id === "productModalBackdrop") document.getElementById("productModalBackdrop").classList.add("hidden");
    });

    document.getElementById("prodImageFile").addEventListener("change", (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === "string") {
          uploadedImageDataUrl = reader.result;
          document.getElementById("prodImgPreview").src = uploadedImageDataUrl;
          document.getElementById("prodImageUrlInput").value = "";
        }
      };
      reader.readAsDataURL(file);
    });

    document.getElementById("prodImageUrlInput").addEventListener("input", (e) => {
      const val = e.target.value.trim();
      if (val.startsWith("https://") || val.startsWith("http://")) {
        uploadedImageDataUrl = "";
        document.getElementById("prodImgPreview").src = val;
      }
    });

    document.getElementById("prodPresetSelect").addEventListener("change", (e) => {
      uploadedImageDataUrl = "";
      document.getElementById("prodImageUrlInput").value = "";
      document.getElementById("prodImgPreview").src = resolveImage(e.target.value);
    });

    document.getElementById("productDeleteBtn").addEventListener("click", () => {
      if (editingProductId == null) return;
      state.products = state.products.filter((p) => p.id !== editingProductId);
      delete state.cart[editingProductId];
      saveState();
      document.getElementById("productModalBackdrop").classList.add("hidden");
      updateHeader();
      renderInventoryView();
      renderShopAll();
      showToast("SKU deleted");
    });

    document.getElementById("productForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const urlVal = document.getElementById("prodImageUrlInput").value.trim();
      const imageKey = uploadedImageDataUrl || ((urlVal.startsWith("https://") || urlVal.startsWith("http://")) ? urlVal : document.getElementById("prodPresetSelect").value);

      const payload = {
        name: document.getElementById("prodNameInput").value.trim(),
        unit: document.getElementById("prodUnitInput").value.trim(),
        category: document.getElementById("prodCategorySelect").value,
        stockQty: Math.max(0, Number(document.getElementById("prodStockInput").value || 0)),
        lowStock: 6,
        price: Math.max(1, Number(document.getElementById("prodPriceInput").value || 1)),
        mrp: Math.max(1, Number(document.getElementById("prodMrpInput").value || 1)),
        description: document.getElementById("prodDescInput").value.trim(),
        imageKey,
        rating: 4.8
      };

      if (editingProductId != null) {
        const existing = state.products.find((p) => p.id === editingProductId);
        if (existing) Object.assign(existing, payload);
        showToast("Product updated");
      } else {
        state.products.unshift({ id: Date.now(), ...payload });
        showToast("New SKU added to inventory");
      }
      saveState();
      document.getElementById("productModalBackdrop").classList.add("hidden");
      updateHeader();
      renderInventoryView();
      renderShopAll();
    });

    window.addEventListener("resize", () => {
      if (activeView === "track") drawMap();
    });
  }

  applyTheme();
  initEvents();
  updateHeader();
  renderShopAll();
})();
