document.addEventListener('DOMContentLoaded', () => {
    
    const modal = new bootstrap.Modal(document.getElementById('modalProducto'));
    const form = document.getElementById('form-producto');
    
    // Filtros y Paginación
    let currentPage = 1;
    const itemsPerPage = 10;
    let currentSearch = '';
    let currentCategory = '';

    const renderSelectCategorias = () => {
        const categorias = CategoriasService.getAll();
        const selectModal = document.getElementById('prod-categoria');
        const selectFilter = document.getElementById('filter-categoria');
        
        const optionsHtml = categorias.map(c => `<option value="${c.id}">${c.nombre}</option>`).join('');
        
        selectModal.innerHTML = '<option value="">Seleccione una categoría...</option>' + optionsHtml;
        selectFilter.innerHTML = '<option value="">Todas las categorías</option>' + optionsHtml;
    };

    const renderTable = () => {
        // Filtrar productos
        let productos = ProductosService.search(currentSearch, currentCategory);
        
        // Calcular Paginación
        const totalItems = productos.length;
        const totalPages = Math.ceil(totalItems / itemsPerPage) || 1;
        
        if (currentPage > totalPages) currentPage = totalPages;
        if (currentPage < 1) currentPage = 1;

        const startIndex = (currentPage - 1) * itemsPerPage;
        const endIndex = startIndex + itemsPerPage;
        const paginatedItems = productos.slice(startIndex, endIndex);

        const tbody = document.getElementById('productos-table-body');
        
        if (paginatedItems.length === 0) {
            tbody.innerHTML = `<tr><td colspan="6" class="text-center py-4 text-muted">No se encontraron productos.</td></tr>`;
            document.getElementById('pagination-info').textContent = 'Mostrando 0 de 0 productos';
            document.getElementById('pagination-controls').innerHTML = '';
            return;
        }

        // Render Tabla
        let html = '';
        paginatedItems.forEach(p => {
            const cat = CategoriasService.getById(p.categoriaId);
            const catNombre = cat ? cat.nombre : 'Desconocida';

            html += `
                <tr>
                    <td class="px-4 text-muted">#${p.id}</td>
                    <td>
                        <img src="${p.imagen}" alt="${p.nombre}" style="width: 40px; height: 40px; object-fit: cover; border-radius: 8px;">
                    </td>
                    <td class="fw-semibold">
                        ${p.nombre}<br>
                        <small class="text-muted fw-normal">${p.descripcion.substring(0,30)}...</small>
                    </td>
                    <td><span class="badge bg-light text-dark border">${catNombre}</span></td>
                    <td class="fw-bold text-success">$${p.precio.toFixed(2)}</td>
                    <td class="text-end px-4">
                        <button class="btn btn-sm btn-outline-primary me-2 btn-edit" data-id="${p.id}"><i class="bi bi-pencil"></i></button>
                        <button class="btn btn-sm btn-outline-danger btn-delete" data-id="${p.id}"><i class="bi bi-trash"></i></button>
                    </td>
                </tr>
            `;
        });

        tbody.innerHTML = html;

        // Información de paginación
        document.getElementById('pagination-info').textContent = `Mostrando ${startIndex + 1} a ${Math.min(endIndex, totalItems)} de ${totalItems} productos`;

        // Controles de paginación
        let paginationHtml = `
            <li class="page-item ${currentPage === 1 ? 'disabled' : ''}">
                <button class="page-link btn-page" data-page="${currentPage - 1}">Anterior</button>
            </li>
        `;
        
        for (let i = 1; i <= totalPages; i++) {
            paginationHtml += `
                <li class="page-item ${currentPage === i ? 'active' : ''}">
                    <button class="page-link btn-page" data-page="${i}">${i}</button>
                </li>
            `;
        }

        paginationHtml += `
            <li class="page-item ${currentPage === totalPages ? 'disabled' : ''}">
                <button class="page-link btn-page" data-page="${currentPage + 1}">Siguiente</button>
            </li>
        `;
        
        document.getElementById('pagination-controls').innerHTML = paginationHtml;

        // Asignar Eventos a los botones renderizados
        attachTableEvents();
    };

    const attachTableEvents = () => {
        const tbody = document.getElementById('productos-table-body');
        
        tbody.querySelectorAll('.btn-edit').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = e.currentTarget.getAttribute('data-id');
                const p = ProductosService.getById(id);
                if (p) {
                    document.getElementById('prod-id').value = p.id;
                    document.getElementById('prod-nombre').value = p.nombre;
                    document.getElementById('prod-categoria').value = p.categoriaId;
                    document.getElementById('prod-precio').value = p.precio;
                    document.getElementById('prod-imagen').value = p.imagen;
                    document.getElementById('prod-descripcion').value = p.descripcion;
                    document.getElementById('modalProductoTitle').textContent = 'Editar Producto';
                    modal.show();
                }
            });
        });

        tbody.querySelectorAll('.btn-delete').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = e.currentTarget.getAttribute('data-id');
                const p = ProductosService.getById(id);
                if (confirm(`¿Estás seguro de eliminar el producto "${p.nombre}"?`)) {
                    if (ProductosService.eliminar(id)) {
                        renderTable();
                    }
                }
            });
        });

        // Eventos Paginación
        document.querySelectorAll('.btn-page').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const newPage = parseInt(e.currentTarget.getAttribute('data-page'));
                if (!isNaN(newPage)) {
                    currentPage = newPage;
                    renderTable();
                }
            });
        });
    };

    // Eventos Filtros
    document.getElementById('filter-search').addEventListener('input', (e) => {
        currentSearch = e.target.value;
        currentPage = 1;
        renderTable();
    });

    document.getElementById('filter-categoria').addEventListener('change', (e) => {
        currentCategory = e.target.value;
        currentPage = 1;
        renderTable();
    });

    // Nuevo Producto
    document.getElementById('btn-nuevo-producto').addEventListener('click', () => {
        form.reset();
        document.getElementById('prod-id').value = '';
        document.getElementById('modalProductoTitle').textContent = 'Nuevo Producto';
    });

    // Guardar Producto
    document.getElementById('btn-guardar-producto').addEventListener('click', () => {
        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }

        const id = document.getElementById('prod-id').value;
        const data = {
            nombre: document.getElementById('prod-nombre').value,
            categoriaId: document.getElementById('prod-categoria').value,
            precio: document.getElementById('prod-precio').value,
            imagen: document.getElementById('prod-imagen').value,
            descripcion: document.getElementById('prod-descripcion').value
        };

        if (id) {
            ProductosService.actualizar(id, data);
        } else {
            ProductosService.crear(data);
        }

        modal.hide();
        renderTable();
    });

    // Init
    renderSelectCategorias();
    renderTable();
});
