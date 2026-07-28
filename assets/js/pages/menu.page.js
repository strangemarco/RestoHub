document.addEventListener('DOMContentLoaded', () => {
    // 1. Initialize Tables Select
    const initTableSelect = () => {
        const tableSelect = document.getElementById('table-selector');
        const mesas = MesasService.getAll().filter(m => m.estado === 'disponible' || m.estado === 'ocupada');
        
        if (tableSelect && mesas.length > 0) {
            mesas.forEach(m => {
                const option = document.createElement('option');
                option.value = m.id;
                option.textContent = `Mesa ${m.numero} (Cap: ${m.capacidad})`;
                tableSelect.appendChild(option);
            });

            // Restore selected table from cart
            const currentTable = CarritoService.getTable();
            if (currentTable) {
                tableSelect.value = currentTable;
            }

            tableSelect.addEventListener('change', (e) => {
                CarritoService.setTable(e.target.value);
            });
        }
    };

    // 2. State
    let currentCategoryId = null;
    let currentSearchQuery = '';

    // 3. UI Update functions
    const refreshProducts = () => {
        const products = ProductosService.search(currentSearchQuery, currentCategoryId);
        renderProducts(products, 'products-grid', handleAddToCart);
    };

    const refreshCart = () => {
        const cart = CarritoService.getCart();
        renderCartWidget(cart, 'cart-items-container', 'cart-count', 'cart-total', handleUpdateCart);
    };

    // 4. Event Handlers
    const handleCategorySelect = (categoryId) => {
        currentCategoryId = categoryId;
        refreshProducts();
    };

    const handleAddToCart = (productId) => {
        const producto = ProductosService.getById(productId);
        if (producto) {
            CarritoService.addItem(producto, 1);
            refreshCart();
            
            // Optionally, open the offcanvas automatically
            // const cartOffcanvas = new bootstrap.Offcanvas(document.getElementById('cartOffcanvas'));
            // cartOffcanvas.show();
        }
    };

    const handleUpdateCart = (productId, delta) => {
        CarritoService.updateQuantity(productId, delta);
        refreshCart();
    };

    const handleSearch = (e) => {
        currentSearchQuery = e.target.value;
        refreshProducts();
    };

    const handleConfirmOrder = () => {
        const cart = CarritoService.getCart();
        const tableId = CarritoService.getTable();

        if (cart.length === 0) {
            alert('El carrito está vacío. Agrega productos antes de confirmar.');
            return;
        }

        if (!tableId) {
            alert('Por favor, selecciona una mesa para el pedido.');
            return;
        }

        // Calcular el total
        const total = cart.reduce((acc, item) => acc + (item.producto.precio * item.cantidad), 0);

        // Guardar el pedido usando el servicio
        if (typeof PedidosService !== 'undefined') {
            PedidosService.crearPedido(tableId, cart, total);
            
            // Mostrar éxito y limpiar
            alert('¡Pedido enviado a cocina con éxito! Puedes seguir tomando más pedidos.');
            CarritoService.clearCart();
            CarritoService.setTable(''); // Limpiar mesa seleccionada
            
            // Refrescar UI
            const tableSelect = document.getElementById('table-selector');
            if (tableSelect) tableSelect.value = '';
            
            refreshCart();
            
            // Close Offcanvas
            const offcanvasEl = document.getElementById('cartOffcanvas');
            const offcanvas = bootstrap.Offcanvas.getInstance(offcanvasEl);
            if (offcanvas) offcanvas.hide();
        } else {
            console.error("PedidosService no está cargado");
        }
    };

    // 5. Initialize Page
    const initPage = () => {
        initTableSelect();
        
        // Render Categories
        renderCategoryFilters(categoriasMock, 'categories-container', handleCategorySelect);
        
        // Setup Search
        const searchInput = document.getElementById('search-input');
        if (searchInput) {
            searchInput.addEventListener('input', handleSearch);
        }

        // Setup Confirm Button
        const btnConfirm = document.getElementById('btn-confirm-order');
        if (btnConfirm) {
            btnConfirm.addEventListener('click', handleConfirmOrder);
        }

        // Initial render
        refreshProducts();
        refreshCart();
    };

    initPage();
});
