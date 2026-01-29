window.onscroll = function() {
    updateProgressBar();
};

function updateProgressBar() {
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    document.getElementById("myBar").style.width = scrolled + "%";
}

// Optimización: Pausar videos que no están en pantalla (Ingeniería de Sistemas)
const observerOptions = { threshold: 0.5 };
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        const video = entry.target.querySelector('video');
        if (video) {
            entry.isIntersecting ? video.play() : video.pause();
        }
    });
}, observerOptions);

// Suavizado de navegación por puntos
document.querySelectorAll('.dot').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        targetSection.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    });
});

// Listener para detectar el fin del scroll y asegurar el "snap" (ajuste perfecto)
let isScrolling;
window.addEventListener('scroll', function (event) {
    window.clearTimeout(isScrolling);
    isScrolling = setTimeout(function () {
        // Aquí podrías añadir una lógica de "limpieza" si fuera necesaria
        console.log('Scroll finalizado en posición segura.');
    }, 66);
}, false);

document.querySelectorAll('section').forEach(section => {
    observer.observe(section);
});