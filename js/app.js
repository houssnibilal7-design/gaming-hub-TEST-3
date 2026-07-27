// GAMING HUB MA - Core Application Logic

// Persistent Products State Loader
let storedProducts = null;
try {
  storedProducts = JSON.parse(localStorage.getItem('ghm_products'));
} catch (e) {
  console.error("Error loading products from localStorage", e);
}

// Application State
let appState = {
  products: (storedProducts && Array.isArray(storedProducts) && storedProducts.length > 0) ? storedProducts : [...PRODUCTS_DATA],
  orders: JSON.parse(localStorage.getItem('ghm_orders')) || [...INITIAL_ORDERS],
  cart: JSON.parse(localStorage.getItem('ghm_cart')) || [],
  wishlist: JSON.parse(localStorage.getItem('ghm_wishlist')) || [],
  currentLang: localStorage.getItem('ghm_lang') || 'EN',
  activeCategoryFilter: 'ALL',
  activeBrandFilters: [],
  priceMaxFilter: 6000,
  stockFilterOnly: false,
  currentSort: 'featured',
  appliedCoupon: null,
  activeView: 'home',
  activeProductModalId: null
};

function saveProductsState() {
  localStorage.setItem('ghm_products', JSON.stringify(appState.products));
}

// Admin Authentication Guard
function checkAdminAuth() {
  const session = JSON.parse(localStorage.getItem('gh_user_session'));
  return session && session.email === 'gaming.hub.ma@gmail.com' && session.role === 'admin';
}

function updateAdminVisibility() {
  const isAdmin = checkAdminAuth();
  const adminHeaderBtn = document.getElementById('admin-header-btn');
  const adminMobileBtn = document.getElementById('admin-mobile-btn');
  const customizerBox = document.getElementById('admin-customizer-box');

  if (adminHeaderBtn) adminHeaderBtn.style.display = isAdmin ? 'inline-flex' : 'none';
  if (adminMobileBtn) adminMobileBtn.style.display = isAdmin ? 'block' : 'none';
  if (customizerBox) customizerBox.style.display = isAdmin ? 'block' : 'none';

  const viewAdmin = document.getElementById('view-admin');
  if (viewAdmin && !isAdmin && appState.activeView === 'admin') {
    viewAdmin.style.display = 'none';
    appState.activeView = 'home';
    const viewHome = document.getElementById('view-home');
    if (viewHome) viewHome.style.display = 'block';
  }
}

// User Session & Authentication Management
function getUserSession() {
  try {
    return JSON.parse(localStorage.getItem('gh_user_session'));
  } catch (e) {
    return null;
  }
}

function updateAuthHeader() {
  const session = getUserSession();
  const userBtn = document.getElementById('header-user-btn');

  if (userBtn) {
    if (session) {
      const providerIcon = session.authProvider === 'google' ? 'fa-brands fa-google' : session.authProvider === 'facebook' ? 'fa-brands fa-facebook' : 'fa-solid fa-user-check';
      const nameFirst = (session.name || 'User').split(' ')[0];
      
      const newBtnHtml = `
        <button id="header-user-btn" onclick="showView('account'); switchAccountTab('profile');" class="icon-btn logged-in" title="My Account (${session.name})" style="background: rgba(0, 240, 255, 0.12); border: 1px solid var(--neon-blue); padding: 0.35rem 0.8rem; border-radius: 20px; color: #fff; font-size: 0.85rem; font-weight: 600; display: inline-flex; align-items: center; gap: 0.4rem; cursor: pointer;">
          <i class="${providerIcon}" style="color: var(--neon-blue);"></i>
          <span>${nameFirst}</span>
        </button>
      `;
      userBtn.outerHTML = newBtnHtml;
    } else {
      userBtn.outerHTML = `
        <a id="header-user-btn" href="login.html" class="icon-btn" title="Login / Register">
          <i class="fa-solid fa-user"></i>
        </a>
      `;
    }
  }
}

function renderUserProfile() {
  const session = getUserSession();
  const nameInput = document.getElementById('profile-name-input');
  const emailInput = document.getElementById('profile-email-input');
  const providerBadge = document.getElementById('profile-provider-badge');
  const roleBadge = document.getElementById('profile-role-badge');

  if (!nameInput || !emailInput) return;

  if (session) {
    nameInput.value = session.name || '';
    emailInput.value = session.email || '';

    if (providerBadge) {
      let icon = 'fa-solid fa-key';
      let name = 'Email & Password';
      if (session.authProvider === 'google') {
        icon = 'fa-brands fa-google';
        name = 'Google OAuth';
      } else if (session.authProvider === 'facebook') {
        icon = 'fa-brands fa-facebook';
        name = 'Facebook OAuth';
      }
      providerBadge.innerHTML = `<i class="${icon}"></i> ${name}`;
    }

    if (roleBadge) {
      if (session.role === 'admin') {
        roleBadge.innerHTML = `<i class="fa-solid fa-crown" style="color: var(--neon-orange);"></i> Administrator`;
        roleBadge.style.color = 'var(--neon-orange)';
      } else {
        roleBadge.innerHTML = `<i class="fa-solid fa-user-shield" style="color: #22c55e;"></i> Customer Account`;
        roleBadge.style.color = '#22c55e';
      }
    }
  } else {
    nameInput.value = '';
    emailInput.value = '';
    if (providerBadge) providerBadge.innerHTML = `<i class="fa-solid fa-user-slash"></i> Not Logged In`;
    if (roleBadge) roleBadge.innerHTML = `<i class="fa-solid fa-ghost"></i> Guest`;
  }
}

function saveUserProfile(e) {
  e.preventDefault();
  const session = getUserSession() || {};
  const nameVal = document.getElementById('profile-name-input').value.trim();
  const emailVal = document.getElementById('profile-email-input').value.trim();

  if (!nameVal || !emailVal) return;

  session.name = nameVal;
  session.email = emailVal;

  localStorage.setItem('gh_user_session', JSON.stringify(session));
  updateAuthHeader();
  renderUserProfile();
  updateAdminVisibility();

  showToast('Profile information saved successfully!', 'fa-circle-check');
}

function handleUserLogout() {
  if (confirm('Are you sure you want to log out of your account?')) {
    localStorage.removeItem('gh_user_session');
    updateAuthHeader();
    updateAdminVisibility();
    renderUserProfile();
    showToast('Logged out of account', 'fa-right-from-bracket');
    setTimeout(() => {
      showView('home');
    }, 400);
  }
}

// Initialize Application on DOM Ready
document.addEventListener('DOMContentLoaded', () => {
  loadSavedTheme();
  initMoroccanCitiesDropdown();
  initCategoriesSidebar();
  initBrandsSidebar();
  setLanguage(appState.currentLang);
  renderAllViews();
  startCountdownTimer();
  updateBadgeCounts();
  updateAdminVisibility();
  updateAuthHeader();
  renderUserProfile();

  // Close search dropdown on outside click
  document.addEventListener('click', (e) => {
    const searchWrap = document.querySelector('.header-search');
    const dropdown = document.getElementById('search-autocomplete');
    if (dropdown && searchWrap && !searchWrap.contains(e.target)) {
      dropdown.classList.remove('active');
    }
  });
});

// Navigation & View Router
function showView(viewId) {
  if (viewId === 'admin' && !checkAdminAuth()) {
    showToast('هاد الصفحة خاصة غير بالإدارة (Admin Access Only)', 'fa-triangle-exclamation');
    viewId = 'home';
  }

  appState.activeView = viewId;
  const sections = document.querySelectorAll('.view-section');
  sections.forEach(sec => {
    sec.style.display = 'none';
  });

  const targetSec = document.getElementById(`view-${viewId}`);
  if (targetSec) {
    targetSec.style.display = 'block';
  }

  // Update Nav links
  const navLinks = document.querySelectorAll('.nav-link');
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('onclick') && link.getAttribute('onclick').includes(`'${viewId}'`)) {
      link.classList.add('active');
    }
  });

  window.scrollTo({ top: 0, behavior: 'smooth' });

  // Refresh view contents
  if (viewId === 'shop') renderShopCatalog();
  if (viewId === 'cart-checkout') renderCheckoutView();
  if (viewId === 'account') { renderWishlist(); renderUserProfile(); }
  if (viewId === 'admin') renderAdminDashboard();

  updateAdminVisibility();
}

// Language Switcher (EN | FR | AR)
function setLanguage(lang) {
  if (!TRANSLATIONS[lang]) lang = 'EN';
  appState.currentLang = lang;
  localStorage.setItem('ghm_lang', lang);

  const htmlEl = document.documentElement;
  if (lang === 'AR') {
    htmlEl.setAttribute('dir', 'rtl');
    htmlEl.setAttribute('lang', 'ar');
  } else {
    htmlEl.setAttribute('dir', 'ltr');
    htmlEl.setAttribute('lang', lang.toLowerCase());
  }

  // Update Active Button UI
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.remove('active');
    if (btn.textContent.trim().toUpperCase().includes(lang)) {
      btn.classList.add('active');
    }
  });

  // Update i18n DOM Elements
  const elements = document.querySelectorAll('[data-i18n]');
  elements.forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (TRANSLATIONS[lang][key]) {
      if (el.tagName === 'INPUT' && el.getAttribute('placeholder')) {
        el.setAttribute('placeholder', TRANSLATIONS[lang][key]);
      } else {
        el.textContent = TRANSLATIONS[lang][key];
      }
    }
  });

  renderShopCatalog();
}

