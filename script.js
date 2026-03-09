// ==========================================
// LÓGICA DEL CARRUSEL DE TESTIMONIOS
// ==========================================
const track = document.getElementById('testimonial-track');
const btnPrev = document.getElementById('btn-prev');
const btnNext = document.getElementById('btn-next');

// Desplazamiento dinámico basado en el ancho de una tarjeta
btnNext.addEventListener('click', () => {
    const cardWidth = track.querySelector('.testimonial-card').offsetWidth;
    track.scrollBy({ left: cardWidth + 20, behavior: 'smooth' });
});

btnPrev.addEventListener('click', () => {
    const cardWidth = track.querySelector('.testimonial-card').offsetWidth;
    track.scrollBy({ left: -(cardWidth + 20), behavior: 'smooth' });
});

// ==========================================
// VALIDACIÓN DE FORMULARIO Y APERTURA DE CORREO
// ==========================================
// Bootstap Validación Nativa
(() => {
    'use strict'
    const forms = document.querySelectorAll('.needs-validation')
  
    Array.from(forms).forEach(form => {
        form.addEventListener('submit', event => {
            event.preventDefault(); // Evitamos recarga de página por defecto
            
            if (!form.checkValidity()) {
                event.stopPropagation();
                form.classList.add('was-validated');
            } else {
                // Si el formulario es válido, procesamos los datos
                procesarFormulario();
            }
        }, false)
    })
})()

function procesarFormulario() {
    // Capturar datos del DOM
    const nombre = document.getElementById('nombre').value;
    const email = document.getElementById('email').value;
    const mensaje = document.getElementById('mensaje').value;

    // Destinatario fijo de la clínica
    const correoClinica = "contacto@vetcare.com.do";
    const asunto = `Nueva consulta web de: ${nombre}`;
    const cuerpo = `Nombre: ${nombre}%0AEmail: ${email}%0A%0AMensaje:%0A${mensaje}`;

    // Mostrar Modal de Confirmación
    const modal = new bootstrap.Modal(document.getElementById('successModal'));
    modal.show();

    // Redirigir al cliente de correo (Mailto) después de 1 segundo
    setTimeout(() => {
        window.location.href = `mailto:${correoClinica}?subject=${asunto}&body=${cuerpo}`;
        // Limpiar formulario tras el envío
        document.getElementById('contactForm').reset();
        document.getElementById('contactForm').classList.remove('was-validated');
    }, 1000);
}