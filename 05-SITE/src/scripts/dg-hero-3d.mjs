// Deferred, accessible, adaptive Three.js DG Glass Monogram (AHMED DG Vision 6)
// Immediate static SVG fallback stays visible until idle/post-paint WebGL init succeeds.
// Stops rendering when offscreen, tab hidden, paused by user, or prefers-reduced-motion.

export function mountDgHero3D(rootEl) {
  if (!rootEl) return () => {};
  const canvas = rootEl.querySelector('[data-dg-3d-canvas]');
  const fallback = rootEl.querySelector('[data-dg-3d-fallback]');
  const pauseBtn = document.querySelector('[data-dg-motion-toggle]');
  if (!canvas || !fallback) return () => {};

  const configRaw = rootEl.getAttribute('data-dg-3d-config');
  let config = { enabled: true, lightIntensity: 1.2, speed: 1.0, scrollTurnDeg: 18 };
  try { if (configRaw) config = { ...config, ...JSON.parse(configRaw) }; } catch (_) {}

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const saveData = Boolean(navigator.connection && navigator.connection.saveData);
  const weakDevice = typeof navigator.hardwareConcurrency === 'number' && navigator.hardwareConcurrency <= 2;

  if (!config.enabled || reduced.matches || saveData || weakDevice) {
    canvas.hidden = true;
    fallback.hidden = false;
    return () => {};
  }

  let disposed = false;
  let paused = false;
  let inView = true;
  let rafId = 0;
  let cleanupThree = null;
  let io = null;

  function setMotionLabel() {
    if (!pauseBtn) return;
    const isAr = document.documentElement.lang === 'ar';
    pauseBtn.setAttribute('aria-pressed', paused ? 'true' : 'false');
    pauseBtn.textContent = paused
      ? (isAr ? 'تشغيل الحركة' : 'Resume motion')
      : (isAr ? 'إيقاف الحركة' : 'Pause motion');
  }

  async function initScene() {
    if (disposed || cleanupThree) return;
    let THREE;
    try {
      THREE = await import('three');
    } catch (_) {
      canvas.hidden = true;
      fallback.hidden = false;
      return;
    }
    if (disposed) return;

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
    renderer.toneMappingExposure = 1.2 * (Number(config.lightIntensity) || 1.2) / 1.2;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 40);
    camera.position.set(0, 0.08, 7.6);

    // Offline studio HDR lighting rig (zero external HDR downloads)
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envScene = new THREE.Scene();
    envScene.background = new THREE.Color('#14232C');
    const addPanel = (color, intensity, pos, scale) => {
      const m = new THREE.Mesh(
        new THREE.PlaneGeometry(scale[0], scale[1]),
        new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(intensity), side: THREE.DoubleSide })
      );
      m.position.set(...pos);
      m.lookAt(0, 0, 0);
      envScene.add(m);
    };
    addPanel('#F4F1E9', 3.4, [6, 5, 4], [9, 4]);
    addPanel('#72BDB7', 3.8, [-6, 1.5, 3], [5.5, 7]);
    addPanel('#B7C9CC', 1.8, [0, -5, 5], [10, 3]);
    const envRT = pmrem.fromScene(envScene, 0.04);
    scene.environment = envRT.texture;
    pmrem.dispose();

    function makeDShape() {
      const s = new THREE.Shape();
      s.moveTo(-1.05, -1.24);
      s.lineTo(-0.08, -1.24);
      s.bezierCurveTo(1.12, -1.24, 1.32, -0.5, 1.32, 0);
      s.bezierCurveTo(1.32, 0.55, 1.12, 1.24, -0.08, 1.24);
      s.lineTo(-1.05, 1.24);
      s.closePath();
      const hole = new THREE.Path();
      hole.moveTo(-0.56, -0.78);
      hole.lineTo(-0.08, -0.78);
      hole.bezierCurveTo(0.66, -0.78, 0.82, -0.35, 0.82, 0);
      hole.bezierCurveTo(0.82, 0.35, 0.66, 0.78, -0.08, 0.78);
      hole.lineTo(-0.56, 0.78);
      hole.closePath();
      s.holes.push(hole);
      return s;
    }

    function makeGShape() {
      const s = new THREE.Shape();
      s.moveTo(1.12, 0.78);
      s.bezierCurveTo(0.8, 1.22, 0.22, 1.32, -0.26, 1.28);
      s.bezierCurveTo(-1.14, 1.2, -1.34, 0.45, -1.34, 0);
      s.bezierCurveTo(-1.34, -0.55, -1.06, -1.28, -0.1, -1.28);
      s.bezierCurveTo(0.74, -1.28, 1.24, -0.82, 1.26, -0.08);
      s.lineTo(1.26, 0.22);
      s.lineTo(0.06, 0.22);
      s.lineTo(0.06, -0.22);
      s.lineTo(0.76, -0.22);
      s.bezierCurveTo(0.68, -0.62, 0.36, -0.82, -0.08, -0.82);
      s.bezierCurveTo(-0.62, -0.82, -0.84, -0.45, -0.84, 0);
      s.bezierCurveTo(-0.84, 0.42, -0.62, 0.82, -0.08, 0.82);
      s.bezierCurveTo(0.32, 0.82, 0.6, 0.68, 0.76, 0.44);
      s.closePath();
      return s;
    }

    const extrudeOpts = { depth: 0.56, bevelEnabled: true, bevelThickness: 0.1, bevelSize: 0.075, bevelSegments: 5, curveSegments: 28 };
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#30737C'),
      emissive: new THREE.Color('#0E343D'),
      emissiveIntensity: 0.42,
      metalness: 0.14,
      roughness: 0.12,
      transmission: 0.58,
      thickness: 1.25,
      ior: 1.48,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06,
      iridescence: 0.22,
      envMapIntensity: 2.1,
    });

    const group = new THREE.Group();
    const dGeo = new THREE.ExtrudeGeometry(makeDShape(), extrudeOpts);
    const gGeo = new THREE.ExtrudeGeometry(makeGShape(), extrudeOpts);
    const dMesh = new THREE.Mesh(dGeo, glassMat);
    dMesh.position.set(-1.42, 0, -0.28);
    const gMesh = new THREE.Mesh(gGeo, glassMat);
    gMesh.position.set(1.38, 0, -0.18);
    group.add(dMesh, gMesh);
    scene.add(group);

    const key = new THREE.DirectionalLight('#F4F1E9', 2.8);
    key.position.set(5, 4, 6);
    const rim = new THREE.DirectionalLight('#72BDB7', 3.4);
    rim.position.set(-5, 2, -1);
    const amb = new THREE.AmbientLight('#B7C9CC', 0.5);
    scene.add(key, rim, amb);

    function resize() {
      const r = rootEl.getBoundingClientRect();
      if (!r.width || !r.height) return;
      renderer.setSize(r.width, r.height, false);
      camera.aspect = r.width / Math.max(r.height, 1);
      camera.updateProjectionMatrix();
    }
    resize();

    const maxRad = ((Number(config.scrollTurnDeg) || 18) * Math.PI) / 180;
    const speed = Number(config.speed) || 1.0;
    const t0 = performance.now();

    function renderFrame(now) {
      if (disposed || paused || !inView || document.hidden) {
        rafId = 0;
        return;
      }
      const s = ((now - t0) / 1000) * speed;
      const scrollRatio = Math.min(1, Math.max(0, window.scrollY / Math.max(window.innerHeight, 600)));
      const baseTurn = -0.24 + scrollRatio * maxRad;
      group.rotation.y = baseTurn + Math.sin(s * 0.65) * 0.12;
      group.rotation.x = 0.06 + scrollRatio * 0.08 + Math.cos(s * 0.5) * 0.04;
      group.position.y = -scrollRatio * 0.35;
      const sc = 1 - scrollRatio * 0.12;
      group.scale.setScalar(sc);
      renderer.render(scene, camera);
      rafId = requestAnimationFrame(renderFrame);
    }

    function wake() {
      if (!rafId && !disposed && !paused && inView && !document.hidden) {
        rafId = requestAnimationFrame(renderFrame);
      }
    }

    function onContextLost(e) {
      e.preventDefault();
      canvas.hidden = true;
      fallback.hidden = false;
      if (rafId) cancelAnimationFrame(rafId);
      rafId = 0;
    }

    function onContextRestored() {
      canvas.hidden = false;
      fallback.hidden = true;
      wake();
    }

    canvas.hidden = false;
    fallback.hidden = true;
    renderer.render(scene, camera);
    rootEl.setAttribute('data-dg-3d-ready', 'true');
    wake();

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('scroll', wake, { passive: true });
    document.addEventListener('visibilitychange', wake);
    canvas.addEventListener('webglcontextlost', onContextLost);
    canvas.addEventListener('webglcontextrestored', onContextRestored);

    io = new IntersectionObserver((entries) => {
      inView = entries.some((x) => x.isIntersecting);
      if (inView) wake();
      else if (rafId) { cancelAnimationFrame(rafId); rafId = 0; }
    }, { threshold: 0.05 });
    io.observe(rootEl);

    cleanupThree = () => {
      if (rafId) cancelAnimationFrame(rafId);
      io?.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', wake);
      document.removeEventListener('visibilitychange', wake);
      canvas.removeEventListener('webglcontextlost', onContextLost);
      canvas.removeEventListener('webglcontextrestored', onContextRestored);
      dGeo.dispose();
      gGeo.dispose();
      glassMat.dispose();
      envRT.dispose();
      renderer.dispose();
    };
  }

  function onToggle() {
    paused = !paused;
    setMotionLabel();
    if (paused && rafId) { cancelAnimationFrame(rafId); rafId = 0; }
    else if (!paused) initScene();
  }

  function onReducedChange() {
    if (reduced.matches) {
      paused = true;
      if (rafId) { cancelAnimationFrame(rafId); rafId = 0; }
      canvas.hidden = true;
      fallback.hidden = false;
      setMotionLabel();
    }
  }

  if (pauseBtn) {
    setMotionLabel();
    pauseBtn.addEventListener('click', onToggle);
  }
  reduced.addEventListener('change', onReducedChange);

  // Defer WebGL initialization after first paint so LCP & mobile Lighthouse stay fast
  const schedule = () => {
    if ('requestIdleCallback' in window) {
      window.requestIdleCallback(() => { if (!disposed) initScene(); }, { timeout: 1400 });
    } else {
      window.setTimeout(() => { if (!disposed) initScene(); }, 650);
    }
  };
  if (document.readyState === 'complete') schedule();
  else window.addEventListener('load', schedule, { once: true });

  return () => {
    disposed = true;
    cleanupThree?.();
    if (pauseBtn) pauseBtn.removeEventListener('click', onToggle);
    reduced.removeEventListener('change', onReducedChange);
  };
}
