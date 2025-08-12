const container = document.getElementById('container');
const message = document.getElementById('message');
const particles = [];
const numParticles = 100;

function createParticle() {
    const particle = document.createElement('div');
    particle.classList.add('particle');
    
    // Variación de colores rojos
    const redShades = [
        '#ff0000', '#ff3333', '#ff6666', '#ff9999', '#ffcccc',
        '#cc0000', '#cc3333', '#cc6666', '#cc9999',
        '#990000', '#993333', '#996666'
    ];
    const randomColor = redShades[Math.floor(Math.random() * redShades.length)];
    particle.style.backgroundColor = randomColor;
    
    // Posición inicial aleatoria
    particle.style.left = Math.random() * window.innerWidth + 'px';
    particle.style.top = Math.random() * window.innerHeight + 'px';
    
    // Efecto de trazado (trail)
    particle.style.boxShadow = `0 0 8px ${randomColor}, 0 0 12px ${randomColor}`;
    
    container.appendChild(particle);
    particles.push(particle);
}

function moveToHeart() {
    const heartShape = (t) => {
        return {
            x: 16 * Math.pow(Math.sin(t), 3),
            y: 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)
        };
    };

    // Calcular posiciones finales del corazón
    particles.forEach((particle, index) => {
        const angle = (index / particles.length) * (2 * Math.PI);
        const targetX = window.innerWidth / 2 + heartShape(angle).x * 15;
        const targetY = window.innerHeight / 2 - heartShape(angle).y * 15;
        
        // Obtener posición actual
        const currentX = parseFloat(particle.style.left);
        const currentY = parseFloat(particle.style.top);
        
        // Calcular distancia y dirección
        const deltaX = targetX - currentX;
        const deltaY = targetY - currentY;
        
        // Animación directa hacia el corazón
        particle.style.transition = 'transform 8s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
        particle.style.transform = `translate(${deltaX}px, ${deltaY}px)`;
        
        // Actualizar posición final
        setTimeout(() => {
            particle.style.left = targetX + 'px';
            particle.style.top = targetY + 'px';
            particle.style.transform = 'translate(0px, 0px)';
        }, 8000);
    });

    // Mostrar mensaje al finalizar la primera animación
    setTimeout(() => {
        message.style.opacity = 1;
    }, 8000);
}

for (let i = 0; i < numParticles; i++) {
    createParticle();
}

setTimeout(moveToHeart, 2000); // Mantiene el tiempo de espera antes de iniciar la animación
