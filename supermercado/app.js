/**
 * SuperFresco - Supermarket Web Application Logic
 * Interactive Product Catalog, Dynamic Cart & Checkout Simulator
 */

// ==========================================
// 1. DATA: Categories & Products
// ==========================================
const CATEGORIES = [
  { id: 'todos', name: 'Todos los productos', icon: '🛒' },
  { id: 'frutas', name: 'Frutas y Verduras', icon: '🥑' },
  { id: 'lacteos', name: 'Lácteos y Huevos', icon: '🥛' },
  { id: 'carnes', name: 'Carnes y Pescados', icon: '🥩' },
  { id: 'panaderia', name: 'Panadería', icon: '🥖' },
  { id: 'despensa', name: 'Despensa', icon: '🥫' },
  { id: 'bebidas', name: 'Bebidas y Jugos', icon: '🧃' }
];

const PRODUCTS = [
  {
    id: 1,
    name: 'Palta Hass Madura',
    category: 'frutas',
    price: 3990,
    originalPrice: 4890,
    unit: 'Malla 1 kg aprox.',
    rating: 4.9,
    reviews: 142,
    emoji: '🥑',
    isPopular: true
  },
  {
    id: 2,
    name: 'Plátano Cavendish Premium',
    category: 'frutas',
    price: 1390,
    originalPrice: 1790,
    unit: '1 kg (5-6 unidades)',
    rating: 4.8,
    reviews: 89,
    emoji: '🍌',
    isPopular: true
  },
  {
    id: 3,
    name: 'Manzanas Fuji Seleccionadas',
    category: 'frutas',
    price: 1990,
    originalPrice: null,
    unit: 'Bolsa 1.5 kg',
    rating: 4.7,
    reviews: 56,
    emoji: '🍎',
    isPopular: false
  },
  {
    id: 4,
    name: 'Tomates Larga Vida',
    category: 'frutas',
    price: 1690,
    originalPrice: 2190,
    unit: '1 kg aprox.',
    rating: 4.6,
    reviews: 78,
    emoji: '🍅',
    isPopular: false
  },
  {
    id: 5,
    name: 'Leche Entera Natural 1L',
    category: 'lacteos',
    price: 1190,
    originalPrice: 1390,
    unit: 'Caja Tetra Pak 1 Litro',
    rating: 4.9,
    reviews: 210,
    emoji: '🥛',
    isPopular: true
  },
  {
    id: 6,
    name: 'Huevos de Campo Extra Grandes',
    category: 'lacteos',
    price: 4590,
    originalPrice: 5290,
    unit: 'Bandeja 12 unidades',
    rating: 5.0,
    reviews: 320,
    emoji: '🥚',
    isPopular: true
  },
  {
    id: 7,
    name: 'Queso Gouda Laminado',
    category: 'lacteos',
    price: 3290,
    originalPrice: null,
    unit: 'Envase 500g',
    rating: 4.8,
    reviews: 95,
    emoji: '🧀',
    isPopular: false
  },
  {
    id: 8,
    name: 'Pechuga de Pollo Deshuesada',
    category: 'carnes',
    price: 4990,
    originalPrice: 6290,
    unit: 'Bandeja 1 kg',
    rating: 4.8,
    reviews: 160,
    emoji: '🍗',
    isPopular: true
  },
  {
    id: 9,
    name: 'Filete de Salmón Fresco',
    category: 'carnes',
    price: 7990,
    originalPrice: 9490,
    unit: 'Porción 500g al vacío',
    rating: 4.9,
    reviews: 84,
    emoji: '🐟',
    isPopular: true
  },
  {
    id: 10,
    name: 'Marraqueta Tradicional Crujiente',
    category: 'panaderia',
    price: 1890,
    originalPrice: null,
    unit: 'Bolsa 1 kg',
    rating: 4.9,
    reviews: 412,
    emoji: '🥖',
    isPopular: true
  },
  {
    id: 11,
    name: 'Croissant Francés Mantequilla',
    category: 'panaderia',
    price: 2490,
    originalPrice: 2990,
    unit: 'Pack 4 unidades',
    rating: 4.7,
    reviews: 67,
    emoji: '🥐',
    isPopular: false
  },
  {
    id: 12,
    name: 'Aceite de Oliva Extra Virgen',
    category: 'despensa',
    price: 6490,
    originalPrice: 7990,
    unit: 'Botella de Vidrio 500ml',
    rating: 4.9,
    reviews: 130,
    emoji: '🫒',
    isPopular: true
  },
  {
    id: 13,
    name: 'Arroz Grado 1 Seleccionado',
    category: 'despensa',
    price: 1490,
    originalPrice: null,
    unit: 'Bolsa 1 kg',
    rating: 4.6,
    reviews: 102,
    emoji: '🍚',
    isPopular: false
  },
  {
    id: 14,
    name: 'Jugo de Naranja 100% Exprimidor',
    category: 'bebidas',
    price: 2790,
    originalPrice: 3290,
    unit: 'Botella 1.5 Litros',
    rating: 4.8,
    reviews: 98,
    emoji: '🧃',
    isPopular: false
  },
  {
    id: 15,
    name: 'Café en Grano Tostado Especial',
    category: 'despensa',
    price: 5890,
    originalPrice: 6990,
    unit: 'Bolsa 250g',
    rating: 5.0,
    reviews: 180,
    emoji: '☕',
    isPopular: true
  },
  {
    id: 16,
    name: 'Agua Mineral de Manantial',
    category: 'bebidas',
    price: 990,
    originalPrice: 1290,
    unit: 'Botella 1.5 Litros',
    rating: 4.7,
    reviews: 73,
    emoji: '💧',
    isPopular: false
  }
];

