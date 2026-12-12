document.addEventListener("DOMContentLoaded", () => {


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
    // CAMBIO DE VISTA: CUADRÍCULA / LISTA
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
    // SELECTOR DE CANTIDAD
    // ============================
    const qtyInput = document.querySelector('.qty-input');
    const btnUp = document.querySelector('.arrow.up');
    const btnDown = document.querySelector('.arrow.down');

    if (qtyInput && btnUp && btnDown) {
        // Aumentar cantidad
        btnUp.addEventListener('click', () => {
            let currentVal = parseInt(qtyInput.value) || 1;
            qtyInput.value = currentVal + 1;
        });

        // Disminuir cantidad (mínimo 1)
        btnDown.addEventListener('click', () => {
            let currentVal = parseInt(qtyInput.value) || 1;
            if (currentVal > 1) {
                qtyInput.value = currentVal - 1;
            }
        });
    }

    // ============================
    // SELECCIÓN DE TALLAS
    // ============================
    const sizeOptions = document.querySelectorAll('.size-option');
    if (sizeOptions.length > 0) {
        sizeOptions.forEach(option => {
            option.addEventListener('click', () => {
                // Reiniciar el fondo de todas las tallas
                sizeOptions.forEach(opt => {
                    opt.style.backgroundColor = 'transparent';
                    opt.style.color = '#666666';
                });
                // Resaltar la talla seleccionada
                option.style.backgroundColor = '#4b2359'; // Morado de la marca
                option.style.color = '#ffffff';
            });
        });
    }

    // ============================
    // ELIMINAR PRODUCTOS DEL CARRITO
    // ============================
    const removeBtns = document.querySelectorAll('.remove-btn');
    if (removeBtns.length > 0) {
        removeBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                // Encuentra el contenedor del producto y lo elimina
                const item = e.target.closest('.cart-item');
                if (item) {
                    item.style.transition = "opacity 0.3s ease";
                    item.style.opacity = "0";
                    setTimeout(() => {
                        item.remove();
                    }, 300);
                }
            });
        });
    }

    // ============================
    // AGREGAR AL CARRITO
    // ============================
    const addCartBtns = document.querySelectorAll('.btn-add-cart, .btn-add-cart-large');
    if (addCartBtns.length > 0) {
        addCartBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault(); // Evita que la página salte si está dentro de un form o link
                alert('¡Producto añadido al carrito exitosamente!');
            });
        });
    }

    // ============================
    // NAVEGACIÓN DE BOTONES
    // ============================
    // Redirigir al carrito
    const cartNavBtns = document.querySelectorAll('button[aria-label="Carrito de compras"]');
    cartNavBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            window.location.href = 'carrito.html';
        });
    });

    // Redirigir al inicio de sesión
    const profileNavBtns = document.querySelectorAll('button[aria-label="Perfil de usuario"]');
    profileNavBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            window.location.href = 'login.html';
        });
    });

});