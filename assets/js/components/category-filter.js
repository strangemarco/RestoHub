const renderCategoryFilters = (categorias, containerId, onSelectCallback) => {
    const container = document.getElementById(containerId);
    if (!container) return;

    let html = `<div class="category-pill active" data-id="all">
                    <i class="bi bi-grid-fill me-2"></i>Todos
                </div>`;

    categorias.forEach(cat => {
        html += `<div class="category-pill" data-id="${cat.id}">
                    <i class="bi ${cat.icono} me-2"></i>${cat.nombre}
                 </div>`;
    });

    container.innerHTML = html;

    // Attach events
    const pills = container.querySelectorAll('.category-pill');
    pills.forEach(pill => {
        pill.addEventListener('click', (e) => {
            // Remove active class from all
            pills.forEach(p => p.classList.remove('active'));
            // Add to clicked
            e.currentTarget.classList.add('active');
            
            // Trigger callback
            if (onSelectCallback) {
                const id = e.currentTarget.getAttribute('data-id');
                onSelectCallback(id === 'all' ? null : parseInt(id));
            }
        });
    });
};
