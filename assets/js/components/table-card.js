const createTableCard = (mesa, currentTotal = 0) => {
    let statusText = '';
    let statusClass = `state-${mesa.estado}`; // state-disponible, state-ocupada, etc.
    let contentHtml = '';

    switch(mesa.estado) {
        case 'disponible':
            statusText = 'Libre';
            contentHtml = `<p class="text-muted mb-0"><i class="bi bi-people me-1"></i>Cap. ${mesa.capacidad}</p>`;
            break;
        case 'ocupada':
            statusText = 'Ocupada';
            contentHtml = `<h5 class="text-primary fw-bold mb-0">$${currentTotal.toFixed(2)}</h5>
                           <small class="text-muted">Consumo</small>`;
            break;
        case 'sucia':
            statusText = 'Por Limpiar';
            contentHtml = `<p class="text-warning mb-0"><i class="bi bi-exclamation-triangle me-1"></i>Limpiar</p>`;
            break;
        case 'reservada':
            statusText = 'Reservada';
            contentHtml = `<p class="text-info mb-0"><i class="bi bi-calendar-check me-1"></i>Pronto</p>`;
            break;
        default:
            statusText = mesa.estado;
    }

    return `
        <div class="col-sm-6 col-md-4 col-xl-3">
            <div class="table-card ${statusClass}" data-id="${mesa.id}" data-estado="${mesa.estado}">
                <div class="table-header">
                    <span>Mesa ${mesa.numero}</span>
                    <span class="fs-6 fw-normal">${statusText}</span>
                </div>
                <div class="table-body">
                    <i class="bi bi-layout-text-window table-icon"></i>
                    ${contentHtml}
                </div>
            </div>
        </div>
    `;
};
