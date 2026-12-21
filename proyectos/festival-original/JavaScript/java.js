// 🎇 Luces blancas flotantes tipo fiesta

window.addEventListener('load', () => {
    crearLuces();
    animacionScroll();
    agregarZoom();
    scrollSuave();
});


// ----------------------------
// Animación al scroll
function animacionScroll() {
    const animados = document.querySelectorAll('.titulo-icono, .titulo-ubicacion, section, h3');
    function mostrarScroll() {
        const scrollTop = window.pageYOffset + window.innerHeight * 0.85;
        animados.forEach(el => {
            if (el.offsetTop < scrollTop) {
                el.classList.add('visible');
            }
        });
    }
    window.addEventListener('scroll', mostrarScroll);
    mostrarScroll();
}

// ----------------------------
// Zoom a imágenes
function agregarZoom() {
    const imgsZoom = document.querySelectorAll('.item-artistas img, .item-festival img, .item-festival2 img');
    imgsZoom.forEach(img => img.classList.add('zoom-hover'));
}

// ----------------------------
// Scroll suave para enlaces internos
function scrollSuave() {
    const enlacesInternos = document.querySelectorAll('a[href^="#"]');
    enlacesInternos.forEach(enlace => {
        enlace.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            target.scrollIntoView({ behavior: 'smooth' });
        });
    });
}
// Animación inicial del h1 al cargar la página
window.addEventListener('DOMContentLoaded', () => {
    const h1 = document.querySelector('h1');
    setTimeout(() => {
        h1.classList.add('visible');
    }, 200); // espera 0.2s para que sea más natural
});
// H1 destellos aleatorios en el borde
window.addEventListener('DOMContentLoaded', () => {
    const h1 = document.querySelector('h1');

    // Aparece con fade y zoom
    h1.style.opacity = '0';
    h1.style.transform = 'scale(0.8)';
    setTimeout(() => {
        h1.style.transition = 'all 1s ease-out';
        h1.style.opacity = '1';
        h1.style.transform = 'scale(1)';
    }, 200);

    // Crear destellos en el borde
    const cantidadFocos = 20; // número de luces
    for (let i = 0; i < cantidadFocos; i++) {
        const foco = document.createElement('div');
        foco.classList.add('foco');

        // Posición aleatoria en el borde del h1
        const posicion = Math.random() * 100;
        const lado = Math.floor(Math.random() * 4); // 0:top,1:right,2:bottom,3:left

        switch (lado) {
            case 0: // top
                foco.style.top = '0px';
                foco.style.left = `${posicion}%`;
                break;
            case 1: // right
                foco.style.top = `${posicion}%`;
                foco.style.right = '0px';
                break;
            case 2: // bottom
                foco.style.bottom = '0px';
                foco.style.left = `${posicion}%`;
                break;
            case 3: // left
                foco.style.top = `${posicion}%`;
                foco.style.left = '0px';
                break;
        }

        // Tiempo de animación aleatorio
        foco.style.animationDelay = `${Math.random() * 2}s`;
        foco.style.animationDuration = `${1 + Math.random() * 1.5}s`;

        h1.appendChild(foco);
    }
});