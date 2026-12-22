
const canvas = document.getElementById("heartCanvas");

console.log(canvas);

const ctx = canvas.getContext("2d");

let width, height;
let particles = [];
let scatter = false;

const PARTICLE_COUNT = 2500;

// Canvas sizing
function resizeCanvas() {

    const dpr = window.devicePixelRatio || 1;

    width = window.innerWidth;
    height = window.innerHeight;

    canvas.width = width * dpr;
    canvas.height = height * dpr;

    canvas.style.width = width + "px";
    canvas.style.height = height + "px";

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

resizeCanvas();
window.addEventListener("resize", resizeCanvas);

// Heart equation
function heartPoint(t) {

    const x = 16 * Math.pow(Math.sin(t), 3);

    const y = 13 * Math.cos(t)
        - 5 * Math.cos(2 * t)
        - 2 * Math.cos(3 * t)
        - Math.cos(4 * t);

    return { x, y };
}

// Generate particles
function createParticles() {

    particles = [];

    for (let i = 0; i < PARTICLE_COUNT; i++) {

        const t = Math.random() * Math.PI * 2;
        const point = heartPoint(t);

        const fill = Math.sqrt(Math.random());

        const targetX = point.x * fill;
        const targetY = point.y * fill;

        particles.push({

            x: (Math.random() - 0.5) * 100,
            y: (Math.random() - 0.5) * 100,

            targetX: targetX,
            targetY: targetY,

            size: Math.random() * 1.5 + 0.5,

            speed: Math.random() * 0.035 + 0.025,

            alpha: Math.random() * 0.6 + 0.4,

            offset: Math.random() * 100

        });
    }
}

createParticles();

// Animation
function animate() {

    ctx.clearRect(0, 0, width, height);

    const time = performance.now() * 0.001;

    // Heartbeat
    const beat = 1 + Math.sin(time * 3) * 0.035;

    const scale = Math.min(width, height) / 43;

    ctx.save();

    ctx.translate(width / 2, height / 2);
    ctx.scale(scale * beat, -scale * beat);

    particles.forEach(p => {

        let targetX = p.targetX;
        let targetY = p.targetY;

        if (scatter) {

            targetX = p.scatterX;
            targetY = p.scatterY;

        }

        // Particle movement
        p.x += (targetX - p.x) * p.speed;
        p.y += (targetY - p.y) * p.speed;

        const floatingX =
            Math.sin(time * 2 + p.offset) * 0.12;

        const floatingY =
            Math.cos(time * 2 + p.offset) * 0.12;

        ctx.beginPath();

        ctx.arc(
            p.x + floatingX,
            p.y + floatingY,
            p.size,
            0,
            Math.PI * 2
        );

        ctx.fillStyle =
            `rgba(255, 80, 180, ${p.alpha})`;

        ctx.shadowBlur = 6;
        ctx.shadowColor = "#ff1493";

        ctx.fill();

    });

    ctx.restore();

    requestAnimationFrame(animate);
}

// Click to scatter
canvas.addEventListener("click", () => {

    scatter = !scatter;

    if (scatter) {

        particles.forEach(p => {

            p.scatterX = (Math.random() - 0.5) * 65;
            p.scatterY = (Math.random() - 0.5) * 65;

        });

    }

});

animate();
