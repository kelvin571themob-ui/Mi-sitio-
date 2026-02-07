const btn = document.getElementById('verTatuajes');
if (btn) {
    btn.addEventListener('click', () => {
        window.location.href = 'tatuajes.html';
    });
}
const form = document.getElementById('contactoForm');
if (form) {
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('¡Mensaje enviado! (simulado)');
        form.reset();
    });
}