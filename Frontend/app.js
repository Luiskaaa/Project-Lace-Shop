document.addEventListener('DOMContentLoaded', async () => {
  const cart = new ShoppingCart();
  let allProducts = [];
  let activeCategory = 'all';
  let searchQuery = '';
  let sortBy = 'featured';
  const selectedSizes = {};

  // Referencias DdO
  const productsGrid = document.getElementById('productsGrid');
  const looksGrid = document.getElementById('looksGrid');
  const productCounter = document.getElementById('productCounter');
  const catalogHeading = document.getElementById('catalogHeading');
  const searchInput = document.getElementById('searchInput');
  const sortSelect = document.getElementById('sortSelect');
  const categoryButtons = document.querySelectorAll('.filter-btn');
  const logoReset = document.getElementById('logoReset');

  // Carrito DOM
  const cartDrawer = document.getElementById('cartDrawer');
  const cartBackdrop = document.getElementById('cartBackdrop');
  const openCartBtn = document.getElementById('openCartBtn');
  const closeCartBtn = document.getElementById('closeCartBtn');
  const cartItemsContainer = document.getElementById('cartItemsContainer');
  const cartCount = document.getElementById('cartCount');
  const cartSubtotal = document.getElementById('cartSubtotal');
  const cartShipping = document.getElementById('cartShipping');
  const cartTotal = document.getElementById('cartTotal');
  const checkoutForm = document.getElementById('checkoutForm');

  // Modal DOM
  const productModal = document.getElementById('productModal');
  const closeModalBtn = document.getElementById('closeModalBtn');
  const modalBody = document.getElementById('modalBody');
  const toastEl = document.getElementById('toastNotification');

  const formatMXN = (amount) => `$${amount.toLocaleString('es-MX')} MXN`;

  // Imagen de respaldo SVG en caso de fallo de red
  const FALLBACK_IMG =
    "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='600' height='800' viewBox='0 0 600 800'><rect fill='%2316161A' width='600' height='800'/><text x='50%25' y='50%25' fill='%23CCFF00' font-family='monospace' font-size='28' text-anchor='middle'>LACE // 2026</text></svg>";

  function showToast(message) {
    toastEl.textContent = message;
    toastEl.classList.add('show');
    clearTimeout(toastEl._timer);
    toastEl._timer = setTimeout(() => toastEl.classList.remove('show'), 3000);
  }

  function renderLooks() {
    if (!looksGrid) return;
    const looks = LaceAPI.getLooks();

    looksGrid.innerHTML = looks
      .map((look) => {
        const pieces = look.productIds
          .map((id) => allProducts.find((p) => p.id === id))
          .filter(Boolean);

        const totalLookPrice = pieces.reduce((sum, p) => sum + p.price, 0);

        const piecesHTML = pieces
          .map(
            (p) => `
            <li>
              <span>+ ${p.name}</span>
              <span>${formatMXN(p.price)}</span>
            </li>`
          )
          .join('');

        return `
        <article class="look-card">
          <div class="look-media">
            <span class="look-code">${look.code}</span>
            <img src="${look.image}" alt="${look.title}" loading="lazy" onerror="this.src='${FALLBACK_IMG}'" />
          </div>
          <div class="look-body">
            <h3 class="look-title">${look.title}</h3>
            <p class="look-vibe">${look.vibe}</p>
            <ul class="look-pieces-list">
              ${piecesHTML}
            </ul>
            <button type="button" class="add-look-btn" data-look-id="${look.id}">
              Agregar Look Completo — ${formatMXN(totalLookPrice)}
            </button>
          </div>
        </article>`;
      })
      .join('');
  }

  function getFilteredProducts() {
    let list = [...allProducts];

    if (activeCategory !== 'all') {
      list = list.filter((p) => p.category === activeCategory);
    }

    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          (p.fit && p.fit.toLowerCase().includes(q)) ||
          p.description.toLowerCase().includes(q)
      );
    }

    if (sortBy === 'price-asc') {
      list.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      list.sort((a, b) => b.price - a.price);
    }

    return list;
  }

  function renderProducts() {
    const products = getFilteredProducts();
    catalogHeading.textContent =
      activeCategory === 'all' ? 'TODO EL DROP 2026' : activeCategory.toUpperCase();
    productCounter.textContent = `${products.length} ${products.length === 1 ? 'pieza en archivo' : 'piezas en archivo'}`;

    if (products.length === 0) {
      productsGrid.innerHTML = `<p style="grid-column: 1/-1; color: var(--text-muted); padding: 2rem 0;">No hay prendas que coincidan con ese filtro.</p>`;
      return;
    }

    productsGrid.innerHTML = products
      .map((product) => {
        const currentSize = selectedSizes[product.id] || product.sizes[0];
        selectedSizes[product.id] = currentSize;

        const sizeButtons = product.sizes
          .map(
            (size) => `
            <button 
              type="button" 
              class="size-pill ${size === currentSize ? 'selected' : ''}" 
              data-action="select-size" 
              data-id="${product.id}" 
              data-size="${size}">
              ${size}
            </button>`
          )
          .join('');

        return `
        <article class="product-card">
          <div class="product-image-wrap" data-action="open-modal" data-id="${product.id}">
            ${product.tag ? `<span class="product-tag">${product.tag}</span>` : ''}
            ${product.fit ? `<span class="product-fit-badge">${product.fit}</span>` : ''}
            <img src="${product.image}" alt="${product.name}" loading="lazy" onerror="this.src='${FALLBACK_IMG}'" />
          </div>
          <div class="product-info">
            <span class="product-category">${product.category}</span>
            <h3 class="product-title" data-action="open-modal" data-id="${product.id}">${product.name}</h3>
            <p class="product-price">${formatMXN(product.price)}</p>
            <div class="size-selector">${sizeButtons}</div>
            <button type="button" class="add-to-cart-btn" data-action="add-cart" data-id="${product.id}">
              + Agregar a Bolsa
            </button>
          </div>
        </article>`;
      })
      .join('');
  }

  function openProductModal(productId) {
    const product = allProducts.find((p) => p.id === Number(productId));
    if (!product) return;

    const currentSize = selectedSizes[product.id] || product.sizes[0];

    modalBody.innerHTML = `
      <div class="modal-grid">
        <img src="${product.image}" alt="${product.name}" onerror="this.src='${FALLBACK_IMG}'" />
        <div class="modal-details">
          <span class="mono-label">${product.category} // ${product.fit || 'URBAN FIT'}</span>
          <h2>${product.name}</h2>
          <p class="product-price" style="font-size: 1.2rem;">${formatMXN(product.price)}</p>
          <p class="modal-desc">${product.description}</p>
          <p style="font-family: var(--font-mono); font-size: 0.78rem; margin-bottom: 0.5rem;">
            TALLA SELECCIONADA: <strong id="modalSelectedSize" style="color: var(--accent);">${currentSize}</strong>
          </p>
          <div class="size-selector" style="margin-bottom: 1.5rem;">
            ${product.sizes
              .map(
                (s) => `
              <button type="button" class="size-pill ${s === currentSize ? 'selected' : ''}" data-modal-size="${s}">
                ${s}
              </button>`
              )
              .join('')}
          </div>
          <button type="button" class="btn-primary full-width" id="modalAddBtn">
            Agregar a la Bolsa — ${formatMXN(product.price)}
          </button>
        </div>
      </div>
    `;

    modalBody.querySelectorAll('[data-modal-size]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const chosen = btn.dataset.modalSize;
        selectedSizes[product.id] = chosen;
        modalBody.querySelector('#modalSelectedSize').textContent = chosen;
        modalBody.querySelectorAll('[data-modal-size]').forEach((b) => b.classList.remove('selected'));
        btn.classList.add('selected');
        renderProducts();
      });
    });

    modalBody.querySelector('#modalAddBtn').addEventListener('click', () => {
      const size = selectedSizes[product.id] || product.sizes[0];
      cart.addItem(product, size);
      renderCart();
      productModal.classList.remove('open');
      showToast(`+ ${product.name} (${size}) en bolsa`);
    });

    productModal.classList.add('open');
  }

  function renderCart() {
    cartCount.textContent = cart.getTotalCount();
    cartSubtotal.textContent = formatMXN(cart.getSubtotal());
    const shipping = cart.getShipping();
    cartShipping.textContent = shipping === 0 && cart.items.length > 0 ? 'GRATIS' : formatMXN(shipping);
    cartTotal.textContent = formatMXN(cart.getTotal());

    if (cart.items.length === 0) {
      cartItemsContainer.innerHTML = `<p style="color: var(--text-muted); font-family: var(--font-mono); font-size: 0.82rem; text-align: center; margin-top: 3rem;">[ BOLSA VACÍA ]<br><br>Explora el Drop 2026 o agrega un Look completo.</p>`;
      return;
    }

    cartItemsContainer.innerHTML = cart.items
      .map(
        (item) => `
        <div class="cart-item">
          <img src="${item.image}" alt="${item.name}" onerror="this.src='${FALLBACK_IMG}'" />
          <div class="cart-item-info">
            <div class="cart-item-title">${item.name}</div>
            <div class="cart-item-meta">TALLA: ${item.size} // ${formatMXN(item.price)}</div>
            <div class="qty-controls">
              <button class="qty-btn" data-cart-action="dec" data-key="${item.key}">-</button>
              <span style="font-family: var(--font-mono); font-size: 0.85rem;">${item.quantity}</span>
              <button class="qty-btn" data-cart-action="inc" data-key="${item.key}">+</button>
              <button class="remove-btn" data-cart-action="remove" data-key="${item.key}">Quitar</button>
            </div>
          </div>
        </div>`
      )
      .join('');
  }

  function toggleCart(open) {
    cartDrawer.classList.toggle('open', open);
    cartBackdrop.classList.toggle('open', open);
    cartDrawer.setAttribute('aria-hidden', String(!open));
  }

  // Evento para agregar Look completo
  if (looksGrid) {
    looksGrid.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-look-id]');
      if (!btn) return;
      const look = LaceAPI.getLooks().find((l) => l.id === btn.dataset.lookId);
      if (!look) return;

      look.productIds.forEach((id) => {
        const product = allProducts.find((p) => p.id === id);
        if (product) {
          const defaultSize = selectedSizes[product.id] || product.sizes[0];
          cart.addItem(product, defaultSize);
        }
      });

      renderCart();
      toggleCart(true);
      showToast(`${look.code} agregado completo a tu bolsa`);
    });
  }

  // Eventos del catálogo
  productsGrid.addEventListener('click', (e) => {
    const target = e.target.closest('[data-action]');
    if (!target) return;

    const action = target.dataset.action;
    const id = Number(target.dataset.id);

    if (action === 'select-size') {
      selectedSizes[id] = target.dataset.size;
      renderProducts();
    } else if (action === 'add-cart') {
      const product = allProducts.find((p) => p.id === id);
      const size = selectedSizes[id] || product.sizes[0];
      cart.addItem(product, size);
      renderCart();
      showToast(`+ ${product.name} (${size}) en bolsa`);
    } else if (action === 'open-modal') {
      openProductModal(id);
    }
  });

  // Eventos del carrito
  cartItemsContainer.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-cart-action]');
    if (!btn) return;
    const { cartAction, key } = btn.dataset;

    if (cartAction === 'inc') cart.updateQuantity(key, 1);
    if (cartAction === 'dec') cart.updateQuantity(key, -1);
    if (cartAction === 'remove') cart.removeItem(key);
    renderCart();
  });

  // Filtros y búsqueda
  categoryButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      categoryButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      activeCategory = btn.dataset.category;
      renderProducts();
    });
  });

  if (logoReset) {
    logoReset.addEventListener('click', () => {
      activeCategory = 'all';
      searchQuery = '';
      searchInput.value = '';
      categoryButtons.forEach((b) => b.classList.toggle('active', b.dataset.category === 'all'));
      renderProducts();
    });
  }

  searchInput.addEventListener('input', (e) => {
    searchQuery = e.target.value;
    renderProducts();
  });

  sortSelect.addEventListener('change', (e) => {
    sortBy = e.target.value;
    renderProducts();
  });

  openCartBtn.addEventListener('click', () => toggleCart(true));
  closeCartBtn.addEventListener('click', () => toggleCart(false));
  cartBackdrop.addEventListener('click', () => toggleCart(false));
  closeModalBtn.addEventListener('click', () => productModal.classList.remove('open'));
  productModal.addEventListener('click', (e) => {
    if (e.target === productModal) productModal.classList.remove('open');
  });

  // Checkout
  checkoutForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (cart.items.length === 0) {
      showToast('Agrega al menos una pieza antes de confirmar.');
      return;
    }

    const customer = {
      name: document.getElementById('customerName').value.trim(),
      email: document.getElementById('customerEmail').value.trim()
    };

    const result = await LaceAPI.createOrder({
      customer,
      items: cart.items,
      total: cart.getTotal(),
      date: new Date().toISOString()
    });

    cart.clear();
    renderCart();
    checkoutForm.reset();
    toggleCart(false);
    showToast(`ORDEN ${result.orderId} CONFIRMADA // ${customer.name.toUpperCase()}`);
  });

  // Inicialización
  allProducts = await LaceAPI.getProducts();
  renderLooks();
  renderProducts();
  renderCart();
});
