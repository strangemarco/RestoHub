const renderCartItem = (item) => {
    return `
        <div class="cart-item d-flex align-items-center mb-3">
            <div style="width: 50px; height: 50px; border-radius: 8px; overflow: hidden; margin-right: 10px;">
                <img src="${item.producto.imagen}" alt="${item.producto.nombre}" style="width: 100%; height: 100%; object-fit: cover;">
            </div>
            <div class="flex-grow-1">
                <h6 class="mb-0 fw-bold text-truncate" style="max-width: 150px;">${item.producto.nombre}</h6>
                <div class="text-primary fw-bold">$${(item.producto.precio * item.cantidad).toFixed(2)}</div>
            </div>
            <div class="cart-item-controls ms-2">
                <button class="btn-decrease" data-id="${item.producto.id}"><i class="bi bi-dash"></i></button>
                <span class="mx-2 fw-bold">${item.cantidad}</span>
                <button class="btn-increase" data-id="${item.producto.id}"><i class="bi bi-plus"></i></button>
            </div>
        </div>
    `;
};

const renderCartWidget = (cartData, containerId, countId, totalId, onUpdateCallback) => {
    const container = document.getElementById(containerId);
    const countBadge = document.getElementById(countId);
    const totalEl = document.getElementById(totalId);
    
    if (!container || !countBadge || !totalEl) return;

    // Update counts and totals
    const totalItems = cartData.reduce((acc, item) => acc + item.cantidad, 0);
    const totalAmount = cartData.reduce((acc, item) => acc + (item.producto.precio * item.cantidad), 0);
    
    countBadge.textContent = totalItems;
    totalEl.textContent = `$${totalAmount.toFixed(2)}`;

    // Render items
    if (cartData.length === 0) {
        container.innerHTML = `
            <div class="text-center text-muted mt-5 h-100 d-flex flex-column justify-content-center">
                <i class="bi bi-cart-x" style="font-size: 4rem;"></i>
                <p class="mt-3 fs-5">El carrito está vacío</p>
                <p class="small">Agrega productos del menú para comenzar.</p>
            </div>
        `;
        return;
    }

    container.innerHTML = cartData.map(item => renderCartItem(item)).join('');

    // Attach events
    container.querySelectorAll('.btn-decrease').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = parseInt(e.currentTarget.getAttribute('data-id'));
            if(onUpdateCallback) onUpdateCallback(id, -1);
        });
    });

    container.querySelectorAll('.btn-increase').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = parseInt(e.currentTarget.getAttribute('data-id'));
            if(onUpdateCallback) onUpdateCallback(id, 1);
        });
    });
};
