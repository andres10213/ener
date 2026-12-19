document.addEventListener("DOMContentLoaded", () => {

    // ============================
    // 1. PANEL LATERAL DE FILTROS
    // ============================
    const btnOpenFilter = document.getElementById('btnOpenFilter');
    const btnCloseFilter = document.getElementById('btnCloseFilter');
    const filterTitleClose = document.querySelector('.filter-header h2');
    const filterSidebar = document.getElementById('filterSidebar');
    const filterOverlay = document.getElementById('filterOverlay');

    if (btnOpenFilter && btnCloseFilter && filterSidebar && filterOverlay) {
        const toggleFilter = () => {
            filterSidebar.classList.toggle('open');
            filterOverlay.classList.toggle('active');
        };
        btnOpenFilter.addEventListener('click', toggleFilter);
        btnCloseFilter.addEventListener('click', toggleFilter);
        filterOverlay.addEventListener('click', toggleFilter);

        if (filterTitleClose) {
            filterTitleClose.addEventListener('click', toggleFilter);
        }
    }

    // ============================
    // 2. CAMBIO DE VISTA: CUADRÍCULA / LISTA
    // ============================
    const btnGridView = document.getElementById('btnGridView') || document.querySelector('button[aria-label="Vista en cuadrícula"]');
    const btnListView = document.getElementById('btnListView') || document.querySelector('button[aria-label="Vista en lista"]');
    const productGrid = document.getElementById('productGrid') || document.querySelector('.product-grid');

    if (btnGridView && btnListView && productGrid) {
        btnListView.addEventListener('click', () => {
            productGrid.classList.add('list-view');
            btnListView.classList.add('active');
            btnGridView.classList.remove('active');
        });

        btnGridView.addEventListener('click', () => {
            productGrid.classList.remove('list-view');
            btnGridView.classList.add('active');
            btnListView.classList.remove('active');
        });
    }

    // ============================
    // 3. SELECTOR DE CANTIDAD (PÁGINA DE PRODUCTO)
    // ============================
    const qtyInput = document.querySelector('.qty-input');
    const btnUp = document.querySelector('.arrow.up');
    const btnDown = document.querySelector('.arrow.down');

    if (qtyInput && btnUp && btnDown) {
        btnUp.addEventListener('click', () => {
            let currentVal = parseInt(qtyInput.value) || 1;
            qtyInput.value = currentVal + 1;
        });

        btnDown.addEventListener('click', () => {
            let currentVal = parseInt(qtyInput.value) || 1;
            if (currentVal > 1) {
                qtyInput.value = currentVal - 1;
            }
        });
    }

    // ============================
    // 4. SELECCIÓN DE TALLAS
    // ============================
    let selectedSize = 'M'; // Talla por defecto si el usuario no selecciona una
    const sizeOptions = document.querySelectorAll('.size-option');
    if (sizeOptions.length > 0) {
        sizeOptions.forEach(option => {
            option.addEventListener('click', () => {
                sizeOptions.forEach(opt => {
                    opt.classList.remove('selected');
                    opt.style.backgroundColor = 'transparent';
                    opt.style.color = '#666666';
                });
                option.classList.add('selected');
                option.style.backgroundColor = '#4b2359';
                option.style.color = '#ffffff';
                selectedSize = option.textContent.trim();
            });
        });
    }

    // ============================
    // 5. ELIMINAR PRODUCTOS EN CARRITO.HTML
    // ============================
    const removeBtns = document.querySelectorAll('.remove-btn');
    if (removeBtns.length > 0) {
        removeBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const item = e.target.closest('.cart-item');
                if (item) {
                    item.style.transition = "opacity 0.3s ease";
                    item.style.opacity = "0";
                    setTimeout(() => item.remove(), 300);
                }
            });
        });
    }

    // ============================
    // 6. MINIMENÚ DEL CARRITO (DRAWER LATERAL)
    // ============================
    const productPrices = {
        'producto1.html': 60000, 'producto2.html': 40000, 'producto3.html': 40000, 'producto4.html': 35000, 'producto5.html': 35000,
        'producto6.html': 40000, 'producto7.html': 30000, 'producto8.html': 20000, 'producto9.html': 40000, 'producto10.html': 40000,
        'producto11.html': 60000, 'producto12.html': 40000, 'producto13.html': 40000, 'producto14.html': 45000, 'producto15.html': 35000,
        'producto16.html': 40000, 'producto17.html': 30000, 'producto18.html': 20000, 'producto19.html': 40000, 'producto20.html': 40000,
        'producto21.html': 40000, 'producto22.html': 40000, 'producto23.html': 30000, 'producto24.html': 45000, 'producto25.html': 40000,
        'producto26.html': 50000, 'producto27.html': 30000, 'producto28.html': 30000, 'producto29.html': 30000, 'producto30.html': 40000,
        'producto31.html': 40000, 'producto32.html': 60000, 'producto33.html': 50000, 'producto34.html': 30000, 'producto35.html': 30000,
        'producto36.html': 30000, 'producto37.html': 30000, 'producto38.html': 30000, 'producto39.html': 30000, 'producto40.html': 50000
    };

    const SHIPPING_COST = 12000;
    const FREE_SHIPPING_MIN = 150000;

    // Inyectar estilos del minimenú
    const miniCartStyle = document.createElement('style');
    miniCartStyle.textContent = `
        .mini-cart-overlay {
            position: fixed; inset: 0; background: rgba(0, 0, 0, 0.45);
            opacity: 0; visibility: hidden; transition: 0.25s ease; z-index: 1000;
        }
        .mini-cart-overlay.open { opacity: 1; visibility: visible; }

        .mini-cart-drawer {
            position: fixed; top: 0; right: 0; width: 370px; max-width: 92vw; height: 100vh;
            background: #ffffff; color: #111111; z-index: 1001;
            display: flex; flex-direction: column;
            box-shadow: -4px 0 18px rgba(0, 0, 0, 0.35);
            transform: translateX(100%); transition: transform 0.3s ease;
            font-family: Arial, Helvetica, sans-serif;
        }
        .mini-cart-drawer.open { transform: translateX(0); }

        .mini-cart-header {
            background: #000000; color: #ffffff; padding: 16px 20px;
            display: flex; align-items: center; justify-content: space-between;
            border-bottom: 3px solid #5b5493;
        }
        .mini-cart-header h3 { font-size: 18px; margin: 0; font-weight: bold; }
        .mini-cart-close {
            background: none; border: none; color: #ffffff; font-size: 22px;
            cursor: pointer; line-height: 1; padding: 2px 6px;
        }

        .mini-cart-items {
            flex: 1; overflow-y: auto; padding: 14px;
            display: flex; flex-direction: column; gap: 12px;
        }
        .mini-cart-empty {
            text-align: center; color: #777777; margin-top: 40px; font-size: 14px;
        }

        .mini-cart-card {
            display: flex; gap: 12px; padding: 10px;
            border: 1.5px solid #dddddd; border-radius: 8px;
            background: #fafafa; align-items: center;
        }
        .mini-cart-card img {
            width: 58px; height: 58px; object-fit: contain;
            background: #ffffff; border: 1px solid #cccccc; border-radius: 6px; flex-shrink: 0;
        }
        .mini-cart-card-info { flex: 1; min-width: 0; }
        .mini-cart-card-title {
            font-size: 13px; font-weight: bold; margin: 0 0 4px;
            white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
        }
        .mini-cart-card-meta { font-size: 11px; color: #666666; margin-bottom: 6px; }
        .mini-cart-card-controls {
            display: flex; align-items: center; justify-content: space-between; gap: 8px;
        }
        .mini-qty-box {
            display: inline-flex; align-items: center; border: 1px solid #bbbbbb;
            border-radius: 4px; overflow: hidden;
        }
        .mini-qty-btn {
            background: #eeeeee; border: none; width: 24px; height: 24px;
            cursor: pointer; font-weight: bold; font-size: 14px; color: #111111;
        }
        .mini-qty-btn:hover { background: #dddddd; }
        .mini-qty-val { padding: 0 8px; font-size: 12px; font-weight: bold; }
        .mini-cart-price { font-size: 13px; font-weight: bold; color: #443c7b; }
        .mini-remove-btn {
            background: none; border: none; color: #b52424; cursor: pointer;
            font-size: 15px; padding: 2px 4px;
        }

        .mini-cart-footer {
            padding: 16px 20px; border-top: 1.5px solid #dddddd; background: #f8f8f8;
        }
        .mini-summary-row {
            display: flex; justify-content: space-between; font-size: 13px; margin-bottom: 8px;
        }
        .mini-summary-note { font-size: 11px; color: #5b5493; margin-bottom: 10px; }
        .mini-summary-total {
            display: flex; justify-content: space-between; font-size: 16px; font-weight: bold;
            padding-top: 10px; border-top: 1px solid #cccccc; margin-bottom: 14px;
        }
        .mini-checkout-btn {
            width: 100%; padding: 12px; border: none; border-radius: 6px;
            background: linear-gradient(180deg, #5b5493 0%, #302a5e 100%);
            color: #ffffff; font-size: 15px; font-weight: bold; cursor: pointer;
            transition: filter 0.15s ease;
        }
        .mini-checkout-btn:hover { filter: brightness(1.15); }
        .mini-checkout-btn:disabled { opacity: 0.5; cursor: not-allowed; }

        .cart-badge-count {
            position: absolute; top: -5px; right: -7px;
            background: #5b5493; color: #ffffff; font-size: 10px; font-weight: bold;
            min-width: 17px; height: 17px; border-radius: 999px;
            display: flex; align-items: center; justify-content: center; padding: 0 4px;
        }

        /* Adaptación a Modo Oscuro */
        body.dark-mode .mini-cart-drawer { background: #181818; color: #f1f1f1; }
        body.dark-mode .mini-cart-card { background: #222222; border-color: #3a3a3a; }
        body.dark-mode .mini-cart-card-meta { color: #bbbbbb; }
        body.dark-mode .mini-cart-price { color: #b9b0ff; }
        body.dark-mode .mini-qty-box { border-color: #555555; }
        body.dark-mode .mini-qty-btn { background: #333333; color: #ffffff; }
        body.dark-mode .mini-cart-footer { background: #141414; border-top-color: #333333; }
        body.dark-mode .mini-summary-total { border-top-color: #444444; }
        body.dark-mode .mini-summary-note { color: #b9b0ff; }
    `;
    document.head.appendChild(miniCartStyle);

    // Crear estructura HTML del minimenú
    const cartOverlay = document.createElement('div');
    cartOverlay.className = 'mini-cart-overlay';

    const cartDrawer = document.createElement('aside');
    cartDrawer.className = 'mini-cart-drawer';
    cartDrawer.innerHTML = `
        <div class="mini-cart-header">
            <h3>Resumen de compras (<span id="miniCartCount">0</span>)</h3>
            <button class="mini-cart-close" id="btnCloseMiniCart" aria-label="Cerrar carrito">&times;</button>
        </div>
        <div class="mini-cart-items" id="miniCartItems"></div>
        <div class="mini-cart-footer">
            <div class="mini-summary-row">
                <span>Subtotal</span>
                <span id="miniCartSubtotal">$0</span>
            </div>
            <div class="mini-summary-row">
                <span>Envío estimado</span>
                <span id="miniCartShipping">$0</span>
            </div>
            <div class="mini-summary-note" id="miniCartNote"></div>
            <div class="mini-summary-total">
                <span>Total estimado</span>
                <span id="miniCartTotal">$0</span>
            </div>
            <button class="mini-checkout-btn" id="btnMiniCheckout">Ir al Checkout</button>
        </div>
    `;
    document.body.appendChild(cartOverlay);
    document.body.appendChild(cartDrawer);

    const formatCOP = (num) => '$' + num.toLocaleString('es-CO');
    const getCart = () => JSON.parse(localStorage.getItem('enerCart') || '[]');
    const saveCart = (cart) => localStorage.setItem('enerCart', JSON.stringify(cart));

    const openMiniCart = () => {
        renderMiniCart();
        cartDrawer.classList.add('open');
        cartOverlay.classList.add('open');
    };
    const closeMiniCart = () => {
        cartDrawer.classList.remove('open');
        cartOverlay.classList.remove('open');
    };

    document.getElementById('btnCloseMiniCart').addEventListener('click', closeMiniCart);
    cartOverlay.addEventListener('click', closeMiniCart);
    document.getElementById('btnMiniCheckout').addEventListener('click', () => {
        window.location.href = 'carrito.html';
    });

    // Agregar contador visual a los íconos de carrito
    const cartNavBtns = document.querySelectorAll('button[aria-label="Carrito de compras"]');
    cartNavBtns.forEach(btn => {
        btn.style.position = 'relative';
        const badge = document.createElement('span');
        badge.className = 'cart-badge-count';
        badge.textContent = '0';
        btn.appendChild(badge);
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            openMiniCart();
        });
    });

    const updateBadges = (cart) => {
        const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
        document.querySelectorAll('.cart-badge-count').forEach(b => {
            b.textContent = totalItems;
            b.style.display = totalItems > 0 ? 'flex' : 'none';
        });
        document.getElementById('miniCartCount').textContent = totalItems;
    };

    const renderMiniCart = () => {
        const cart = getCart();
        const container = document.getElementById('miniCartItems');
        const subtotalEl = document.getElementById('miniCartSubtotal');
        const shippingEl = document.getElementById('miniCartShipping');
        const totalEl = document.getElementById('miniCartTotal');
        const noteEl = document.getElementById('miniCartNote');
        const checkoutBtn = document.getElementById('btnMiniCheckout');

        updateBadges(cart);

        if (cart.length === 0) {
            container.innerHTML = '<p class="mini-cart-empty">Tu carrito está vacío.<br>Agrega productos para ver el resumen.</p>';
            subtotalEl.textContent = '$0';
            shippingEl.textContent = '$0';
            totalEl.textContent = '$0';
            noteEl.textContent = '';
            checkoutBtn.disabled = true;
            return;
        }

        checkoutBtn.disabled = false;
        container.innerHTML = '';
        let subtotal = 0;

        cart.forEach((item, index) => {
            subtotal += item.price * item.qty;
            const card = document.createElement('div');
            card.className = 'mini-cart-card';
            card.innerHTML = `
                <img src="${item.image}" alt="${item.title}">
                <div class="mini-cart-card-info">
                    <p class="mini-cart-card-title" title="${item.title}">${item.title}</p>
                    <div class="mini-cart-card-meta">Talla: <strong>${item.size}</strong></div>
                    <div class="mini-cart-card-controls">
                        <div class="mini-qty-box">
                            <button class="mini-qty-btn" data-action="dec" data-index="${index}">-</button>
                            <span class="mini-qty-val">${item.qty}</span>
                            <button class="mini-qty-btn" data-action="inc" data-index="${index}">+</button>
                        </div>
                        <span class="mini-cart-price">${formatCOP(item.price * item.qty)}</span>
                        <button class="mini-remove-btn" data-action="del" data-index="${index}" title="Eliminar">&times;</button>
                    </div>
                </div>
            `;
            container.appendChild(card);
        });

        const shipping = subtotal >= FREE_SHIPPING_MIN ? 0 : SHIPPING_COST;
        subtotalEl.textContent = formatCOP(subtotal);
        shippingEl.textContent = shipping === 0 ? 'Gratis' : formatCOP(shipping);
        totalEl.textContent = formatCOP(subtotal + shipping);
        noteEl.textContent = shipping === 0
            ? '¡Tienes envío gratis en este pedido!'
            : `Te faltan ${formatCOP(FREE_SHIPPING_MIN - subtotal)} para envío gratis.`;
    };

    // Controles de cantidad y eliminación dentro del minimenú
    document.getElementById('miniCartItems').addEventListener('click', (e) => {
        const btn = e.target.closest('button[data-action]');
        if (!btn) return;
        const index = parseInt(btn.dataset.index);
        const action = btn.dataset.action;
        const cart = getCart();

        if (action === 'inc') cart[index].qty += 1;
        if (action === 'dec') {
            if (cart[index].qty > 1) cart[index].qty -= 1;
            else cart.splice(index, 1);
        }
        if (action === 'del') cart.splice(index, 1);

        saveCart(cart);
        renderMiniCart();
    });

    const addItemToCart = (newItem) => {
        const cart = getCart();
        const existing = cart.find(i => i.title === newItem.title && i.size === newItem.size);
        if (existing) {
            existing.qty += newItem.qty;
        } else {
            cart.push(newItem);
        }
        saveCart(cart);
        openMiniCart();
    };

    // Botones "Agregar al carrito" en páginas de catálogo
    document.querySelectorAll('.btn-add-cart').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const card = btn.closest('.product-card');
            if (!card) return;
            const title = card.querySelector('.product-title')?.textContent.trim() || 'Producto Ener';
            const image = card.querySelector('img')?.getAttribute('src') || 'elementos/logo.png';
            const linkHref = card.querySelector('a')?.getAttribute('href') || '';
            const price = productPrices[linkHref] || 40000;

            addItemToCart({ title, image, price, size: 'M', qty: 1 });
        });
    });

    // Botón "Añadir al carrito" en páginas individuales de producto
    document.querySelectorAll('.btn-add-cart-large').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const title = document.querySelector('.product-title')?.textContent.trim() || 'Producto Ener';
            const image = document.querySelector('.image-box img')?.getAttribute('src') || 'elementos/logo.png';
            const priceText = document.querySelector('.new-price')?.textContent || '$40.000';
            const price = parseInt(priceText.replace(/[^0-9]/g, '')) || 40000;
            const qty = parseInt(document.querySelector('.qty-input')?.value) || 1;

            addItemToCart({ title, image, price, size: selectedSize, qty });
        });
    });

    // Inicializar contador al cargar la página
    updateBadges(getCart());

    // ============================
    // 7. PERFIL DE USUARIO
    // ============================
    const profileNavBtns = document.querySelectorAll('button[aria-label="Perfil de usuario"]');
    profileNavBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            window.location.href = 'login.html';
        });
    });

    // ============================
    // 8. CAMBIAR BANNER POR LOGO EN MÓVIL
    // ============================
    const bannerImg = document.querySelector('.banner-img');
    if (bannerImg) {
        const mobileQuery = window.matchMedia('(max-width: 680px)');
        const updateBannerImage = (e) => {
            bannerImg.src = e.matches ? 'elementos/logo.png' : 'elementos/portada.png';
        };
        updateBannerImage(mobileQuery);
        mobileQuery.addEventListener('change', updateBannerImage);
    }

    // ============================
    // 9. MODO OSCURO (PESTAÑA LATERAL)
    // ============================
    const darkModeStyle = document.createElement('style');
    darkModeStyle.textContent = `
        #btnDarkMode {
            position: fixed !important;
            top: 50% !important;
            right: 0 !important;
            bottom: auto !important;
            left: auto !important;
            transform: translateY(-50%) !important;
            width: 38px !important;
            height: 44px !important;
            border-radius: 10px 0 0 10px !important;
            border: 1.5px solid #A855F7 !important;
            border-right: none !important;
            background-color: #1d1d1d !important;
            color: #ffffff !important;
            font-size: 18px !important;
            cursor: pointer !important;
            z-index: 999 !important;
            box-shadow: -2px 2px 10px rgba(0, 0, 0, 0.3) !important;
            display: flex !important;
            align-items: center !important;
            justify-content: center !important;
            transition: width 0.2s ease, background-color 0.2s ease !important;
        }
        #btnDarkMode:hover {
            width: 46px !important;
        }
        body.dark-mode #btnDarkMode {
            background-color: #ffffff !important;
            color: #111111 !important;
        }
    `;
    document.head.appendChild(darkModeStyle);

    const darkModeBtn = document.createElement('button');
    darkModeBtn.id = 'btnDarkMode';
    darkModeBtn.type = 'button';
    darkModeBtn.setAttribute('aria-label', 'Cambiar modo oscuro');
    darkModeBtn.title = 'Cambiar tema claro/oscuro';
    document.body.appendChild(darkModeBtn);

    const applyDarkMode = (isDark) => {
        document.body.classList.toggle('dark-mode', isDark);
        darkModeBtn.textContent = isDark ? '☀️' : '🌙';
    };

    const savedTheme = localStorage.getItem('darkMode') === 'true';
    applyDarkMode(savedTheme);

    darkModeBtn.addEventListener('click', () => {
        const isDark = !document.body.classList.contains('dark-mode');
        applyDarkMode(isDark);
        localStorage.setItem('darkMode', isDark);
    });

    // ============================
    // 10. INDICADOR DE SECCIÓN ACTUAL
    // ============================
    const currentPage = decodeURIComponent(window.location.pathname.split('/').pop()).toLowerCase();
    const sectionInfo = {
        'mujer.html': {
            breadcrumb: 'Inicio / Mujer',
            title: 'Sección Mujer',
            subtitle: 'Ropa alternativa, prendas estampadas y accesorios'
        },
        'hombre.html': {
            breadcrumb: 'Inicio / Hombre',
            title: 'Sección Hombre',
            subtitle: 'Moda alternativa, buzos y camisetas de cultura geek y metal'
        },
        'decoracion.html': {
            breadcrumb: 'Inicio / Decoración',
            title: 'Sección Decoración',
            subtitle: 'Cuadros en madera láser, lámparas y coleccionables 3D'
        }
    };

    const targetGrid = document.getElementById('productGrid') || document.querySelector('.product-grid');

    if (sectionInfo[currentPage] && targetGrid) {
        const info = sectionInfo[currentPage];

        const sectionStyle = document.createElement('style');
        sectionStyle.textContent = `
            .section-indicator {
                display: flex;
                align-items: baseline;
                justify-content: space-between;
                flex-wrap: wrap;
                gap: 8px;
                margin: 0 0 18px 0;
                padding: 10px 16px;
                background-color: #ffffff;
                border-left: 5px solid #4b2359;
                border-radius: 4px;
                box-shadow: 0 1px 4px rgba(0, 0, 0, 0.08);
            }
            .section-indicator-left {
                display: flex;
                align-items: baseline;
                gap: 12px;
                flex-wrap: wrap;
            }
            .section-indicator h2 {
                font-size: 20px;
                font-weight: bold;
                color: #1d1d1d;
                margin: 0;
            }
            .section-indicator p {
                font-size: 13px;
                color: #555555;
                margin: 0;
            }
            .section-breadcrumb {
                font-size: 12px;
                font-weight: bold;
                color: #4b2359;
            }
            body.dark-mode .section-indicator {
                background-color: #1e1e1e;
                border-left-color: #a855f7;
                box-shadow: 0 1px 4px rgba(0, 0, 0, 0.4);
            }
            body.dark-mode .section-indicator h2 {
                color: #ffffff;
            }
            body.dark-mode .section-indicator p {
                color: #bbbbbb;
            }
            body.dark-mode .section-breadcrumb {
                color: #c084fc;
            }
            .category-nav .nav-btn.active-section {
                background: linear-gradient(180deg, #6d28d9 0%, #4b2359 100%);
                border-color: #c084fc;
                box-shadow: 0 0 8px rgba(168, 85, 247, 0.45);
            }
        `;
        document.head.appendChild(sectionStyle);

        const bannerDiv = document.createElement('div');
        bannerDiv.className = 'section-indicator';
        bannerDiv.innerHTML = `
            <div class="section-indicator-left">
                <h2>${info.title}</h2>
                <p>${info.subtitle}</p>
            </div>
            <span class="section-breadcrumb">${info.breadcrumb}</span>
        `;

        targetGrid.parentNode.insertBefore(bannerDiv, targetGrid);

        // Resalta el botón de la sección actual en el menú
        document.querySelectorAll('.category-nav .nav-btn').forEach(link => {
            const href = (link.getAttribute('href') || '').toLowerCase();
            if (href === currentPage) {
                link.classList.add('active-section');
            }
        });
    }
    
});