// Format Price in Moroccan Dirham (DH / MAD)
function formatPrice(amount) {
  return amount.toLocaleString() + ' DH';
}

// Render All Initial Home & Component Views
function renderAllViews() {
  renderHomeCategories();
  renderBestSellers();
  renderNewArrivals();
  renderShopCatalog();
}

// Render Categories Grid on Homepage
function renderHomeCategories() {
  const container = document.getElementById('categories-grid');
  if (!container) return;

  container.innerHTML = CATEGORIES_DATA.map(cat => `
    <div class="category-card" onclick="showView('shop'); filterByCategory('${cat.id}');">
      <img src="${cat.image}" alt="${cat.name}" class="category-img">
      <div class="category-name">${cat.name}</div>
      <div class="category-count">${cat.count} Products</div>
    </div>
  `).join('');
}

// Product Card HTML Generator
function createProductCardHTML(prod) {
  const isWishlisted = appState.wishlist.includes(prod.id);
  const discountPercent = prod.originalPrice ? Math.round(((prod.originalPrice - prod.price) / prod.originalPrice) * 100) : 0;

  return `
    <div class="product-card glass-card">
      <div class="product-badge-group">
        ${prod.isNew ? '<span class="badge-tag">NEW</span>' : ''}
        ${discountPercent > 0 ? `<span class="badge-discount">-${discountPercent}%</span>` : ''}
      </div>

      <button class="wishlist-btn ${isWishlisted ? 'active' : ''}" onclick="toggleWishlist('${prod.id}')" title="Add to Wishlist">
        <i class="fa-${isWishlisted ? 'solid' : 'regular'} fa-heart"></i>
      </button>

      <div class="product-image-box" onclick="openProductModal('${prod.id}')">
        <img src="${prod.image}" alt="${prod.name}" loading="lazy">
      </div>

      <div class="product-brand">${prod.brand}</div>
      <div class="product-title" onclick="openProductModal('${prod.id}')" title="${prod.name}">${prod.name}</div>

      <div class="product-rating">
        <i class="fa-solid fa-star"></i>
        <span>${prod.rating}</span>
        <span class="count">(${prod.reviewsCount})</span>
      </div>

      <div class="product-price-row">
        <span class="current-price">${formatPrice(prod.price)}</span>
        ${prod.originalPrice ? `<span class="original-price">${formatPrice(prod.originalPrice)}</span>` : ''}
      </div>

      <div class="product-actions-grid">
        <button onclick="addToCart('${prod.id}')" class="btn-card-cart">
          <i class="fa-solid fa-cart-plus"></i> <span data-i18n="card_add_cart">Add</span>
        </button>
        <button onclick="buyNowExpress('${prod.id}')" class="btn-card-buy">
          <span data-i18n="card_buy_now">Buy</span>
        </button>
      </div>
    </div>
  `;
}

// Render Best Sellers Grid
function renderBestSellers() {
  const container = document.getElementById('bestsellers-grid');
  if (!container) return;

  const bestSellers = appState.products.filter(p => p.isBestSeller).slice(0, 4);
  container.innerHTML = bestSellers.map(createProductCardHTML).join('');
}

// Render New Arrivals Grid
function renderNewArrivals() {
  const container = document.getElementById('newarrivals-grid');
  if (!container) return;

  const newArrivals = appState.products.filter(p => p.isNew).slice(0, 4);
  container.innerHTML = newArrivals.map(createProductCardHTML).join('');
}

// Shop Sidebar Setup
function initCategoriesSidebar() {
  const container = document.getElementById('filter-categories-list');
  if (!container) return;

  const categoryOptions = ['ALL', ...CATEGORIES_DATA.map(c => c.id)];
  container.innerHTML = categoryOptions.map(catId => `
    <label class="filter-checkbox">
      <input type="radio" name="shop-category" value="${catId}" ${catId === 'ALL' ? 'checked' : ''} onchange="filterByCategory('${catId}')">
      <span>${catId === 'ALL' ? 'All Categories' : catId}</span>
    </label>
  `).join('');
}

function initBrandsSidebar() {
  const container = document.getElementById('filter-brands-list');
  if (!container) return;

  const brands = [...new Set(appState.products.map(p => p.brand))];
  container.innerHTML = brands.map(brand => `
    <label class="filter-checkbox">
      <input type="checkbox" value="${brand}" onchange="handleBrandFilterChange()">
      <span>${brand}</span>
    </label>
  `).join('');
}

function filterByCategory(catId) {
  appState.activeCategoryFilter = catId;
  const radios = document.querySelectorAll('input[name="shop-category"]');
  radios.forEach(r => {
    if (r.value === catId) r.checked = true;
  });
  renderShopCatalog();
}

function updatePriceFilter(val) {
  appState.priceMaxFilter = parseInt(val);
  document.getElementById('price-slider-display').textContent = formatPrice(parseInt(val));
  renderShopCatalog();
}

function handleBrandFilterChange() {
  const checkedBrands = Array.from(document.querySelectorAll('#filter-brands-list input:checked')).map(cb => cb.value);
  appState.activeBrandFilters = checkedBrands;
  renderShopCatalog();
}

function applyFilters() {
  appState.stockFilterOnly = document.getElementById('filter-stock-checkbox').checked;
  renderShopCatalog();
}

function resetFilters() {
  appState.activeCategoryFilter = 'ALL';
  appState.activeBrandFilters = [];
  appState.priceMaxFilter = 6000;
  appState.stockFilterOnly = false;
  document.getElementById('price-range-slider').value = 6000;
  document.getElementById('price-slider-display').textContent = '6,000 DH';
  document.getElementById('filter-stock-checkbox').checked = false;
  
  const radios = document.querySelectorAll('input[name="shop-category"]');
  radios.forEach(r => { if (r.value === 'ALL') r.checked = true; });
  document.querySelectorAll('#filter-brands-list input').forEach(cb => cb.checked = false);

  renderShopCatalog();
}

function filterOffers() {
  appState.products = PRODUCTS_DATA.filter(p => p.originalPrice && p.originalPrice > p.price);
  renderShopCatalog();
}

function handleSortChange(val) {
  appState.currentSort = val;
  renderShopCatalog();
}

function sortProducts(sortType) {
  appState.currentSort = sortType;
  document.getElementById('sort-select').value = sortType;
  renderShopCatalog();
}

// Render Shop Catalog Grid with Active Filters & Sorting
function renderShopCatalog() {
  const container = document.getElementById('shop-catalog-grid');
  if (!container) return;

  let list = [...appState.products];

  // Category Filter
  if (appState.activeCategoryFilter !== 'ALL') {
    list = list.filter(p => p.category === appState.activeCategoryFilter);
  }

  // Price Filter
  list = list.filter(p => p.price <= appState.priceMaxFilter);

  // Brand Filter
  if (appState.activeBrandFilters.length > 0) {
    list = list.filter(p => appState.activeBrandFilters.includes(p.brand));
  }

  // Stock Filter
  if (appState.stockFilterOnly) {
    list = list.filter(p => p.inStock);
  }

  // Sorting
  if (appState.currentSort === 'low-high') {
    list.sort((a, b) => a.price - b.price);
  } else if (appState.currentSort === 'high-low') {
    list.sort((a, b) => b.price - a.price);
  } else if (appState.currentSort === 'rating') {
    list.sort((a, b) => b.rating - a.rating);
  } else if (appState.currentSort === 'newest') {
    list = list.filter(p => p.isNew).concat(list.filter(p => !p.isNew));
  }

  document.getElementById('shop-items-count').textContent = list.length;

  if (list.length === 0) {
    container.innerHTML = `
      <div style="grid-column: 1 / -1; text-align: center; padding: 4rem; color: var(--text-muted);">
        <i class="fa-solid fa-ghost" style="font-size: 3rem; margin-bottom: 1rem; color: var(--neon-blue);"></i>
        <h3>No Gaming Products Found</h3>
        <p>Try adjusting your search filters or price slider.</p>
        <button onclick="resetFilters()" class="btn-primary" style="margin-top: 1.5rem;">Reset All Filters</button>
      </div>
    `;
    return;
  }

  container.innerHTML = list.map(createProductCardHTML).join('');
}

