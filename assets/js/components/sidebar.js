const renderSidebar = () => {
    const sidebarContainer = document.getElementById('sidebar-container');
    if(sidebarContainer) {
        // Detect current page to set active class
        const currentPath = window.location.pathname;
        const isMenu = currentPath.includes('menu.html');
        const isPedidos = currentPath.includes('pedidos.html');
        const isCocina = currentPath.includes('cocina.html');
        const isMesas = currentPath.includes('mesas.html');
        const isCaja = currentPath.includes('caja.html');
        const isIndex = !isMenu && !isPedidos && !isCocina && !isMesas && !isCaja && (currentPath.includes('index.html') || currentPath.endsWith('/'));

        sidebarContainer.innerHTML = `
            <div class="sidebar-heading d-flex align-items-center justify-content-center gap-2">
                <i class="bi bi-shop fs-3"></i> 
                <span class="app-restaurant-name">RestoHub</span>
            </div>
            <div class="list-group list-group-flush mt-4">
                <a href="index.html" class="list-group-item-sidebar ${isIndex ? 'active' : ''}">
                    <i class="bi bi-grid"></i> Dashboard
                </a>
                <a href="menu.html" class="list-group-item-sidebar ${isMenu ? 'active' : ''}">
                    <i class="bi bi-book"></i> Menú Digital
                </a>
                <a href="mesas.html" class="list-group-item-sidebar ${isMesas ? 'active' : ''}">
                    <i class="bi bi-grid-3x3-gap"></i> Mesas
                </a>
                <a href="pedidos.html" class="list-group-item-sidebar ${isPedidos ? 'active' : ''}">
                    <i class="bi bi-receipt"></i> Pedidos
                </a>
                <a href="cocina.html" class="list-group-item-sidebar ${isCocina ? 'active' : ''}">
                    <i class="bi bi-fire"></i> Cocina
                </a>
                <a href="caja.html" class="list-group-item-sidebar ${isCaja ? 'active' : ''}">
                    <i class="bi bi-cash-coin"></i> Caja
                </a>
                <div class="mt-4 mb-2 px-4 text-uppercase fw-bold text-white-50" style="font-size: 0.75rem; letter-spacing: 1px;">
                    Administración
                </div>
                <a href="productos.html" class="list-group-item-sidebar ${currentPath.includes('productos.html') ? 'active' : ''}">
                    <i class="bi bi-box-seam"></i> Productos
                </a>
                <a href="categorias.html" class="list-group-item-sidebar ${currentPath.includes('categorias.html') ? 'active' : ''}">
                    <i class="bi bi-tags"></i> Categorías
                </a>
                <div class="mt-4 mb-2 px-4 text-uppercase fw-bold text-white-50" style="font-size: 0.75rem; letter-spacing: 1px;">
                    Configuración
                </div>
                <a href="configuracion.html" class="list-group-item-sidebar ${currentPath.includes('configuracion.html') ? 'active' : ''}">
                    <i class="bi bi-gear"></i> Ajustes
                </a>
            </div>
        `;
    }
};
