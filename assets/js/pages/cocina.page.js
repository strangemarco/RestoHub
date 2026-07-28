document.addEventListener('DOMContentLoaded', () => {
    
    // Función para renderizar el tablero
    const refreshKitchenBoard = () => {
        const pedidos = PedidosService.getPedidos();
        
        // En cocina mostramos Pendientes y En Preparación juntos en una columna ("Por Preparar")
        const porPreparar = pedidos.filter(p => p.estado === 'pendiente' || p.estado === 'preparacion');
        // Y Listos en la otra
        const listos = pedidos.filter(p => p.estado === 'listo');
        
        document.getElementById('count-preparar').textContent = porPreparar.length;
        document.getElementById('count-listo').textContent = listos.length;
        
        renderKitchenColumn('col-preparar', porPreparar);
        renderKitchenColumn('col-listo', listos);
    };

    const renderKitchenColumn = (columnId, pedidosArray) => {
        const col = document.getElementById(columnId);
        if (!col) return;
        
        if (pedidosArray.length === 0) {
            col.innerHTML = `
                <div class="text-center text-white-50 p-5 mt-5">
                    <i class="bi bi-emoji-smile fs-1 d-block mb-3"></i>
                    <h5>Todo limpio por aquí</h5>
                </div>
            `;
            return;
        }

        col.innerHTML = pedidosArray.map(p => createKitchenCard(p)).join('');

        // Attach events
        col.querySelectorAll('.btn-kitchen-action').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const pedidoId = e.currentTarget.getAttribute('data-id');
                const nextStatus = e.currentTarget.getAttribute('data-action');
                
                if (PedidosService.cambiarEstado(pedidoId, nextStatus)) {
                    refreshKitchenBoard();
                    updateTimers(); // Actualizar colores de los nuevos
                }
            });
        });
    };

    // --- Lógica del Temporizador ---
    const updateTimers = () => {
        const cards = document.querySelectorAll('.kitchen-card');
        const now = new Date();

        // Actualizar reloj global
        const clockEl = document.getElementById('current-time');
        if (clockEl) {
            clockEl.textContent = now.toLocaleTimeString();
        }

        cards.forEach(card => {
            const timeAttr = card.getAttribute('data-time');
            if (!timeAttr) return;

            const orderTime = new Date(timeAttr);
            const diffMs = now - orderTime;
            
            const diffMins = Math.floor(diffMs / 60000);
            const diffSecs = Math.floor((diffMs % 60000) / 1000);
            
            const timerDisplay = card.querySelector('.timer-display');
            if (timerDisplay) {
                // Formato MM:SS
                timerDisplay.textContent = `${diffMins.toString().padStart(2, '0')}:${diffSecs.toString().padStart(2, '0')}`;
            }

            // Actualizar Clases de color basado en reglas (10 min amarillo, 20 min rojo)
            card.classList.remove('timer-ok', 'timer-warning', 'timer-danger');
            
            if (diffMins >= 20) {
                card.classList.add('timer-danger');
            } else if (diffMins >= 10) {
                card.classList.add('timer-warning');
            } else {
                card.classList.add('timer-ok');
            }
        });
    };

    // Inicializar
    refreshKitchenBoard();
    updateTimers();

    // Iniciar bucle de temporizador cada segundo
    setInterval(() => {
        updateTimers();
    }, 1000);

    // Opcional: Refrescar nuevos pedidos cada 10 seg
    setInterval(() => {
        refreshKitchenBoard();
        updateTimers();
    }, 10000);
});
