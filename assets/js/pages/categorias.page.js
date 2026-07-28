document.addEventListener('DOMContentLoaded', () => {
    
    const modal = new bootstrap.Modal(document.getElementById('modalCategoria'));
    const form = document.getElementById('form-categoria');
    
    const renderTable = () => {
        const categorias = CategoriasService.getAll();
        const tbody = document.getElementById('categorias-table-body');
        
        if (categorias.length === 0) {
            tbody.innerHTML = `<tr><td colspan="4" class="text-center py-4 text-muted">No hay categorías registradas.</td></tr>`;
            return;
        }

        let html = '';
        categorias.forEach(c => {
            html += `
                <tr>
                    <td class="px-4 text-muted">#${c.id}</td>
                    <td><i class="bi ${c.icono} fs-4 text-primary"></i></td>
                    <td class="fw-semibold">${c.nombre}</td>
                    <td class="text-end px-4">
                        <button class="btn btn-sm btn-outline-primary me-2 btn-edit" data-id="${c.id}"><i class="bi bi-pencil"></i></button>
                        <button class="btn btn-sm btn-outline-danger btn-delete" data-id="${c.id}"><i class="bi bi-trash"></i></button>
                    </td>
                </tr>
            `;
        });

        tbody.innerHTML = html;

        // Eventos
        tbody.querySelectorAll('.btn-edit').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = e.currentTarget.getAttribute('data-id');
                const cat = CategoriasService.getById(id);
                if (cat) {
                    document.getElementById('cat-id').value = cat.id;
                    document.getElementById('cat-nombre').value = cat.nombre;
                    document.getElementById('cat-icono').value = cat.icono;
                    document.getElementById('modalCategoriaTitle').textContent = 'Editar Categoría';
                    modal.show();
                }
            });
        });

        tbody.querySelectorAll('.btn-delete').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = e.currentTarget.getAttribute('data-id');
                const cat = CategoriasService.getById(id);
                if (confirm(`¿Estás seguro de eliminar la categoría "${cat.nombre}"?`)) {
                    const result = CategoriasService.eliminar(id);
                    if (result.success) {
                        renderTable();
                    } else {
                        alert(result.error);
                    }
                }
            });
        });
    };

    // Nuevo
    document.getElementById('btn-nueva-categoria').addEventListener('click', () => {
        form.reset();
        document.getElementById('cat-id').value = '';
        document.getElementById('modalCategoriaTitle').textContent = 'Nueva Categoría';
    });

    // Guardar
    document.getElementById('btn-guardar-categoria').addEventListener('click', () => {
        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }

        const id = document.getElementById('cat-id').value;
        const data = {
            nombre: document.getElementById('cat-nombre').value,
            icono: document.getElementById('cat-icono').value
        };

        if (id) {
            CategoriasService.actualizar(id, data);
        } else {
            CategoriasService.crear(data);
        }

        modal.hide();
        renderTable();
    });

    renderTable();
});
