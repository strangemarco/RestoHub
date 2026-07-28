const createKitchenCard = (pedido) => {
    // Obtener detalles de la mesa
    let mesaText = `Mesa ID: ${pedido.mesaId}`;
    if (typeof MesasService !== 'undefined') {
        const mesa = MesasService.getAll().find(m => m.id.toString() === pedido.mesaId.toString());
        if (mesa) mesaText = `Mesa ${mesa.numero}`;
    }

    // Lista de ítems sin precios
    let itemsHtml = pedido.items.map(item => `
        <div class="kitchen-item">
            <span class="qty-badge">${item.cantidad}x</span>
            <span>${item.producto.nombre} <br><small class="text-white-50">${item.producto.descripcion || ''}</small></span>
        </div>
    `).join('');

    // Botón de acción: Comenzar a preparar o Marcar como listo
    let actionBtn = '';
    if (pedido.estado === 'pendiente') {
        actionBtn = `<button class="btn btn-primary btn-lg w-100 mt-3 fw-bold btn-kitchen-action" data-id="${pedido.id}" data-action="preparacion">
                        <i class="bi bi-fire me-2"></i>Comenzar a Preparar
                     </button>`;
    } else if (pedido.estado === 'preparacion') {
        actionBtn = `<button class="btn btn-success btn-lg w-100 mt-3 fw-bold btn-kitchen-action" data-id="${pedido.id}" data-action="listo">
                        <i class="bi bi-check-circle me-2"></i>¡Platillo Listo!
                     </button>`;
    }

    return `
        <div class="kitchen-card" data-time="${pedido.fechaHora}">
            <div class="d-flex justify-content-between align-items-center mb-3">
                <span class="fs-4 fw-bold text-warning">#${pedido.numeroOrden}</span>
                <span class="badge bg-secondary fs-6"><i class="bi bi-grid-3x3-gap-fill me-2"></i>${mesaText}</span>
            </div>
            
            <div class="mb-3">
                ${itemsHtml}
            </div>
            
            <div class="d-flex justify-content-between align-items-center mt-4">
                <div class="text-white-50 small">Tiempo transcurrido:</div>
                <div class="fs-3 fw-bold font-monospace timer-display">00:00</div>
            </div>
            
            ${actionBtn}
        </div>
    `;
};
