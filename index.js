// index.js

document.addEventListener('DOMContentLoaded', () => {
    
    // ----------------------------------------------------
    // 1. "PROTECCIÓN" DE LA CARTA (Deshabilitar Clic Derecho)
    // ----------------------------------------------------
    document.addEventListener('contextmenu', (event) => {
        event.preventDefault(); 
        console.warn("¡La Magia de los Reyes Magos protege esta carta! No se puede copiar ni inspeccionar fácilmente.");
    });


    // ----------------------------------------------------
    // 2. CONTROL DE LA ANIMACIÓN DE LA ESTRELLA Y REVELACIÓN DE LA CARTA
    // ----------------------------------------------------
    const estrellaFugaz = document.getElementById('estrella-fugaz');
    
    if (estrellaFugaz) {
        // Escuchar el evento 'animationend' de la estrella fugaz
        estrellaFugaz.addEventListener('animationend', () => {
            // 1. Ocultar la estrella completamente
            estrellaFugaz.style.display = 'none'; 
            
            // 2. Añadir la clase que revelará la carta con el efecto de fade-in y zoom
            document.body.classList.add('estrella-completa'); 
        });
    }


    // ----------------------------------------------------
    // 3. EFECTO MAGICO DE PULSO EN LAS ESTRELLAS DE LA LISTA
    // ----------------------------------------------------
    
    function animarEstrellas() {
        const estrellas = document.querySelectorAll('.lista-deseos li::before, .lista-regalos li::before');
        
        estrellas.forEach(estrella => {
            setInterval(() => {
                estrella.style.textShadow = '0 0 8px gold';
                setTimeout(() => {
                    estrella.style.textShadow = 'none';
                }, 500);
            }, 5000 + Math.random() * 3000); 
        });
    }

    // Ejecutamos la animación de pulso después de 2 segundos (justo cuando la carta aparece)
    setTimeout(animarEstrellas, 2200); 

});