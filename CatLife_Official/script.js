
const canvas = document.getElementById('particles');
const ctx = canvas.getContext('2d');

let DPR = window.devicePixelRatio || 1;
function resize() {
    DPR = window.devicePixelRatio || 1;
    canvas.width = window.innerWidth * DPR;
    canvas.height = window.innerHeight * DPR;
    canvas.style.width = window.innerWidth + 'px';
    canvas.style.height = window.innerHeight + 'px';
    ctx.scale(DPR, DPR);
}
window.addEventListener('resize', resize);
resize();

class Particle {
    constructor(width, height) {
        this.reset(width, height);
    }
    reset(w, h) {
        this.x = Math.random() * w;
        this.y = Math.random() * h;
        this.vx = (Math.random() - 0.5) * 0.6;
        this.vy = (Math.random() - 0.5) * 0.6;
        this.r = Math.random() * 1.8 + 0.8;
        this.alpha = 0.08 + Math.random() * 0.22;
    }
    step(w, h) {
        this.x += this.vx;
        this.y += this.vy;
        if (this.x < -10 || this.x > w + 10 || this.y < -10 || this.y > h + 10) {
            this.reset(w, h);
        }
    }
    draw(ctx) {
        ctx.beginPath();
        ctx.fillStyle = 'rgba(80,200,255,' + this.alpha + ')';
        ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
        ctx.fill();
    }
}

let particles = [];
function initParticles(count=120) {
    particles = [];
    for (let i=0;i<count;i++){
        particles.push(new Particle(window.innerWidth, window.innerHeight));
    }
}
initParticles(120);

function loop() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    // draw soft vignette
    const g = ctx.createLinearGradient(0,0,0,canvas.height/DPR);
    g.addColorStop(0, 'rgba(5,10,25,0.0)');
    g.addColorStop(1, 'rgba(2,4,10,0.35)');
    ctx.fillStyle = g;
    ctx.fillRect(0,0,canvas.width/DPR,canvas.height/DPR);

    particles.forEach(p => {
        p.step(window.innerWidth, window.innerHeight);
        p.draw(ctx);
    });

    requestAnimationFrame(loop);
}
loop();

// copy contract button
const copyBtn = document.getElementById('copyBtn');
copyBtn.addEventListener('click', () => {
    navigator.clipboard.writeText('0x2aF82b4F3F909c3921d65691c0b7Ca0a6892a725');
    copyBtn.innerText = 'Copied ✓';
    setTimeout(()=> copyBtn.innerText = 'Contract: 0x2aF82b4F3F909c3921d65691c0b7Ca0a6892a725', 1800);
});
