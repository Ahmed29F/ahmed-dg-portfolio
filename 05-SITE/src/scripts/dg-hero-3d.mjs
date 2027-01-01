// AHMED DG V8.1 — Faithful Extraction of refs/DG-scene.js.txt (Palette A Metallic Silver/Teal)
// Uses local three ^0.187.0 import, deterministic seed 827, OrthographicCamera,
// dual ExtrudeGeometry DG sculpture, 7 octahedron shards, 2 silk shader ribbons, 350 particles.
// Approved V8.1 deviation: auto-motion settles gently after 4.5s (no pause/play UI clutter)
// and responds briefly to pointer/touch interaction. Test mode (?v8test=1) locks seed/clock.

import * as T from 'three';

export function parseDg3dConfig(rootEl) {
  let raw = {};
  try { raw = JSON.parse(rootEl?.getAttribute?.('data-dg-3d-config') || '{}') || {}; } catch (_) { raw = {}; }
  const enabled = raw.enabled !== false;
  const speedNum = Number(raw.speed);
  const speed = Number.isFinite(speedNum) ? Math.max(0, Math.min(3, speedNum)) : 1.0;
  const lightNum = Number(raw.lightIntensity);
  const lightIntensity = Number.isFinite(lightNum) ? Math.max(0.2, Math.min(2.5, lightNum)) : 1.0;
  const scrollDeg = Number.isFinite(Number(raw.scrollTurnDeg)) ? Number(raw.scrollTurnDeg) : 26;
  return { enabled, speed, lightIntensity, scrollTurnDeg: scrollDeg };
}

