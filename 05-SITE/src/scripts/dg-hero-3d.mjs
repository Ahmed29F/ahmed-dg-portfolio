// AHMED DG V7 — Fullscreen Sculpted Petroleum Crystal & Brushed Metal DG Scene
// Shared single WebGL context, deferred post-paint init, discreet nav/settings motion control,
// scroll-linked 20-35deg rotation & subtle scale, offscreen pause, .dispose() & context recovery.

const STORAGE_KEY = 'ahmed_dg_motion_paused';

export function mountDgHero3D(rootEl) {
  if (!rootEl) return () => {};
  const canvas = rootEl.querySelector('[data-dg-3d-canvas]');
  const fallback = rootEl.querySelector('[data-dg-3d-fallback]');
  const toggleBtns = Array.from(document.querySelectorAll('[data-dg-motion-toggle]'));
  if (!canvas || !fallback) return () => {};

  let config = { enabled: true, lightIntensity: 1.24, speed: 1.0, scrollTurnDeg: 26 };
  try {
    const raw = rootEl.getAttribute('data-dg-3d-config');
    if (raw) config = { ...config, ...JSON.parse(raw) };
  } catch (_) {}

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const saveData = Boolean(navigator.connection && navigator.connection.saveData);
  const weakDevice = typeof navigator.hardwareConcurrency === 'number' && navigator.hardwareConcurrency <= 2;

  let userPaused = false;
  try { userPaused = window.localStorage.getItem(STORAGE_KEY) === '1'; } catch (_) {}

  let disposed = false;
  let paused = !config.enabled || reduced.matches || saveData || weakDevice || userPaused;
  let inView = true;
  let rafId = 0;
  let cleanupThree = null;
  let io = null;

  function syncToggleUI() {
    const isAr = document.documentElement.lang === 'ar';
    document.documentElement.dataset.motion = paused ? 'off' : 'on';
    toggleBtns.forEach((btn) => {
      btn.setAttribute('aria-pressed', paused ? 'true' : 'false');
      btn.setAttribute('aria-label', isAr ? (paused ? 'تشغيل الحركة' : 'إيقاف الحركة') : (paused ? 'Enable motion' : 'Pause motion'));
      const txt = btn.querySelector('[data-motion-label]');
      if (txt) txt.textContent = isAr ? (paused ? 'الحركة: متوقفة' : 'الحركة: مفعّلة') : (paused ? 'Motion: off' : 'Motion: on');
    });
  }

  async function initScene() {
    if (disposed || cleanupThree || paused) return;
    let THREE;
    try {
      THREE = await import('three');
    } catch (_) {
      canvas.hidden = true;
      fallback.hidden = false;
      return;
    }
    if (disposed || paused) return;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
    } catch (_) {
      canvas.hidden = true;
      fallback.hidden = false;
      return;
    }

    const maxDpr = window.innerWidth < 768 ? 1.5 : 2.0;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxDpr));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = Math.max(0.85, Math.min(1.65, Number(config.lightIntensity) || 1.24));

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 60);

    function applyCameraFit() {
      const r = rootEl.getBoundingClientRect();
      if (!r.width || !r.height) return;
      renderer.setSize(r.width, r.height, false);
      camera.aspect = r.width / Math.max(r.height, 1);
      const z = camera.aspect < 0.72 ? 17.8 : camera.aspect < 1.0 ? 14.2 : camera.aspect < 1.35 ? 11.4 : 10.2;
      camera.position.set(0, 0.08, z);
      camera.updateProjectionMatrix();
    }
    applyCameraFit();

    // Offline studio HDR rig via PMREMGenerator (zero remote HDR fetches)
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envScene = new THREE.Scene();
    envScene.background = new THREE.Color('#091116');
    const addPanel = (col, int, pos, scale) => {
      const m = new THREE.Mesh(
        new THREE.PlaneGeometry(scale[0], scale[1]),
        new THREE.MeshBasicMaterial({ color: new THREE.Color(col).multiplyScalar(int), side: THREE.DoubleSide })
      );
      m.position.set(...pos);
      m.lookAt(0, 0, 0);
      envScene.add(m);
    };
    addPanel('#F3F4F1', 3.8, [6, 5, 5], [10, 3.6]);
    addPanel('#73BBB5', 4.6, [-7, 1.5, 4], [5.5, 9]);
    addPanel('#286A70', 3.2, [0, -6, 3], [14, 5]);
    const envRT = pmrem.fromScene(envScene, 0.03);
    scene.environment = envRT.texture;
    pmrem.dispose();

    function makeD() {
      const s = new THREE.Shape();
      s.moveTo(-1.05, -1.28); s.lineTo(-0.08, -1.28);
      s.bezierCurveTo(1.16, -1.28, 1.38, -0.52, 1.38, 0);
      s.bezierCurveTo(1.38, 0.56, 1.16, 1.28, -0.08, 1.28);
      s.lineTo(-1.05, 1.28); s.closePath();
      const h = new THREE.Path();
      h.moveTo(-0.56, -0.8); h.lineTo(-0.08, -0.8);
      h.bezierCurveTo(0.68, -0.8, 0.85, -0.36, 0.85, 0);
      h.bezierCurveTo(0.85, 0.36, 0.68, 0.8, -0.08, 0.8);
      h.lineTo(-0.56, 0.8); h.closePath();
      s.holes.push(h);
      return s;
    }

    function makeG() {
      const s = new THREE.Shape();
      s.moveTo(1.15, 0.8); s.bezierCurveTo(0.82, 1.25, 0.22, 1.34, -0.28, 1.3);
      s.bezierCurveTo(-1.18, 1.22, -1.38, 0.46, -1.38, 0);
      s.bezierCurveTo(-1.38, -0.56, -1.08, -1.3, -0.1, -1.3);
      s.bezierCurveTo(0.76, -1.3, 1.28, -0.84, 1.3, -0.08);
      s.lineTo(1.3, 0.24); s.lineTo(0.06, 0.24); s.lineTo(0.06, -0.22); s.lineTo(0.78, -0.22);
      s.bezierCurveTo(0.7, -0.64, 0.36, -0.84, -0.08, -0.84);
      s.bezierCurveTo(-0.64, -0.84, -0.86, -0.46, -0.86, 0);
      s.bezierCurveTo(-0.86, 0.44, -0.64, 0.84, -0.08, 0.84);
      s.bezierCurveTo(0.32, 0.84, 0.62, 0.68, 0.78, 0.44);
      s.closePath();
      return s;
    }

    const crystalMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#133B42'),
      emissive: new THREE.Color('#0A272D'),
      emissiveIntensity: 0.46,
      metalness: 0.18,
      roughness: 0.12,
      transmission: 0.42,
      thickness: 1.35,
      ior: 1.52,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
      envMapIntensity: 2.35,
    });
    const metalMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#B2C5CA'),
      metalness: 0.96,
      roughness: 0.24,
      envMapIntensity: 2.0,
    });

    const coreOpts = { depth: 0.56, bevelEnabled: true, bevelThickness: 0.12, bevelSize: 0.085, bevelSegments: 5, curveSegments: 28 };
    const rimOpts = { depth: 0.12, bevelEnabled: true, bevelThickness: 0.04, bevelSize: 0.11, bevelSegments: 3, curveSegments: 28 };

    const group = new THREE.Group();
    const dShape = makeD();
    const gShape = makeG();
    const dCoreGeo = new THREE.ExtrudeGeometry(dShape, coreOpts);
    const gCoreGeo = new THREE.ExtrudeGeometry(gShape, coreOpts);
    const dRimGeo = new THREE.ExtrudeGeometry(dShape, rimOpts);
    const gRimGeo = new THREE.ExtrudeGeometry(gShape, rimOpts);

    const dCore = new THREE.Mesh(dCoreGeo, crystalMat);
    const gCore = new THREE.Mesh(gCoreGeo, crystalMat);
    const dRim = new THREE.Mesh(dRimGeo, metalMat);
    const gRim = new THREE.Mesh(gRimGeo, metalMat);
    dCore.position.set(-1.62, 0, -0.28); dRim.position.set(-1.62, 0, -0.34);
    gCore.position.set(1.56, 0, -0.18); gRim.position.set(1.56, 0, -0.24);
    group.add(dCore, dRim, gCore, gRim);
    scene.add(group);

    // Subtle atmospheric wave plane far beneath the sculpture
    const waveGeo = new THREE.PlaneGeometry(36, 18, 36, 20);
    const waveMat = new THREE.MeshBasicMaterial({ color: '#286A70', wireframe: true, transparent: true, opacity: 0.14 });
    const wave = new THREE.Mesh(waveGeo, waveMat);
    wave.rotation.x = -Math.PI / 2.25;
    wave.position.set(0, -3.2, -3.6);
    scene.add(wave);
    const baseVerts = Float32Array.from(waveGeo.attributes.position.array);

    const key = new THREE.DirectionalLight('#F3F4F1', 2.9);
    key.position.set(5, 4, 6);
    const rim = new THREE.DirectionalLight('#73BBB5', 3.9);
    rim.position.set(-6, 2, 1);
    scene.add(key, rim);

    const maxRad = ((Math.max(20, Math.min(35, Number(config.scrollTurnDeg) || 26))) * Math.PI) / 180;
    const speed = Math.max(0.4, Math.min(1.8, Number(config.speed) || 1.0));
    const t0 = performance.now();

    function renderFrame(now) {
      if (disposed || paused || !inView || document.hidden) { rafId = 0; return; }
      const s = ((now - t0) / 1000) * speed;
      const sr = Math.min(1, Math.max(0, window.scrollY / Math.max(window.innerHeight, 600)));
      group.rotation.y = -0.22 + sr * maxRad + Math.sin(s * 0.72) * 0.22;
      group.rotation.x = 0.06 + sr * 0.1 + Math.cos(s * 0.56) * 0.07;
      group.scale.setScalar(1.0 + sr * 0.08);
      rim.position.x = -6 + Math.sin(s * 0.85) * 4.5;

      const pos = waveGeo.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        const x = baseVerts[i * 3];
        const y = baseVerts[i * 3 + 1];
        pos.setZ(i, Math.sin(x * 0.35 + s * 0.9) * 0.26 + Math.cos(y * 0.42 + s * 0.65) * 0.18);
      }
      pos.needsUpdate = true;

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(renderFrame);
    }

    function wake() {
      if (!rafId && !disposed && !paused && inView && !document.hidden) {
        rafId = requestAnimationFrame(renderFrame);
      }
    }

    function onLost(e) {
      e.preventDefault();
      canvas.hidden = true;
      fallback.hidden = false;
      if (rafId) { cancelAnimationFrame(rafId); rafId = 0; }
    }
    function onRestored() {
      canvas.hidden = false;
      fallback.hidden = true;
      wake();
    }

    canvas.hidden = false;
    fallback.hidden = true;
    renderer.render(scene, camera);
    rootEl.setAttribute('data-dg-3d-ready', 'true');
    wake();

    window.addEventListener('resize', applyCameraFit, { passive: true });
    window.addEventListener('scroll', wake, { passive: true });
    document.addEventListener('visibilitychange', wake);
    canvas.addEventListener('webglcontextlost', onLost);
    canvas.addEventListener('webglcontextrestored', onRestored);

    io = new IntersectionObserver((entries) => {
      inView = entries.some((x) => x.isIntersecting);
      if (inView) wake();
      else if (rafId) { cancelAnimationFrame(rafId); rafId = 0; }
    }, { threshold: 0.04 });
    io.observe(rootEl);

    cleanupThree = () => {
      if (rafId) cancelAnimationFrame(rafId);
      io?.disconnect();
      window.removeEventListener('resize', applyCameraFit);
      window.removeEventListener('scroll', wake);
      document.removeEventListener('visibilitychange', wake);
      canvas.removeEventListener('webglcontextlost', onLost);
      canvas.removeEventListener('webglcontextrestored', onRestored);
      dCoreGeo.dispose(); gCoreGeo.dispose(); dRimGeo.dispose(); gRimGeo.dispose(); waveGeo.dispose();
      crystalMat.dispose(); metalMat.dispose(); waveMat.dispose(); envRT.dispose();
      renderer.dispose();
    };
  }

  function handleToggle() {
    paused = !paused;
    try { window.localStorage.setItem(STORAGE_KEY, paused ? '1' : '0'); } catch (_) {}
    syncToggleUI();
    if (paused) {
      if (rafId) { cancelAnimationFrame(rafId); rafId = 0; }
      canvas.hidden = true;
      fallback.hidden = false;
    } else if (cleanupThree) {
      canvas.hidden = false;
      fallback.hidden = true;
      initScene();
    } else {
      initScene();
    }
  }

  function onReduced() {
    if (reduced.matches) {
      paused = true;
      if (rafId) { cancelAnimationFrame(rafId); rafId = 0; }
      canvas.hidden = true;
      fallback.hidden = false;
      syncToggleUI();
    }
  }

  syncToggleUI();
  toggleBtns.forEach((b) => b.addEventListener('click', handleToggle));
  reduced.addEventListener('change', onReduced);

  if (!paused) {
    const schedule = () => {
      if ('requestIdleCallback' in window) window.requestIdleCallback(() => { if (!disposed && !paused) initScene(); }, { timeout: 1200 });
      else window.setTimeout(() => { if (!disposed && !paused) initScene(); }, 500);
    };
    if (document.readyState === 'complete') schedule();
    else window.addEventListener('load', schedule, { once: true });
  } else {
    canvas.hidden = true;
    fallback.hidden = false;
  }

  return () => {
    disposed = true;
    cleanupThree?.();
    toggleBtns.forEach((b) => b.removeEventListener('click', handleToggle));
    reduced.removeEventListener('change', onReduced);
  };
}
