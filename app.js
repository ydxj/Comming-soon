// Interactive particle and gradient background with mouse trail
(function () {
  const canvas = document.getElementById("bg");
  const ctx = canvas.getContext("2d");

  let w = canvas.width = window.innerWidth;
  let h = canvas.height = window.innerHeight;

  const mouse = { x: w / 2, y: h / 2, vx: 0, vy: 0 };
  const particles = [];
  const particleCount = 80;
  const colors = ["#5227FF", "#FF9FFC", "#B19EEF", "#6cf3c5", "#7aa8ff"];

  class Particle {
    constructor() {
      this.reset();
    }
    reset() {
      this.x = Math.random() * w;
      this.y = Math.random() * h;
      this.vx = (Math.random() - 0.5) * 0.5;
      this.vy = (Math.random() - 0.5) * 0.5;
      this.size = Math.random() * 3 + 1;
      this.color = colors[Math.floor(Math.random() * colors.length)];
      this.alpha = Math.random() * 0.5 + 0.3;
      this.life = Math.random() * 300 + 200;
      this.age = 0;
    }
    update() {
      const dx = mouse.x - this.x;
      const dy = mouse.y - this.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      const force = Math.min(150 / (dist + 1), 2);
      this.vx += (dx / dist) * force * 0.01;
      this.vy += (dy / dist) * force * 0.01;
      this.vx *= 0.98;
      this.vy *= 0.98;
      this.x += this.vx;
      this.y += this.vy;
      this.age++;
      if (this.age > this.life || this.x < 0 || this.x > w || this.y < 0 || this.y > h) {
        this.reset();
      }
    }
    draw() {
      const fadeIn = Math.min(this.age / 30, 1);
      const fadeOut = Math.max(1 - (this.age - this.life + 60) / 60, 0);
      const fade = Math.min(fadeIn, fadeOut);
      ctx.globalAlpha = this.alpha * fade;
      ctx.fillStyle = this.color;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle());
  }

  let time = 0;
  const trail = [];
  const maxTrail = 20;

  function drawBackground() {
    const g1 = ctx.createRadialGradient(w * 0.3, h * 0.3, 0, w * 0.3, h * 0.3, w * 0.8);
    g1.addColorStop(0, "rgba(82, 39, 255, 0.08)");
    g1.addColorStop(1, "rgba(5, 6, 13, 1)");
    ctx.fillStyle = g1;
    ctx.fillRect(0, 0, w, h);

    const g2 = ctx.createRadialGradient(w * 0.7, h * 0.2, 0, w * 0.7, h * 0.2, w * 0.6);
    g2.addColorStop(0, "rgba(255, 159, 252, 0.06)");
    g2.addColorStop(1, "rgba(5, 6, 13, 0)");
    ctx.fillStyle = g2;
    ctx.fillRect(0, 0, w, h);
  }

  function drawOrbs() {
    const x1 = w / 2 + Math.cos(time * 0.5) * 200;
    const y1 = h / 2 + Math.sin(time * 0.3) * 150;
    const g1 = ctx.createRadialGradient(x1, y1, 0, x1, y1, 250);
    g1.addColorStop(0, "rgba(82, 39, 255, 0.15)");
    g1.addColorStop(1, "rgba(82, 39, 255, 0)");
    ctx.fillStyle = g1;
    ctx.fillRect(0, 0, w, h);

    const x2 = w / 2 + Math.cos(time * 0.4 + 2) * 180;
    const y2 = h / 2 + Math.sin(time * 0.5 + 1) * 160;
    const g2 = ctx.createRadialGradient(x2, y2, 0, x2, y2, 220);
    g2.addColorStop(0, "rgba(255, 159, 252, 0.12)");
    g2.addColorStop(1, "rgba(255, 159, 252, 0)");
    ctx.fillStyle = g2;
    ctx.fillRect(0, 0, w, h);
  }

  function drawMouseGlow() {
    const size = 200 + Math.sin(time * 2) * 30;
    const g = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, size);
    g.addColorStop(0, "rgba(177, 158, 239, 0.2)");
    g.addColorStop(0.5, "rgba(108, 243, 197, 0.08)");
    g.addColorStop(1, "rgba(108, 243, 197, 0)");
    ctx.fillStyle = g;
    ctx.globalAlpha = 1;
    ctx.fillRect(0, 0, w, h);
  }

  function drawTrail() {
    if (trail.length > 1) {
      ctx.globalAlpha = 0.4;
      ctx.strokeStyle = "#6cf3c5";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(trail[0].x, trail[0].y);
      for (let i = 1; i < trail.length; i++) {
        ctx.lineTo(trail[i].x, trail[i].y);
      }
      ctx.stroke();
    }
  }

  function connectParticles() {
    ctx.globalAlpha = 0.15;
    ctx.strokeStyle = "#6cf3c5";
    ctx.lineWidth = 0.5;
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120) {
          ctx.globalAlpha = (120 - dist) / 120 * 0.15;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
        }
      }
    }
  }

  function animate() {
    time += 0.01;
    ctx.clearRect(0, 0, w, h);
    drawBackground();
    drawOrbs();
    drawMouseGlow();
    drawTrail();

    particles.forEach((p) => {
      p.update();
      p.draw();
    });

    connectParticles();
    ctx.globalAlpha = 1;
    requestAnimationFrame(animate);
  }

  window.addEventListener("pointermove", (e) => {
    const px = mouse.x;
    const py = mouse.y;
    mouse.x = e.clientX;
    mouse.y = e.clientY;
    mouse.vx = mouse.x - px;
    mouse.vy = mouse.y - py;
    trail.push({ x: mouse.x, y: mouse.y });
    if (trail.length > maxTrail) trail.shift();
  }, { passive: true });

  window.addEventListener("resize", () => {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  });

  animate();
})();
