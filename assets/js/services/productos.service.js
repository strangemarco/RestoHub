const ProductosService = {
    init: () => {
        if (!localStorage.getItem('restohub_productos')) {
            localStorage.setItem('restohub_productos', JSON.stringify(productosMock));
        }
    },

    getAll: () => {
        ProductosService.init();
        return JSON.parse(localStorage.getItem('restohub_productos'));
    },

    saveAll: (productos) => {
        localStorage.setItem('restohub_productos', JSON.stringify(productos));
    },
    
    getById: (id) => {
        return ProductosService.getAll().find(p => p.id.toString() === id.toString());
    },
    
    getByCategory: (categoriaId) => {
        if (!categoriaId) return ProductosService.getAll();
        return ProductosService.getAll().filter(p => p.categoriaId.toString() === categoriaId.toString());
    },
    
    search: (query, categoriaId = null) => {
        let results = ProductosService.getAll();
        if (categoriaId) {
            results = results.filter(p => p.categoriaId.toString() === categoriaId.toString());
        }
        if (query) {
            const lowerQuery = query.toLowerCase();
            results = results.filter(p => 
                p.nombre.toLowerCase().includes(lowerQuery) || 
                p.descripcion.toLowerCase().includes(lowerQuery)
            );
        }
        return results;
    },

    crear: (producto) => {
        const productos = ProductosService.getAll();
        const maxId = productos.reduce((max, p) => Math.max(max, parseInt(p.id) || 0), 0);
        const nuevo = {
            id: maxId + 1,
            categoriaId: parseInt(producto.categoriaId),
            nombre: producto.nombre,
            precio: parseFloat(producto.precio),
            descripcion: producto.descripcion || '',
            imagen: producto.imagen || 'https://via.placeholder.com/300x200?text=Sin+Imagen'
        };
        productos.push(nuevo);
        ProductosService.saveAll(productos);
        return nuevo;
    },

    actualizar: (id, data) => {
        const productos = ProductosService.getAll();
        const index = productos.findIndex(p => p.id.toString() === id.toString());
        if (index > -1) {
            productos[index] = {
                ...productos[index],
                categoriaId: parseInt(data.categoriaId || productos[index].categoriaId),
                nombre: data.nombre || productos[index].nombre,
                precio: data.precio !== undefined ? parseFloat(data.precio) : productos[index].precio,
                descripcion: data.descripcion !== undefined ? data.descripcion : productos[index].descripcion,
                imagen: data.imagen || productos[index].imagen
            };
            ProductosService.saveAll(productos);
            return true;
        }
        return false;
    },

    eliminar: (id) => {
        const productos = ProductosService.getAll();
        const filtrados = productos.filter(p => p.id.toString() !== id.toString());
        if (filtrados.length < productos.length) {
            ProductosService.saveAll(filtrados);
            return true;
        }
        return false;
    }
};

ProductosService.init();
