const CarritoService = {
    getCart: () => {
        const cart = localStorage.getItem('restohub_cart');
        return cart ? JSON.parse(cart) : [];
    },

    saveCart: (cart) => {
        localStorage.setItem('restohub_cart', JSON.stringify(cart));
    },

    addItem: (producto, cantidad = 1) => {
        const cart = CarritoService.getCart();
        const existingItem = cart.find(item => item.producto.id === producto.id);

        if (existingItem) {
            existingItem.cantidad += cantidad;
        } else {
            cart.push({ producto, cantidad });
        }
        
        CarritoService.saveCart(cart);
        return cart;
    },

    updateQuantity: (productoId, delta) => {
        let cart = CarritoService.getCart();
        const itemIndex = cart.findIndex(item => item.producto.id === productoId);
        
        if (itemIndex > -1) {
            cart[itemIndex].cantidad += delta;
            if (cart[itemIndex].cantidad <= 0) {
                cart.splice(itemIndex, 1);
            }
        }
        
        CarritoService.saveCart(cart);
        return cart;
    },

    clearCart: () => {
        localStorage.removeItem('restohub_cart');
    },
    
    setTable: (tableId) => {
        localStorage.setItem('restohub_current_table', tableId);
    },
    
    getTable: () => {
        return localStorage.getItem('restohub_current_table');
    }
};