// Constants
const FREE_SHIPPING_THRESHOLD = 20000;
const BASE_SHIPPING_COST = 2990;

// ==========================================
// 2. STATE MANAGEMENT
// ==========================================
const state = {
  activeCategory: 'todos',
  searchQuery: '',
  sortBy: 'popular',
  favorites: new Set(),
  cart: [] // Array of { productId, quantity }
};

// Format currency in Chilean Pesos ($1.990)
function formatCurrency(amount) {
  return '$' + Math.round(amount).toLocaleString('es-CL');
}

// Load cart from localStorage if available
function loadCart() {
  try {
    const saved = localStorage.getItem('superfresco_cart');
    if (saved) {
      state.cart = JSON.parse(saved);
    }
  } catch (e) {
    console.warn('Could not load cart from localStorage', e);
  }
}

// Save cart to localStorage
function saveCart() {
  try {
    localStorage.setItem('superfresco_cart', JSON.stringify(state.cart));
  } catch (e) {
    console.warn('Could not save cart to localStorage', e);
  }
}

// ==========================================
// 3. DOM ELEMENTS
// ==========================================
const DOM = {
  categoriesContainer: document.getElementById('categoriesContainer'),
  productsGrid: document.getElementById('productsGrid'),
  productCountLabel: document.getElementById('productCountLabel'),
  currentCategoryTitle: document.getElementById('currentCategoryTitle'),
  emptyState: document.getElementById('emptyState'),
  resetFiltersBtn: document.getElementById('resetFiltersBtn'),
  searchInput: document.getElementById('searchInput'),
  clearSearchBtn: document.getElementById('clearSearchBtn'),
  sortSelect: document.getElementById('sortSelect'),
  
  // Cart
  openCartBtn: document.getElementById('openCartBtn'),
  closeCartBtn: document.getElementById('closeCartBtn'),
  cartOverlay: document.getElementById('cartOverlay'),
  cartDrawer: document.getElementById('cartDrawer'),
  cartItemsContainer: document.getElementById('cartItemsContainer'),
  cartCountBadge: document.getElementById('cartCountBadge'),
  cartDrawerItemsCount: document.getElementById('cartDrawerItemsCount'),
  cartTotalPreview: document.getElementById('cartTotalPreview'),
  cartSubtotalText: document.getElementById('cartSubtotalText'),
  cartShippingText: document.getElementById('cartShippingText'),
  cartFinalTotalText: document.getElementById('cartFinalTotalText'),
  clearCartBtn: document.getElementById('clearCartBtn'),
  proceedCheckoutBtn: document.getElementById('proceedCheckoutBtn'),
  
  // Shipping tracker
  shippingProgressBar: document.getElementById('shippingProgressBar'),
  shippingStatusText: document.getElementById('shippingStatusText'),
  shippingPercentText: document.getElementById('shippingPercentText'),
  
  // Checkout Modal
  checkoutModal: document.getElementById('checkoutModal'),
  closeCheckoutModal: document.getElementById('closeCheckoutModal'),
  checkoutForm: document.getElementById('checkoutForm'),
  checkoutFormStep: document.getElementById('checkoutFormStep'),
  checkoutSuccessStep: document.getElementById('checkoutSuccessStep'),
  checkoutItemsPreview: document.getElementById('checkoutItemsPreview'),
  checkoutTotalText: document.getElementById('checkoutTotalText'),
  orderNumberCode: document.getElementById('orderNumberCode'),
  finishOrderBtn: document.getElementById('finishOrderBtn'),
  
  // Toast
  toastContainer: document.getElementById('toastContainer')
};

