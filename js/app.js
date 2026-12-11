'use strict';

(function () {
  const DATA = window.STARBUCKS_DATA;
  const STORAGE_KEYS = {
    cart: 'sb_cart_v1',
    stars: 'sb_rewards_stars_v1',
    orders: 'sb_orders_v1',
    branch: 'sb_selected_branch_v1',
    contacts: 'sb_contacts_v1',
    newsletter: 'sb_newsletter_v1',
    giftcards: 'sb_giftcards_v1'
  };

  // App State
  let activeHeroIndex = 0;
  let activeCategory = 'drinks';
  let featuredIndex = 1; // 2nd card (MOCHA FRAPP) highlighted by default
  let showAllBranches = false;
  const selectedOptionsByItem = {}; // { [itemId]: Set(optionKey) }

  // DOM References
  const siteHeader = document.getElementById('siteHeader');
  const navLinks = document.querySelectorAll('.pill-nav-link[data-section]');
  const mobileToggle = document.getElementById('mobileToggle');
  const mobileNavDrawer = document.getElementById('mobileNavDrawer');

  const heroDrinkName = document.getElementById('heroDrinkName');
  const heroDrinkDesc = document.getElementById('heroDrinkDesc');
  const heroDrinkPrice = document.getElementById('heroDrinkPrice');
  const heroCupImg = document.getElementById('heroCupImg');
  const heroAddToCartBtn = document.getElementById('heroAddToCartBtn');
  const heroFlavorBar = document.getElementById('heroFlavorBar');

  const catTabs = document.querySelectorAll('.cat-tab');
  const menuCardsGrid = document.getElementById('menuCardsGrid');
  const carouselPrev = document.getElementById('carouselPrev');
  const carouselNext = document.getElementById('carouselNext');

  const branchesGrid = document.getElementById('branchesGrid');
  const branchesMoreBtn = document.getElementById('branchesMoreBtn');

  const contactForm = document.getElementById('contactForm');
  const contactNameInput = document.getElementById('contactName');
  const contactEmailInput = document.getElementById('contactEmail');
  const thankYouHeading = document.getElementById('thankYouHeading');
  const thankYouText = document.getElementById('thankYouText');
  const thankYouArrowBtn = document.getElementById('thankYouArrowBtn');

  const subscribeForm = document.getElementById('subscribeForm');
  const subscribeEmail = document.getElementById('subscribeEmail');

  const cartBtn = document.getElementById('cartBtn');
  const cartBadge = document.getElementById('cartBadge');
  const cartOverlay = document.getElementById('cartOverlay');
  const cartCloseBtn = document.getElementById('cartCloseBtn');
  const cartItemsList = document.getElementById('cartItemsList');
  const cartFooter = document.getElementById('cartFooter');
  const pickupBranchSummary = document.getElementById('pickupBranchSummary');

  const accountBtn = document.getElementById('accountBtn');
  const sbModalOverlay = document.getElementById('sbModalOverlay');
  const sbModalClose = document.getElementById('sbModalClose');
  const sbModalBody = document.getElementById('sbModalBody');
  const toastStack = document.getElementById('toastStack');

  /* ========================================================================
     Storage & Helpers
     ======================================================================== */
  function readJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function writeJSON(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch {
      // Ignore storage quota errors
    }
  }

  function esc(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function formatMoney(num) {
    return `$${Number(num).toFixed(2)}`;
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
  }

  function showToast(msg) {
    const el = document.createElement('div');
    el.className = 'sb-toast';
    el.textContent = msg;
    toastStack.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(8px)';
      el.style.transition = 'opacity 0.22s ease, transform 0.22s ease';
      setTimeout(() => el.remove(), 230);
    }, 3000);
  }

  /* ========================================================================
     Header & Navigation
     ======================================================================== */
  function updateScrollHeader() {
    siteHeader.classList.toggle('scrolled', window.scrollY > 14);
    const menuEl = document.getElementById('menu');
    const isMenu = menuEl && window.scrollY >= menuEl.offsetTop - 160;
    navLinks.forEach((link) => {
      const sec = link.dataset.section;
      link.classList.toggle('active', isMenu ? sec === 'menu' : sec === 'home');
    });
  }

  window.addEventListener('scroll', updateScrollHeader, { passive: true });
  updateScrollHeader();

  if (mobileToggle && mobileNavDrawer) {
    mobileToggle.addEventListener('click', () => {
      const open = mobileNavDrawer.classList.toggle('open');
      mobileToggle.setAttribute('aria-expanded', String(open));
      mobileNavDrawer.setAttribute('aria-hidden', String(!open));
    });

    mobileNavDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileNavDrawer.classList.remove('open');
        mobileToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ========================================================================
     Hero Flavor Switcher
     ======================================================================== */
  function renderHero() {
    const drink = DATA.heroDrinks[activeHeroIndex];
    heroDrinkName.textContent = drink.name;
    heroDrinkDesc.textContent = drink.desc;
    heroDrinkPrice.textContent = `$${drink.price}`;
    heroCupImg.src = drink.image;
    heroCupImg.alt = drink.shortName;

    heroFlavorBar.innerHTML = DATA.heroDrinks
      .map(
        (d, idx) => `
          <button
            type="button"
            class="flavor-thumb-btn ${idx === activeHeroIndex ? 'active' : ''}"
            data-hero-idx="${idx}"
            aria-label="Select ${esc(d.shortName)}"
          >
            <img src="${esc(d.image)}" alt="${esc(d.shortName)}">
          </button>
        `
      )
      .join('');

    heroFlavorBar.querySelectorAll('[data-hero-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeHeroIndex = Number(btn.dataset.heroIdx);
        renderHero();
      });
    });
  }

  heroAddToCartBtn.addEventListener('click', () => {
    const drink = DATA.heroDrinks[activeHeroIndex];
    addToCart({
      id: drink.id,
      name: drink.shortName.toUpperCase(),
      price: drink.price,
      image: drink.image,
      mods: ['Grande', 'Classic Recipe']
    });
  });

  /* ========================================================================
     Menu Category Tabs & Interactive Product Carousel
     ======================================================================== */
  function getSelectedOptionSet(itemId) {
    if (!selectedOptionsByItem[itemId]) {
      selectedOptionsByItem[itemId] = new Set();
    }
    return selectedOptionsByItem[itemId];
  }

  function calculateItemPrice(item) {
    const chosen = getSelectedOptionSet(item.id);
    let total = item.basePrice;
    item.options.forEach((opt) => {
      if (chosen.has(opt.key)) {
        total += opt.delta;
      }
    });
    return total;
  }

  function renderMenuCarousel() {
    const items = DATA.categories[activeCategory] || [];
    if (featuredIndex >= items.length) featuredIndex = 0;

    menuCardsGrid.innerHTML = items
      .map((item, idx) => {
        const isFeatured = idx === featuredIndex;
        const chosen = getSelectedOptionSet(item.id);
        const currentPrice = calculateItemPrice(item);

        const optionsHtml = item.options
          .map((opt) => {
            const isSelected = chosen.has(opt.key);
            const deltaText = opt.delta > 0 ? `+$${opt.delta.toFixed(1)}` : 'FREE';
            return `
              <div class="menu-option-row">
                <span class="option-name">${esc(opt.label)}</span>
                <button
                  type="button"
                  class="option-toggle-btn ${isSelected ? 'selected' : ''}"
                  data-item-id="${esc(item.id)}"
                  data-opt-key="${esc(opt.key)}"
                  title="${esc(opt.choice)} (${deltaText})"
                >
                  <span>${isSelected ? '✓ ' + esc(opt.choice) : '+ ' + esc(opt.choice)}</span>
                </button>
              </div>
            `;
          })
          .join('');

        return `
          <article class="menu-card ${isFeatured ? 'featured' : ''}" data-card-idx="${idx}">
            <div class="menu-card-img-wrap">
              <img src="${esc(item.image)}" alt="${esc(item.name)}">
            </div>
            <h3 class="menu-card-title">${esc(item.name)}</h3>
            <div class="menu-options-list">
              ${optionsHtml}
            </div>
            <button type="button" class="card-add-btn" data-menu-add="${esc(item.id)}">
              ADD TO CART • $${currentPrice.toFixed(2)}
            </button>
          </article>
        `;
      })
      .join('');

    // Clicking card focuses it as the featured emerald card
    menuCardsGrid.querySelectorAll('.menu-card').forEach((card) => {
      card.addEventListener('click', (e) => {
        if (e.target.closest('button')) return;
        featuredIndex = Number(card.dataset.cardIdx);
        renderMenuCarousel();
      });
    });

    // Clicking customization option toggles add-on
    menuCardsGrid.querySelectorAll('.option-toggle-btn').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const itemId = btn.dataset.itemId;
        const optKey = btn.dataset.optKey;
        const set = getSelectedOptionSet(itemId);
        if (set.has(optKey)) {
          set.delete(optKey);
        } else {
          set.add(optKey);
        }
        renderMenuCarousel();
      });
    });

    // Clicking ADD TO CART adds customized item
    menuCardsGrid.querySelectorAll('[data-menu-add]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const item = items.find((i) => i.id === btn.dataset.menuAdd);
        if (!item) return;
        const chosen = getSelectedOptionSet(item.id);
        const mods = item.options
          .filter((o) => chosen.has(o.key))
          .map((o) => o.choice);

        addToCart({
          id: item.id,
          name: item.name,
          price: calculateItemPrice(item),
          image: item.image,
          mods: mods.length ? mods : ['Standard']
        });
      });
    });
  }

  catTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      activeCategory = tab.dataset.category;
      featuredIndex = 1;
      catTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('active', active);
        t.setAttribute('aria-selected', String(active));
      });
      renderMenuCarousel();
    });
  });

  carouselPrev.addEventListener('click', () => {
    const items = DATA.categories[activeCategory] || [];
    featuredIndex = (featuredIndex - 1 + items.length) % items.length;
    renderMenuCarousel();
  });

  carouselNext.addEventListener('click', () => {
    const items = DATA.categories[activeCategory] || [];
    featuredIndex = (featuredIndex + 1) % items.length;
    renderMenuCarousel();
  });

  /* ========================================================================
     Popular Section Quick Add
     ======================================================================== */
  document.querySelectorAll('[data-popular-add]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = DATA.popularItems[btn.dataset.popularAdd];
      if (!item) return;
      addToCart({
        id: item.id,
        name: item.name,
        price: item.price,
        image: item.image,
        mods: ['Popular Pick']
      });
    });
  });

  /* ========================================================================
     Branches Selector & Store Locator
     ======================================================================== */
  function createMiniMapSvg(idx) {
    const pinX = 48 + ((idx * 17) % 34);
    const pinY = 34 + ((idx * 13) % 28);
    return `
      <svg width="100%" height="78" viewBox="0 0 120 84" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect width="120" height="84" rx="6" fill="#EBF0EE"/>
        <path d="M0 24H120M0 54H120M30 0V84M86 0V84" stroke="#D1DDD9" stroke-width="4"/>
        <path d="M12 0L106 84" stroke="#DCE6E2" stroke-width="3"/>
        <circle cx="${pinX}" cy="${pinY}" r="9" fill="rgba(10,122,83,0.2)"/>
        <path d="M${pinX} ${pinY - 12}C${pinX - 5} ${pinY - 12} ${pinX - 9} ${pinY - 8} ${pinX - 9} ${pinY - 3}C${pinX - 9} ${pinY + 3} ${pinX} ${pinY + 10} ${pinX} ${pinY + 10}C${pinX} ${pinY + 10} ${pinX + 9} ${pinY + 3} ${pinX + 9} ${pinY - 3}C${pinX + 9} ${pinY - 8} ${pinX + 5} ${pinY - 12} ${pinX} ${pinY - 12}Z" fill="#0A7A53"/>
        <circle cx="${pinX}" cy="${pinY - 3}" r="3" fill="#FFFFFF"/>
      </svg>
    `;
  }

  function getSelectedBranch() {
    const id = readJSON(STORAGE_KEYS.branch, DATA.branches[0].id);
    return DATA.branches.find((b) => b.id === id) || DATA.branches[0];
  }

  function renderBranches() {
    const selected = getSelectedBranch();
    const visible = showAllBranches ? DATA.branches : DATA.branches.slice(0, 4);

    branchesGrid.innerHTML = visible
      .map((b, idx) => {
        const isSelected = b.id === selected.id;
        return `
          <button type="button" class="branch-card ${isSelected ? 'selected' : ''}" data-branch-id="${esc(b.id)}">
            <div class="branch-map-thumb">
              ${createMiniMapSvg(idx)}
            </div>
            <div class="branch-info">
              <div class="branch-city">
                <span>${esc(b.city)}</span>
                ${isSelected ? '<span class="branch-active-tag">PICKUP</span>' : ''}
              </div>
              <p class="branch-address">${esc(b.address)}</p>
            </div>
          </button>
        `;
      })
      .join('');

    branchesMoreBtn.textContent = showAllBranches ? 'SHOW LESS' : 'MORE';

    branchesGrid.querySelectorAll('[data-branch-id]').forEach((card) => {
      card.addEventListener('click', () => {
        const branch = DATA.branches.find((b) => b.id === card.dataset.branchId);
        if (!branch) return;
        writeJSON(STORAGE_KEYS.branch, branch.id);
        renderBranches();
        renderCart();
        showToast(`Pickup branch set to ${branch.city} (${branch.address.split(',')[0]})`);
      });
    });
  }

  branchesMoreBtn.addEventListener('click', () => {
    showAllBranches = !showAllBranches;
    renderBranches();
  });

  /* ========================================================================
     Shopping Cart & Checkout System
     ======================================================================== */
  function getCart() {
    return readJSON(STORAGE_KEYS.cart, []);
  }

  function saveCart(cart) {
    writeJSON(STORAGE_KEYS.cart, cart);
    renderCart();
  }

  function addToCart(entry) {
    const cart = getCart();
    const modsKey = (entry.mods || []).slice().sort().join('|');
    const existing = cart.find((c) => c.id === entry.id && (c.mods || []).slice().sort().join('|') === modsKey);

    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({
        uid: `${entry.id}-${Date.now()}`,
        id: entry.id,
        name: entry.name,
        price: Number(entry.price),
        image: entry.image,
        mods: entry.mods || [],
        qty: 1
      });
    }

    saveCart(cart);
    showToast(`${entry.name} added to cart`);
  }

  function renderCart() {
    const cart = getCart();
    const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);

    if (totalCount > 0) {
      cartBadge.hidden = false;
      cartBadge.textContent = String(totalCount);
    } else {
      cartBadge.hidden = true;
    }

    const branch = getSelectedBranch();
    pickupBranchSummary.innerHTML = `
      <strong>Pickup Store:</strong> ${esc(branch.city)} — ${esc(branch.address)}<br>
      <span style="opacity:0.8">Hours: ${esc(branch.hours)}</span>
    `;

    if (!cart.length) {
      cartItemsList.innerHTML = `
        <div class="cart-empty">
          Your Starbucks cart is empty.<br>Select a Frappuccino or menu item to start your order!
        </div>
      `;
      cartFooter.innerHTML = '';
      return;
    }

    cartItemsList.innerHTML = cart
      .map(
        (item) => `
          <div class="cart-item">
            <img src="${esc(item.image)}" alt="${esc(item.name)}">
            <div>
              <div class="cart-item-title">${esc(item.name)}</div>
              <div class="cart-item-mods">${esc((item.mods || []).join(', '))}</div>
              <div class="cart-item-price">${formatMoney(item.price * item.qty)}</div>
            </div>
            <div class="cart-qty-controls">
              <button type="button" class="qty-btn" data-qty-dec="${esc(item.uid)}" aria-label="Decrease quantity">-</button>
              <span>${item.qty}</span>
              <button type="button" class="qty-btn" data-qty-inc="${esc(item.uid)}" aria-label="Increase quantity">+</button>
            </div>
          </div>
        `
      )
      .join('');

    const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const tax = subtotal * 0.08;
    const total = subtotal + tax;

    cartFooter.innerHTML = `
      <div class="cart-summary-row"><span>Subtotal</span><span>${formatMoney(subtotal)}</span></div>
      <div class="cart-summary-row"><span>Tax (8%)</span><span>${formatMoney(tax)}</span></div>
      <div class="cart-summary-row total"><span>Total</span><span>${formatMoney(total)}</span></div>
      <button type="button" class="checkout-btn" id="placeOrderBtn">PLACE PICKUP ORDER</button>
    `;

    cartItemsList.querySelectorAll('[data-qty-inc]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const list = getCart();
        const found = list.find((i) => i.uid === btn.dataset.qtyInc);
        if (found) found.qty += 1;
        saveCart(list);
      });
    });

    cartItemsList.querySelectorAll('[data-qty-dec]').forEach((btn) => {
      btn.addEventListener('click', () => {
        let list = getCart();
        const found = list.find((i) => i.uid === btn.dataset.qtyDec);
        if (found) {
          found.qty -= 1;
          if (found.qty <= 0) {
            list = list.filter((i) => i.uid !== found.uid);
          }
        }
        saveCart(list);
      });
    });

    const placeOrderBtn = document.getElementById('placeOrderBtn');
    if (placeOrderBtn) {
      placeOrderBtn.addEventListener('click', () => {
        const earnedStars = Math.max(5, Math.round(total * 2));
        const currentStars = Number(readJSON(STORAGE_KEYS.stars, 125)) + earnedStars;
        writeJSON(STORAGE_KEYS.stars, currentStars);

        const orders = readJSON(STORAGE_KEYS.orders, []);
        const orderId = `SB-${Math.floor(100000 + Math.random() * 900000)}`;
        orders.unshift({
          id: orderId,
          total,
          itemsCount: totalCount,
          branch: `${branch.city} — ${branch.address}`,
          earnedStars,
          createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        });
        writeJSON(STORAGE_KEYS.orders, orders.slice(0, 10));

        saveCart([]);
        closeCart();
        showToast(`Order ${orderId} confirmed! +${earnedStars} Rewards Stars earned.`);
      });
    }
  }

  function openCart() {
    renderCart();
    cartOverlay.classList.add('open');
    cartOverlay.setAttribute('aria-hidden', 'false');
  }

  function closeCart() {
    cartOverlay.classList.remove('open');
    cartOverlay.setAttribute('aria-hidden', 'true');
  }

  cartBtn.addEventListener('click', openCart);
  cartCloseBtn.addEventListener('click', closeCart);
  cartOverlay.addEventListener('click', (e) => {
    if (e.target === cartOverlay) closeCart();
  });

  /* ========================================================================
     Rewards, Gift Cards & Inquiry Modals
     ======================================================================== */
  function openSbModal(html) {
    sbModalBody.innerHTML = html;
    sbModalOverlay.classList.add('open');
    sbModalOverlay.setAttribute('aria-hidden', 'false');
  }

  function closeSbModal() {
    sbModalOverlay.classList.remove('open');
    sbModalOverlay.setAttribute('aria-hidden', 'true');
  }

  sbModalClose.addEventListener('click', closeSbModal);
  sbModalOverlay.addEventListener('click', (e) => {
    if (e.target === sbModalOverlay) closeSbModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeCart();
      closeSbModal();
    }
  });

  function openRewardsModal() {
    const stars = Number(readJSON(STORAGE_KEYS.stars, 125));
    const orders = readJSON(STORAGE_KEYS.orders, []);
    const canRedeem = stars >= 100;

    const ordersHtml = orders.length
      ? orders
          .map(
            (o) => `
              <div class="order-history-item">
                <strong>${esc(o.id)}</strong> &bull; ${o.itemsCount} item(s) &bull; ${formatMoney(o.total)}<br>
                <span style="opacity:0.75">${esc(o.branch)} (+${o.earnedStars} Stars at ${esc(o.createdAt)})</span>
              </div>
            `
          )
          .join('')
      : '<p class="modal-sub">Place a pickup order to start earning Starbucks Stars!</p>';

    openSbModal(`
      <span class="drawer-eyebrow">STARBUCKS REWARDS</span>
      <h2 class="modal-section-title" id="sbModalTitle">Your Stars &amp; Orders</h2>
      <div class="reward-stars-box">
        <div>
          <div style="font-size:11px;font-weight:700;opacity:0.85;">AVAILABLE BALANCE</div>
          <div class="reward-stars-count">${stars} ★</div>
        </div>
        <button type="button" class="btn-white-pill" id="redeemFreeDrinkBtn" ${canRedeem ? '' : 'disabled style="opacity:0.5;cursor:not-allowed;"'}>
          ${canRedeem ? 'REDEEM FREE DRINK (100★)' : 'NEED 100 ★'}
        </button>
      </div>
      <h3 style="font-size:13px;font-weight:800;margin-bottom:8px;">RECENT PICKUP ORDERS</h3>
      ${ordersHtml}
    `);

    const redeemBtn = document.getElementById('redeemFreeDrinkBtn');
    if (redeemBtn && canRedeem) {
      redeemBtn.addEventListener('click', () => {
        writeJSON(STORAGE_KEYS.stars, stars - 100);
        addToCart({
          id: 'reward-frapp',
          name: 'REWARD MOCHA FRAPP',
          price: 0,
          image: 'assets/images/starbucks/frapp-mocha.png',
          mods: ['100★ Free Drink']
        });
        closeSbModal();
      });
    }
  }

  function openGiftCardsModal() {
    let selectedAmt = 25;
    openSbModal(`
      <span class="drawer-eyebrow">DIGITAL GIFT CARDS</span>
      <h2 class="modal-section-title" id="sbModalTitle">Send a Starbucks Treat</h2>
      <p class="modal-sub">Choose an amount and send an instant eGift card for Frappuccino &amp; handcrafted favorites.</p>

      <div class="gift-grid" id="giftAmtGrid">
        <button type="button" class="gift-amt-btn" data-amt="10">$10</button>
        <button type="button" class="gift-amt-btn active" data-amt="25">$25</button>
        <button type="button" class="gift-amt-btn" data-amt="50">$50</button>
      </div>

      <form id="giftCardForm">
        <input type="email" class="modal-input" id="giftRecipientEmail" placeholder="Recipient Email Address" required>
        <input type="text" class="modal-input" id="giftMessage" placeholder="Personal note (optional)">
        <button type="submit" class="checkout-btn">ADD GIFT CARD TO CART</button>
      </form>
    `);

    const amtBtns = document.querySelectorAll('#giftAmtGrid .gift-amt-btn');
    amtBtns.forEach((b) => {
      b.addEventListener('click', () => {
        selectedAmt = Number(b.dataset.amt);
        amtBtns.forEach((x) => x.classList.toggle('active', x === b));
      });
    });

    const giftForm = document.getElementById('giftCardForm');
    giftForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = document.getElementById('giftRecipientEmail').value.trim();
      if (!isValidEmail(email)) {
        showToast('Please enter a valid recipient email.');
        return;
      }
      addToCart({
        id: `gift-${selectedAmt}`,
        name: `STARBUCKS eGIFT ($${selectedAmt})`,
        price: selectedAmt,
        image: 'assets/images/starbucks/coffee-bag.svg',
        mods: [`To: ${email}`]
      });
      closeSbModal();
    });
  }

  accountBtn.addEventListener('click', openRewardsModal);
  document.querySelectorAll('[data-modal="rewards"]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      openRewardsModal();
    });
  });

  document.querySelectorAll('[data-modal="giftcards"]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      openGiftCardsModal();
    });
  });

  /* ========================================================================
     Contact & Newsletter Forms
     ======================================================================== */
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = contactNameInput.value.trim();
    const email = contactEmailInput.value.trim();

    if (!name) {
      showToast('Please enter your name.');
      contactNameInput.focus();
      return;
    }
    if (!isValidEmail(email)) {
      showToast('Please enter a valid email address.');
      contactEmailInput.focus();
      return;
    }

    const contacts = readJSON(STORAGE_KEYS.contacts, []);
    contacts.unshift({
      name,
      email,
      sentAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    });
    writeJSON(STORAGE_KEYS.contacts, contacts.slice(0, 10));

    thankYouHeading.textContent = `THANK YOU, ${name.toUpperCase()}!`;
    thankYouText.textContent = `We received your inquiry (${email}). Hang tight — our team will reply soon!`;
    contactForm.reset();
    showToast('Inquiry submitted! Thank you for contacting Starbucks.');
  });

  thankYouArrowBtn.addEventListener('click', () => {
    const contacts = readJSON(STORAGE_KEYS.contacts, []);
    const listHtml = contacts.length
      ? contacts
          .map(
            (c) => `
              <div class="order-history-item">
                <strong>${esc(c.name)}</strong> (${esc(c.email)})<br>
                <span style="opacity:0.75">Submitted at ${esc(c.sentAt)}</span>
              </div>
            `
          )
          .join('')
      : '<p class="modal-sub">No contact messages submitted yet. Use the Contact form to send one!</p>';

    openSbModal(`
      <span class="drawer-eyebrow">INQUIRY LOG</span>
      <h2 class="modal-section-title" id="sbModalTitle">Submitted Messages</h2>
      ${listHtml}
    `);
  });

  subscribeForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = subscribeEmail.value.trim();
    if (!isValidEmail(email)) {
      showToast('Please enter a valid email to subscribe.');
      subscribeEmail.focus();
      return;
    }

    const list = readJSON(STORAGE_KEYS.newsletter, []);
    if (!list.includes(email)) {
      list.push(email);
      writeJSON(STORAGE_KEYS.newsletter, list);
    }
    subscribeForm.reset();
    showToast(`Subscribed ${email} to Starbucks Club updates!`);
  });

  /* ========================================================================
     Initialize
     ======================================================================== */
  renderHero();
  renderMenuCarousel();
  renderBranches();
  renderCart();
})();
