document.addEventListener('DOMContentLoaded', function() {
    // --- Lógica del Modo Oscuro ---
    const themeToggleBtn = document.getElementById('theme-toggle');
    const body = document.body;
    
    // Función para cambiar el tema
    function toggleTheme() {
        if (body.classList.contains('dark-mode')) {
            body.classList.remove('dark-mode');
            themeToggleBtn.textContent = '🌙';
            localStorage.setItem('theme', 'light');
        } else {
            body.classList.add('dark-mode');
            themeToggleBtn.textContent = '☀️';
            localStorage.setItem('theme', 'dark');
        }
    }

    // Cargar la preferencia del usuario guardada en el navegador
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        body.classList.add('dark-mode');
        themeToggleBtn.textContent = '☀️';
    } else if (savedTheme === 'light') {
        body.classList.remove('dark-mode');
        themeToggleBtn.textContent = '🌙';
    } else {
        // Detectar la preferencia del sistema (solo si no hay una guardada)
        if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
            body.classList.add('dark-mode');
            themeToggleBtn.textContent = '☀️';
        }
    }

    // Escuchar el clic en el botón
    themeToggleBtn.addEventListener('click', toggleTheme);


    // --- Lógica del Modal Dinámico (la misma que ya tenías) ---
    const detalleProductoModal = document.getElementById('detalleProductoModal');

    detalleProductoModal.addEventListener('show.bs.modal', function (event) {
        const button = event.relatedTarget;
        const titulo = button.getAttribute('data-producto-titulo');
        const imagen = button.getAttribute('data-producto-imagen');
        const descripcion = button.getAttribute('data-producto-descripcion');

        const modalTitle = detalleProductoModal.querySelector('.modal-title');
        const modalBody = detalleProductoModal.querySelector('.modal-body');

        modalTitle.textContent = titulo;
        modalBody.innerHTML = `
            <img src="${imagen}" class="img-fluid mb-3" alt="${titulo}">
            ${descripcion}
        `;
    });
});