// Instant Search Autocomplete Overlay
function handleSearchInput(query) {
  const dropdown = document.getElementById('search-autocomplete');
  if (!dropdown) return;

  if (!query || query.trim().length < 2) {
    dropdown.classList.remove('active');
    return;
  }

  const cleanQuery = query.trim().toLowerCase();
  const matches = appState.products.filter(p =>
    p.name.toLowerCase().includes(cleanQuery) ||
    p.brand.toLowerCase().includes(cleanQuery) ||
    p.category.toLowerCase().includes(cleanQuery)
  ).slice(0, 6);

  if (matches.length === 0) {
    dropdown.innerHTML = `
      <div class="search-no-results">
        <i class="fa-solid fa-magnifying-glass-minus" style="color: var(--neon-blue);"></i>
        <span>ما لقايناش أي منتجات</span>
      </div>
    `;
  } else {
    dropdown.innerHTML = matches.map(m => `
      <div class="search-result-item" onclick="openProductModal('${m.id}'); document.getElementById('search-autocomplete').classList.remove('active');">
        <img src="${m.image}" alt="${m.name}" style="width: 40px; height: 40px; object-fit: contain; border-radius: 4px;">
        <div class="search-result-info" style="flex: 1; min-width: 0;">
          <h4 style="font-size: 0.88rem; color: var(--text-white); margin-bottom: 2px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">${m.name}</h4>
          <span style="font-size: 0.82rem; color: var(--neon-blue); font-weight: 700;">${formatPrice(m.price)}</span>
        </div>
      </div>
    `).join('');
  }

  dropdown.classList.add('active');
}

// Product Details Modal Dialog
function openProductModal(prodId) {
  const prod = appState.products.find(p => p.id === prodId);
  if (!prod) return;

  appState.activeProductModalId = prodId;
  const container = document.getElementById('modal-product-content');

  const mainImg = prod.image;
  const thumbsList = prod.images && prod.images.length > 1 ? prod.images : [prod.image];

  container.innerHTML = `
    <!-- Gallery Column -->
    <div class="product-gallery">
      <img id="modal-main-img" src="${mainImg}" alt="${prod.name}" class="main-gallery-img">
      <div class="gallery-thumbs">
        ${thumbsList.map((img, i) => `
          <img src="${img}" class="thumb-img ${i === 0 ? 'active' : ''}" onclick="switchModalImage('${img}', this)">
        `).join('')}
      </div>
    </div>

    <!-- Details Column -->
    <div class="product-detail-info">
      <div class="product-brand">${prod.brand}</div>
      <h2>${prod.name}</h2>
      
      <div class="product-rating" style="margin-bottom: 1rem;">
        <i class="fa-solid fa-star"></i>
        <strong>${prod.rating}</strong>
        <span class="count">(${prod.reviewsCount} customer reviews)</span>
        <span class="badge-tag" style="margin-left: 1rem;">${prod.inStock ? 'En Stock - Expédition 24h' : 'Rupture'}</span>
      </div>

      <div class="product-price-row" style="margin-bottom: 1.5rem;">
        <span class="current-price" style="font-size: 1.8rem;">${formatPrice(prod.price)}</span>
        ${prod.originalPrice ? `<span class="original-price" style="font-size: 1.2rem;">${formatPrice(prod.originalPrice)}</span>` : ''}
      </div>

      <p style="color: var(--text-silver); font-size: 0.95rem; line-height: 1.6; margin-bottom: 1.5rem;">${prod.description}</p>

      <!-- Technical Specs Table -->
      <table class="specs-table">
        ${Object.entries(prod.specs || {}).map(([k, v]) => `
          <tr>
            <td class="spec-key">${k}</td>
            <td class="spec-val">${v}</td>
          </tr>
        `).join('')}
      </table>

      <!-- Quantity Picker & Buttons -->
      <div style="display: flex; gap: 1rem; align-items: center; margin-bottom: 1.5rem;">
        <div class="quantity-control">
          <button class="qty-btn" onclick="adjustModalQty(-1)"><i class="fa-solid fa-minus"></i></button>
          <input type="number" id="modal-qty-input" value="1" min="1" class="qty-input" readonly>
          <button class="qty-btn" onclick="adjustModalQty(1)"><i class="fa-solid fa-plus"></i></button>
        </div>

        <button onclick="addToCartFromModal('${prod.id}')" class="btn-primary" style="flex: 1;">
          <i class="fa-solid fa-cart-plus"></i> Add to Cart
        </button>
      </div>

      <div style="display: flex; gap: 1rem;">
        <button onclick="buyNowExpress('${prod.id}')" class="btn-orange" style="flex: 1;">
          <i class="fa-solid fa-bolt"></i> Buy Now
        </button>
        <button onclick="orderSingleProductWhatsApp('${prod.id}')" class="btn-whatsapp" style="flex: 1;">
          <i class="fa-brands fa-whatsapp"></i> WhatsApp Order
        </button>
      </div>
    </div>
  `;

  document.getElementById('product-modal').classList.add('active');
}

function closeProductModal() {
  document.getElementById('product-modal').classList.remove('active');
}

function switchModalImage(imgSrc, thumbEl) {
  document.getElementById('modal-main-img').src = imgSrc;
  document.querySelectorAll('.thumb-img').forEach(t => t.classList.remove('active'));
  thumbEl.classList.add('active');
}

function adjustModalQty(delta) {
  const input = document.getElementById('modal-qty-input');
  let qty = parseInt(input.value) + delta;
  if (qty < 1) qty = 1;
  input.value = qty;
}

// Shopping Cart Drawer & Logic
function toggleCartDrawer() {
  document.getElementById('cart-drawer-overlay').classList.toggle('active');
  document.getElementById('cart-drawer').classList.toggle('active');
  renderCartDrawer();
}

function toggleMobileMenu() {
  const overlay = document.getElementById('mobile-menu-overlay');
  const drawer = document.getElementById('mobile-menu-drawer');
  if (overlay && drawer) {
    overlay.classList.toggle('active');
    drawer.classList.toggle('active');
  }
}

function addToCart(prodId, qty = 1) {
  const existing = appState.cart.find(item => item.id === prodId);
  if (existing) {
    existing.quantity += qty;
  } else {
    const prod = appState.products.find(p => p.id === prodId);
    if (prod) {
      appState.cart.push({ ...prod, quantity: qty });
    }
  }
  saveCartState();
  updateBadgeCounts();
  showToast('Item added to shopping cart!', 'fa-cart-plus');
}

function addToCartFromModal(prodId) {
  const qty = parseInt(document.getElementById('modal-qty-input').value) || 1;
  addToCart(prodId, qty);
  closeProductModal();
}

function updateCartQty(prodId, delta) {
  const item = appState.cart.find(i => i.id === prodId);
  if (item) {
    item.quantity += delta;
    if (item.quantity <= 0) {
      appState.cart = appState.cart.filter(i => i.id !== prodId);
    }
  }
  saveCartState();
  renderCartDrawer();
  renderCheckoutView();
  updateBadgeCounts();
}

function removeCartItem(prodId) {
  appState.cart = appState.cart.filter(i => i.id !== prodId);
  saveCartState();
  renderCartDrawer();
  renderCheckoutView();
  updateBadgeCounts();
  showToast('Item removed from cart', 'fa-trash');
}

function saveCartState() {
  localStorage.setItem('ghm_cart', JSON.stringify(appState.cart));
}

function updateBadgeCounts() {
  const totalCount = appState.cart.reduce((sum, item) => sum + item.quantity, 0);
  document.getElementById('cart-badge').textContent = totalCount;
  document.getElementById('wishlist-badge').textContent = appState.wishlist.length;
}

function calculateCartTotals() {
  const subtotal = appState.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shipping = subtotal > 500 || subtotal === 0 ? 0 : 35; // Free delivery over 500 DH
  const discount = appState.appliedCoupon ? Math.round(subtotal * 0.10) : 0;
  const total = subtotal + shipping - discount;
  return { subtotal, shipping, discount, total };
}

function renderCartDrawer() {
  const container = document.getElementById('drawer-cart-items-list');
  if (!container) return;

  if (appState.cart.length === 0) {
    container.innerHTML = '<div style="text-align: center; color: var(--text-muted); padding: 3rem 0;">Your shopping cart is empty</div>';
  } else {
    container.innerHTML = appState.cart.map(item => `
      <div class="cart-item-card">
        <img src="${item.image}" alt="${item.name}">
        <div class="cart-item-info">
          <div class="cart-item-title">${item.name}</div>
          <div class="cart-item-price">${formatPrice(item.price)}</div>
          <div style="display: flex; align-items: center; gap: 0.8rem; margin-top: 0.4rem;">
            <div class="quantity-control">
              <button class="qty-btn" onclick="updateCartQty('${item.id}', -1)"><i class="fa-solid fa-minus"></i></button>
              <span style="padding: 0 0.5rem; font-weight: 700; color: #fff;">${item.quantity}</span>
              <button class="qty-btn" onclick="updateCartQty('${item.id}', 1)"><i class="fa-solid fa-plus"></i></button>
            </div>
            <button onclick="removeCartItem('${item.id}')" style="color: var(--neon-orange); font-size: 0.85rem;"><i class="fa-solid fa-trash"></i></button>
          </div>
        </div>
      </div>
    `).join('');
  }

  const { subtotal, total } = calculateCartTotals();
  document.getElementById('drawer-subtotal-val').textContent = formatPrice(subtotal);
  document.getElementById('drawer-total-val').textContent = formatPrice(total);
}

