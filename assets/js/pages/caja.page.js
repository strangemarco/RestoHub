document.addEventListener('DOMContentLoaded', () => {
    
    let activeMesaId = null;

    const renderMesasPendientes = () => {
        const mesasOcupadas = MesasService.getAll().filter(m => m.estado === 'ocupada');
        const container = document.getElementById('mesas-cobrar-list');
        
        if (mesasOcupadas.length === 0) {
            container.innerHTML = `
                <div class="text-center p-5 text-muted">
                    <i class="bi bi-emoji-smile fs-2 d-block mb-2"></i>
                    <p>No hay mesas por cobrar en este momento.</p>
                </div>
            `;
            // Reset UI
            activeMesaId = null;
            document.getElementById('empty-ticket-state').classList.remove('d-none');
            document.getElementById('active-ticket-state').classList.add('d-none');
            return;
        }

        let html = '';
        mesasOcupadas.forEach(mesa => {
            // Calcular total adeudado
            const pedidosActivos = PedidosService.getPedidos().filter(p => p.mesaId.toString() === mesa.id.toString() && p.estado !== 'pagado');
            const total = pedidosActivos.reduce((acc, p) => acc + p.total, 0);

            // Determinar cuánto tiempo llevan (basado en el primer pedido)
            let tiempoTexto = 'Recién llegado';
            if (pedidosActivos.length > 0) {
                const orderTime = new Date(pedidosActivos[0].fechaHora);
                const diffMins = Math.floor((new Date() - orderTime) / 60000);
                if (diffMins > 0) tiempoTexto = `Hace ${diffMins} min`;
            }

            const isActive = activeMesaId === mesa.id.toString() ? 'active' : '';

            html += `
                <div class="mesa-cobro-item d-flex justify-content-between align-items-center ${isActive}" data-id="${mesa.id}">
                    <div>
                        <h5 class="fw-bold mb-1 text-dark">Mesa ${mesa.numero}</h5>
                        <small class="text-muted"><i class="bi bi-clock me-1"></i>${tiempoTexto}</small>
                    </div>
                    <div class="text-end">
                        <span class="fs-5 fw-bold text-primary">$${total.toFixed(2)}</span>
                    </div>
                </div>
            `;
        });

        container.innerHTML = html;

        // Asignar eventos
        container.querySelectorAll('.mesa-cobro-item').forEach(item => {
            item.addEventListener('click', (e) => {
                const mesaId = e.currentTarget.getAttribute('data-id');
                activeMesaId = mesaId;
                renderMesasPendientes(); // Para actualizar clase 'active'
                loadTicketData(mesaId);
            });
        });
    };

    const loadTicketData = (mesaId) => {
        const mesa = MesasService.getById(mesaId);
        const pedidosActivos = PedidosService.getPedidos().filter(p => p.mesaId.toString() === mesaId.toString() && p.estado !== 'pagado');
        
        // Ocultar Empty State, mostrar Ticket
        document.getElementById('empty-ticket-state').classList.add('d-none');
        document.getElementById('active-ticket-state').classList.remove('d-none');

        // Datos Cabecera
        const settings = typeof SettingsService !== 'undefined' ? SettingsService.getSettings() : { restaurantName: 'RestoHub', restaurantAddress: '', restaurantPhone: '' };
        
        document.getElementById('ticket-mesa-num').textContent = mesa.numero;
        const now = new Date();
        document.getElementById('ticket-date').textContent = now.toLocaleDateString() + ' ' + now.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});

        // Inyectar nombre/dirección en el HTML (si queremos sobreescribir el hardcode)
        const headerHtml = `
            <h4 class="fw-bold mb-0">${settings.restaurantName}</h4>
            <small>${settings.restaurantAddress}</small><br>
            <small>Tel: ${settings.restaurantPhone}</small>
        `;
        const ticketHeader = document.querySelector('.ticket-preview .text-center.mb-3');
        if(ticketHeader) ticketHeader.innerHTML = headerHtml;

        // Detalle de Items
        const itemsContainer = document.getElementById('ticket-items-list');
        let itemsHtml = '';
        let granTotal = 0;

        pedidosActivos.forEach(pedido => {
            pedido.items.forEach(item => {
                const subtotal = item.producto.precio * item.cantidad;
                granTotal += subtotal;
                itemsHtml += `
                    <div class="ticket-item-row">
                        <span class="ticket-item-name">${item.cantidad}x ${item.producto.nombre}</span>
                        <span>$${subtotal.toFixed(2)}</span>
                    </div>
                `;
            });
        });

        itemsContainer.innerHTML = itemsHtml;
        document.getElementById('ticket-total').textContent = `$${granTotal.toFixed(2)}`;
        document.getElementById('summary-total').textContent = `$${granTotal.toFixed(2)}`;
    };

    // Botón de Procesar Pago
    document.getElementById('btn-procesar-pago').addEventListener('click', () => {
        if (!activeMesaId) return;

        const mesa = MesasService.getById(activeMesaId);
        const method = document.getElementById('pay-cash').checked ? 'Efectivo' : 'QR / Transferencia';
        
        if (confirm(`¿Confirmas el cobro de la Mesa ${mesa.numero} mediante ${method}?`)) {
            // Liberar la mesa
            MesasService.cambiarEstado(activeMesaId, 'sucia');
            
            // Cerrar pedidos
            const pedidos = PedidosService.getPedidos();
            pedidos.forEach(p => {
                if (p.mesaId.toString() === activeMesaId.toString() && p.estado !== 'pagado') {
                    PedidosService.cambiarEstado(p.id, 'pagado');
                }
            });

            alert('¡Pago procesado con éxito e impreso!');
            
            // Recargar vista
            activeMesaId = null;
            renderMesasPendientes();
        }
    });

    // Inicializar
    renderMesasPendientes();
});
