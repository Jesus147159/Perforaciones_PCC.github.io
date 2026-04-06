const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
        e.preventDefault();
        alert('Más adelante este formulario se puede conectar a WhatsApp, correo o backend.');
    });
}