// Render Checkout Page Summary
function renderCheckoutView() {
  const container = document.getElementById('checkout-cart-items-list');
  if (!container) return;

  if (appState.cart.length === 0) {
    container.innerHTML = '<div style="color: var(--text-muted);">No items in cart</div>';
  } else {
    container.innerHTML = appState.cart.map(item => `
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.8rem; font-size: 0.9rem;">
        <span style="color: var(--text-white);">${item.name} (x${item.quantity})</span>
        <span style="color: var(--neon-blue); font-weight: 700;">${formatPrice(item.price * item.quantity)}</span>
      </div>
    `).join('');
  }

  const { subtotal, shipping, discount, total } = calculateCartTotals();
  document.getElementById('checkout-subtotal-val').textContent = formatPrice(subtotal);
  document.getElementById('checkout-shipping-val').textContent = shipping === 0 ? 'FREE' : formatPrice(shipping);
  
  if (discount > 0) {
    document.getElementById('coupon-discount-row').style.display = 'flex';
    document.getElementById('checkout-discount-val').textContent = `-${formatPrice(discount)}`;
  } else {
    document.getElementById('coupon-discount-row').style.display = 'none';
  }

  document.getElementById('checkout-total-val').textContent = formatPrice(total);
}

function applyCouponCode() {
  const code = document.getElementById('coupon-code-input').value.trim().toUpperCase();
  if (code === 'GAMER10') {
    appState.appliedCoupon = 'GAMER10';
    showToast('Promo Code GAMER10 Applied! 10% Discount', 'fa-tag');
    renderCheckoutView();
  } else {
    showToast('Invalid Promo Code', 'fa-triangle-exclamation');
  }
}

// Express Buy Now
function buyNowExpress(prodId) {
  addToCart(prodId, 1);
  showView('cart-checkout');
}

// Moroccan Cities Dropdown Initialization
function initMoroccanCitiesDropdown() {
  const select = document.getElementById('cust-city');
  if (!select) return;

  select.innerHTML = MOROCCAN_CITIES.map(city => `
    <option value="${city}">${city}</option>
  `).join('');
}

// Order Placement & Receipt Modal
function handlePlaceOrder(e) {
  e.preventDefault();
  if (appState.cart.length === 0) {
    showToast('Your cart is empty!', 'fa-triangle-exclamation');
    return;
  }

  const name = document.getElementById('cust-fullname').value;
  const phone = document.getElementById('cust-phone').value;
  const city = document.getElementById('cust-city').value;
  const address = document.getElementById('cust-address').value;
  const { total } = calculateCartTotals();

  const newOrderId = `GHM-2026-${Math.floor(1000 + Math.random() * 9000)}`;
  const newOrder = {
    orderId: newOrderId,
    customerName: name,
    phone: phone,
    city: city,
    address: address,
    total: total,
    paymentMethod: 'Cash on Delivery',
    status: 'Pending',
    date: new Date().toISOString().split('T')[0],
    items: [...appState.cart]
  };

  appState.orders.unshift(newOrder);
  localStorage.setItem('ghm_orders', JSON.stringify(appState.orders));

  // Show Receipt Modal
  document.getElementById('receipt-order-id').textContent = newOrderId;
  document.getElementById('receipt-customer-name').textContent = name;
  document.getElementById('receipt-total').textContent = formatPrice(total);
  document.getElementById('receipt-modal').classList.add('active');

  // Clear Cart
  appState.cart = [];
  saveCartState();
  updateBadgeCounts();
}

function closeReceiptModal() {
  document.getElementById('receipt-modal').classList.remove('active');
}

// WhatsApp Direct Order Generator
function sendOrderViaWhatsApp() {
  if (appState.cart.length === 0) {
    showToast('Your cart is empty', 'fa-triangle-exclamation');
    return;
  }

  const { total } = calculateCartTotals();
  const itemsText = appState.cart.map(i => `- ${i.name} (x${i.quantity}) : ${formatPrice(i.price * i.quantity)}`).join('%0A');
  const msg = `Hello GAMING HUB MA,%0A%0AI would like to place an order:%0A%0A*Order Items:*%0A${itemsText}%0A%0A*Total Amount:* ${formatPrice(total)}%0A*Payment:* Cash on Delivery%0A%0APlease confirm my order!`;

  window.open(`https://wa.me/212693889253?text=${msg}`, '_blank');
}

function orderSingleProductWhatsApp(prodId) {
  const prod = appState.products.find(p => p.id === prodId);
  if (!prod) return;
  const msg = `Hello GAMING HUB MA,%0A%0AI am interested in purchasing:* ${prod.name}* priced at ${formatPrice(prod.price)}.%0APlease confirm availability!`;
  window.open(`https://wa.me/212693889253?text=${msg}`, '_blank');
}

// Wishlist Logic
function toggleWishlist(prodId) {
  const idx = appState.wishlist.indexOf(prodId);
  if (idx > -1) {
    appState.wishlist.splice(idx, 1);
    showToast('Removed from wishlist', 'fa-heart-crack');
  } else {
    appState.wishlist.push(prodId);
    showToast('Saved to your wishlist!', 'fa-heart');
  }
  localStorage.setItem('ghm_wishlist', JSON.stringify(appState.wishlist));
  updateBadgeCounts();
  renderShopCatalog();
  renderWishlist();
}

function renderWishlist() {
  const container = document.getElementById('wishlist-items-grid');
  if (!container) return;

  const list = appState.products.filter(p => appState.wishlist.includes(p.id));
  if (list.length === 0) {
    container.innerHTML = '<div style="color: var(--text-muted); grid-column: 1/-1;">No saved products in your wishlist yet.</div>';
  } else {
    container.innerHTML = list.map(createProductCardHTML).join('');
  }
}

function switchAccountTab(tabName) {
  document.getElementById('account-tab-wishlist').style.display = tabName === 'wishlist' ? 'block' : 'none';
  document.getElementById('account-tab-orders').style.display = tabName === 'orders' ? 'block' : 'none';
  document.getElementById('account-tab-profile').style.display = tabName === 'profile' ? 'block' : 'none';

  if (tabName === 'orders') renderCustomerOrders();
  if (tabName === 'profile') renderUserProfile();
}

function renderCustomerOrders() {
  const container = document.getElementById('customer-orders-list');
  if (!container) return;

  container.innerHTML = appState.orders.map(order => `
    <div class="glass-card" style="padding: 1.2rem; margin-bottom: 1rem;">
      <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;">
        <strong style="color: var(--neon-blue);">${order.orderId}</strong>
        <span class="badge-tag">${order.status}</span>
      </div>
      <div style="font-size: 0.88rem; color: var(--text-silver);">Date: ${order.date} | Total: ${formatPrice(order.total)}</div>
    </div>
  `).join('');
}

// Order Tracking Functionality
function handleTrackOrder(e) {
  e.preventDefault();
  const idInput = document.getElementById('track-id-input').value.trim();
  const order = appState.orders.find(o => o.orderId.toLowerCase() === idInput.toLowerCase());

  if (!order) {
    showToast('Order ID not found. Please check and try again.', 'fa-triangle-exclamation');
    return;
  }

  document.getElementById('track-res-id').textContent = order.orderId;
  document.getElementById('track-res-name').textContent = order.customerName;
  document.getElementById('track-res-status-badge').textContent = order.status;

  const steps = ['pending', 'confirmed', 'preparing', 'shipped', 'delivered'];
  const statusMap = {
    'Pending': 0,
    'Confirmed': 1,
    'Preparing': 2,
    'Out for Delivery': 3,
    'Shipped': 3,
    'Delivered': 4
  };

  const activeIndex = statusMap[order.status] !== undefined ? statusMap[order.status] : 1;

  steps.forEach((stepKey, idx) => {
    const el = document.getElementById(`step-${stepKey}`);
    if (el) {
      el.className = 'timeline-step';
      if (idx < activeIndex) el.classList.add('completed');
      if (idx === activeIndex) el.classList.add('active');
    }
  });

  document.getElementById('tracking-results-box').style.display = 'block';
}

// Admin Dashboard & Product Management Functions
let currentAdminModalImages = [];

