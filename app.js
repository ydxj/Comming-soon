(function () {
  const canvas = document.getElementById("bg");
  const context = canvas && canvas.getContext("2d");
  const year = document.getElementById("year");

  if (year) {
    year.textContent = String(new Date().getFullYear());
  }

  if (!canvas || !context) {
    return;
  }

  const motionReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const points = [];
  let width = 0;
  let height = 0;
  let frame = 0;

  function resize() {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width * ratio;
    canvas.height = height * ratio;
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    points.length = 0;

    const count = Math.min(42, Math.max(18, Math.round(width / 30)));
    for (let index = 0; index < count; index += 1) {
      points.push({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 1.2 + 0.5,
        speed: Math.random() * 0.16 + 0.035,
        phase: Math.random() * Math.PI * 2
      });
    }

    draw();
  }

  function draw() {
    context.clearRect(0, 0, width, height);

    points.forEach((point, index) => {
      if (!motionReduced) {
        point.y -= point.speed;
        if (point.y < -4) point.y = height + 4;
        point.x += Math.sin(frame * 0.004 + point.phase) * 0.12;
      }

      context.beginPath();
      context.arc(point.x, point.y, point.radius, 0, Math.PI * 2);
      context.fillStyle = "rgba(196, 181, 253, 0.5)";
      context.fill();

      for (let nextIndex = index + 1; nextIndex < points.length; nextIndex += 1) {
        const next = points[nextIndex];
        const dx = point.x - next.x;
        const dy = point.y - next.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        if (distance < 120) {
          context.beginPath();
          context.moveTo(point.x, point.y);
          context.lineTo(next.x, next.y);
          context.strokeStyle = `rgba(167, 139, 250, ${(1 - distance / 120) * 0.11})`;
          context.lineWidth = 0.7;
          context.stroke();
        }
      }
    });

    frame += 1;
    if (!motionReduced) {
      window.requestAnimationFrame(draw);
    }
  }

  window.addEventListener("resize", resize, { passive: true });
  resize();
})();