// ==========================================
// 4. RENDERING FUNCTIONS
// ==========================================

// Render Category Pills
function renderCategories() {
  DOM.categoriesContainer.innerHTML = '';
  CATEGORIES.forEach(cat => {
    const btn = document.createElement('button');
    btn.className = `category-pill ${state.activeCategory === cat.id ? 'active' : ''}`;
    btn.innerHTML = `<span class="cat-icon">${cat.icon}</span> <span>${cat.name}</span>`;
    btn.addEventListener('click', () => {
      state.activeCategory = cat.id;
      renderCategories();
      renderProducts();
    });
    DOM.categoriesContainer.appendChild(btn);
  });
}

// Filter and Sort Products
function getFilteredProducts() {
  let list = [...PRODUCTS];

  // Category filter
  if (state.activeCategory !== 'todos') {
    list = list.filter(p => p.category === state.activeCategory);
  }

  // Search filter
  if (state.searchQuery.trim() !== '') {
    const query = state.searchQuery.toLowerCase().trim();
    list = list.filter(p => 
      p.name.toLowerCase().includes(query) ||
      p.category.toLowerCase().includes(query) ||
      p.unit.toLowerCase().includes(query)
    );
  }

  // Sorting
  switch (state.sortBy) {
    case 'price-asc':
      list.sort((a, b) => a.price - b.price);
      break;
    case 'price-desc':
      list.sort((a, b) => b.price - a.price);
      break;
    case 'discount':
      list.sort((a, b) => {
        const discA = a.originalPrice ? (a.originalPrice - a.price) / a.originalPrice : 0;
        const discB = b.originalPrice ? (b.originalPrice - b.price) / b.originalPrice : 0;
        return discB - discA;
      });
      break;
    case 'name':
      list.sort((a, b) => a.name.localeCompare(b.name));
      break;
    case 'popular':
    default:
      list.sort((a, b) => (b.isPopular ? 1 : 0) - (a.isPopular ? 1 : 0) || b.rating - a.rating);
      break;
  }

  return list;
}

// Render Products Grid
function renderProducts() {
  const filtered = getFilteredProducts();

  // Update header text
  const currentCatObj = CATEGORIES.find(c => c.id === state.activeCategory);
  DOM.currentCategoryTitle.textContent = state.searchQuery 
    ? `Resultados para "${state.searchQuery}"`
    : (currentCatObj ? currentCatObj.name : 'Todos los Productos');
  
  DOM.productCountLabel.textContent = `${filtered.length} producto${filtered.length === 1 ? '' : 's'} encontrado${filtered.length === 1 ? '' : 's'}`;

  // Handle empty state
  if (filtered.length === 0) {
    DOM.productsGrid.innerHTML = '';
    DOM.emptyState.classList.remove('hidden');
    return;
  } else {
    DOM.emptyState.classList.add('hidden');
  }

  // Render cards
  DOM.productsGrid.innerHTML = filtered.map(product => {
    const inCartItem = state.cart.find(item => item.productId === product.id);
    const cartQty = inCartItem ? inCartItem.quantity : 0;
    const isFav = state.favorites.has(product.id);

    // Calculate discount percent
    let discountTag = '';
    if (product.originalPrice && product.originalPrice > product.price) {
      const pct = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);
      discountTag = `<span class="discount-badge">-${pct}% OFF</span>`;
    }

    return `
      <article class="product-card" data-id="${product.id}">
        <div class="product-badges">
          ${discountTag}
          <button class="favorite-btn ${isFav ? 'favorited' : ''}" data-action="favorite" data-id="${product.id}" title="Guardar en favoritos" aria-label="Favorito">
            ${isFav ? '❤️' : '🤍'}
          </button>
        </div>

        <div class="product-image-box">
          <span class="product-emoji">${product.emoji}</span>
        </div>

        <div class="product-info">
          <span class="product-category-tag">${product.category}</span>
          <h3 class="product-title">${product.name}</h3>
          <span class="product-unit">${product.unit}</span>

          <div class="product-rating">
            <span>★ ${product.rating.toFixed(1)}</span>
            <span class="rating-count">(${product.reviews})</span>
          </div>

          <div class="product-price-row">
            <span class="current-price">${formatCurrency(product.price)}</span>
            ${product.originalPrice ? `<span class="original-price">${formatCurrency(product.originalPrice)}</span>` : ''}
          </div>

          <div class="product-actions" id="action-container-${product.id}">
            ${cartQty > 0 
              ? `
                <div class="card-quantity-control">
                  <button class="qty-step-btn" data-action="decrease" data-id="${product.id}">−</button>
                  <span class="qty-number">${cartQty}</span>
                  <button class="qty-step-btn" data-action="increase" data-id="${product.id}">+</button>
                </div>
              `
              : `
                <button class="add-cart-btn" data-action="add" data-id="${product.id}">
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2">
                    <line x1="12" y1="5" x2="12" y2="19"></line>
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                  </svg>
                  <span>Agregar</span>
                </button>
              `
            }
          </div>
        </div>
      </article>
    `;
  }).join('');
}