function getStockBadgeHtml(p) {
  const count = p.stockCount !== undefined ? p.stockCount : (p.inStock ? 10 : 0);
  const status = p.stockStatus || (count > 5 ? 'in_stock' : count > 0 ? 'low_stock' : 'out_of_stock');
  
  if (status === 'out_of_stock' || count === 0 || !p.inStock) {
    return `<span style="background: rgba(239, 68, 68, 0.15); color: #ef4444; border: 1px solid rgba(239, 68, 68, 0.3); padding: 0.25rem 0.65rem; border-radius: 20px; font-weight: 600; font-size: 0.8rem; display: inline-flex; align-items: center; gap: 0.35rem;"><i class="fa-solid fa-circle" style="font-size: 0.45rem;"></i> 🔴 Out of Stock</span>`;
  } else if (status === 'low_stock' || (count > 0 && count <= 5)) {
    return `<span style="background: rgba(245, 158, 11, 0.15); color: #f59e0b; border: 1px solid rgba(245, 158, 11, 0.3); padding: 0.25rem 0.65rem; border-radius: 20px; font-weight: 600; font-size: 0.8rem; display: inline-flex; align-items: center; gap: 0.35rem;"><i class="fa-solid fa-circle" style="font-size: 0.45rem;"></i> 🟡 Low Stock (${count})</span>`;
  } else {
    return `<span style="background: rgba(34, 197, 94, 0.15); color: #22c55e; border: 1px solid rgba(34, 197, 94, 0.3); padding: 0.25rem 0.65rem; border-radius: 20px; font-weight: 600; font-size: 0.8rem; display: inline-flex; align-items: center; gap: 0.35rem;"><i class="fa-solid fa-circle" style="font-size: 0.45rem;"></i> 🟢 In Stock (${count})</span>`;
  }
}

function renderAdminDashboard() {
  const totalRevenue = appState.orders.reduce((sum, o) => sum + o.total, 0);
  const revEl = document.getElementById('stat-revenue');
  const ordCountEl = document.getElementById('stat-orders-count');
  const prodCountEl = document.getElementById('stat-products-count');

  if (revEl) revEl.textContent = formatPrice(totalRevenue);
  if (ordCountEl) ordCountEl.textContent = appState.orders.length;
  if (prodCountEl) prodCountEl.textContent = appState.products.length;

  // Render Orders Admin Table
  const ordersTbody = document.getElementById('admin-orders-tbody');
  if (ordersTbody) {
    ordersTbody.innerHTML = appState.orders.map(o => `
      <tr>
        <td><strong style="color: var(--neon-blue);">${o.orderId}</strong></td>
        <td>${o.customerName}<br><small style="color: var(--text-muted);">${o.phone}</small></td>
        <td>${o.city}</td>
        <td>${formatPrice(o.total)}</td>
        <td>${o.date}</td>
        <td>
          <select onchange="updateOrderStatus('${o.orderId}', this.value)" style="background: rgba(255,255,255,0.08); color: #fff; padding: 0.3rem; border-radius: 4px;">
            <option value="Pending" ${o.status === 'Pending' ? 'selected' : ''}>Pending</option>
            <option value="Confirmed" ${o.status === 'Confirmed' ? 'selected' : ''}>Confirmed</option>
            <option value="Preparing" ${o.status === 'Preparing' ? 'selected' : ''}>Preparing</option>
            <option value="Out for Delivery" ${o.status === 'Out for Delivery' ? 'selected' : ''}>Out for Delivery</option>
            <option value="Delivered" ${o.status === 'Delivered' ? 'selected' : ''}>Delivered</option>
            <option value="Cancelled" ${o.status === 'Cancelled' ? 'selected' : ''}>Cancelled</option>
          </select>
        </td>
        <td>
          <button onclick="alert('Order Items: ' + JSON.stringify('${o.orderId}'))" style="color: var(--neon-blue);"><i class="fa-solid fa-eye"></i></button>
        </td>
      </tr>
    `).join('');
  }

  // Populate Brand filter dynamically
  populateAdminBrandFilter();

  // Render Products Table
  renderAdminProductsTable();
}

function populateAdminBrandFilter() {
  const brandSelect = document.getElementById('admin-filter-brand');
  if (!brandSelect) return;
  const currentVal = brandSelect.value;
  const brands = Array.from(new Set(appState.products.map(p => p.brand).filter(Boolean))).sort();
  brandSelect.innerHTML = `<option value="ALL">All Brands</option>` + brands.map(b => `<option value="${b}">${b}</option>`).join('');
  if (currentVal && (currentVal === 'ALL' || brands.includes(currentVal))) {
    brandSelect.value = currentVal;
  }
}

function renderAdminProductsTable() {
  const productsTbody = document.getElementById('admin-products-tbody');
  if (!productsTbody) return;

  const searchQuery = (document.getElementById('admin-prod-search')?.value || '').toLowerCase().trim();
  const categoryFilter = document.getElementById('admin-filter-category')?.value || 'ALL';
  const brandFilter = document.getElementById('admin-filter-brand')?.value || 'ALL';
  const platformFilter = document.getElementById('admin-filter-platform')?.value || 'ALL';
  const stockFilter = document.getElementById('admin-filter-stock')?.value || 'ALL';
  const sortBy = document.getElementById('admin-sort-products')?.value || 'newest';

  let filtered = appState.products.filter(p => {
    // Search
    if (searchQuery) {
      const matchName = p.name.toLowerCase().includes(searchQuery);
      const matchBrand = p.brand.toLowerCase().includes(searchQuery);
      const matchCat = p.category.toLowerCase().includes(searchQuery);
      const matchDesc = (p.description || '').toLowerCase().includes(searchQuery);
      if (!matchName && !matchBrand && !matchCat && !matchDesc) return false;
    }

    // Category
    if (categoryFilter !== 'ALL' && p.category !== categoryFilter) return false;

    // Brand
    if (brandFilter !== 'ALL' && p.brand !== brandFilter) return false;

    // Platform
    if (platformFilter !== 'ALL') {
      const prodPlatform = p.platform || 'PC';
      if (prodPlatform !== platformFilter && prodPlatform !== 'Universal') return false;
    }

    // Stock Filter
    const count = p.stockCount !== undefined ? p.stockCount : (p.inStock ? 10 : 0);
    const status = p.stockStatus || (count > 5 ? 'in_stock' : count > 0 ? 'low_stock' : 'out_of_stock');

    if (stockFilter === 'in_stock' && (status !== 'in_stock' || count <= 5)) return false;
    if (stockFilter === 'low_stock' && status !== 'low_stock' && !(count > 0 && count <= 5)) return false;
    if (stockFilter === 'out_of_stock' && status !== 'out_of_stock' && count > 0 && p.inStock) return false;

    return true;
  });

  // Sorting
  filtered.sort((a, b) => {
    if (sortBy === 'name_asc') return a.name.localeCompare(b.name);
    if (sortBy === 'name_desc') return b.name.localeCompare(a.name);
    if (sortBy === 'price_asc') return a.price - b.price;
    if (sortBy === 'price_desc') return b.price - a.price;
    if (sortBy === 'bestseller') return (b.isBestSeller ? 1 : 0) - (a.isBestSeller ? 1 : 0);
    return 0;
  });

  if (filtered.length === 0) {
    productsTbody.innerHTML = `
      <tr>
        <td colspan="5" style="text-align: center; padding: 2.5rem; color: var(--text-muted);">
          <i class="fa-solid fa-folder-open" style="font-size: 2.2rem; margin-bottom: 0.6rem; display: block; color: var(--border-color);"></i>
          No products match your filter criteria.
        </td>
      </tr>
    `;
    return;
  }

  productsTbody.innerHTML = filtered.map(p => {
    const origPriceHtml = p.originalPrice ? `<small style="text-decoration: line-through; color: var(--text-muted); margin-left: 0.4rem;">${formatPrice(p.originalPrice)}</small>` : '';
    const discount = p.originalPrice && p.originalPrice > p.price ? Math.round(((p.originalPrice - p.price) / p.originalPrice) * 100) : 0;
    const discountBadge = discount > 0 ? `<span style="background: rgba(255, 75, 43, 0.2); color: var(--neon-orange); border: 1px solid var(--neon-orange); padding: 0.1rem 0.4rem; border-radius: 4px; font-size: 0.75rem; font-weight: 700; margin-left: 0.4rem;">-${discount}%</span>` : '';
    const platformBadge = `<span style="background: rgba(255, 255, 255, 0.08); color: var(--text-silver); padding: 0.15rem 0.5rem; border-radius: 4px; font-size: 0.75rem; border: 1px solid var(--border-color);">${p.platform || 'PC'}</span>`;

    return `
      <tr>
        <td>
          <div style="display: flex; align-items: center; gap: 0.8rem;">
            <img src="${p.image}" alt="${p.name}" style="width: 42px; height: 42px; object-fit: contain; background: rgba(0,0,0,0.3); border-radius: 6px; padding: 2px; border: 1px solid var(--border-color);">
            <div>
              <div style="font-weight: 600; color: var(--text-white); margin-bottom: 0.2rem;">${p.name}</div>
              <div>${platformBadge}</div>
            </div>
          </div>
        </td>
        <td>
          <div style="font-weight: 600; color: #fff;">${p.category}</div>
          <small style="color: var(--text-muted);">${p.brand}</small>
        </td>
        <td>
          <span style="font-weight: 700; color: var(--neon-blue);">${formatPrice(p.price)}</span>
          ${origPriceHtml}
          ${discountBadge}
        </td>
        <td>${getStockBadgeHtml(p)}</td>
        <td>
          <div style="display: flex; gap: 0.4rem; justify-content: center; align-items: center;">
            <button onclick="openEditProductModal('${p.id}')" title="✏️ Edit Product" style="background: rgba(0, 240, 255, 0.12); color: var(--neon-blue); border: 1px solid rgba(0, 240, 255, 0.4); padding: 0.4rem 0.75rem; border-radius: 6px; cursor: pointer; font-weight: 600; font-size: 0.82rem; display: inline-flex; align-items: center; gap: 0.3rem;">
              <i class="fa-solid fa-pen"></i> Edit
            </button>
            <button onclick="openProductModal('${p.id}')" title="👁 Preview Product" style="background: rgba(157, 0, 255, 0.12); color: var(--neon-purple); border: 1px solid rgba(157, 0, 255, 0.4); padding: 0.4rem 0.75rem; border-radius: 6px; cursor: pointer; font-weight: 600; font-size: 0.82rem; display: inline-flex; align-items: center; gap: 0.3rem;">
              <i class="fa-solid fa-eye"></i> Preview
            </button>
            <button onclick="duplicateAdminProduct('${p.id}')" title="📦 Duplicate Product" style="background: rgba(255, 255, 255, 0.08); color: #fff; border: 1px solid var(--border-color); padding: 0.4rem 0.65rem; border-radius: 6px; cursor: pointer; font-size: 0.82rem;">
              <i class="fa-solid fa-copy"></i>
            </button>
            <button onclick="deleteAdminProduct('${p.id}')" title="🗑 Delete Product" style="background: rgba(239, 68, 68, 0.12); color: #ef4444; border: 1px solid rgba(239, 68, 68, 0.4); padding: 0.4rem 0.65rem; border-radius: 6px; cursor: pointer; font-size: 0.82rem;">
              <i class="fa-solid fa-trash"></i>
            </button>
          </div>
        </td>
      </tr>
    `;
  }).join('');
}

