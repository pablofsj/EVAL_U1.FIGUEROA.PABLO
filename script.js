
document.addEventListener('DOMContentLoaded', () => {
    const themeToggleBtn = document.getElementById('theme-toggle');
    const themeIcon = document.getElementById('theme-icon');
    const themeText = document.getElementById('theme-text');
    const rootEl = document.documentElement;

    const currentTheme = localStorage.getItem('theme') || 'light';
    
    applyTheme(currentTheme);

    themeToggleBtn.addEventListener('click', () => {
        const isCurrentlyLight = rootEl.getAttribute('data-theme') === 'light';
        const newTheme = isCurrentlyLight ? 'dark' : 'light';
        
        applyTheme(newTheme);
        localStorage.setItem('theme', newTheme);
    });

    /**
     * @param {string} theme - 'dark' o 'light'
     */
    function applyTheme(theme) {
        rootEl.setAttribute('data-theme', theme);
        rootEl.setAttribute('data-bs-theme', theme);
        
        if (theme === 'dark') {
            themeIcon.classList.replace('bi-moon-fill', 'bi-sun-fill');
            themeText.textContent = 'Modo Claro';
            themeToggleBtn.classList.replace('btn-outline-dark', 'btn-outline-light');
        } else {
            themeIcon.classList.replace('bi-sun-fill', 'bi-moon-fill');
            themeText.textContent = 'Modo Oscuro';
            themeToggleBtn.classList.replace('btn-outline-light', 'btn-outline-dark');
        }
    }

    const form = document.getElementById('contactForm');
    if(form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = form.querySelector('button[type="submit"]');
            const originalText = btn.innerHTML;
            
            btn.innerHTML = '<i class="bi bi-check2-circle me-2"></i>Enviado con éxito';
            btn.classList.replace('btn-primary', 'btn-success');
            
            setTimeout(() => {
                form.reset();
                btn.innerHTML = originalText;
                btn.classList.replace('btn-success', 'btn-primary');
            }, 3000);
        });
    }
});
