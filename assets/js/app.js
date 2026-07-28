document.addEventListener('DOMContentLoaded', () => {
    // Inicializar Componentes de Layout
    if (typeof renderSidebar === 'function') renderSidebar();
    if (typeof renderNavbar === 'function') renderNavbar();

    // Toggle Menu Logic (Mobile & Desktop Sidebar toggle)
    const menuToggle = document.getElementById('menu-toggle');
    const wrapper = document.getElementById('wrapper');
    
    if(menuToggle && wrapper) {
        menuToggle.addEventListener('click', (e) => {
            e.preventDefault();
            wrapper.classList.toggle('toggled');
        });
    }
});