function handleAdminLogout() {
  localStorage.removeItem('gh_user_session');
  showToast('Logged out of Admin account', 'fa-right-from-bracket');
  updateAdminVisibility();
  setTimeout(() => {
    showView('home');
    window.location.reload();
  }, 600);
}

function updateOrderStatus(orderId, newStatus) {
  if (!checkAdminAuth()) {
    showToast('Admin Access Only', 'fa-triangle-exclamation');
    return;
  }
  const order = appState.orders.find(o => o.orderId === orderId);
  if (order) {
    order.status = newStatus;
    localStorage.setItem('ghm_orders', JSON.stringify(appState.orders));
    showToast(`Order ${orderId} updated to ${newStatus}`, 'fa-pen-to-square');
  }
}

function openAddProductModal() {
  if (!checkAdminAuth()) {
    showToast('Admin Access Only', 'fa-triangle-exclamation');
    return;
  }
  document.getElementById('admin-product-form').reset();
  document.getElementById('admin-prod-id').value = '';
  document.getElementById('admin-modal-title').innerHTML = `<i class="fa-solid fa-square-plus" style="color: var(--neon-blue);"></i> Add New Gaming Product`;
  
  currentAdminModalImages = ['PIC PRODUITS/pro-x-superlight-2-dex-mouse-profile-left-angle-black-gallery-4-2-award.png'];
  document.getElementById('admin-prod-platform').value = 'PC';
  document.getElementById('admin-prod-stock-status').value = 'in_stock';
  document.getElementById('admin-prod-stock-count').value = '10';
  document.getElementById('admin-prod-discount').value = '0%';
  document.getElementById('admin-prod-tags').value = 'Wireless, RGB, Esports';
  document.getElementById('admin-prod-specs').value = 'Type: Gaming Accessory\nWarranty: 1 Year';

  renderAdminImagePreviews();
  document.getElementById('admin-product-modal').classList.add('active');
}

function openEditProductModal(prodId) {
  if (!checkAdminAuth()) {
    showToast('Admin Access Only', 'fa-triangle-exclamation');
    return;
  }
  const p = appState.products.find(item => item.id === prodId);
  if (!p) return;

  document.getElementById('admin-prod-id').value = p.id;
  document.getElementById('admin-modal-title').innerHTML = `<i class="fa-solid fa-pen-to-square" style="color: var(--neon-blue);"></i> Edit Product: ${p.name}`;

  document.getElementById('admin-prod-name').value = p.name;
  document.getElementById('admin-prod-category').value = p.category || 'Mice';
  document.getElementById('admin-prod-brand').value = p.brand || '';
  document.getElementById('admin-prod-platform').value = p.platform || 'PC';
  document.getElementById('admin-prod-price').value = p.price;
  document.getElementById('admin-prod-origprice').value = p.originalPrice || '';
  
  calculateAdminDiscount();

  const count = p.stockCount !== undefined ? p.stockCount : (p.inStock ? 10 : 0);
  const status = p.stockStatus || (count > 5 ? 'in_stock' : count > 0 ? 'low_stock' : 'out_of_stock');
  
  document.getElementById('admin-prod-stock-status').value = status;
  document.getElementById('admin-prod-stock-count').value = count;

  document.getElementById('admin-prod-desc').value = p.description || '';

  // Tags
  let tagsStr = '';
  if (Array.isArray(p.tags)) {
    tagsStr = p.tags.join(', ');
  } else {
    const t = [];
    if (p.isNew) t.push('New');
    if (p.isBestSeller) t.push('BestSeller');
    if (p.isOffer) t.push('Offer');
    tagsStr = t.join(', ');
  }
  document.getElementById('admin-prod-tags').value = tagsStr;

  // Specs
  let specsStr = '';
  if (p.specs && typeof p.specs === 'object') {
    specsStr = Object.entries(p.specs).map(([k, v]) => `${k}: ${v}`).join('\n');
  }
  document.getElementById('admin-prod-specs').value = specsStr;

  // Images
  currentAdminModalImages = (p.images && p.images.length > 0) ? [...p.images] : (p.image ? [p.image] : []);
  if (p.image && !currentAdminModalImages.includes(p.image)) {
    currentAdminModalImages.unshift(p.image);
  }

  renderAdminImagePreviews();
  document.getElementById('admin-product-modal').classList.add('active');
}

function closeAdminProductModal() {
  document.getElementById('admin-product-modal').classList.remove('active');
}

function calculateAdminDiscount() {
  const price = parseFloat(document.getElementById('admin-prod-price').value) || 0;
  const origPrice = parseFloat(document.getElementById('admin-prod-origprice').value) || 0;
  const discountInput = document.getElementById('admin-prod-discount');
  if (origPrice > price && price > 0) {
    const disc = Math.round(((origPrice - price) / origPrice) * 100);
    discountInput.value = `-${disc}%`;
  } else {
    discountInput.value = '0%';
  }
}

function handleStockStatusChange() {
  const status = document.getElementById('admin-prod-stock-status').value;
  const countInput = document.getElementById('admin-prod-stock-count');
  let currentCount = parseInt(countInput.value) || 0;

  if (status === 'out_of_stock') {
    countInput.value = 0;
  } else if (status === 'low_stock') {
    if (currentCount > 5 || currentCount === 0) countInput.value = 3;
  } else if (status === 'in_stock') {
    if (currentCount <= 5) countInput.value = 10;
  }
}

// Image Gallery Helper Functions for Modal
function renderAdminImagePreviews() {
  const container = document.getElementById('admin-images-preview-list');
  if (!container) return;

  if (currentAdminModalImages.length === 0) {
    container.innerHTML = `<div style="grid-column: 1/-1; color: var(--text-muted); font-size: 0.82rem; text-align: center; padding: 1rem;">No images uploaded yet. Drop files above or enter URL.</div>`;
    return;
  }

  container.innerHTML = currentAdminModalImages.map((imgSrc, idx) => `
    <div style="position: relative; background: rgba(0,0,0,0.4); border: 1px solid ${idx === 0 ? 'var(--neon-blue)' : 'var(--border-color)'}; border-radius: 8px; padding: 6px; text-align: center; box-shadow: ${idx === 0 ? 'var(--shadow-glow-blue)' : 'none'};">
      ${idx === 0 ? `<div style="position: absolute; top: -6px; left: -6px; background: var(--neon-blue); color: #000; font-size: 0.65rem; font-weight: 800; padding: 2px 6px; border-radius: 10px; z-index: 2;">MAIN</div>` : ''}
      <img src="${imgSrc}" style="width: 100%; height: 75px; object-fit: contain; border-radius: 4px; margin-bottom: 4px;">
      
      <div style="display: flex; gap: 3px; justify-content: center; align-items: center; margin-top: 4px;">
        <button type="button" onclick="setMainAdminImage(${idx})" title="Set as Main Image" style="background: ${idx === 0 ? 'var(--neon-blue)' : 'rgba(255,255,255,0.1)'}; color: ${idx === 0 ? '#000' : '#fff'}; border: none; padding: 3px 6px; border-radius: 4px; cursor: pointer; font-size: 0.75rem;">
          <i class="fa-solid fa-star"></i>
        </button>

        ${idx > 0 ? `<button type="button" onclick="moveAdminImage(${idx}, -1)" title="Move Left" style="background: rgba(255,255,255,0.1); color: #fff; border: none; padding: 3px 6px; border-radius: 4px; cursor: pointer; font-size: 0.75rem;"><i class="fa-solid fa-arrow-left"></i></button>` : ''}
        ${idx < currentAdminModalImages.length - 1 ? `<button type="button" onclick="moveAdminImage(${idx}, 1)" title="Move Right" style="background: rgba(255,255,255,0.1); color: #fff; border: none; padding: 3px 6px; border-radius: 4px; cursor: pointer; font-size: 0.75rem;"><i class="fa-solid fa-arrow-right"></i></button>` : ''}

        <button type="button" onclick="removeAdminImage(${idx})" title="Delete Image" style="background: rgba(239,68,68,0.2); color: #ef4444; border: none; padding: 3px 6px; border-radius: 4px; cursor: pointer; font-size: 0.75rem;">
          <i class="fa-solid fa-trash"></i>
        </button>
      </div>
    </div>
  `).join('');
}

