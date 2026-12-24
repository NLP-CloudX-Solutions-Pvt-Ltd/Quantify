(() => {
  const { heroSlides, products: initialProducts, promoCodes } = window.CLOUDX_DATA;
  const STORAGE_KEY = "nlp_cloudx_store_v1";

  const defaultState = {
    location: "Bengaluru 560001",
    user: null, // { name, email }
    cart: [], // [{ productId, variantIndex, qty }]
    savedForLater: [], // [{ productId, variantIndex }]
    wishlist: [], // [productId]
    orders: [], // [{ id, date, items, total, address, paymentMethod, status }]
    promoCode: null,
    customReviews: {}, // { [productId]: [{ author, rating, date, comment }] }
    filters: {
      search: "",
      category: "all",
      priceRange: "all",
      minRating: 0,
      primeOnly: false,
      dealsOnly: false,
      bestSellersOnly: false,
      inStockOnly: false,
      sort: "featured"
    }
  };

  let state = loadState();
  let heroIndex = 0;
  let heroTimer = null;

  // Helpers
  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(defaultState);
      const parsed = JSON.parse(raw);
      return {
        ...structuredClone(defaultState),
        ...parsed,
        filters: { ...defaultState.filters, ...(parsed.filters || {}) }
      };
    } catch {
      return structuredClone(defaultState);
    }
  }

  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function formatMoney(num) {
    return `$${Number(num).toFixed(2)}`;
  }

  function getProductById(id) {
    return initialProducts.find((p) => p.id === id);
  }

  function getProductReviews(product) {
    const extra = state.customReviews[product.id] || [];
    return [...extra, ...product.reviews];
  }

  function getEffectiveRating(product) {
    const extra = state.customReviews[product.id] || [];
    if (extra.length === 0) return { rating: product.rating, count: product.reviewsCount };
    const totalScore = product.rating * product.reviewsCount + extra.reduce((acc, r) => acc + r.rating, 0);
    const totalCount = product.reviewsCount + extra.length;
    return { rating: Number((totalScore / totalCount).toFixed(1)), count: totalCount };
  }

  function getVariantPrice(product, variantIndex = 0) {
    const variant = product.variants[variantIndex] || product.variants[0];
    return product.price + (variant ? variant.priceDelta : 0);
  }

  function getDiscountPercent(product) {
    if (!product.originalPrice || product.originalPrice <= product.price) return 0;
    return Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);
  }

  function renderStars(rating) {
    const full = Math.floor(rating);
    const half = rating - full >= 0.4 ? 1 : 0;
    const empty = 5 - full - half;
    return "★".repeat(full) + (half ? "★" : "") + "☆".repeat(empty);
  }

  function showToast(message) {
    const container = document.getElementById("toastContainer");
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(() => {
      toast.remove();
    }, 3000);
  }

  // Modal & Drawer Management
  function closeAllOverlays() {
    document.querySelectorAll(".modal, .cart-drawer").forEach((el) => {
      el.hidden = true;
    });
    document.getElementById("backdrop").hidden = true;
    document.body.style.overflow = "";
  }

  function openOverlay(id) {
    closeAllOverlays();
    const el = document.getElementById(id);
    if (!el) return;
    el.hidden = false;
    document.getElementById("backdrop").hidden = false;
    document.body.style.overflow = "hidden";
  }

  // Hero Carousel
  function renderHero() {
    const slidesEl = document.getElementById("heroSlides");
    const dotsEl = document.getElementById("heroDots");

    slidesEl.innerHTML = heroSlides
      .map(
        (slide, idx) => `
      <div class="hero-slide" style="background: ${slide.gradient}">
        <div class="hero-slide-inner">
          <div>
            <span class="hero-pill">${escapeHtml(slide.pill)}</span>
            <h1>${escapeHtml(slide.title)}</h1>
            <p>${escapeHtml(slide.subtitle)}</p>
            <div class="hero-cta-row">
              <button class="btn btn-primary btn-lg hero-action-btn" data-slide-idx="${idx}">${escapeHtml(slide.ctaText)}</button>
              <button class="btn btn-outline btn-lg" onclick="document.getElementById('catalogSection').scrollIntoView({behavior:'smooth'})">Browse All</button>
            </div>
          </div>
          <div class="hero-visual-box">${slide.svg}</div>
        </div>
      </div>`
      )
      .join("");

    dotsEl.innerHTML = heroSlides
      .map((_, i) => `<button class="hero-dot ${i === 0 ? "active" : ""}" data-dot="${i}" aria-label="Slide ${i + 1}"></button>`)
      .join("");

    slidesEl.querySelectorAll(".hero-action-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const slide = heroSlides[Number(btn.dataset.slideIdx)];
        resetFilters(false);
        if (slide.actionType === "category") {
          state.filters.category = slide.actionValue;
        } else if (slide.actionType === "deals") {
          state.filters.dealsOnly = true;
        }
        syncFilterInputs();
        renderCatalog();
        document.getElementById("catalogSection").scrollIntoView({ behavior: "smooth" });
      });
    });

    dotsEl.querySelectorAll(".hero-dot").forEach((dot) => {
      dot.addEventListener("click", () => goToSlide(Number(dot.dataset.dot)));
    });

    startHeroAutoplay();
  }

  function goToSlide(index) {
    heroIndex = (index + heroSlides.length) % heroSlides.length;
    document.getElementById("heroSlides").style.transform = `translateX(-${heroIndex * 100}%)`;
    document.querySelectorAll(".hero-dot").forEach((d, idx) => {
      d.classList.toggle("active", idx === heroIndex);
    });
    startHeroAutoplay();
  }

  function startHeroAutoplay() {
    clearInterval(heroTimer);
    heroTimer = setInterval(() => goToSlide(heroIndex + 1), 6000);
  }

  // Deal Countdown Timer
  function startDealCountdown() {
    let seconds = 4 * 3600 + 42 * 60 + 19;
    const timerEl = document.getElementById("dealTimer");
    setInterval(() => {
      seconds = seconds > 0 ? seconds - 1 : 4 * 3600;
      const hrs = String(Math.floor(seconds / 3600)).padStart(2, "0");
      const mins = String(Math.floor((seconds % 3600) / 60)).padStart(2, "0");
      const secs = String(seconds % 60).padStart(2, "0");
      timerEl.textContent = `${hrs}:${mins}:${secs}`;
    }, 1000);
  }

  // Deals Horizontal Strip
  function renderDealsStrip() {
    const dealsStrip = document.getElementById("dealsStrip");
    const deals = initialProducts.filter((p) => p.isDeal);
    dealsStrip.innerHTML = deals
      .map((p) => {
        const pct = getDiscountPercent(p);
        return `
        <article class="deal-mini-card" data-product-id="${p.id}">
          <div class="deal-mini-img">${p.svg}</div>
          <div class="deal-mini-badge-row">
            <span class="deal-pct">${pct}% off</span>
            <span class="deal-label">Limited Deal</span>
          </div>
          <div class="deal-mini-title">${escapeHtml(p.title)}</div>
          <div class="product-price-row">
            <span class="price-current" style="font-size:16px">${formatMoney(p.price)}</span>
            <span class="price-original">${formatMoney(p.originalPrice)}</span>
          </div>
        </article>`;
      })
      .join("");

    dealsStrip.querySelectorAll(".deal-mini-card").forEach((card) => {
      card.addEventListener("click", () => openProductModal(card.dataset.productId));
    });
  }

  // Filtering & Sorting
  function getFilteredProducts() {
    const f = state.filters;
    let list = initialProducts.filter((p) => {
      if (f.category !== "all" && p.category !== f.category) return false;
      if (f.search.trim()) {
        const q = f.search.trim().toLowerCase();
        const hay = `${p.title} ${p.category} ${p.specs.join(" ")}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      if (f.priceRange !== "all") {
        const [min, max] = f.priceRange.split("-").map(Number);
        if (p.price < min || p.price > max) return false;
      }
      if (f.minRating > 0 && getEffectiveRating(p).rating < f.minRating) return false;
      if (f.primeOnly && !p.prime) return false;
      if (f.dealsOnly && !p.isDeal) return false;
      if (f.bestSellersOnly && !p.isBestSeller) return false;
      if (f.inStockOnly && p.stock <= 0) return false;
      return true;
    });

    switch (f.sort) {
      case "price-asc":
        list.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        list.sort((a, b) => b.price - a.price);
        break;
      case "rating-desc":
        list.sort((a, b) => getEffectiveRating(b).rating - getEffectiveRating(a).rating);
        break;
      case "discount-desc":
        list.sort((a, b) => getDiscountPercent(b) - getDiscountPercent(a));
        break;
      default:
        break;
    }

    return list;
  }

  function renderActiveFilterChips() {
    const f = state.filters;
    const chips = [];
    if (f.search) chips.push({ key: "search", label: `Search: "${f.search}"` });
    if (f.category !== "all") chips.push({ key: "category", label: f.category });
    if (f.priceRange !== "all") chips.push({ key: "priceRange", label: `Price: $${f.priceRange}` });
    if (f.minRating > 0) chips.push({ key: "minRating", label: `${f.minRating}★ & Up` });
    if (f.primeOnly) chips.push({ key: "primeOnly", label: "CloudX Prime" });
    if (f.dealsOnly) chips.push({ key: "dealsOnly", label: "Today's Deals" });
    if (f.bestSellersOnly) chips.push({ key: "bestSellersOnly", label: "Best Sellers" });
    if (f.inStockOnly) chips.push({ key: "inStockOnly", label: "In Stock" });

    const container = document.getElementById("activeFilterChips");
    container.innerHTML = chips
      .map((c) => `<button class="filter-chip" data-clear-key="${c.key}">${escapeHtml(c.label)} &times;</button>`)
      .join("");

    container.querySelectorAll(".filter-chip").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.dataset.clearKey;
        if (key === "category" || key === "priceRange") state.filters[key] = "all";
        else if (key === "minRating") state.filters[key] = 0;
        else if (key === "search") state.filters[key] = "";
        else state.filters[key] = false;
        syncFilterInputs();
        renderCatalog();
      });
    });
  }

  function syncFilterInputs() {
    const f = state.filters;
    document.getElementById("searchInput").value = f.search;
    document.getElementById("searchClearBtn").hidden = !f.search;
    document.getElementById("searchCategory").value = f.category;
    document.getElementById("sortSelect").value = f.sort;

    const catRadio = document.querySelector(`input[name="filterCategory"][value="${f.category}"]`);
    if (catRadio) catRadio.checked = true;

    const priceRadio = document.querySelector(`input[name="filterPrice"][value="${f.priceRange}"]`);
    if (priceRadio) priceRadio.checked = true;

    const ratingRadio = document.querySelector(`input[name="filterRating"][value="${f.minRating}"]`);
    if (ratingRadio) ratingRadio.checked = true;

    document.getElementById("filterPrimeOnly").checked = f.primeOnly;
    document.getElementById("filterDealsOnly").checked = f.dealsOnly;
    document.getElementById("filterInStockOnly").checked = f.inStockOnly;

    document.querySelectorAll(".sub-nav-link").forEach((link) => {
      const cat = link.dataset.category;
      const filt = link.dataset.filter;
      let active = false;
      if (cat && !f.dealsOnly && !f.bestSellersOnly && cat === f.category) active = true;
      if (filt === "deals" && f.dealsOnly) active = true;
      if (filt === "bestsellers" && f.bestSellersOnly) active = true;
      link.classList.toggle("active", active);
    });
  }

  function resetFilters(rerender = true) {
    state.filters = { ...defaultState.filters };
    syncFilterInputs();
    if (rerender) renderCatalog();
  }

  function renderCatalog() {
    saveState();
    const list = getFilteredProducts();
    const grid = document.getElementById("productGrid");
    const emptyState = document.getElementById("emptyState");
    const summary = document.getElementById("resultsSummary");

    summary.textContent = `Showing ${list.length} of ${initialProducts.length} products`;
    renderActiveFilterChips();

    if (list.length === 0) {
      grid.innerHTML = "";
      emptyState.hidden = false;
      return;
    }

    emptyState.hidden = true;
    grid.innerHTML = list
      .map((p) => {
        const pct = getDiscountPercent(p);
        const eff = getEffectiveRating(p);
        const wished = state.wishlist.includes(p.id);
        const badgeClass = p.badgeType ? `badge-${p.badgeType}` : "";
        return `
        <article class="product-card" data-id="${p.id}">
          <div>
            <div class="product-card-top">
              ${p.badge ? `<span class="product-badge ${badgeClass}">${escapeHtml(p.badge)}</span>` : "<span></span>"}
              <button class="wishlist-heart ${wished ? "active" : ""}" data-wishlist-id="${p.id}" aria-label="Save to wishlist" title="Save to wishlist">
                ${wished ? "♥" : "♡"}
              </button>
            </div>
            <div class="product-thumb" data-open-id="${p.id}">
              ${p.svg}
            </div>
            <div class="product-category-label">${escapeHtml(p.category)}</div>
            <h3 class="product-title" data-open-id="${p.id}">${escapeHtml(p.title)}</h3>
            <div class="product-rating-row">
              <span class="stars" title="${eff.rating} out of 5">${renderStars(eff.rating)}</span>
              <span class="review-count">${eff.rating} (${eff.count})</span>
            </div>
            <div class="product-price-row">
              <span class="price-current">${formatMoney(p.price)}</span>
              ${p.originalPrice > p.price ? `<span class="price-original">${formatMoney(p.originalPrice)}</span>` : ""}
              ${pct > 0 ? `<span class="price-discount">Save ${pct}%</span>` : ""}
            </div>
            <div class="delivery-meta">
              ${
                p.stock > 0
                  ? `${p.prime ? `<span class="prime-tag">CloudX Prime</span> · ` : ""}FREE delivery to <strong>${escapeHtml(state.location.split(" ")[0])}</strong>`
                  : `<span class="stock-out">Currently out of stock</span>`
              }
            </div>
          </div>
          <div class="card-actions">
            <button class="btn btn-primary btn-block add-cart-quick" data-add-id="${p.id}" ${p.stock <= 0 ? "disabled" : ""}>
              ${p.stock > 0 ? "Add to Cart" : "Out of Stock"}
            </button>
            <button class="btn btn-outline quick-view-btn" data-open-id="${p.id}">Details</button>
          </div>
        </article>`;
      })
      .join("");

    grid.querySelectorAll("[data-open-id]").forEach((el) => {
      el.addEventListener("click", () => openProductModal(el.dataset.openId));
    });
    grid.querySelectorAll(".add-cart-quick").forEach((btn) => {
      btn.addEventListener("click", () => addToCart(btn.dataset.addId, 0, 1));
    });
    grid.querySelectorAll("[data-wishlist-id]").forEach((btn) => {
      btn.addEventListener("click", () => toggleWishlist(btn.dataset.wishlistId));
    });
  }

  // Product Detail Modal
  function openProductModal(productId) {
    const p = getProductById(productId);
    if (!p) return;

    let selectedVariant = 0;
    const body = document.getElementById("productModalBody");

    function renderModalContent() {
      const eff = getEffectiveRating(p);
      const reviews = getProductReviews(p);
      const currentPrice = getVariantPrice(p, selectedVariant);
      const wished = state.wishlist.includes(p.id);

      body.innerHTML = `
        <div class="product-modal-grid">
          <div>
            <div class="modal-preview-box">${p.svg}</div>
          </div>
          <div>
            <div class="product-category-label">${escapeHtml(p.category)} · QUIKLY</div>
            <h2 id="modalProductTitle" style="font-size:22px;margin-bottom:8px;">${escapeHtml(p.title)}</h2>
            <div class="product-rating-row">
              <span class="stars">${renderStars(eff.rating)}</span>
              <span class="review-count">${eff.rating} out of 5 (${eff.count} ratings)</span>
            </div>
            <div class="product-price-row" style="margin:10px 0;">
              <span class="price-current" style="font-size:26px;">${formatMoney(currentPrice)}</span>
              ${p.originalPrice > p.price ? `<span class="price-original">${formatMoney(p.originalPrice + p.variants[selectedVariant].priceDelta)}</span>` : ""}
            </div>
            <p class="delivery-meta">
              ${
                p.stock > 0
                  ? `<strong style="color:var(--success-green);">In Stock (${p.stock} available)</strong> · Ships to <strong>${escapeHtml(state.location)}</strong>`
                  : `<span class="stock-out">Currently Out of Stock</span>`
              }
            </p>

            <div class="variant-group">
              <label>Configuration / Edition:</label>
              <div class="variant-pills">
                ${p.variants
                  .map(
                    (v, i) => `
                  <button type="button" class="variant-pill ${i === selectedVariant ? "active" : ""}" data-variant="${i}">
                    ${escapeHtml(v.name)} ${v.priceDelta > 0 ? `(+$${v.priceDelta})` : ""}
                  </button>`
                  )
                  .join("")}
              </div>
            </div>

            <ul class="specs-list">
              ${p.specs.map((s) => `<li>${escapeHtml(s)}</li>`).join("")}
            </ul>

            <div class="modal-buy-row">
              <label for="modalQty" style="font-size:13px;font-weight:600;">Qty:</label>
              <select id="modalQty" class="sort-select" ${p.stock <= 0 ? "disabled" : ""}>
                ${[1, 2, 3, 4, 5].map((n) => `<option value="${n}">${n}</option>`).join("")}
              </select>
              <button class="btn btn-primary btn-lg" id="modalAddCartBtn" ${p.stock <= 0 ? "disabled" : ""}>Add to Cart</button>
              <button class="btn btn-buy-now btn-lg" id="modalBuyNowBtn" ${p.stock <= 0 ? "disabled" : ""}>Buy Now</button>
              <button class="btn btn-outline" id="modalWishlistBtn">${wished ? "♥ Saved" : "♡ Wishlist"}</button>
            </div>
          </div>
        </div>

        <div class="modal-reviews-section">
          <h3>Customer Reviews (${reviews.length} written)</h3>
          <div class="reviews-grid">
            <div>
              ${
                reviews.length === 0
                  ? `<p class="modal-sub">No written reviews yet. Be the first to review this product!</p>`
                  : reviews
                      .map(
                        (r) => `
                <div class="review-card">
                  <div class="review-card-head">
                    <strong>${escapeHtml(r.author)}</strong>
                    <span>${escapeHtml(r.date)}</span>
                  </div>
                  <div class="stars" style="font-size:12px;margin-bottom:4px;">${renderStars(r.rating)}</div>
                  <p style="font-size:13px;">${escapeHtml(r.comment)}</p>
                </div>`
                      )
                      .join("")
              }
            </div>
            <form id="writeReviewForm" class="stack-form">
              <h4>Write a customer review</h4>
              <label for="reviewAuthor">Your Name</label>
              <input id="reviewAuthor" type="text" value="${escapeHtml(state.user ? state.user.name : "")}" placeholder="Your name" required />
              <label for="reviewRating">Rating</label>
              <select id="reviewRating">
                <option value="5">5 Stars — Excellent</option>
                <option value="4">4 Stars — Very Good</option>
                <option value="3">3 Stars — Average</option>
                <option value="2">2 Stars — Fair</option>
                <option value="1">1 Star — Poor</option>
              </select>
              <label for="reviewComment">Review</label>
              <textarea id="reviewComment" rows="3" placeholder="Share your experience with this QUIKLY item..." required></textarea>
              <button type="submit" class="btn btn-dark">Submit Review</button>
            </form>
          </div>
        </div>`;

      body.querySelectorAll(".variant-pill").forEach((pill) => {
        pill.addEventListener("click", () => {
          selectedVariant = Number(pill.dataset.variant);
          renderModalContent();
        });
      });

      const qtySelect = document.getElementById("modalQty");
      document.getElementById("modalAddCartBtn")?.addEventListener("click", () => {
        addToCart(p.id, selectedVariant, Number(qtySelect.value));
      });

      document.getElementById("modalBuyNowBtn")?.addEventListener("click", () => {
        addToCart(p.id, selectedVariant, Number(qtySelect.value), false);
        openCheckoutModal();
      });

      document.getElementById("modalWishlistBtn")?.addEventListener("click", () => {
        toggleWishlist(p.id);
        renderModalContent();
      });

      document.getElementById("writeReviewForm")?.addEventListener("submit", (e) => {
        e.preventDefault();
        const author = document.getElementById("reviewAuthor").value.trim() || "Verified Buyer";
        const rating = Number(document.getElementById("reviewRating").value);
        const comment = document.getElementById("reviewComment").value.trim();
        if (!comment) return;
        const today = new Date().toISOString().slice(0, 10);
        if (!state.customReviews[p.id]) state.customReviews[p.id] = [];
        state.customReviews[p.id].unshift({ author, rating, date: today, comment });
        saveState();
        renderCatalog();
        renderModalContent();
        showToast("Thank you! Your review has been posted.");
      });
    }

    renderModalContent();
    openOverlay("productModal");
  }

  // Wishlist
  function toggleWishlist(productId) {
    const idx = state.wishlist.indexOf(productId);
    if (idx === -1) {
      state.wishlist.push(productId);
      showToast("Saved to your Wishlist");
    } else {
      state.wishlist.splice(idx, 1);
      showToast("Removed from Wishlist");
    }
    saveState();
    updateHeaderBadges();
    renderCatalog();
  }

  function openWishlistModal() {
    const body = document.getElementById("wishlistModalBody");
    if (state.wishlist.length === 0) {
      body.innerHTML = `<p class="modal-sub" style="margin-top:16px;">Your wishlist is empty. Click the heart icon on any product to save it here.</p>`;
    } else {
      body.innerHTML = state.wishlist
        .map((id) => {
          const p = getProductById(id);
          if (!p) return "";
          return `
          <div class="order-card" style="display:flex;align-items:center;justify-content:space-between;gap:12px;">
            <div style="display:flex;align-items:center;gap:12px;">
              <div class="cart-item-thumb">${p.svg}</div>
              <div>
                <div style="font-weight:600;font-size:14px;">${escapeHtml(p.title)}</div>
                <div style="font-weight:700;color:var(--text-main);">${formatMoney(p.price)}</div>
              </div>
            </div>
            <div style="display:flex;gap:8px;flex-shrink:0;">
              <button class="btn btn-primary btn-sm" data-wish-add="${p.id}" ${p.stock <= 0 ? "disabled" : ""}>Add to Cart</button>
              <button class="btn btn-outline btn-sm" data-wish-rm="${p.id}">Remove</button>
            </div>
          </div>`;
        })
        .join("");

      body.querySelectorAll("[data-wish-add]").forEach((btn) => {
        btn.addEventListener("click", () => {
          addToCart(btn.dataset.wishAdd, 0, 1);
        });
      });
      body.querySelectorAll("[data-wish-rm]").forEach((btn) => {
        btn.addEventListener("click", () => {
          toggleWishlist(btn.dataset.wishRm);
          openWishlistModal();
        });
      });
    }
    openOverlay("wishlistModal");
  }

  // Cart & Promo Calculations
  function addToCart(productId, variantIndex = 0, qty = 1, notify = true) {
    const p = getProductById(productId);
    if (!p || p.stock <= 0) return;

    const existing = state.cart.find((c) => c.productId === productId && c.variantIndex === variantIndex);
    if (existing) {
      existing.qty = Math.min(10, existing.qty + qty);
    } else {
      state.cart.push({ productId, variantIndex, qty });
    }
    saveState();
    updateHeaderBadges();
    renderCartDrawer();
    if (notify) showToast(`Added "${p.title.slice(0, 32)}..." to Cart`);
  }

  function calculateCartTotals(expressShipping = false) {
    const subtotal = state.cart.reduce((sum, item) => {
      const p = getProductById(item.productId);
      return p ? sum + getVariantPrice(p, item.variantIndex) * item.qty : sum;
    }, 0);

    let discount = 0;
    let promoValid = false;
    if (state.promoCode && promoCodes[state.promoCode]) {
      const promo = promoCodes[state.promoCode];
      if (subtotal >= promo.minSubtotal) {
        promoValid = true;
        discount = promo.type === "percent" ? (subtotal * promo.value) / 100 : promo.value;
        discount = Math.min(discount, subtotal);
      }
    }

    const afterDiscount = Math.max(0, subtotal - discount);
    let shipping = 0;
    if (state.cart.length > 0) {
      if (expressShipping) shipping = 9.99;
      else shipping = subtotal >= 50 ? 0 : 6.99;
    }

    return {
      subtotal,
      discount,
      promoValid,
      shipping,
      total: afterDiscount + shipping
    };
  }

  function renderCartDrawer() {
    const itemsList = document.getElementById("cartItemsList");
    const savedSection = document.getElementById("savedLaterSection");
    const savedList = document.getElementById("savedLaterList");
    const footer = document.getElementById("cartDrawerFooter");
    const shippingBar = document.getElementById("freeShippingBar");

    const totalItems = state.cart.reduce((sum, i) => sum + i.qty, 0);
    document.getElementById("drawerCartCount").textContent = `(${totalItems})`;

    const totals = calculateCartTotals();

    if (totals.subtotal >= 50) {
      shippingBar.innerHTML = `✓ Your order qualifies for <strong>FREE CloudX Express Shipping</strong>`;
    } else {
      const remaining = Math.max(0, 50 - totals.subtotal);
      shippingBar.innerHTML = `Add <strong>${formatMoney(remaining)}</strong> more for FREE CloudX Express Shipping`;
    }

    if (state.cart.length === 0) {
      itemsList.innerHTML = `
        <div style="text-align:center;padding:32px 12px;color:var(--text-muted);">
          <div style="font-size:36px;margin-bottom:8px;">🛒</div>
          <p style="font-weight:600;color:var(--text-main);">Your QUIKLY Cart is empty</p>
          <p style="font-size:13px;margin-top:4px;">Explore deals or add items from your saved list below.</p>
        </div>`;
      footer.hidden = true;
    } else {
      footer.hidden = false;
      itemsList.innerHTML = state.cart
        .map((item, idx) => {
          const p = getProductById(item.productId);
          if (!p) return "";
          const variant = p.variants[item.variantIndex] || p.variants[0];
          const unitPrice = getVariantPrice(p, item.variantIndex);
          return `
          <div class="cart-item">
            <div class="cart-item-thumb">${p.svg}</div>
            <div>
              <div class="cart-item-title">${escapeHtml(p.title)}</div>
              <div class="cart-item-meta">${escapeHtml(variant.name)} · <strong>${formatMoney(unitPrice)}</strong></div>
              <div class="cart-item-controls">
                <div class="qty-stepper">
                  <button type="button" data-qty-dec="${idx}" aria-label="Decrease quantity">-</button>
                  <span>${item.qty}</span>
                  <button type="button" data-qty-inc="${idx}" aria-label="Increase quantity">+</button>
                </div>
                <button type="button" class="text-link-btn" data-save-later="${idx}">Save for later</button>
                <button type="button" class="text-link-btn" style="color:var(--deal-red)" data-remove-cart="${idx}">Delete</button>
              </div>
            </div>
          </div>`;
        })
        .join("");

      itemsList.querySelectorAll("[data-qty-dec]").forEach((btn) => {
        btn.addEventListener("click", () => updateCartQty(Number(btn.dataset.qtyDec), -1));
      });
      itemsList.querySelectorAll("[data-qty-inc]").forEach((btn) => {
        btn.addEventListener("click", () => updateCartQty(Number(btn.dataset.qtyInc), 1));
      });
      itemsList.querySelectorAll("[data-remove-cart]").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.cart.splice(Number(btn.dataset.removeCart), 1);
          saveState();
          updateHeaderBadges();
          renderCartDrawer();
        });
      });
      itemsList.querySelectorAll("[data-save-later]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const idx = Number(btn.dataset.saveLater);
          const [removed] = state.cart.splice(idx, 1);
          if (removed) {
            state.savedForLater.push({ productId: removed.productId, variantIndex: removed.variantIndex });
            showToast("Moved to Saved for Later");
          }
          saveState();
          updateHeaderBadges();
          renderCartDrawer();
        });
      });
    }

    // Saved for later section
    if (state.savedForLater.length === 0) {
      savedSection.hidden = true;
    } else {
      savedSection.hidden = false;
      document.getElementById("savedLaterCount").textContent = state.savedForLater.length;
      savedList.innerHTML = state.savedForLater
        .map((item, idx) => {
          const p = getProductById(item.productId);
          if (!p) return "";
          return `
          <div class="saved-item-row">
            <div>
              <div style="font-weight:600;">${escapeHtml(p.title)}</div>
              <div style="color:var(--text-muted);font-size:12px;">${formatMoney(getVariantPrice(p, item.variantIndex))}</div>
            </div>
            <div style="display:flex;gap:8px;flex-shrink:0;">
              <button class="btn btn-outline btn-sm" data-move-cart="${idx}">Move to Cart</button>
              <button class="text-link-btn" data-rm-saved="${idx}">&times;</button>
            </div>
          </div>`;
        })
        .join("");

      savedList.querySelectorAll("[data-move-cart]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const idx = Number(btn.dataset.moveCart);
          const [moved] = state.savedForLater.splice(idx, 1);
          if (moved) addToCart(moved.productId, moved.variantIndex, 1, false);
          showToast("Moved back to Cart");
        });
      });
      savedList.querySelectorAll("[data-rm-saved]").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.savedForLater.splice(Number(btn.dataset.rmSaved), 1);
          saveState();
          renderCartDrawer();
        });
      });
    }

    // Totals & Promo UI
    const promoRow = document.getElementById("promoAppliedRow");
    const discountRow = document.getElementById("cartDiscountRow");
    if (totals.promoValid) {
      promoRow.hidden = false;
      document.getElementById("promoAppliedText").textContent = `Applied: ${promoCodes[state.promoCode].label}`;
      discountRow.hidden = false;
      document.getElementById("cartDiscount").textContent = `-${formatMoney(totals.discount)}`;
    } else {
      promoRow.hidden = true;
      discountRow.hidden = true;
    }

    document.getElementById("cartSubtotal").textContent = formatMoney(totals.subtotal);
    document.getElementById("cartShipping").textContent = totals.shipping === 0 ? "FREE" : formatMoney(totals.shipping);
    document.getElementById("cartTotal").textContent = formatMoney(totals.total);
  }

  function updateCartQty(index, delta) {
    const item = state.cart[index];
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) state.cart.splice(index, 1);
    else if (item.qty > 10) item.qty = 10;
    saveState();
    updateHeaderBadges();
    renderCartDrawer();
  }

  // Checkout Modal
  function openCheckoutModal() {
    if (state.cart.length === 0) {
      showToast("Add items to your cart before checking out.");
      return;
    }
    const body = document.getElementById("checkoutModalBody");
    let express = false;

    function renderCheckoutForm() {
      const totals = calculateCartTotals(express);
      body.innerHTML = `
        <h2 id="checkoutModalTitle" style="font-size:20px;">Checkout — QUIKLY</h2>
        <p class="modal-sub">Review your shipping details and payment method.</p>
        <div class="checkout-grid">
          <form id="checkoutForm" class="stack-form">
            <label for="chkName">Full Name</label>
            <input id="chkName" type="text" value="${escapeHtml(state.user ? state.user.name : "")}" placeholder="Alex Rivera" required />

            <label for="chkAddress">Shipping Address</label>
            <input id="chkAddress" type="text" value="${escapeHtml(state.location)}" placeholder="Street, City, Postal Code" required />

            <label for="chkSpeed">Delivery Speed</label>
            <select id="chkSpeed">
              <option value="standard" ${!express ? "selected" : ""}>Standard CloudX Delivery (${totals.subtotal >= 50 ? "FREE" : "$6.99"})</option>
              <option value="express" ${express ? "selected" : ""}>Priority Overnight Express ($9.99)</option>
            </select>

            <label for="chkPayment">Payment Method</label>
            <select id="chkPayment">
              <option value="Credit / Debit Card">Credit / Debit Card (•••• 4242)</option>
              <option value="UPI / Digital Wallet">UPI / CloudX Pay</option>
              <option value="Cash on Delivery">Cash / Pay on Delivery</option>
            </select>

            <button type="submit" class="btn btn-buy-now btn-lg btn-block" style="margin-top:8px;">
              Place Order (${formatMoney(totals.total)})
            </button>
          </form>

          <div class="checkout-summary-box">
            <h4 style="margin-bottom:10px;">Order Summary</h4>
            <div style="font-size:12px;color:var(--text-muted);display:flex;flex-direction:column;gap:6px;margin-bottom:12px;">
              ${state.cart
                .map((c) => {
                  const p = getProductById(c.productId);
                  return p ? `<div>${c.qty}x ${escapeHtml(p.title.slice(0, 36))}... <strong>${formatMoney(getVariantPrice(p, c.variantIndex) * c.qty)}</strong></div>` : "";
                })
                .join("")}
            </div>
            <div class="cart-totals">
              <div class="total-row"><span>Items Subtotal</span><span>${formatMoney(totals.subtotal)}</span></div>
              ${totals.promoValid ? `<div class="total-row discount-row"><span>Promo Discount</span><span>-${formatMoney(totals.discount)}</span></div>` : ""}
              <div class="total-row"><span>Shipping</span><span>${totals.shipping === 0 ? "FREE" : formatMoney(totals.shipping)}</span></div>
              <div class="total-row grand-total"><span>Order Total</span><span>${formatMoney(totals.total)}</span></div>
            </div>
          </div>
        </div>`;

      document.getElementById("chkSpeed").addEventListener("change", (e) => {
        express = e.target.value === "express";
        renderCheckoutForm();
      });

      document.getElementById("checkoutForm").addEventListener("submit", (e) => {
        e.preventDefault();
        const name = document.getElementById("chkName").value.trim();
        const address = document.getElementById("chkAddress").value.trim();
        const paymentMethod = document.getElementById("chkPayment").value;
        const finalTotals = calculateCartTotals(express);

        const orderId = `NX-${Math.floor(100000 + Math.random() * 900000)}`;
        const order = {
          id: orderId,
          date: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
          customer: name,
          address,
          paymentMethod,
          status: "Confirmed · Preparing Dispatch",
          total: finalTotals.total,
          items: state.cart.map((c) => {
            const p = getProductById(c.productId);
            return {
              productId: c.productId,
              title: p ? p.title : "CloudX Item",
              variantName: p ? p.variants[c.variantIndex].name : "",
              qty: c.qty,
              price: p ? getVariantPrice(p, c.variantIndex) : 0
            };
          })
        };

        state.orders.unshift(order);
        state.cart = [];
        state.promoCode = null;
        saveState();
        updateHeaderBadges();

        body.innerHTML = `
          <div style="text-align:center;padding:18px 8px;">
            <div style="font-size:46px;margin-bottom:8px;">✅</div>
            <h2>Order Placed Successfully!</h2>
            <p class="modal-sub">Order ID: <strong>${order.id}</strong> · Total: <strong>${formatMoney(order.total)}</strong></p>
            <p style="font-size:13px;color:#334155;margin-bottom:20px;">
              Delivering to <strong>${escapeHtml(order.address)}</strong> via ${escapeHtml(order.paymentMethod)}.
            </p>
            <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">
              <button class="btn btn-primary" id="viewPlacedOrderBtn">View Order History</button>
              <button class="btn btn-outline" id="continueShoppingBtn">Continue Shopping</button>
            </div>
          </div>`;

        document.getElementById("viewPlacedOrderBtn").addEventListener("click", () => openOrdersModal());
        document.getElementById("continueShoppingBtn").addEventListener("click", () => closeAllOverlays());
        showToast(`Order ${order.id} confirmed!`);
      });
    }

    renderCheckoutForm();
    openOverlay("checkoutModal");
  }

  // Account & Orders Modals
  function openAccountModal() {
    const body = document.getElementById("accountModalBody");
    if (state.user) {
      body.innerHTML = `
        <h3 id="accountModalTitle">CloudX Account</h3>
        <p class="modal-sub">Signed in as <strong>${escapeHtml(state.user.name)}</strong> (${escapeHtml(state.user.email)})</p>
        <div style="display:flex;flex-direction:column;gap:10px;">
          <button class="btn btn-outline btn-block" id="acctOrdersBtn">View Orders (${state.orders.length})</button>
          <button class="btn btn-outline btn-block" id="acctWishlistBtn">View Wishlist (${state.wishlist.length})</button>
          <button class="btn btn-dark btn-block" id="acctSignOutBtn">Sign Out</button>
        </div>`;
      document.getElementById("acctOrdersBtn").addEventListener("click", openOrdersModal);
      document.getElementById("acctWishlistBtn").addEventListener("click", openWishlistModal);
      document.getElementById("acctSignOutBtn").addEventListener("click", () => {
        state.user = null;
        saveState();
        updateHeaderBadges();
        closeAllOverlays();
        showToast("Signed out");
      });
    } else {
      body.innerHTML = `
        <h3 id="accountModalTitle">Sign in to QUIKLY</h3>
        <p class="modal-sub">Save your cart, track orders, and unlock 1-click checkout.</p>
        <form id="signInForm" class="stack-form">
          <label for="signInName">Your Name</label>
          <input id="signInName" type="text" placeholder="e.g. Riya Sharma" required />
          <label for="signInEmail">Email Address</label>
          <input id="signInEmail" type="email" placeholder="riya@company.com" required />
          <button type="submit" class="btn btn-primary btn-block" style="margin-top:6px;">Continue</button>
        </form>`;
      document.getElementById("signInForm").addEventListener("submit", (e) => {
        e.preventDefault();
        const name = document.getElementById("signInName").value.trim();
        const email = document.getElementById("signInEmail").value.trim();
        if (!name || !email) return;
        state.user = { name, email };
        saveState();
        updateHeaderBadges();
        closeAllOverlays();
        showToast(`Welcome back, ${name}!`);
      });
    }
    openOverlay("accountModal");
  }

  function openOrdersModal() {
    const body = document.getElementById("ordersModalBody");
    if (state.orders.length === 0) {
      body.innerHTML = `<p class="modal-sub" style="margin-top:14px;">You haven't placed any orders yet. Add items to your cart and complete checkout to track them here.</p>`;
    } else {
      body.innerHTML = state.orders
        .map(
          (ord, ordIdx) => `
        <div class="order-card">
          <div class="order-card-head">
            <div><strong>Order #${escapeHtml(ord.id)}</strong> · ${escapeHtml(ord.date)}</div>
            <div><strong>${formatMoney(ord.total)}</strong></div>
          </div>
          <div style="font-size:12px;color:var(--success-green);font-weight:600;margin-bottom:8px;">
            ${escapeHtml(ord.status)} · ${escapeHtml(ord.address)}
          </div>
          <div style="font-size:13px;display:flex;flex-direction:column;gap:4px;margin-bottom:10px;">
            ${ord.items.map((it) => `<div>${it.qty}x ${escapeHtml(it.title)} (${escapeHtml(it.variantName)})</div>`).join("")}
          </div>
          <button class="btn btn-primary btn-sm" data-buy-again="${ordIdx}">Buy Again</button>
        </div>`
        )
        .join("");

      body.querySelectorAll("[data-buy-again]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const ord = state.orders[Number(btn.dataset.buyAgain)];
          ord.items.forEach((it) => addToCart(it.productId, 0, it.qty, false));
          openOverlay("cartDrawer");
          renderCartDrawer();
          showToast(`Re-added items from ${ord.id} to Cart`);
        });
      });
    }
    openOverlay("ordersModal");
  }

  function updateHeaderBadges() {
    const cartCount = state.cart.reduce((sum, i) => sum + i.qty, 0);
    document.getElementById("cartCountBadge").textContent = cartCount;
    document.getElementById("wishlistCountBadge").textContent = state.wishlist.length;
    document.getElementById("ordersCountBadge").textContent = state.orders.length;
    document.getElementById("headerLocationText").textContent = state.location;

    if (state.user) {
      document.getElementById("accountGreeting").textContent = `Hello, ${state.user.name.split(" ")[0]}`;
      document.getElementById("bentoWelcomeTitle").textContent = `Hi, ${state.user.name.split(" ")[0]}!`;
      document.getElementById("bentoWelcomeSub").textContent = "Your CloudX account is active with Prime shipping.";
      document.getElementById("bentoSignInBtn").textContent = "Manage Account";
    } else {
      document.getElementById("accountGreeting").textContent = "Hello, Sign in";
      document.getElementById("bentoWelcomeTitle").textContent = "Welcome to QUIKLY";
      document.getElementById("bentoWelcomeSub").textContent = "Sign in for 1-click checkout, saved lists & order tracking.";
      document.getElementById("bentoSignInBtn").textContent = "Sign in securely";
    }
  }

  // Search Autocomplete
  function setupSearch() {
    const input = document.getElementById("searchInput");
    const clearBtn = document.getElementById("searchClearBtn");
    const suggestions = document.getElementById("searchSuggestions");
    const catSelect = document.getElementById("searchCategory");

    function updateSuggestions() {
      const q = input.value.trim().toLowerCase();
      clearBtn.hidden = !q;
      if (!q) {
        suggestions.hidden = true;
        return;
      }
      const matches = initialProducts
        .filter((p) => {
          const catOk = catSelect.value === "all" || p.category === catSelect.value;
          return catOk && `${p.title} ${p.category}`.toLowerCase().includes(q);
        })
        .slice(0, 6);

      if (matches.length === 0) {
        suggestions.hidden = true;
        return;
      }

      suggestions.innerHTML = matches
        .map(
          (m) => `
        <button type="button" class="suggestion-item" data-sug-id="${m.id}">
          <span>${escapeHtml(m.title)}</span>
          <span class="suggestion-cat">${escapeHtml(m.category)}</span>
        </button>`
        )
        .join("");
      suggestions.hidden = false;

      suggestions.querySelectorAll(".suggestion-item").forEach((btn) => {
        btn.addEventListener("click", () => {
          suggestions.hidden = true;
          openProductModal(btn.dataset.sugId);
        });
      });
    }

    input.addEventListener("input", () => {
      updateSuggestions();
      state.filters.search = input.value;
      renderCatalog();
    });

    clearBtn.addEventListener("click", () => {
      input.value = "";
      state.filters.search = "";
      suggestions.hidden = true;
      clearBtn.hidden = true;
      renderCatalog();
    });

    catSelect.addEventListener("change", () => {
      state.filters.category = catSelect.value;
      syncFilterInputs();
      renderCatalog();
    });

    document.getElementById("searchForm").addEventListener("submit", (e) => {
      e.preventDefault();
      suggestions.hidden = true;
      state.filters.search = input.value;
      state.filters.category = catSelect.value;
      syncFilterInputs();
      renderCatalog();
      document.getElementById("catalogSection").scrollIntoView({ behavior: "smooth" });
    });

    document.addEventListener("click", (e) => {
      if (!e.target.closest(".search-bar")) suggestions.hidden = true;
    });
  }

  // Event Wiring
  function bindEvents() {
    document.getElementById("closePromoStrip").addEventListener("click", () => {
      document.getElementById("topPromoStrip").hidden = true;
    });

    document.getElementById("heroPrev").addEventListener("click", () => goToSlide(heroIndex - 1));
    document.getElementById("heroNext").addEventListener("click", () => goToSlide(heroIndex + 1));

    // Sub-nav & quick category buttons
    document.querySelectorAll(".sub-nav-link").forEach((btn) => {
      btn.addEventListener("click", () => {
        resetFilters(false);
        if (btn.dataset.category) state.filters.category = btn.dataset.category;
        if (btn.dataset.filter === "deals") state.filters.dealsOnly = true;
        if (btn.dataset.filter === "bestsellers") state.filters.bestSellersOnly = true;
        syncFilterInputs();
        renderCatalog();
        document.getElementById("catalogSection").scrollIntoView({ behavior: "smooth" });
      });
    });

    document.querySelectorAll("[data-quick-category]").forEach((btn) => {
      btn.addEventListener("click", () => {
        resetFilters(false);
        state.filters.category = btn.dataset.quickCategory;
        syncFilterInputs();
        renderCatalog();
        document.getElementById("catalogSection").scrollIntoView({ behavior: "smooth" });
      });
    });

    document.querySelectorAll("[data-quick-deals], #filterDealsBtn").forEach((btn) => {
      btn.addEventListener("click", () => {
        resetFilters(false);
        state.filters.dealsOnly = true;
        syncFilterInputs();
        renderCatalog();
        document.getElementById("catalogSection").scrollIntoView({ behavior: "smooth" });
      });
    });

    // Sidebar filter listeners
    document.querySelectorAll('input[name="filterCategory"]').forEach((r) => {
      r.addEventListener("change", (e) => {
        state.filters.category = e.target.value;
        syncFilterInputs();
        renderCatalog();
      });
    });

    document.querySelectorAll('input[name="filterPrice"]').forEach((r) => {
      r.addEventListener("change", (e) => {
        state.filters.priceRange = e.target.value;
        renderCatalog();
      });
    });

    document.querySelectorAll('input[name="filterRating"]').forEach((r) => {
      r.addEventListener("change", (e) => {
        state.filters.minRating = Number(e.target.value);
        renderCatalog();
      });
    });

    document.getElementById("filterPrimeOnly").addEventListener("change", (e) => {
      state.filters.primeOnly = e.target.checked;
      renderCatalog();
    });

    document.getElementById("filterDealsOnly").addEventListener("change", (e) => {
      state.filters.dealsOnly = e.target.checked;
      syncFilterInputs();
      renderCatalog();
    });

    document.getElementById("filterInStockOnly").addEventListener("change", (e) => {
      state.filters.inStockOnly = e.target.checked;
      renderCatalog();
    });

    document.getElementById("sortSelect").addEventListener("change", (e) => {
      state.filters.sort = e.target.value;
      renderCatalog();
    });

    document.getElementById("clearAllFiltersBtn").addEventListener("click", () => resetFilters(true));
    document.getElementById("emptyResetBtn").addEventListener("click", () => resetFilters(true));
    document.getElementById("mobileFilterToggle").addEventListener("click", () => {
      document.getElementById("filterSidebar").classList.toggle("open");
    });

    // Modals & Drawers
    document.getElementById("backdrop").addEventListener("click", closeAllOverlays);
    document.querySelectorAll("[data-close-modal]").forEach((btn) => {
      btn.addEventListener("click", closeAllOverlays);
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeAllOverlays();
    });

    document.getElementById("openCartDrawer").addEventListener("click", () => {
      renderCartDrawer();
      openOverlay("cartDrawer");
    });
    document.getElementById("footerCartLink").addEventListener("click", () => {
      renderCartDrawer();
      openOverlay("cartDrawer");
    });
    document.getElementById("closeCartDrawer").addEventListener("click", closeAllOverlays);

    document.getElementById("proceedCheckoutBtn").addEventListener("click", openCheckoutModal);

    // Promo code form
    document.getElementById("promoForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const code = document.getElementById("promoInput").value.trim().toUpperCase();
      if (!promoCodes[code]) {
        showToast("Invalid promo code. Try CLOUDX10 or WELCOME20.");
        return;
      }
      const subtotal = state.cart.reduce((sum, item) => {
        const p = getProductById(item.productId);
        return p ? sum + getVariantPrice(p, item.variantIndex) * item.qty : sum;
      }, 0);
      if (subtotal < promoCodes[code].minSubtotal) {
        showToast(`${code} requires a minimum order of $${promoCodes[code].minSubtotal}.`);
        return;
      }
      state.promoCode = code;
      document.getElementById("promoInput").value = "";
      saveState();
      renderCartDrawer();
      showToast(`Promo code ${code} applied!`);
    });

    document.getElementById("removePromoBtn").addEventListener("click", () => {
      state.promoCode = null;
      saveState();
      renderCartDrawer();
      showToast("Promo code removed");
    });

    // Location modal
    const openLoc = () => openOverlay("locationModal");
    document.getElementById("openLocationModal").addEventListener("click", openLoc);
    document.getElementById("footerLocationLink").addEventListener("click", openLoc);

    document.querySelectorAll(".preset-loc-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.location = btn.dataset.loc;
        saveState();
        updateHeaderBadges();
        renderCatalog();
        closeAllOverlays();
        showToast(`Delivery location set to ${state.location}`);
      });
    });

    document.getElementById("customLocationForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const val = document.getElementById("customLocationInput").value.trim();
      if (!val) return;
      state.location = val;
      saveState();
      updateHeaderBadges();
      renderCatalog();
      closeAllOverlays();
      showToast(`Delivery location set to ${val}`);
    });

    // Account, Orders, Wishlist
    document.getElementById("openAccountModal").addEventListener("click", openAccountModal);
    document.getElementById("bentoSignInBtn").addEventListener("click", openAccountModal);
    document.getElementById("openOrdersModal").addEventListener("click", openOrdersModal);
    document.getElementById("footerOrdersLink").addEventListener("click", openOrdersModal);
    document.getElementById("openWishlistModal").addEventListener("click", openWishlistModal);
    document.getElementById("footerWishlistLink").addEventListener("click", openWishlistModal);

    // Newsletter
    document.getElementById("newsletterForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const email = document.getElementById("newsletterEmail").value.trim();
      if (!email) return;
      document.getElementById("newsletterEmail").value = "";
      showToast(`Subscribed ${email} to QUIKLY deals!`);
    });
  }

  // Initialize App
  renderHero();
  startDealCountdown();
  renderDealsStrip();
  setupSearch();
  bindEvents();
  syncFilterInputs();
  updateHeaderBadges();
  renderCatalog();
})();
