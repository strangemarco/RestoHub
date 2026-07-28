document.addEventListener('DOMContentLoaded', () => {
    
    // Set Current Date
    const dateEl = document.getElementById('current-date');
    if (dateEl) {
        const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
        dateEl.textContent = new Date().toLocaleDateString('es-ES', options);
    }

    const refreshDashboard = () => {
        // 1. Calcular Ventas Totales
        let ventasTotales = 0;
        let pedidosActivosCocina = 0;

        if (typeof PedidosService !== 'undefined') {
            const pedidos = PedidosService.getPedidos();
            // Sumamos todos los pedidos (podríamos filtrar por entregados o todos los del día)
            ventasTotales = pedidos.reduce((acc, p) => acc + p.total, 0);
            
            // Pedidos en cocina (Pendientes y en Preparación)
            pedidosActivosCocina = pedidos.filter(p => p.estado === 'pendiente' || p.estado === 'preparacion').length;
        }

        // 2. Calcular Mesas Activas
        let mesasOcupadas = 0;
        let totalMesas = 0;
        
        if (typeof MesasService !== 'undefined') {
            const mesas = MesasService.getAll();
            totalMesas = mesas.length;
            mesasOcupadas = mesas.filter(m => m.estado === 'ocupada').length;
        }

        // 3. Renderizar en el DOM
        const formatMoney = (amount) => {
            return '$' + amount.toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,');
        };

        const ventasEl = document.getElementById('dash-ventas');
        if (ventasEl) ventasEl.textContent = formatMoney(ventasTotales);

        const mesasEl = document.getElementById('dash-mesas');
        if (mesasEl) mesasEl.textContent = `${mesasOcupadas} / ${totalMesas}`;

        const pedidosEl = document.getElementById('dash-pedidos');
        if (pedidosEl) pedidosEl.textContent = pedidosActivosCocina;
    };

    // Inicializar y auto-refrescar cada 5 segundos para mantenerlo en vivo
    refreshDashboard();
    setInterval(refreshDashboard, 5000);
});