function setMainAdminImage(idx) {
  if (idx > 0 && idx < currentAdminModalImages.length) {
    const item = currentAdminModalImages.splice(idx, 1)[0];
    currentAdminModalImages.unshift(item);
    renderAdminImagePreviews();
  }
}

function moveAdminImage(idx, direction) {
  const newIdx = idx + direction;
  if (newIdx >= 0 && newIdx < currentAdminModalImages.length) {
    const temp = currentAdminModalImages[idx];
    currentAdminModalImages[idx] = currentAdminModalImages[newIdx];
    currentAdminModalImages[newIdx] = temp;
    renderAdminImagePreviews();
  }
}

function removeAdminImage(idx) {
  if (idx >= 0 && idx < currentAdminModalImages.length) {
    currentAdminModalImages.splice(idx, 1);
    renderAdminImagePreviews();
  }
}

function handleDragOver(e) {
  e.preventDefault();
  const dropzone = document.getElementById('image-dropzone');
  if (dropzone) dropzone.style.borderColor = 'var(--neon-orange)';
}

function handleDragLeave(e) {
  e.preventDefault();
  const dropzone = document.getElementById('image-dropzone');
  if (dropzone) dropzone.style.borderColor = 'var(--neon-blue)';
}

function handleImageDrop(e) {
  e.preventDefault();
  handleDragLeave(e);
  if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files.length > 0) {
    processImageFiles(e.dataTransfer.files);
  }
}

function handleFileSelect(e) {
  if (e.target.files && e.target.files.length > 0) {
    processImageFiles(e.target.files);
  }
}

function processImageFiles(files) {
  Array.from(files).forEach(file => {
    if (file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (evt) => {
        currentAdminModalImages.push(evt.target.result);
        renderAdminImagePreviews();
      };
      reader.readAsDataURL(file);
    }
  });
}

function addImageFromUrlInput() {
  const input = document.getElementById('admin-prod-image-url-input');
  if (!input) return;
  const url = input.value.trim();
  if (url) {
    currentAdminModalImages.push(url);
    input.value = '';
    renderAdminImagePreviews();
  }
}

function handleSaveAdminProduct(e) {
  e.preventDefault();
  if (!checkAdminAuth()) {
    showToast('Admin Access Only', 'fa-triangle-exclamation');
    return;
  }

  const id = document.getElementById('admin-prod-id').value;
  const name = document.getElementById('admin-prod-name').value.trim();
  const category = document.getElementById('admin-prod-category').value;
  const brand = document.getElementById('admin-prod-brand').value.trim();
  const platform = document.getElementById('admin-prod-platform').value;
  const price = parseFloat(document.getElementById('admin-prod-price').value) || 0;
  const origPrice = parseFloat(document.getElementById('admin-prod-origprice').value) || null;
  const stockStatus = document.getElementById('admin-prod-stock-status').value;
  const stockCount = parseInt(document.getElementById('admin-prod-stock-count').value) || 0;
  const desc = document.getElementById('admin-prod-desc').value.trim();

  // Specs object parsing
  const specsText = document.getElementById('admin-prod-specs').value;
  const specsObj = {};
  specsText.split('\n').forEach(line => {
    const parts = line.split(':');
    if (parts.length >= 2) {
      const k = parts[0].trim();
      const v = parts.slice(1).join(':').trim();
      if (k && v) specsObj[k] = v;
    }
  });

  // Tags array parsing
  const tagsText = document.getElementById('admin-prod-tags').value;
  const tagsArr = tagsText.split(',').map(t => t.trim()).filter(Boolean);

  const mainImage = currentAdminModalImages.length > 0 ? currentAdminModalImages[0] : 'assets/logo.jpg';
  const galleryImages = currentAdminModalImages.length > 0 ? [...currentAdminModalImages] : [mainImage];

  const inStockBool = stockStatus !== 'out_of_stock' && stockCount > 0;

  if (id) {
    // EDIT existing product
    const idx = appState.products.findIndex(p => p.id === id);
    if (idx !== -1) {
      appState.products[idx] = {
        ...appState.products[idx],
        name: name,
        category: category,
        brand: brand,
        platform: platform,
        price: price,
        originalPrice: origPrice > price ? origPrice : null,
        stockStatus: stockStatus,
        stockCount: stockCount,
        inStock: inStockBool,
        description: desc,
        specs: Object.keys(specsObj).length > 0 ? specsObj : (appState.products[idx].specs || {}),
        tags: tagsArr,
        isNew: tagsArr.some(t => t.toLowerCase() === 'new'),
        isBestSeller: tagsArr.some(t => t.toLowerCase().includes('bestseller')),
        isOffer: origPrice > price || tagsArr.some(t => t.toLowerCase() === 'offer'),
        image: mainImage,
        images: galleryImages
      };
      showToast(`تم حفظ تعديلات المنتج "${name}" بنجاح!`, 'fa-floppy-disk');
    }
  } else {
    // CREATE new product
    const newProd = {
      id: `ghm-custom-${Date.now()}`,
      name: name,
      category: category,
      brand: brand,
      platform: platform,
      price: price,
      originalPrice: origPrice > price ? origPrice : null,
      rating: 5.0,
      reviewsCount: 1,
      stockStatus: stockStatus,
      stockCount: stockCount,
      inStock: inStockBool,
      description: desc,
      specs: Object.keys(specsObj).length > 0 ? specsObj : { 'Type': category, 'Brand': brand },
      tags: tagsArr,
      isNew: true,
      isBestSeller: tagsArr.some(t => t.toLowerCase().includes('bestseller')),
      isOffer: origPrice > price,
      image: mainImage,
      images: galleryImages
    };
    appState.products.unshift(newProd);
    showToast(`تم إضافة المنتج الجديد "${name}" بنجاح!`, 'fa-square-plus');
  }

  saveProductsState();
  closeAdminProductModal();
  renderAdminDashboard();
  renderShopCatalog();
  renderAllViews();
}

function deleteAdminProduct(prodId) {
  if (!checkAdminAuth()) {
    showToast('Admin Access Only', 'fa-triangle-exclamation');
    return;
  }
  const prod = appState.products.find(p => p.id === prodId);
  const prodName = prod ? prod.name : 'هاد المنتج';

  if (confirm(`واش متأكد بغيتي تحذف هاد المنتج؟\n\n"${prodName}"`)) {
    appState.products = appState.products.filter(p => p.id !== prodId);
    appState.cart = appState.cart.filter(item => item.id !== prodId);
    appState.wishlist = appState.wishlist.filter(id => id !== prodId);

    saveProductsState();
    localStorage.setItem('ghm_cart', JSON.stringify(appState.cart));
    localStorage.setItem('ghm_wishlist', JSON.stringify(appState.wishlist));

    renderAdminDashboard();
    renderShopCatalog();
    updateBadgeCounts();
    showToast('تم حذف المنتج بنجاح', 'fa-trash');
  }
}

function duplicateAdminProduct(prodId) {
  if (!checkAdminAuth()) {
    showToast('Admin Access Only', 'fa-triangle-exclamation');
    return;
  }
  const prod = appState.products.find(p => p.id === prodId);
  if (!prod) return;

  const duplicatedProd = {
    ...JSON.parse(JSON.stringify(prod)),
    id: `ghm-custom-${Date.now()}`,
    name: `[Copy] ${prod.name}`,
    isNew: true
  };

  appState.products.unshift(duplicatedProd);
  saveProductsState();
  renderAdminDashboard();
  renderShopCatalog();
  showToast(`تم نسخ المنتج "${prod.name}" بنجاح!`, 'fa-copy');
}

