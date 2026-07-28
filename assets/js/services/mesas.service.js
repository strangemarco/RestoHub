const MesasService = {
    // Inicializar localStorage con mock si está vacío
    init: () => {
        if (!localStorage.getItem('restohub_mesas')) {
            localStorage.setItem('restohub_mesas', JSON.stringify(mesasMock));
        }
    },

    getAll: () => {
        MesasService.init();
        return JSON.parse(localStorage.getItem('restohub_mesas'));
    },
    
    getAvailable: () => {
        return MesasService.getAll().filter(m => m.estado === 'disponible');
    },

    getById: (id) => {
        return MesasService.getAll().find(m => m.id.toString() === id.toString());
    },

    cambiarEstado: (id, nuevoEstado) => {
        const mesas = MesasService.getAll();
        const index = mesas.findIndex(m => m.id.toString() === id.toString());
        if (index > -1) {
            mesas[index].estado = nuevoEstado;
            localStorage.setItem('restohub_mesas', JSON.stringify(mesas));
            return true;
        }
        return false;
    }
};

// Auto-init al cargar
MesasService.init();
