// js/script.js
function toggleMode() {
    document.body.classList.toggle('dark');
    const icon = document.getElementById('mode-icon');
    
    if (document.body.classList.contains('dark')) {
        icon.classList.replace('fa-sun', 'fa-moon');
        localStorage.setItem('theme', 'dark');
    } else {
        icon.classList.replace('fa-moon', 'fa-sun');
        localStorage.setItem('theme', 'light');
    }
}

function loadTheme() {
    const saved = localStorage.getItem('theme');
    const icon = document.getElementById('mode-icon');
    if (saved === 'dark') {
        document.body.classList.add('dark');
        if(icon) icon.classList.replace('fa-sun', 'fa-moon');
    }
}

function setActiveNav() {
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-item').forEach(item => {
        const href = item.getAttribute('href');
        if (href === currentPath) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });
}

window.addEventListener('DOMContentLoaded', () => {
    loadTheme();
    setActiveNav();
    
    // Smooth Scroll
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if(target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
});