document.addEventListener('DOMContentLoaded', () => {
    
    const refreshBoard = () => {
        const pedidos = PedidosService.getPedidos();
        
        // Filtrar por estados
        const pendientes = pedidos.filter(p => p.estado === 'pendiente');
        const preparacion = pedidos.filter(p => p.estado === 'preparacion');
        const listos = pedidos.filter(p => p.estado === 'listo');
        
        // Actualizar contadores
        document.getElementById('count-pendiente').textContent = pendientes.length;
        document.getElementById('count-preparacion').textContent = preparacion.length;
        document.getElementById('count-listo').textContent = listos.length;
        
        // Renderizar columnas
        renderColumn('col-pendiente', pendientes);
        renderColumn('col-preparacion', preparacion);
        renderColumn('col-listo', listos);
    };

    const renderColumn = (columnId, pedidosArray) => {
        const col = document.getElementById(columnId);
        if (!col) return;
        
        if (pedidosArray.length === 0) {
            col.innerHTML = `
                <div class="text-center text-muted p-4">
                    <small>No hay pedidos en esta etapa.</small>
                </div>
            `;
            return;
        }

        col.innerHTML = pedidosArray.map(p => createOrderCard(p)).join('');

        // Attach events to buttons
        col.querySelectorAll('.btn-change-status').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const pedidoId = e.currentTarget.getAttribute('data-id');
                const nextStatus = e.currentTarget.getAttribute('data-status');
                
                if (PedidosService.cambiarEstado(pedidoId, nextStatus)) {
                    refreshBoard();
                }
            });
        });
    };

    // Inicializar Tablero
    refreshBoard();
    
    // Opcional: Actualizar automáticamente cada X segundos para emular tiempo real
    // setInterval(refreshBoard, 5000);
});
