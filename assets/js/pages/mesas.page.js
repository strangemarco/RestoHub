document.addEventListener('DOMContentLoaded', () => {
    let currentSelectedMesaId = null;

    // Instanciar Modales de Bootstrap
    const modalAbrir = new bootstrap.Modal(document.getElementById('modalAbrirMesa'));
    const modalDetalle = new bootstrap.Modal(document.getElementById('modalDetalleMesa'));

    const renderGrid = () => {
        const mesas = MesasService.getAll();
        const grid = document.getElementById('mesas-grid');
        
        let html = '';
        let libres = 0;
        let ocupadas = 0;

        mesas.forEach(mesa => {
            if (mesa.estado === 'disponible') libres++;
            if (mesa.estado === 'ocupada') ocupadas++;
            
            // Calcular consumo activo si está ocupada
            let consumo = 0;
            if (mesa.estado === 'ocupada' && typeof PedidosService !== 'undefined') {
                const pedidosActivos = PedidosService.getPedidos().filter(p => 
                    p.mesaId.toString() === mesa.id.toString() && 
                    p.estado !== 'pagado'
                );
                consumo = pedidosActivos.reduce((acc, p) => acc + p.total, 0);
            }

            html += createTableCard(mesa, consumo);
        });

        grid.innerHTML = html;
        document.getElementById('stat-disponibles').textContent = `Libres: ${libres}`;
        document.getElementById('stat-ocupadas').textContent = `Ocupadas: ${ocupadas}`;

        // Asignar eventos de clic a cada mesa
        document.querySelectorAll('.table-card').forEach(card => {
            card.addEventListener('click', (e) => {
                const mesaId = e.currentTarget.getAttribute('data-id');
                const estado = e.currentTarget.getAttribute('data-estado');
                handleMesaClick(mesaId, estado);
            });
        });
    };

    const handleMesaClick = (mesaId, estado) => {
        currentSelectedMesaId = mesaId;
        const mesa = MesasService.getById(mesaId);

        if (estado === 'disponible') {
            document.getElementById('open-mesa-num').textContent = mesa.numero;
            modalAbrir.show();
        } else if (estado === 'ocupada') {
            document.getElementById('detail-mesa-num').textContent = mesa.numero;
            renderDetalleConsumo(mesaId);
            modalDetalle.show();
        } else if (estado === 'sucia') {
            // Si está sucia, al hacer clic confirmamos que ya se limpió (pasando a disponible)
            if(confirm(`¿La Mesa ${mesa.numero} ya está limpia y lista para usarse?`)) {
                MesasService.cambiarEstado(mesaId, 'disponible');
                renderGrid();
            }
        }
    };

    const renderDetalleConsumo = (mesaId) => {
        const pedidosActivos = PedidosService.getPedidos().filter(p => 
            p.mesaId.toString() === mesaId.toString() && 
            p.estado !== 'pagado'
        );

        const tbody = document.getElementById('detail-items');
        let html = '';
        let totalGeneral = 0;

        if (pedidosActivos.length === 0) {
            html = `<tr><td colspan="4" class="text-center text-muted">No hay pedidos registrados.</td></tr>`;
        } else {
            pedidosActivos.forEach(pedido => {
                let badgeClass = 'bg-secondary';
                if(pedido.estado === 'preparacion') badgeClass = 'bg-primary';
                if(pedido.estado === 'listo') badgeClass = 'bg-success';

                pedido.items.forEach(item => {
                    const subtotal = item.producto.precio * item.cantidad;
                    html += `
                        <tr>
                            <td><b>${item.cantidad}</b></td>
                            <td>${item.producto.nombre} <br><small class="text-muted">Ord. #${pedido.numeroOrden}</small></td>
                            <td><span class="badge ${badgeClass}">${pedido.estado}</span></td>
                            <td>$${subtotal.toFixed(2)}</td>
                        </tr>
                    `;
                });
                totalGeneral += pedido.total;
            });
        }

        tbody.innerHTML = html;
        document.getElementById('detail-total').textContent = `$${totalGeneral.toFixed(2)}`;
    };

    // Eventos de Botones en Modales
    document.getElementById('btn-confirm-open').addEventListener('click', () => {
        if (currentSelectedMesaId) {
            MesasService.cambiarEstado(currentSelectedMesaId, 'ocupada');
            modalAbrir.hide();
            // Redirigir al menú y opcionalmente guardar la mesa activa
            window.location.href = 'menu.html';
        }
    });

    document.getElementById('btn-liberar-mesa').addEventListener('click', () => {
        if (currentSelectedMesaId) {
            if(confirm("¿Estás seguro de liberar esta mesa? Pasará al estado 'Por Limpiar' y los pedidos activos se darán por concluidos.")) {
                // Cambiar estado
                MesasService.cambiarEstado(currentSelectedMesaId, 'sucia');
                
                // Marcar pedidos como pagados para que no sumen al consumo histórico
                const pedidos = PedidosService.getPedidos();
                pedidos.forEach(p => {
                    if (p.mesaId.toString() === currentSelectedMesaId.toString() && p.estado !== 'pagado') {
                        PedidosService.cambiarEstado(p.id, 'pagado');
                    }
                });

                modalDetalle.hide();
                renderGrid();
            }
        }
    });

    document.getElementById('btn-agregar-productos').addEventListener('click', () => {
        // Redirigir al menú (en un flujo real pasaríamos el ID por URL o localStorage)
        window.location.href = 'menu.html';
    });

    // Inicializar
    renderGrid();
});
