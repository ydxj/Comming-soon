// Minimal Three.js fluid-ish background inspired by LiquidEther, no React needed.
// Uses a single full-screen plane with a custom shader; pointer moves warp the flow field.

(function () {
  // If WebGL fails, fall back to a 2D animated gradient.
  const canvas = document.getElementById("bg");
  const glSupported = (() => {
    try {
      const gl = canvas.getContext("webgl") || canvas.getContext("experimental-webgl");
      return !!gl;
    } catch (e) {
      return false;
    }
  })();

  if (!glSupported) {
    runFallback2D(canvas);
    return;
  }

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setClearColor(0x000000, 0);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

  const uniforms = {
    u_time: { value: 0 },
    u_resolution: { value: new THREE.Vector2(1, 1) },
    u_mouse: { value: new THREE.Vector2(0, 0) },
  };

  const frag = `
  precision highp float;
  uniform float u_time;
  uniform vec2 u_resolution;
  uniform vec2 u_mouse;
  vec3 palette(float t) {
    vec3 a = vec3(0.32, 0.15, 1.00);
    vec3 b = vec3(1.00, 0.62, 0.99);
    vec3 c = vec3(0.70, 0.62, 0.94);
    return mix(a, b, smoothstep(0.0, 0.5, t)) * 0.8 + mix(b, c, smoothstep(0.4, 1.0, t)) * 0.6;
  }
  float hash(vec2 p) { return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5453); }
  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(a, b, u.x) + (c - a) * u.y * (1.0 - u.x) + (d - b) * u.x * u.y;
  }
  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.55;
    for (int i = 0; i < 6; i++) {
      v += a * noise(p);
      p *= 2.12;
      a *= 0.55;
    }
    return v;
  }
  void main() {
    vec2 uv = (gl_FragCoord.xy / u_resolution.xy);
    vec2 p = uv * 2.0 - 1.0;
    p.x *= u_resolution.x / u_resolution.y;
    vec2 m = u_mouse;
    float dist = length(p - m);
    float swirl = fbm(p * 1.6 + u_time * 0.08) + fbm(p * 3.4 - u_time * 0.05);
    float ripple = exp(-dist * 2.5) * 0.8;
    float t = clamp(swirl + ripple, 0.0, 1.0);
    vec3 col = palette(t);
    float vig = smoothstep(1.1, 0.4, length(p));
    col *= vig;
    gl_FragColor = vec4(col, 1.0);
  }
  `;

  const vert = `
  precision highp float;
  attribute vec3 position;
  void main() { gl_Position = vec4(position, 1.0); }
  `;

  const material = new THREE.RawShaderMaterial({
    vertexShader: vert,
    fragmentShader: frag,
    uniforms,
  });

  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material);
  scene.add(quad);

  const mouse = new THREE.Vector2(0.0, 0.0);
  let lastMove = performance.now();
  const auto = {
    enabled: true,
    speed: 0.18,
    intensity: 0.45,
    resumeDelay: 1800,
    target: new THREE.Vector2(0.0, 0.0),
  };

  function pickTarget() {
    auto.target.set((Math.random() * 2 - 1) * 0.7, (Math.random() * 2 - 1) * 0.7);
  }
  pickTarget();

  function onPointerMove(e) {
    const rect = renderer.domElement.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
    mouse.set(x, y);
    lastMove = performance.now();
  }

  window.addEventListener("pointermove", onPointerMove, { passive: true });
  window.addEventListener("touchmove", (e) => {
    if (!e.touches.length) return;
    onPointerMove(e.touches[0]);
  }, { passive: true });

  function resize() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    renderer.setSize(w, h, false);
    uniforms.u_resolution.value.set(w, h);
  }
  window.addEventListener("resize", resize);
  resize();

  function animate() {
    const now = performance.now();
    const dt = 0.016;
    if (auto.enabled && now - lastMove > auto.resumeDelay) {
      const dir = auto.target.clone().sub(mouse);
      const len = dir.length();
      if (len < 0.02) {
        pickTarget();
      } else {
        dir.normalize();
        mouse.addScaledVector(dir, auto.speed * dt * auto.intensity);
      }
    }
    uniforms.u_mouse.value.copy(mouse);
    uniforms.u_time.value = now * 0.001;
    renderer.render(scene, camera);
    requestAnimationFrame(animate);
  }

  animate();
})();

function runFallback2D(canvas) {
  const ctx = canvas.getContext("2d");
  let w = canvas.width = window.innerWidth;
  let h = canvas.height = window.innerHeight;
  const mouse = { x: 0, y: 0 };
  let t = 0;

  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  }
  window.addEventListener("resize", resize);

  window.addEventListener("pointermove", (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  }, { passive: true });

  function loop() {
    t += 0.01;
    const g = ctx.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, `hsl(${(t * 40) % 360}, 80%, 60%)`);
    g.addColorStop(1, `hsl(${(t * 40 + 120) % 360}, 70%, 50%)`);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    ctx.globalCompositeOperation = "screen";
    for (let i = 0; i < 3; i++) {
      const r = 180 + 80 * Math.sin(t + i * 2);
      const x = mouse.x + Math.cos(t + i) * 120;
      const y = mouse.y + Math.sin(t * 1.2 + i) * 120;
      const grd = ctx.createRadialGradient(x, y, 0, x, y, r);
      grd.addColorStop(0, `hsla(${(t * 60 + i * 80) % 360}, 90%, 65%, 0.55)`);
      grd.addColorStop(1, `hsla(${(t * 60 + i * 80 + 60) % 360}, 90%, 45%, 0)`);
      ctx.fillStyle = grd;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalCompositeOperation = "source-over";
    requestAnimationFrame(loop);
  }
  loop();
}
