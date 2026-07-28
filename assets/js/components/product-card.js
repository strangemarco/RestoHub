const createProductCard = (producto) => {
    return `
        <div class="col-sm-6 col-lg-4 col-xl-3">
            <div class="card product-card shadow-sm h-100 d-flex flex-column">
                <div class="product-img-wrapper">
                    <img src="${producto.imagen}" alt="${producto.nombre}">
                </div>
                <div class="card-body d-flex flex-column">
                    <h5 class="card-title fw-bold text-truncate" title="${producto.nombre}">${producto.nombre}</h5>
                    <p class="card-text text-muted small flex-grow-1">${producto.descripcion}</p>
                    <div class="d-flex justify-content-between align-items-center mt-3">
                        <span class="product-price">$${producto.precio.toFixed(2)}</span>
                        <button class="btn btn-primary rounded-circle btn-add-cart" 
                                data-id="${producto.id}" 
                                style="width: 40px; height: 40px; display: flex; align-items: center; justify-content: center;">
                            <i class="bi bi-plus-lg"></i>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
};

const renderProducts = (productos, containerId, onAddCallback) => {
    const container = document.getElementById(containerId);
    if (!container) return;

    if (productos.length === 0) {
        container.innerHTML = `
            <div class="col-12 text-center py-5">
                <i class="bi bi-search text-muted fs-1 mb-3 d-block"></i>
                <h4 class="text-muted">No se encontraron productos.</h4>
            </div>`;
        return;
    }

    container.innerHTML = productos.map(p => createProductCard(p)).join('');

    // Attach events
    const addButtons = container.querySelectorAll('.btn-add-cart');
    addButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const btnEl = e.currentTarget;
            const id = parseInt(btnEl.getAttribute('data-id'));
            
            // Animation effect
            btnEl.classList.add('bg-success', 'border-success');
            btnEl.innerHTML = '<i class="bi bi-check-lg"></i>';
            setTimeout(() => {
                btnEl.classList.remove('bg-success', 'border-success');
                btnEl.innerHTML = '<i class="bi bi-plus-lg"></i>';
            }, 500);

            if (onAddCallback) {
                onAddCallback(id);
            }
        });
    });
};