export function mountDgHero3D(rootEl) {
  if (!rootEl) return () => {};
  const canvas = rootEl.querySelector('[data-dg-3d-canvas]');
  const fallback = rootEl.querySelector('[data-dg-3d-fallback]');
  const spaceEl = document.getElementById('dg-space') || rootEl;
  if (!canvas || !fallback) return () => {};

  const config = parseDg3dConfig(rootEl);
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const saveData = Boolean(navigator.connection && navigator.connection.saveData);
  const params = new URLSearchParams(window.location.search);
  const testMode = params.has('v8test');
  const force3d = params.has('force3d');

  // Keep matching Palette A silver/petroleum poster permanently underneath canvas.
  fallback.hidden = false;
  canvas.style.opacity = '0';

  if (!config.enabled || (!(testMode || force3d) && (reduced.matches || saveData))) {
    canvas.hidden = true;
    document.documentElement.dataset.motion = !config.enabled ? 'disabled' : 'reduced';
    window.__dgV8Debug = () => ({ enabled: config.enabled, skipped: true, reason: !config.enabled ? 'config_disabled' : 'reduced_or_savedata', config, renderedFrames: 0 });
    return () => {};
  }

  let renderer;
  try {
    // W3C standard performance-caveat guard (no UA sniffing): gracefully retain the matching
    // Palette A silver/petroleum poster on software-only GPUs that would freeze the main thread.
    renderer = new T.WebGLRenderer({
      canvas,
      alpha: false,
      antialias: true,
      powerPreference: 'low-power',
      failIfMajorPerformanceCaveat: !(testMode || force3d),
    });
    renderer.setClearColor(0x152728, 1);
  } catch (_) {
    canvas.hidden = true;
    document.documentElement.dataset.motion = 'fallback';
    window.__dgV8Debug = () => ({ enabled: config.enabled, skipped: true, fallbackReason: 'major_performance_caveat', config, renderedFrames: 0 });
    return () => {};
  }

  const scene = new T.Scene();
  const camera = new T.OrthographicCamera(-1, 1, 1, -1, 0.1, 5000);
  camera.position.z = 1600;

  const time = { value: testMode ? 0.85 : 0 };
  const mouse = { value: new T.Vector2() };
  const aspect = { value: 1 };
  const lightU = { value: config.lightIntensity };
  const uniforms = { time, mouse, aspect, uLightIntensity: lightU };

  const body = new T.Group();
  scene.add(body);

  // Palette A cool metallic silver + petroleum-green rim shader (same math/bands as DG-scene.js.txt)
  const material = new T.ShaderMaterial({
    uniforms,
    vertexShader: `
      varying vec3 N; varying vec3 P;
      void main() { N = normalMatrix * normal; P = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
    `,
    fragmentShader: `
      varying vec3 N; varying vec3 P; uniform float time; uniform float uLightIntensity;
      float band(float x, float s) { return exp(-abs(x) * s); }
      void main() {
        vec3 n = normalize(N); float t = time;
        vec3 v = normalize(vec3(0.1, -0.05, 1.0)); vec3 R = reflect(-v, n);
        float rim = pow(1.0 - abs(n.z), 1.15);
        float a = R.x * 0.82 + R.y * 0.74 + P.x * 0.31 - P.y * 0.26 + 0.08 * sin(t * 1.23);
        float u = R.y + 0.35 * P.y + 0.12 * P.x + 0.13 * sin(t + P.x);
        vec3 accent = vec3(0.55, 0.78, 0.76);
        vec3 warm = vec3(0.76, 0.67, 0.54);
        vec3 iv = vec3(0.96, 0.97, 0.98);
        vec3 c = vec3(0.08, 0.10, 0.12) + iv * (0.20 + 0.15 * cos(7.0 * a + 2.0 * u));
        c += iv * (0.60 * band(a + 0.48, 3.0) + 0.50 * band(u - 0.35, 8.0));
        c += accent * (0.52 * band(a - 0.66, 6.0) + 0.30 * band(u + 0.6, 4.0));
        c += warm * (0.22 * band(a - 0.18 + 0.25 * sin(t * 0.65), 7.5));
        c *= 0.52 + 0.48 * smoothstep(0.005, 0.23, abs(0.28 * sin(a * 4.0) + u - 0.15));
        float h = R.y + 0.45 * sin(3.0 * R.x + 0.53 * t);
        vec3 side = vec3(0.07, 0.11, 0.13) + accent * 0.46 * band(h + 0.26, 3.0) + warm * 0.18 * band(h - 0.12, 5.0) + iv * 0.92 * band(h - 0.5, 6.0) + iv * 0.72 * band(R.x + 0.17, 12.0);
        c = mix(c, side, smoothstep(0.009, 0.42, 1.0 - abs(n.z)));
        c += iv * (band(abs(n.z) - 0.83, 19.0) + 0.66 * band(abs(n.z) - 0.31, 14.0)) + 0.42 * accent * rim + 0.16 * warm * rim;
        c += iv * band(a + 0.49, 65.0) * 0.24;
        c *= uLightIntensity;
        gl_FragColor = vec4(clamp(c, 0.0, 1.0), 1.0);
      }
    `,
  });

  // Exact D & G Bezier/Arc ExtrudeGeometry from DG-scene.js.txt
  const dShape = new T.Shape();
  dShape.moveTo(-2.12, -1); dShape.lineTo(-2.12, 1); dShape.lineTo(-1.17, 1);
  dShape.bezierCurveTo(0.24, 1, 0.24, -1, -1.17, -1); dShape.closePath();
  const hole = new T.Path();
  hole.moveTo(-1.66, -0.57); hole.lineTo(-1.2, -0.57);
  hole.bezierCurveTo(-0.42, -0.57, -0.42, 0.57, -1.2, 0.57);
  hole.lineTo(-1.66, 0.57); hole.closePath();
  dShape.holes.push(hole);

  const gShape = new T.Shape();
  const gx = 1.06;
  gShape.absarc(gx, 0, 1.035, 0.69, Math.PI * 2 - 0.01, false);
  gShape.lineTo(gx + 0.02, -0.01); gShape.lineTo(gx + 0.02, -0.36); gShape.lineTo(gx + 0.5, -0.36);
  gShape.absarc(gx, 0, 0.62, 2 * Math.PI - 0.62, 0.69, true); gShape.closePath();

  const geoms = [];
  const isSmallGeo = Math.max(1, rootEl.clientWidth) < 700;
  for (const s of [dShape, gShape]) {
    const g = new T.ExtrudeGeometry(s, {
      depth: 0.34,
      bevelSize: 0.039,
      bevelThickness: 0.052,
      bevelSegments: isSmallGeo ? 3 : 4,
      curveSegments: isSmallGeo ? 28 : 36,
    });
    g.translate(0, 0, -0.17);
    geoms.push(g);
    body.add(new T.Mesh(g, material));
  }

  // Deterministic PRNG seed 827
  let seed = 827;
  const rand = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };

  const octGeo = new T.OctahedronGeometry(1, 0);
  geoms.push(octGeo);
  const pieces = [];
  for (const [u, v, size] of [[0.17,0.42,23],[0.29,0.202,10],[0.765,0.248,18],[0.88,0.37,11],[0.107,0.65,10],[0.818,0.79,20],[0.23,0.88,12]]) {
    const a = new T.Mesh(octGeo, material);
    a.scale.set(size * 0.46, size, size * 0.32);
    a.rotation.set(rand() * 3, rand() * 2, rand() * 5);
    scene.add(a);
    pieces.push({ a, u, v, size, k: rand() * 6.28 });
  }

  // Two sweeping silk ribbons matching DG-scene.js.txt (adaptive tessellation for smoother mobile/low-power)
  const isSmallInit = Math.max(1, rootEl.clientWidth) < 700;
  const silkGeo = new T.PlaneGeometry(2, 2, isSmallInit ? 36 : 48, isSmallInit ? 22 : 30);
  geoms.push(silkGeo);
  const silkMats = [];
  for (let i = 0; i < 2; i++) {
    const silk = new T.ShaderMaterial({
      uniforms: { ...uniforms, sideID: { value: i } },
      side: T.DoubleSide,
      transparent: true,
      vertexShader: `
        uniform float time, aspect, sideID; uniform vec2 mouse; varying vec2 V; varying vec3 P;
        void main() {
          float u = uv.x, v = uv.y, t = time * 0.42 + sideID * 3.1;
          float twist = 3.9 * u + 1.5 + 1.1 * sin(5.0 * u + t * 0.63) + sideID * 0.48;
          float q = (v - 0.5) * 2.0;
          float a = twist + q * 0.92;
          float x = 0.28 + 1.28 * pow(abs(u - 0.53) * 1.95, 1.48) + 0.165 * sin(7.0 * u + t * 0.5) + 0.065 * sin(t);
          float y = 2.75 * u - 1.38;
          float z = 0.35 * cos(5.0 * u + t);
          x += q * 0.39 * cos(a) + 0.19 * sin(t * 0.68 + u * 5.0);
          z += q * 0.46 * sin(a);
          y += 0.27 * q * sin(twist * 0.9) + 0.1 * sin(t + u * 5.0);
          x += 0.018 * sin(14.0 * v + 5.0 * u + t) * sin(a);
          float mobile = 1.0 - smoothstep(0.62, 1.4, aspect);
          float side = sideID < 0.5 ? -1.0 : 1.0;
          y *= side;
          float py = y - (0.37 + 0.04 * sin(t));
          float spread = 0.08 * sin(t + 3.0 * y);
          float px = 0.93 + 0.195 * sin(3.5 * y + side * 0.83 + 0.62 * sin(t)) + 0.235 * q * cos(a) + 0.08 * q + spread;
          float mx = 0.825 + 0.29 * pow(abs(py), 1.5) + 0.26 * q * cos(a) + 0.08 * q + 0.142 * sin(7.0 * y + side + t);
          mx -= 0.135 * exp(-(py - 0.14) * (py - 0.14) * 9.0);
          x = mix(px, mx, mobile);
          float limit = mix(0.555, 0.865, mobile) - 0.235 * smoothstep(0.02, 0.57, y) - 0.08 * smoothstep(0.27, 0.7, -y) + 0.017 * cos(t + 10.0 * u);
          x = (limit + x + sqrt((x - limit) * (x - limit) + 0.007)) * 0.5 * side;
          P = vec3(x * aspect, y, z);
          P.xy += 0.06 * mouse * (0.6 + z);
          V = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(P.xy * 500.0, P.z * 185.0 - 320.0, 1.0);
        }
      `,
      fragmentShader: `
        varying vec2 V; varying vec3 P; uniform float time, sideID, uLightIntensity;
        float band(float a, float b) { return exp(-abs(a) * b); }
        void main() {
          vec3 N = normalize(cross(dFdx(P), dFdy(P)));
          vec3 R = reflect(vec3(0.0, 0.0, -1.0), N);
          float u = V.x, v = V.y, t = time * 0.4;
          float h = 0.87 * R.x + 0.4 * R.y + 0.11 * sin(12.0 * u + t);
          float e = pow(1.0 - abs(N.z), 2.0);
          float w = abs(fract(v * 123.0) - 0.5) / max(0.001, fwidth(v * 123.0));
          float lines = 1.0 - smoothstep(0.0, 1.0, w);
          float g = 0.35 * band(h - 0.09, 4.0) + 0.62 * band(h - 0.12, 12.0) + 0.24 * band(h + 0.7, 8.0) + 0.24 * band(R.y - 0.12, 5.0);
          float edge = exp(-min(v, 1.0 - v) * 128.0);
          vec3 teal = vec3(0.45, 0.74, 0.72), pearl = vec3(0.90, 0.96, 0.97);
          vec3 c = vec3(0.05, 0.07, 0.09) + teal * (0.06 + 0.08 * sin(v * 12.0 + u * 7.0) + 0.30 * e + g * 0.75);
          c += pearl * (pow(g, 3.0) * 0.50 + 0.40 * edge + 0.28 * e);
          c *= 0.78 + 0.22 * lines;
          c *= 0.54 + 0.46 * smoothstep(-0.6, 0.36, P.z);
          c += 0.05 * teal * lines;
          c *= uLightIntensity;
          gl_FragColor = vec4(clamp(c, 0.0, 1.0), 0.92);
        }
      `,
    });
    silkMats.push(silk);
    const mesh = new T.Mesh(silkGeo, silk);
    mesh.frustumCulled = false;
    scene.add(mesh);
  }

  // Adaptive particles (seed 827): 160 on mobile for smoother frames, 350 on desktop
  const ptGeo = new T.BufferGeometry();
  geoms.push(ptGeo);
  const arr = [];
  const ptCount = isSmallInit ? 160 : 350;
  for (let i = 0; i < ptCount; i++) arr.push(rand() * 2 - 1, rand() * 2 - 1, rand());
  ptGeo.setAttribute('position', new T.Float32BufferAttribute(arr, 3));
  const dustMat = new T.ShaderMaterial({
    uniforms,
    transparent: true,
    depthWrite: false,
    blending: T.AdditiveBlending,
    vertexShader: `
      uniform float time; uniform vec2 mouse; varying float k;
      void main() {
        vec2 p = position.xy; float z = position.z;
        p.x += 0.028 * sin(time * 0.45 + z * 38.0) + mouse.x * z * 0.042;
        p.y = mod(p.y + 1.0 + time * (0.009 + z * 0.026) + mouse.y * z * 0.06, 2.0) - 1.0;
        vec2 q = p - mouse; p += q * exp(-dot(q, q) * 22.0) * 0.45;
        gl_Position = vec4(p, 0.19, 1.0); gl_PointSize = 1.2 + pow(z, 5.0) * 3.4;
        k = (0.34 + 0.24 * sin(z * 312.0 + time * 1.9) + 0.24 * z) * (0.15 + 0.85 * smoothstep(0.12, 0.62, abs(p.x) + max(0.0, p.y) * 0.6));
      }
    `,
    fragmentShader: `
      varying float k;
      void main() {
        float a = 1.0 - smoothstep(0.02, 0.5, length(gl_PointCoord - 0.5));
        gl_FragColor = vec4(0.84, 0.93, 0.94, a * k * 0.78);
      }
    `,
  });
  const dust = new T.Points(ptGeo, dustMat);
  dust.frustumCulled = false;
  scene.add(dust);

  let yCenter = 180, quality = 1, w = 1, h = 1, small = false, tx = 0, ty = 0;
  let disposed = false, rafId = 0, last = 0, slow = 0, autoElapsed = 0, activeUntil = 4500, inView = true, renderedFrames = 0, revealed = false;

  function resize() {
    if (disposed) return;
    w = Math.max(1, rootEl.clientWidth);
    h = Math.max(1, rootEl.clientHeight);
    small = w < 700;
    aspect.value = w / h;
    camera.left = -500 * w / h;
    camera.right = 500 * w / h;
    camera.top = 500;
    camera.bottom = -500;
    camera.updateProjectionMatrix();
    const dpr = testMode ? 1 : quality * Math.min(window.devicePixelRatio || 1, small ? 1.5 : 1.35, Math.sqrt(2400000 / (w * h)));
    renderer.setPixelRatio(Math.max(1, dpr));
    renderer.setSize(w, h, false);
    const zone = spaceEl.getBoundingClientRect();
    const base = rootEl.getBoundingClientRect();
    yCenter = 500 - (zone.top - base.top + zone.height * 0.42) * 1000 / h;
    body.scale.setScalar(Math.min(zone.height * 315 / h, (w / h) * 122));
    draw();
  }

  function revealCanvasOnce() {
    if (revealed || disposed) return;
    revealed = true;
    canvas.hidden = false;
    // Atomic handoff with opaque canvas (#152728): prevents dual-DG ghosting between 2s and 3.7s!
    // Poster stays mounted underneath (hidden behind opaque canvas) so context-loss restores immediately.
    canvas.style.opacity = '1';
    fallback.style.opacity = '0';
  }

  function draw() {
    const t = time.value;
    const m = mouse.value;
    m.x += (tx - m.x) * 0.07;
    m.y += (ty - m.y) * 0.07;
    body.rotation.set(-0.10 + Math.sin(t * 0.84) * 0.065 - m.y * 0.13, -0.25 + Math.sin(t * 0.8) * 0.25 + m.x * 0.26, 0.073 + Math.sin(t * 0.57) * 0.033);
    body.position.set(9 * m.x, yCenter + Math.sin(t * 1.26) * 7 + 7 * m.y, 0);
    for (const { a, u, v, k, size } of pieces) {
      a.visible = !small || v < 0.4 || v > 0.80;
      a.position.set(((u - 0.5) * 1000 + Math.cos(t * 0.42 + k) * 14) * w / h + size * m.x, (0.5 - v) * 1000 + Math.sin(t * 0.75 + k) * 21 + size * m.y, -28 + size);
      a.rotation.y = t * (0.32 + 0.08 * k) + k;
      a.rotation.x = k + 0.25 * Math.sin(t + k);
      a.rotation.z = k + 0.34 * Math.sin(t * 0.57 + k);
      a.scale.setScalar(size * (small ? 0.62 : 1));
      a.scale.x *= 0.29;
      a.scale.z *= 0.21;
    }
    renderer.render(scene, camera);
    renderedFrames++;
    if (renderedFrames === 1) revealCanvasOnce();
  }

  let lastIdleDraw = 0;
  function frame(now) {
    rafId = 0;
    if (disposed || document.hidden || !inView) return;
    const isOpening = now < activeUntil;
    const needSettle = Math.abs(tx - mouse.value.x) > 0.004 || Math.abs(ty - mouse.value.y) > 0.004;
    const idleAllowed = !testMode && config.speed > 0;
    // After 4.5s opening sequence, pace continuous calm breathing idle drift to ~30fps
    // so the sculpture stays visibly alive forever without burning CPU or battery.
    if (!isOpening && !needSettle && idleAllowed && (now - lastIdleDraw) < 34) {
      rafId = requestAnimationFrame(frame);
      return;
    }
    const dt = Math.min(85, Math.max(0, now - last));
    last = now;
    lastIdleDraw = now;
    if (!testMode && quality > 0.5) {
      slow = dt > 37 ? slow + 1 : Math.max(0, slow - 1);
      if (slow > 7) { quality *= 0.74; slow = 0; resize(); }
    }
    if (idleAllowed) {
      autoElapsed += dt;
      const mult = isOpening ? 1.0 : 0.38;
      time.value += (dt / 1000) * config.speed * mult;
    }
    draw();
    if (idleAllowed || needSettle) rafId = requestAnimationFrame(frame);
  }

  function wake(extendMs = 1200) {
    if (disposed || document.hidden || !inView) return;
    const now = performance.now();
    if (autoElapsed < 4500) activeUntil = Math.max(activeUntil, now + 1000);
    else activeUntil = Math.max(activeUntil, now + extendMs);
    if (!rafId) { last = now; rafId = requestAnimationFrame(frame); }
  }

  function onPointer(e) {
    tx = (2 * e.clientX) / Math.max(1, window.innerWidth) - 1;
    ty = 1 - (2 * e.clientY) / Math.max(1, window.innerHeight);
    if (testMode) {
      for (let i = 0; i < 6; i++) draw();
    } else {
      wake(900);
    }
  }
  function onPointerUp(e) { if (e.pointerType === 'touch') { tx = 0; ty = 0; wake(700); } }

  // Public test hook for MATCH.md & R23 config verification
  window.__dgV8Debug = () => ({
    enabled: config.enabled,
    skipped: false,
    config,
    lightIntensity: lightU.value,
    speed: config.speed,
    time: time.value,
    mouse: { x: mouse.value.x, y: mouse.value.y },
    rotation: { x: body.rotation.x, y: body.rotation.y, z: body.rotation.z },
    position: { x: body.position.x, y: body.position.y },
    small,
    quality,
    renderedFrames,
    autoSettled: autoElapsed >= 4500,
  });

  const ro = new ResizeObserver(resize);
  ro.observe(rootEl); ro.observe(spaceEl);
  const io = new IntersectionObserver((ents) => {
    inView = Boolean(ents[0]?.isIntersecting);
    if (inView) wake(600);
  }, { threshold: 0.05 });
  io.observe(rootEl);

  const onVis = () => { if (!document.hidden) wake(600); };
  window.addEventListener('pointermove', onPointer, { passive: true });
  window.addEventListener('pointerdown', onPointer, { passive: true });
  window.addEventListener('pointerup', onPointerUp, { passive: true });
  document.addEventListener('visibilitychange', onVis);

  // Poster stays mounted underneath; crossfade instantly back to poster on context loss!
  const onLost = (ev) => { ev.preventDefault(); canvas.style.opacity = '0'; fallback.style.opacity = '1'; };
  const onRestored = () => { resize(); canvas.style.opacity = '1'; fallback.style.opacity = '0'; wake(800); };
  canvas.addEventListener('webglcontextlost', onLost);
  canvas.addEventListener('webglcontextrestored', onRestored);

  resize();
  document.documentElement.dataset.motion = config.speed === 0 ? 'static' : 'on';
  activeUntil = performance.now() + 4500;
  if (!testMode && config.speed > 0) { last = performance.now(); rafId = requestAnimationFrame(frame); }

  return () => {
    disposed = true;
    if (rafId) cancelAnimationFrame(rafId);
    ro.disconnect(); io.disconnect();
    window.removeEventListener('pointermove', onPointer);
    window.removeEventListener('pointerdown', onPointer);
    window.removeEventListener('pointerup', onPointerUp);
    document.removeEventListener('visibilitychange', onVis);
    canvas.removeEventListener('webglcontextlost', onLost);
    canvas.removeEventListener('webglcontextrestored', onRestored);
    geoms.forEach((g) => g.dispose());
    material.dispose(); dustMat.dispose(); silkMats.forEach((m) => m.dispose());
    renderer.dispose();
  };
}
