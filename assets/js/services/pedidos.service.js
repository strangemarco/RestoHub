const PedidosService = {
    getPedidos: () => {
        const pedidos = localStorage.getItem('restohub_pedidos');
        return pedidos ? JSON.parse(pedidos) : [];
    },

    savePedidos: (pedidos) => {
        localStorage.setItem('restohub_pedidos', JSON.stringify(pedidos));
    },

    crearPedido: (mesaId, items, total) => {
        const pedidos = PedidosService.getPedidos();
        
        // Generar un ID único simple basado en el tiempo
        const nuevoPedido = {
            id: Date.now().toString(36) + Math.random().toString(36).substr(2),
            numeroOrden: (pedidos.length + 1).toString().padStart(4, '0'),
            mesaId: mesaId,
            items: items,
            total: total,
            estado: 'pendiente', // Estados: pendiente, preparacion, listo, entregado
            fechaHora: new Date().toISOString()
        };

        pedidos.push(nuevoPedido);
        PedidosService.savePedidos(pedidos);
        
        return nuevoPedido;
    },

    cambiarEstado: (pedidoId, nuevoEstado) => {
        const pedidos = PedidosService.getPedidos();
        const index = pedidos.findIndex(p => p.id === pedidoId);
        
        if (index !== -1) {
            pedidos[index].estado = nuevoEstado;
            PedidosService.savePedidos(pedidos);
            return true;
        }
        return false;
    }
};
