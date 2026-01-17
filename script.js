const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

function resize() {
    canvas.width = innerWidth;
    canvas.height = innerHeight;
}
resize();
window.addEventListener("resize", resize);

let time = 0;
let formation = 0;
const particles = [];
const sparkles = [];

// HEART FORMULA ❤️
function heart(t) {
    return {
        x: 16 * Math.pow(Math.sin(t), 3),
        y: 13 * Math.cos(t)
            - 5 * Math.cos(2 * t)
            - 2 * Math.cos(3 * t)
            - Math.cos(4 * t)
    };
}

// PARTICLE CLASS
class Particle {
    constructor(t, layer) {
        this.t = t;
        this.layer = layer;
        this.radius = Math.random() * 2 + 1;
        this.angle = Math.random() * Math.PI * 2;
        this.speed = Math.random() * 0.01 + 0.004;
        this.offset = Math.random() * 6;
        this.color = `hsl(${320 + layer * 15}, 90%, 70%)`;
        this.x = 0;
        this.y = 0;
    }

    update(scale, cx, cy) {
        this.angle += this.speed;
        const h = heart(this.t);
        const wave = Math.sin(time * 0.05 + this.layer) * this.offset;

        this.x = cx + (h.x * scale + Math.cos(this.angle) * wave);
        this.y = cy - (h.y * scale + Math.sin(this.angle) * wave);

        if (Math.random() < 0.008 && formation >= 1) {
            sparkles.push(new Sparkle(this.x, this.y));
        }
    }

    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.shadowColor = this.color;
        ctx.shadowBlur = 12;
        ctx.fill();
    }
}

// SPARKLE CLASS ✨
class Sparkle {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.vx = (Math.random() - 0.5) * 1.5;
        this.vy = (Math.random() - 0.5) * 1.5;
        this.life = 40;
        this.size = Math.random() * 2 + 1;
    }

    update() {
        this.x += this.vx;
        this.y += this.vy;
        this.life--;
    }

    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = "#fff0f6";
        ctx.shadowColor = "#ff8fc7";
        ctx.shadowBlur = 10;
        ctx.fill();
    }
}

// GENERATE MULTI-LAYER HEART 💗
for (let layer = 0; layer < 3; layer++) {
    for (let t = 0; t < Math.PI * 2; t += 0.03) {
        particles.push(new Particle(t, layer));
    }
}

// ANIMATION LOOP
function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // FORMATION EFFECT (small → big)
    if (formation < 1) formation += 0.01;

    // HEARTBEAT EFFECT
    const beat = formation >= 1
        ? 1 + Math.sin(time * 0.05) * 0.05
        : 1;

    // RESPONSIVE SCALE
    const baseScale = Math.min(canvas.width, canvas.height) / 40;
    const scale = baseScale * formation * beat;

    const cx = canvas.width / 2;
    const cy = canvas.height / 2;

    particles.forEach(p => {
        p.update(scale, cx, cy);
        p.draw();
    });

    sparkles.forEach((s, i) => {
        s.update();
        s.draw();
        if (s.life <= 0) sparkles.splice(i, 1);
    });

    time++;
    requestAnimationFrame(animate);
}

animate();
