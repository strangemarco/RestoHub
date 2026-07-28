const CategoriasService = {
    init: () => {
        if (!localStorage.getItem('restohub_categorias')) {
            localStorage.setItem('restohub_categorias', JSON.stringify(categoriasMock));
        }
    },

    getAll: () => {
        CategoriasService.init();
        return JSON.parse(localStorage.getItem('restohub_categorias'));
    },

    saveAll: (categorias) => {
        localStorage.setItem('restohub_categorias', JSON.stringify(categorias));
    },

    getById: (id) => {
        return CategoriasService.getAll().find(c => c.id.toString() === id.toString());
    },

    crear: (categoria) => {
        const categorias = CategoriasService.getAll();
        const maxId = categorias.reduce((max, c) => Math.max(max, parseInt(c.id) || 0), 0);
        const nueva = {
            id: maxId + 1,
            nombre: categoria.nombre,
            icono: categoria.icono || 'bi-bookmark'
        };
        categorias.push(nueva);
        CategoriasService.saveAll(categorias);
        return nueva;
    },

    actualizar: (id, data) => {
        const categorias = CategoriasService.getAll();
        const index = categorias.findIndex(c => c.id.toString() === id.toString());
        if (index > -1) {
            categorias[index] = { ...categorias[index], ...data, id: categorias[index].id };
            CategoriasService.saveAll(categorias);
            return true;
        }
        return false;
    },

    eliminar: (id) => {
        // Validar si tiene productos asignados
        if (typeof ProductosService !== 'undefined') {
            const productos = ProductosService.getAll();
            const asociados = productos.filter(p => p.categoriaId.toString() === id.toString());
            if (asociados.length > 0) {
                return { success: false, error: 'No se puede eliminar la categoría porque tiene productos asignados.' };
            }
        }

        const categorias = CategoriasService.getAll();
        const filtradas = categorias.filter(c => c.id.toString() !== id.toString());
        if (filtradas.length < categorias.length) {
            CategoriasService.saveAll(filtradas);
            return { success: true };
        }
        return { success: false, error: 'Categoría no encontrada.' };
    }
};

CategoriasService.init();
