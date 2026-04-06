const header = document.querySelector('.navbar-custom');

window.addEventListener('scroll', () => {
    if (!header) return;

    if (window.scrollY > 30) {
        header.style.background = 'rgba(8, 9, 12, 0.97)';
        header.style.boxShadow = '0 8px 22px rgba(0,0,0,0.12)';
    } else {
        header.style.background = 'rgba(8, 9, 12, 0.90)';
        header.style.boxShadow = 'none';
    }
});