// ==========================================
// 5. CART CALCULATIONS & RENDERING
// ==========================================
function getCartTotals() {
  let subtotal = 0;
  let totalItemsCount = 0;

  state.cart.forEach(item => {
    const product = PRODUCTS.find(p => p.id === item.productId);
    if (product) {
      subtotal += product.price * item.quantity;
      totalItemsCount += item.quantity;
    }
  });

  const isFreeShipping = subtotal >= FREE_SHIPPING_THRESHOLD && subtotal > 0;
  const shipping = subtotal === 0 ? 0 : (isFreeShipping ? 0 : BASE_SHIPPING_COST);
  const total = subtotal + shipping;

  return { subtotal, totalItemsCount, isFreeShipping, shipping, total };
}

function updateCartUI() {
  const { subtotal, totalItemsCount, isFreeShipping, shipping, total } = getCartTotals();

  // Badges & previews
  DOM.cartCountBadge.textContent = totalItemsCount;
  DOM.cartDrawerItemsCount.textContent = totalItemsCount;
  DOM.cartTotalPreview.textContent = formatCurrency(subtotal);
  DOM.cartSubtotalText.textContent = formatCurrency(subtotal);
  DOM.cartFinalTotalText.textContent = formatCurrency(total);

  // Free shipping progress bar
  const progressRatio = Math.min(subtotal / FREE_SHIPPING_THRESHOLD, 1);
  const percent = Math.round(progressRatio * 100);
  DOM.shippingProgressBar.style.width = `${percent}%`;
  DOM.shippingPercentText.textContent = `${percent}%`;

  if (subtotal === 0) {
    DOM.shippingStatusText.innerHTML = `Agrega <strong>${formatCurrency(FREE_SHIPPING_THRESHOLD)}</strong> para <strong>Envío Gratis</strong>`;
    DOM.cartShippingText.textContent = formatCurrency(BASE_SHIPPING_COST);
    DOM.cartShippingText.className = '';
  } else if (isFreeShipping) {
    DOM.shippingStatusText.innerHTML = `🎉 ¡Genial! Tu envío es <strong>TOTALMENTE GRATIS</strong>`;
    DOM.cartShippingText.textContent = 'GRATIS';
    DOM.cartShippingText.className = 'free-badge-text';
  } else {
    const missing = FREE_SHIPPING_THRESHOLD - subtotal;
    DOM.shippingStatusText.innerHTML = `Agrega <strong>${formatCurrency(missing)}</strong> más para <strong>Envío Gratis</strong>`;
    DOM.cartShippingText.textContent = formatCurrency(BASE_SHIPPING_COST);
    DOM.cartShippingText.className = '';
  }

  // Render items inside drawer
  if (state.cart.length === 0) {
    DOM.cartItemsContainer.innerHTML = `
      <div class="empty-cart-view">
        <div class="empty-cart-icon">🛒</div>
        <h4>Tu carrito está vacío</h4>
        <p>Parece que aún no has agregado ningún producto fresco a tu compra.</p>
        <button class="btn btn-primary" onclick="DOM.closeCartBtn.click();">Explorar Productos</button>
      </div>
    `;
    DOM.proceedCheckoutBtn.disabled = true;
    DOM.proceedCheckoutBtn.style.opacity = '0.5';
    DOM.proceedCheckoutBtn.style.cursor = 'not-allowed';
  } else {
    DOM.proceedCheckoutBtn.disabled = false;
    DOM.proceedCheckoutBtn.style.opacity = '1';
    DOM.proceedCheckoutBtn.style.cursor = 'pointer';

    DOM.cartItemsContainer.innerHTML = state.cart.map(item => {
      const product = PRODUCTS.find(p => p.id === item.productId);
      if (!product) return '';
      const lineTotal = product.price * item.quantity;

      return `
        <div class="cart-item">
          <div class="cart-item-image">
            <span>${product.emoji}</span>
          </div>
          <div class="cart-item-details">
            <h4 class="cart-item-title">${product.name}</h4>
            <div class="cart-item-price">${formatCurrency(lineTotal)} <small style="color:var(--gray-400); font-weight:normal;">(${formatCurrency(product.price)} c/u)</small></div>
            <div class="cart-item-stepper">
              <button class="cart-step-btn" data-action="cart-decrease" data-id="${product.id}">−</button>
              <span class="cart-item-qty">${item.quantity}</span>
              <button class="cart-step-btn" data-action="cart-increase" data-id="${product.id}">+</button>
            </div>
          </div>
          <button class="cart-item-remove" data-action="cart-remove" data-id="${product.id}" title="Eliminar producto" aria-label="Eliminar">
            &times;
          </button>
        </div>
      `;
    }).join('');
  }

  saveCart();
}

