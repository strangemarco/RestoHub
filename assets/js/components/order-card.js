const createOrderCard = (pedido) => {
    // Calcular tiempo transcurrido
    const orderDate = new Date(pedido.fechaHora);
    const timeStr = orderDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    
    // Obtener detalles de la mesa
    let mesaText = `Mesa ID: ${pedido.mesaId}`;
    if (typeof MesasService !== 'undefined') {
        const mesa = MesasService.getAll().find(m => m.id.toString() === pedido.mesaId.toString());
        if (mesa) mesaText = `Mesa ${mesa.numero}`;
    }

    // Resumen de items
    let itemsHtml = pedido.items.map(item => `
        <div class="order-item-line">
            <span>${item.cantidad}x ${item.producto.nombre}</span>
        </div>
    `).join('');

    // Botones según estado
    let actionButtons = '';
    if (pedido.estado === 'pendiente') {
        actionButtons = `<button class="btn btn-sm btn-light text-muted w-100 mt-3" disabled><i class="bi bi-clock me-1"></i>Esperando a cocina</button>`;
    } else if (pedido.estado === 'preparacion') {
        actionButtons = `<button class="btn btn-sm btn-light text-primary w-100 mt-3" disabled><i class="bi bi-fire me-1"></i>En preparación...</button>`;
    } else if (pedido.estado === 'listo') {
        actionButtons = `<button class="btn btn-sm btn-success w-100 mt-3 btn-change-status" data-id="${pedido.id}" data-status="entregado">Entregar a Mesa</button>`;
    }

    return `
        <div class="order-card">
            <div class="order-card-header">
                <span class="fw-bold">#${pedido.numeroOrden}</span>
                <span class="badge bg-secondary">${timeStr}</span>
            </div>
            <div class="mb-2 fw-bold text-primary">
                <i class="bi bi-grid-3x3-gap-fill me-1"></i>${mesaText}
            </div>
            <div class="order-items-list">
                ${itemsHtml}
            </div>
            <div class="order-card-footer">
                <span class="text-muted small">Total:</span>
                <span class="fw-bold">$${pedido.total.toFixed(2)}</span>
            </div>
            ${actionButtons}
        </div>
    `;
};