function previewCurrentFormProduct() {
  const name = document.getElementById('admin-prod-name').value || 'Gaming Product Preview';
  const category = document.getElementById('admin-prod-category').value;
  const brand = document.getElementById('admin-prod-brand').value || 'GAMING HUB';
  const price = parseFloat(document.getElementById('admin-prod-price').value) || 0;
  const origPrice = parseFloat(document.getElementById('admin-prod-origprice').value) || null;
  const stockStatus = document.getElementById('admin-prod-stock-status').value;
  const stockCount = parseInt(document.getElementById('admin-prod-stock-count').value) || 0;
  const desc = document.getElementById('admin-prod-desc').value || 'No description provided.';
  
  const specsText = document.getElementById('admin-prod-specs').value;
  const specsObj = {};
  specsText.split('\n').forEach(line => {
    const parts = line.split(':');
    if (parts.length >= 2) {
      const k = parts[0].trim();
      const v = parts.slice(1).join(':').trim();
      if (k && v) specsObj[k] = v;
    }
  });

  const mainImg = currentAdminModalImages.length > 0 ? currentAdminModalImages[0] : 'assets/logo.jpg';
  const galleryImgs = currentAdminModalImages.length > 0 ? currentAdminModalImages : [mainImg];

  const tempProd = {
    id: 'preview-temp',
    name: name,
    category: category,
    brand: brand,
    price: price,
    originalPrice: origPrice,
    rating: 5.0,
    reviewsCount: 1,
    inStock: stockStatus !== 'out_of_stock' && stockCount > 0,
    stockCount: stockCount,
    description: desc,
    specs: Object.keys(specsObj).length > 0 ? specsObj : { 'Category': category, 'Brand': brand },
    image: mainImg,
    images: galleryImgs
  };

  const container = document.getElementById('modal-product-content');
  container.innerHTML = `
    <!-- Gallery Column -->
    <div class="product-gallery">
      <img id="modal-main-img" src="${mainImg}" alt="${tempProd.name}" class="main-gallery-img">
      <div class="gallery-thumbs">
        ${galleryImgs.map((img, i) => `
          <img src="${img}" class="thumb-img ${i === 0 ? 'active' : ''}" onclick="switchModalImage('${img}', this)">
        `).join('')}
      </div>
    </div>

    <!-- Details Column -->
    <div class="product-detail-info">
      <div style="background: var(--neon-blue); color: #000; font-size: 0.75rem; font-weight: 800; padding: 0.2rem 0.6rem; border-radius: 12px; display: inline-block; margin-bottom: 0.5rem;">👁 ADMIN PREVIEW</div>
      <div class="product-brand">${tempProd.brand}</div>
      <h2>${tempProd.name}</h2>
      
      <div class="product-rating" style="margin-bottom: 1rem;">
        <i class="fa-solid fa-star"></i>
        <strong>${tempProd.rating}</strong>
        <span class="count">(${tempProd.reviewsCount} customer reviews)</span>
        <span class="badge-tag" style="margin-left: 1rem;">${tempProd.inStock ? 'En Stock - Expédition 24h' : 'Rupture'}</span>
      </div>

      <div class="product-price-row" style="margin-bottom: 1.5rem;">
        <span class="current-price" style="font-size: 1.8rem;">${formatPrice(tempProd.price)}</span>
        ${tempProd.originalPrice ? `<span class="original-price" style="font-size: 1.2rem;">${formatPrice(tempProd.originalPrice)}</span>` : ''}
      </div>

      <p style="color: var(--text-silver); font-size: 0.95rem; line-height: 1.6; margin-bottom: 1.5rem;">${tempProd.description}</p>

      <table class="specs-table">
        ${Object.entries(tempProd.specs).map(([k, v]) => `
          <tr>
            <td class="spec-key">${k}</td>
            <td class="spec-val">${v}</td>
          </tr>
        `).join('')}
      </table>
    </div>
  `;

  document.getElementById('product-modal').classList.add('active');
}

// Special Offers Live Countdown Timer
function startCountdownTimer() {
  let totalSeconds = (12 * 3600) + (45 * 60) + 30;

  setInterval(() => {
    if (totalSeconds <= 0) return;
    totalSeconds--;

    const hrs = Math.floor(totalSeconds / 3600);
    const mins = Math.floor((totalSeconds % 3600) / 60);
    const secs = totalSeconds % 60;

    const hrsEl = document.getElementById('timer-hours');
    const minsEl = document.getElementById('timer-mins');
    const secsEl = document.getElementById('timer-secs');

    if (hrsEl) hrsEl.textContent = String(hrs).padStart(2, '0');
    if (minsEl) minsEl.textContent = String(mins).padStart(2, '0');
    if (secsEl) secsEl.textContent = String(secs).padStart(2, '0');
  }, 1000);
}

// Toast Alert System
function showToast(message, iconClass = 'fa-circle-check') {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `
    <i class="fa-solid ${iconClass}" style="color: var(--neon-blue);"></i>
    <span>${message}</span>
  `;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

/* ==========================================
   AI STORE THEME & VISUAL EFFECTS CUSTOMIZER
   ========================================== */
const THEME_PRESETS = {
  cyberpunk: { primary: '#00f0ff', glowAlpha: 0.35 },
  razer: { primary: '#00ff66', glowAlpha: 0.4 },
  purple: { primary: '#a855f7', glowAlpha: 0.4 },
  flame: { primary: '#ff3300', glowAlpha: 0.4 },
  gold: { primary: '#ffd700', glowAlpha: 0.4 }
};

function hexToRgba(hex, alpha) {
  let c = (hex || '#00f0ff').replace('#', '');
  if (c.length === 3) c = c.split('').map(x => x + x).join('');
  const num = parseInt(c, 16) || 61695;
  return `rgba(${(num >> 16) & 255}, ${(num >> 8) & 255}, ${num & 255}, ${alpha})`;
}

function applyThemePreset(presetKey) {
  const preset = THEME_PRESETS[presetKey] || THEME_PRESETS.cyberpunk;
  const colorPicker = document.getElementById('theme-color-primary');
  const glowRange = document.getElementById('theme-glow-range');

  if (colorPicker) colorPicker.value = preset.primary;
  if (glowRange) glowRange.value = preset.glowAlpha;

  updateCustomTheme();
}

function updateCustomTheme() {
  const primaryInput = document.getElementById('theme-color-primary');
  const glowInput = document.getElementById('theme-glow-range');

  const primary = primaryInput ? primaryInput.value : '#00f0ff';
  const glowAlpha = glowInput ? parseFloat(glowInput.value) : 0.4;
  const glowColor = hexToRgba(primary, glowAlpha);
  const borderNeon = hexToRgba(primary, 0.3);

  document.documentElement.style.setProperty('--neon-blue', primary);
  document.documentElement.style.setProperty('--neon-blue-glow', glowColor);
  document.documentElement.style.setProperty('--border-neon', borderNeon);
  document.documentElement.style.setProperty('--shadow-glow-blue', `0 0 25px ${glowColor}`);
}

function saveCustomTheme() {
  if (!checkAdminAuth()) {
    showToast('هاد الخيار خاص غير بالإدارة (Admin Only)', 'fa-triangle-exclamation');
    return;
  }

  const primaryInput = document.getElementById('theme-color-primary');
  const glowInput = document.getElementById('theme-glow-range');
  const presetSelect = document.getElementById('theme-preset-select');

  const themeData = {
    preset: presetSelect ? presetSelect.value : 'cyberpunk',
    primary: primaryInput ? primaryInput.value : '#00f0ff',
    glowAlpha: glowInput ? parseFloat(glowInput.value) : 0.4
  };

  localStorage.setItem('ghm_theme_customizer', JSON.stringify(themeData));
  updateCustomTheme();
  showToast('تم حفظ ثيم المتجر والإعدادات البصرية بنجاح!', 'fa-wand-magic-sparkles');
}

function loadSavedTheme() {
  const saved = localStorage.getItem('ghm_theme_customizer');
  if (!saved) return;

  try {
    const themeData = JSON.parse(saved);
    const primaryInput = document.getElementById('theme-color-primary');
    const glowInput = document.getElementById('theme-glow-range');
    const presetSelect = document.getElementById('theme-preset-select');

    if (presetSelect && themeData.preset) presetSelect.value = themeData.preset;
    if (primaryInput && themeData.primary) primaryInput.value = themeData.primary;
    if (glowInput && themeData.glowAlpha) glowInput.value = themeData.glowAlpha;

    const primary = themeData.primary || '#00f0ff';
    const glowAlpha = themeData.glowAlpha !== undefined ? themeData.glowAlpha : 0.4;
    const glowColor = hexToRgba(primary, glowAlpha);
    const borderNeon = hexToRgba(primary, 0.3);

    document.documentElement.style.setProperty('--neon-blue', primary);
    document.documentElement.style.setProperty('--neon-blue-glow', glowColor);
    document.documentElement.style.setProperty('--border-neon', borderNeon);
    document.documentElement.style.setProperty('--shadow-glow-blue', `0 0 25px ${glowColor}`);
  } catch (e) {
    console.error('Error loading customizer theme', e);
  }
}