// Cart operations
function addToCart(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  const existing = state.cart.find(item => item.productId === productId);
  if (existing) {
    existing.quantity += 1;
  } else {
    state.cart.push({ productId, quantity: 1 });
  }

  showToast(`¡${product.emoji} ${product.name} agregado al carrito!`);
  updateCartUI();
  renderProducts();
}

function updateQuantity(productId, delta) {
  const existingIndex = state.cart.findIndex(item => item.productId === productId);
  if (existingIndex === -1) return;

  state.cart[existingIndex].quantity += delta;
  if (state.cart[existingIndex].quantity <= 0) {
    state.cart.splice(existingIndex, 1);
  }

  updateCartUI();
  renderProducts();
}

function removeFromCart(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  state.cart = state.cart.filter(item => item.productId !== productId);
  if (product) {
    showToast(`Se eliminó ${product.name} del carrito`);
  }
  updateCartUI();
  renderProducts();
}

function clearCart() {
  if (state.cart.length === 0) return;
  if (confirm('¿Deseas vaciar todos los productos del carrito?')) {
    state.cart = [];
    updateCartUI();
    renderProducts();
    showToast('Carrito vaciado');
  }
}

// ==========================================
// 6. TOAST NOTIFICATIONS
// ==========================================
function showToast(message) {
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `<span>✓</span> <span>${message}</span>`;
  DOM.toastContainer.appendChild(toast);

  setTimeout(() => {
    toast.classList.add('toast-out');
    setTimeout(() => toast.remove(), 250);
  }, 2800);
}

// ==========================================
// 7. CHECKOUT MODAL LOGIC
// ==========================================
function openCheckout() {
  if (state.cart.length === 0) return;
  
  // Close cart drawer
  closeCartDrawer();

  // Populate order preview
  const { subtotal, shipping, total } = getCartTotals();
  DOM.checkoutItemsPreview.innerHTML = state.cart.map(item => {
    const product = PRODUCTS.find(p => p.id === item.productId);
    if (!product) return '';
    return `<div style="display:flex; justify-content:space-between; margin-bottom:4px;">
      <span>${item.quantity}x ${product.name}</span>
      <strong>${formatCurrency(product.price * item.quantity)}</strong>
    </div>`;
  }).join('') + `
    <div style="display:flex; justify-content:space-between; margin-top:8px; padding-top:6px; border-top:1px solid #e2e8f0;">
      <span>Envío:</span>
      <span>${shipping === 0 ? 'GRATIS' : formatCurrency(shipping)}</span>
    </div>
  `;

  DOM.checkoutTotalText.textContent = formatCurrency(total);

  // Show modal step 1
  DOM.checkoutFormStep.classList.remove('hidden');
  DOM.checkoutSuccessStep.classList.add('hidden');
  DOM.checkoutModal.classList.remove('hidden');
}

function closeCheckout() {
  DOM.checkoutModal.classList.add('hidden');
}

function handleConfirmOrder(e) {
  e.preventDefault();
  const name = document.getElementById('customerName').value.trim();
  const address = document.getElementById('customerAddress').value.trim();
  const phone = document.getElementById('customerPhone').value.trim();

  if (!name || !address || !phone) {
    alert('Por favor completa todos los campos requeridos.');
    return;
  }

  // Generate random order ID
  const orderNum = '#SF-' + Math.floor(10000 + Math.random() * 90000);
  DOM.orderNumberCode.textContent = orderNum;

  // Clear cart and show success step
  state.cart = [];
  updateCartUI();
  renderProducts();

  DOM.checkoutFormStep.classList.add('hidden');
  DOM.checkoutSuccessStep.classList.remove('hidden');
}

// ==========================================
// 8. EVENT LISTENERS
// ==========================================
function setupEventListeners() {
  // Products Grid Delegated Click Listener
  DOM.productsGrid.addEventListener('click', (e) => {
    const target = e.target.closest('[data-action]');
    if (!target) return;

    const action = target.dataset.action;
    const productId = parseInt(target.dataset.id, 10);

    if (action === 'add') {
      addToCart(productId);
    } else if (action === 'increase') {
      updateQuantity(productId, 1);
    } else if (action === 'decrease') {
      updateQuantity(productId, -1);
    } else if (action === 'favorite') {
      if (state.favorites.has(productId)) {
        state.favorites.delete(productId);
      } else {
        state.favorites.add(productId);
      }
      renderProducts();
    }
  });

  // Cart Drawer Delegated Click Listener
  DOM.cartItemsContainer.addEventListener('click', (e) => {
    const target = e.target.closest('[data-action]');
    if (!target) return;

    const action = target.dataset.action;
    const productId = parseInt(target.dataset.id, 10);

    if (action === 'cart-increase') {
      updateQuantity(productId, 1);
    } else if (action === 'cart-decrease') {
      updateQuantity(productId, -1);
    } else if (action === 'cart-remove') {
      removeFromCart(productId);
    }
  });

  // Open / Close Cart Drawer
  DOM.openCartBtn.addEventListener('click', openCartDrawer);
  DOM.closeCartBtn.addEventListener('click', closeCartDrawer);
  DOM.cartOverlay.addEventListener('click', closeCartDrawer);

  // Clear cart
  DOM.clearCartBtn.addEventListener('click', clearCart);

  // Search input
  DOM.searchInput.addEventListener('input', (e) => {
    state.searchQuery = e.target.value;
    if (state.searchQuery.length > 0) {
      DOM.clearSearchBtn.classList.remove('hidden');
    } else {
      DOM.clearSearchBtn.classList.add('hidden');
    }
    renderProducts();
  });

  DOM.clearSearchBtn.addEventListener('click', () => {
    DOM.searchInput.value = '';
    state.searchQuery = '';
    DOM.clearSearchBtn.classList.add('hidden');
    renderProducts();
  });

  // Sort select
  DOM.sortSelect.addEventListener('change', (e) => {
    state.sortBy = e.target.value;
    renderProducts();
  });

  // Reset filters
  DOM.resetFiltersBtn.addEventListener('click', () => {
    state.activeCategory = 'todos';
    state.searchQuery = '';
    DOM.searchInput.value = '';
    DOM.clearSearchBtn.classList.add('hidden');
    renderCategories();
    renderProducts();
  });

  // Checkout modal events
  DOM.proceedCheckoutBtn.addEventListener('click', openCheckout);
  DOM.closeCheckoutModal.addEventListener('click', closeCheckout);
  DOM.confirmOrderBtn.addEventListener('click', handleConfirmOrder);
  DOM.finishOrderBtn.addEventListener('click', () => {
    closeCheckout();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // Footer category links
  document.querySelectorAll('.footer-col a[data-cat]').forEach(link => {
    link.addEventListener('click', (e) => {
      const cat = link.getAttribute('data-cat');
      if (cat) {
        state.activeCategory = cat;
        renderCategories();
        renderProducts();
      }
    });
  });

  // Escape key closes modals/drawers
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeCartDrawer();
      closeCheckout();
    }
  });
}

function openCartDrawer() {
  DOM.cartDrawer.classList.add('open');
  DOM.cartOverlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeCartDrawer() {
  DOM.cartDrawer.classList.remove('open');
  DOM.cartOverlay.classList.remove('open');
  document.body.style.overflow = '';
}

// ==========================================
// 9. INITIALIZATION
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
  loadCart();
  renderCategories();
  renderProducts();
  updateCartUI();
  setupEventListeners();
});
