function isReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function initHeroMonolith3D(selector: string): void {
  const container = document.querySelector<HTMLElement>(selector);
  if (!container || isReducedMotion()) return;

  try {
    const canvas = document.createElement('canvas');
    canvas.setAttribute('aria-hidden', 'true');
    container.appendChild(canvas);

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) {
      container.classList.add('is-3d-fallback');
      return;
    }

    let width = container.clientWidth || window.innerWidth || 1200;
    let height = container.clientHeight || window.innerHeight || 800;
    let isMobile = width <= 768;
    let dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.25 : 1.5);

    const resize = () => {
      width = container.clientWidth || window.innerWidth || 1200;
      height = container.clientHeight || window.innerHeight || 800;
      isMobile = width <= 768;
      dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.25 : 1.5);
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    if ('ResizeObserver' in window) {
      new ResizeObserver(resize).observe(container);
    }

    const starCount = isMobile ? 85 : 95;
    const starX = new Float32Array(starCount);
    const starY = new Float32Array(starCount);
    const starZ = new Float32Array(starCount);
    const starSpeed = new Float32Array(starCount);
    const starTone = new Uint8Array(starCount);

    for (let i = 0; i < starCount; i++) {
      starX[i] = (Math.random() - 0.5) * 2.2;
      starY[i] = (Math.random() - 0.5) * 2.0;
      starZ[i] = 0.12 + Math.random() * 0.88;
      starSpeed[i] = 0.045 + (i % 5) * 0.015;
      starTone[i] = i % 3;
    }

    let tx = 0;
    let ty = 0;
    let smoothTx = 0;
    let smoothTy = 0;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (finePointer) {
      window.addEventListener(
        'pointermove',
        (ev) => {
          tx = (ev.clientX / (window.innerWidth || 1) - 0.5) * 0.9;
          ty = (ev.clientY / (window.innerHeight || 1) - 0.5) * 0.55;
        },
        { passive: true }
      );
    } else {
      window.addEventListener(
        'touchmove',
        (ev) => {
          if (ev.touches && ev.touches[0]) {
            tx = (ev.touches[0].clientX / (window.innerWidth || 1) - 0.5) * 0.72;
            ty = (ev.touches[0].clientY / (window.innerHeight || 1) - 0.5) * 0.42;
          }
        },
        { passive: true }
      );
    }

    let visible = true;
    let rafId = 0;
    let elapsed = 0;
    let wavePhase = 0;
    let passEnergy = 0;
    let prevScrollY = window.scrollY || 0;
    let prevTx = 0;
    let prevTy = 0;
    let lastNow = performance.now();

    const drawAstrolabeRing = (
      cx: number,
      cy: number,
      rx: number,
      ry: number,
      tiltZ: number,
      spinAngle: number,
      strokeColor: string,
      nodeColor: string,
      nodeCount: number
    ) => {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(tiltZ);
      ctx.beginPath();
      ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
      ctx.strokeStyle = strokeColor;
      ctx.lineWidth = 1.1;
      ctx.stroke();

      for (let n = 0; n < nodeCount; n++) {
        const ang = spinAngle + (n * Math.PI * 2) / nodeCount;
        const nx = Math.cos(ang) * rx;
        const ny = Math.sin(ang) * ry;
        ctx.beginPath();
        ctx.arc(nx, ny, n === 0 ? 2.6 : 1.7, 0, Math.PI * 2);
        ctx.fillStyle = nodeColor;
        ctx.fill();
      }
      ctx.restore();
    };

    const loop = (now: number) => {
      if (!visible || document.hidden) {
        rafId = 0;
        return;
      }
      const dt = Math.min(0.05, Math.max(0.001, (now - lastNow) / 1000));
      lastNow = now;
      elapsed += dt;

      const curScrollY = window.scrollY || 0;
      const scrollDelta = Math.abs(curScrollY - prevScrollY);
      prevScrollY = curScrollY;

      const pointerDelta = Math.hypot(tx - prevTx, ty - prevTy);
      prevTx = tx;
      prevTy = ty;

      passEnergy = Math.min(1.4, passEnergy + scrollDelta * 0.004 + pointerDelta * 0.75);
      passEnergy *= Math.exp(-1.6 * dt);
      wavePhase += dt * (0.78 + passEnergy * 1.35);

      const damp = 1 - Math.exp(-5.0 * dt);
      const autoX = !finePointer ? Math.sin(elapsed * 0.65) * 0.38 : 0;
      const autoY = !finePointer ? Math.cos(elapsed * 0.48) * 0.24 : 0;
      smoothTx += (tx + autoX - smoothTx) * damp;
      smoothTy += (ty + autoY - smoothTy) * damp;

      ctx.clearRect(0, 0, width, height);

      const cx = width * 0.5;
      const cy = height * 0.5;

      // Layer C: 3D Z-Depth Stardust
      const speedMul = 1 + passEnergy * 2.1;
      for (let i = 0; i < starCount; i++) {
        let z = starZ[i] - starSpeed[i] * speedMul * dt;
        if (z <= 0.06) {
          z = 1.0;
          starX[i] = (Math.random() - 0.5) * 2.2;
          starY[i] = (Math.random() - 0.5) * 2.0;
        }
        starZ[i] = z;

        const persp = 0.68 / z;
        const px = cx + (starX[i] + smoothTx * 0.14) * width * 0.5 * persp;
        const py = cy + (starY[i] + smoothTy * 0.14) * height * 0.5 * persp;
        if (px < -4 || px > width + 4 || py < -4 || py > height + 4) continue;

        const alpha = Math.min(0.68, (1 - z) * 0.78);
        const size = (1 - z) * 2.1 + 0.6;
        if (starTone[i] === 0) {
          ctx.fillStyle = `rgba(212, 175, 122, ${alpha.toFixed(2)})`;
        } else if (starTone[i] === 1) {
          ctx.fillStyle = `rgba(157, 122, 255, ${(alpha * 0.85).toFixed(2)})`;
        } else {
          ctx.fillStyle = `rgba(244, 246, 251, ${(alpha * 0.65).toFixed(2)})`;
        }
        ctx.fillRect(px, py, size, size);
      }

      // Layer B: Triple Tilted 3D Celestial Astrolabe Ellipses (framed subtly behind monument)
      const ringRadiusX = Math.min(width * 0.45, 540);
      const ringRadiusY = ringRadiusX * (0.28 + Math.sin(elapsed * 0.25) * 0.025 + smoothTy * 0.08);
      drawAstrolabeRing(
        cx + smoothTx * 22,
        cy + smoothTy * 14,
        ringRadiusX,
        Math.max(48, Math.abs(ringRadiusY)),
        -0.24 + smoothTx * 0.12,
        elapsed * (0.22 + passEnergy * 0.35),
        isMobile ? 'rgba(212, 175, 122, 0.28)' : 'rgba(212, 175, 122, 0.22)',
        'rgba(212, 175, 122, 0.85)',
        3
      );
      drawAstrolabeRing(
        cx - smoothTx * 16,
        cy - smoothTy * 10,
        ringRadiusX * 0.86,
        Math.max(42, Math.abs(ringRadiusY * 1.18)),
        0.34 - smoothTx * 0.1,
        -elapsed * (0.17 + passEnergy * 0.28) + 1.1,
        isMobile ? 'rgba(157, 122, 255, 0.26)' : 'rgba(157, 122, 255, 0.2)',
        'rgba(45, 212, 191, 0.78)',
        2
      );
      drawAstrolabeRing(
        cx + smoothTx * 10,
        cy - smoothTy * 8,
        ringRadiusX * 0.64,
        Math.max(32, Math.abs(ringRadiusY * 0.92)),
        -0.52 + smoothTy * 0.1,
        elapsed * (0.31 + passEnergy * 0.4) + 2.2,
        isMobile ? 'rgba(45, 212, 191, 0.22)' : 'rgba(45, 212, 191, 0.15)',
        'rgba(246, 230, 200, 0.72)',
        2
      );

      // Layer A: 3D Perspective Harmonic Silk Ribbons (Upper & Lower Stage Perimeters — keeps H1 zone deep obsidian)
      const ribbonCount = isMobile ? 9 : 11;
      const stepX = isMobile ? 22 : 24;
      const ampBoost = 1 + passEnergy * 0.42;

      for (let r = 0; r < ribbonCount; r++) {
        const isUpper = r < Math.floor(ribbonCount / 2);
        const normIdx = isUpper
          ? r / Math.max(1, Math.floor(ribbonCount / 2) - 1)
          : (r - Math.floor(ribbonCount / 2)) / Math.max(1, ribbonCount - Math.floor(ribbonCount / 2) - 1);

        const baseBandY = isUpper
          ? height * (0.1 + normIdx * 0.16)
          : height * (0.74 + normIdx * 0.19);
        const perspScale = isUpper ? 0.78 + normIdx * 0.22 : 0.86 + normIdx * 0.24;
        const amp = height * (0.022 + normIdx * 0.012) * ampBoost * perspScale;
        const phase = wavePhase * (isUpper ? 0.92 : -0.86) + r * 0.58 + smoothTx * 1.1;

        ctx.beginPath();
        for (let x = 0; x <= width + stepX; x += stepX) {
          const nx = x / Math.max(1, width);
          const centerAtten = 1 - Math.exp(-Math.pow((nx - 0.5) * 1.6, 2)) * (isUpper ? 0.15 : 0.08);
          const y =
            baseBandY +
            (Math.sin(nx * 4.4 + phase) * amp +
              Math.cos(nx * 2.3 - wavePhase * 0.65 + r * 0.9) * amp * 0.52) *
              centerAtten +
            smoothTy * (isUpper ? -14 : 18);

          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }

        const alpha = (0.09 + normIdx * 0.11).toFixed(3);
        if (r % 3 === 0) {
          ctx.strokeStyle = `rgba(212, 175, 122, ${alpha})`;
        } else if (r % 3 === 1) {
          ctx.strokeStyle = `rgba(157, 122, 255, ${alpha})`;
        } else {
          ctx.strokeStyle = `rgba(45, 212, 191, ${(Number(alpha) * 0.82).toFixed(3)})`;
        }
        ctx.lineWidth = isMobile ? 1.05 : 1.2;
        ctx.stroke();
      }

      rafId = window.requestAnimationFrame(loop);
    };

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(
        (entries) => {
          visible = Boolean(entries[0] && entries[0].isIntersecting);
          if (visible && !rafId) {
            lastNow = performance.now();
            rafId = window.requestAnimationFrame(loop);
          }
        },
        { threshold: 0.01 }
      ).observe(container);
    }

    document.addEventListener('visibilitychange', () => {
      if (!document.hidden && visible && !rafId) {
        lastNow = performance.now();
        rafId = window.requestAnimationFrame(loop);
      }
    });

    rafId = window.requestAnimationFrame(loop);
  } catch (_err) {
    container.classList.add('is-3d-fallback');
  }
}

function initFinaleGlobe3D(selector: string): void {
  const container = document.querySelector<HTMLElement>(selector);
  if (!container || isReducedMotion()) return;

  try {
    const canvas = document.createElement('canvas');
    canvas.setAttribute('aria-hidden', 'true');
    container.appendChild(canvas);

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) {
      container.classList.add('is-3d-fallback');
      return;
    }

    let width = container.clientWidth || 320;
    let height = container.clientHeight || 320;
    let isMobile = window.innerWidth <= 768;
    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    const resize = () => {
      width = container.clientWidth || 320;
      height = container.clientHeight || 320;
      isMobile = window.innerWidth <= 768;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    if ('ResizeObserver' in window) {
      new ResizeObserver(resize).observe(container);
    }

    // Precompute Fibonacci Sphere points
    const pointCount = isMobile ? 200 : 340;
    const pts = new Float32Array(pointCount * 3);
    const ptTone = new Uint8Array(pointCount);
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));

    for (let i = 0; i < pointCount; i++) {
      const y = 1 - (i / (pointCount - 1)) * 2;
      const rAtY = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i;
      const x = Math.cos(theta) * rAtY;
      const z = Math.sin(theta) * rAtY;
      pts[i * 3] = x;
      pts[i * 3 + 1] = y;
      pts[i * 3 + 2] = z;

      // Subtle tonal grouping simulating continents & tech clusters
      const cluster = Math.sin(x * 3.1 + z * 2.2) * Math.cos(y * 3.6);
      ptTone[i] = cluster > 0.24 ? 1 : cluster < -0.22 ? 2 : 0;
    }

    // Studio Region Coordinate Beacon (~20.0 deg N, 42.6 deg E)
    const latRad = (20.0 * Math.PI) / 180;
    const lonRad = (42.6 * Math.PI) / 180;
    const beaconX = Math.cos(latRad) * Math.cos(lonRad);
    const beaconY = -Math.sin(latRad);
    const beaconZ = Math.cos(latRad) * Math.sin(lonRad);

    let dragging = false;
    let prevX = 0;
    let rotY = -0.7;
    let velY = 0.22;
    let nodX = 0;

    container.addEventListener('pointerdown', (e) => {
      dragging = true;
      prevX = e.clientX;
    });
    window.addEventListener('pointerup', () => {
      dragging = false;
    });
    window.addEventListener(
      'pointermove',
      (e) => {
        if (!dragging) return;
        velY = (e.clientX - prevX) * 0.22;
        prevX = e.clientX;
      },
      { passive: true }
    );
    container.addEventListener(
      'touchstart',
      (e) => {
        if (e.touches && e.touches[0]) {
          dragging = true;
          prevX = e.touches[0].clientX;
        }
      },
      { passive: true }
    );
    window.addEventListener(
      'touchend',
      () => {
        dragging = false;
      },
      { passive: true }
    );
    container.addEventListener(
      'touchmove',
      (e) => {
        if (!dragging || !e.touches || !e.touches[0]) return;
        velY = (e.touches[0].clientX - prevX) * 0.24;
        prevX = e.touches[0].clientX;
      },
      { passive: true }
    );

    let visible = true;
    let rafId = 0;
    let elapsed = 0;
    let prevScrollY = window.scrollY || 0;
    let lastNow = performance.now();

    const projectAndDrawArc = (
      cx: number,
      cy: number,
      radius: number,
      cosY: number,
      sinY: number,
      cosX: number,
      sinX: number,
      steps: number,
      getVec: (u: number) => [number, number, number],
      colorFront: string,
      colorBack: string
    ) => {
      let prevDrawn = false;
      ctx.lineWidth = 1;
      for (let s = 0; s <= steps; s++) {
        const u = (s / steps) * Math.PI * 2;
        const [vx, vy, vz] = getVec(u);

        const rx1 = vx * cosY - vz * sinY;
        const rz1 = vx * sinY + vz * cosY;
        const ry2 = vy * cosX - rz1 * sinX;
        const rz2 = vy * sinX + rz1 * cosX;

        const persp = 3.2 / (3.2 - rz2 * 0.55);
        const sx = cx + rx1 * radius * persp;
        const sy = cy + ry2 * radius * persp;

        if (rz2 >= -0.05) {
          if (!prevDrawn) {
            ctx.beginPath();
            ctx.moveTo(sx, sy);
            prevDrawn = true;
          } else {
            ctx.lineTo(sx, sy);
          }
        } else if (prevDrawn) {
          ctx.strokeStyle = colorFront;
          ctx.stroke();
          prevDrawn = false;
        }
      }
      if (prevDrawn) {
        ctx.strokeStyle = colorFront;
        ctx.stroke();
      }
      void colorBack;
    };

    const loop = (now: number) => {
      if (!visible || document.hidden) {
        rafId = 0;
        return;
      }
      const dt = Math.min(0.05, Math.max(0.001, (now - lastNow) / 1000));
      lastNow = now;
      elapsed += dt;

      const curScrollY = window.scrollY || 0;
      const dy = curScrollY - prevScrollY;
      prevScrollY = curScrollY;

      if (!dragging && Math.abs(dy) > 0.5) {
        velY += Math.max(-1.6, Math.min(1.6, dy * 0.01));
        nodX = Math.max(-0.24, Math.min(0.24, nodX + dy * 0.0007));
      }

      rotY += velY * dt;
      if (!dragging) {
        velY += (0.18 - velY) * (1 - Math.exp(-1.7 * dt));
        nodX *= Math.exp(-2.4 * dt);
      }

      const cx = width * 0.5;
      const cy = height * 0.5;
      const radius = Math.min(width, height) * 0.41;

      ctx.clearRect(0, 0, width, height);

      // Subtle inner obsidian sphere gradient & atmospheric rim inside 0.88 bounds
      const sphereGrad = ctx.createRadialGradient(
        cx - radius * 0.28,
        cy - radius * 0.28,
        radius * 0.1,
        cx,
        cy,
        radius
      );
      sphereGrad.addColorStop(0, 'rgba(28, 33, 56, 0.72)');
      sphereGrad.addColorStop(0.65, 'rgba(13, 15, 26, 0.88)');
      sphereGrad.addColorStop(1, 'rgba(7, 7, 12, 0.94)');

      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.fillStyle = sphereGrad;
      ctx.fill();

      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.02, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(157, 122, 255, 0.24)';
      ctx.lineWidth = 1.25;
      ctx.stroke();

      const tiltX = 0.22 + nodX + Math.cos(elapsed * 0.85) * 0.03;
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(tiltX);
      const sinX = Math.sin(tiltX);

      // Latitude rings (Equator + Tropics)
      const latAngles = [0, 0.45, -0.45];
      for (let l = 0; l < latAngles.length; l++) {
        const lat = latAngles[l];
        const cosL = Math.cos(lat);
        const sinL = Math.sin(lat);
        projectAndDrawArc(
          cx,
          cy,
          radius,
          cosY,
          sinY,
          cosX,
          sinX,
          48,
          (u) => [cosL * Math.cos(u), sinL, cosL * Math.sin(u)],
          l === 0 ? 'rgba(212, 175, 122, 0.26)' : 'rgba(157, 122, 255, 0.16)',
          'rgba(157, 122, 255, 0.05)'
        );
      }

      // 4 Meridian arcs
      for (let m = 0; m < 4; m++) {
        const lon = (m * Math.PI) / 4;
        const cosM = Math.cos(lon);
        const sinM = Math.sin(lon);
        projectAndDrawArc(
          cx,
          cy,
          radius,
          cosY,
          sinY,
          cosX,
          sinX,
          48,
          (u) => [Math.cos(u) * cosM, Math.sin(u), Math.cos(u) * sinM],
          'rgba(157, 122, 255, 0.14)',
          'rgba(157, 122, 255, 0.04)'
        );
      }

      // Fibonacci Sphere points (depth-shaded front vs back hemisphere)
      for (let i = 0; i < pointCount; i++) {
        const x = pts[i * 3];
        const y = pts[i * 3 + 1];
        const z = pts[i * 3 + 2];

        const rx1 = x * cosY - z * sinY;
        const rz1 = x * sinY + z * cosY;
        const ry2 = y * cosX - rz1 * sinX;
        const rz2 = y * sinX + rz1 * cosX;

        const persp = 3.2 / (3.2 - rz2 * 0.55);
        const sx = cx + rx1 * radius * persp;
        const sy = cy + ry2 * radius * persp;

        if (rz2 <= 0) {
          ctx.fillStyle = 'rgba(139, 147, 176, 0.14)';
          ctx.fillRect(sx - 0.7, sy - 0.7, 1.4, 1.4);
        } else {
          const lum = 0.35 + rz2 * 0.65;
          const sz = 1.4 + rz2 * 1.4;
          if (ptTone[i] === 1) {
            ctx.fillStyle = `rgba(212, 175, 122, ${lum.toFixed(2)})`;
          } else if (ptTone[i] === 2) {
            ctx.fillStyle = `rgba(45, 212, 191, ${(lum * 0.85).toFixed(2)})`;
          } else {
            ctx.fillStyle = `rgba(157, 122, 255, ${(lum * 0.78).toFixed(2)})`;
          }
          ctx.beginPath();
          ctx.arc(sx, sy, sz * 0.58, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Highlighted Studio Region Coordinate Beacon
      const brx1 = beaconX * cosY - beaconZ * sinY;
      const brz1 = beaconX * sinY + beaconZ * cosY;
      const bry2 = beaconY * cosX - brz1 * sinX;
      const brz2 = beaconY * sinX + brz1 * cosX;
      if (brz2 > 0) {
        const bPersp = 3.2 / (3.2 - brz2 * 0.55);
        const bsx = cx + brx1 * radius * bPersp;
        const bsy = cy + bry2 * radius * bPersp;
        const pulse = 0.5 + 0.5 * Math.sin(elapsed * 3.2);
        const haloR = 5.5 + pulse * 6.5;

        ctx.beginPath();
        ctx.arc(bsx, bsy, haloR, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(45, 212, 191, ${(0.72 - pulse * 0.45).toFixed(2)})`;
        ctx.lineWidth = 1.5;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(bsx, bsy, 3.2, 0, Math.PI * 2);
        ctx.fillStyle = '#F6E6C8';
        ctx.fill();
      }

      rafId = window.requestAnimationFrame(loop);
    };

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(
        (entries) => {
          visible = Boolean(entries[0] && entries[0].isIntersecting);
          if (visible && !rafId) {
            lastNow = performance.now();
            rafId = window.requestAnimationFrame(loop);
          }
        },
        { threshold: 0.01 }
      ).observe(container);
    }

    document.addEventListener('visibilitychange', () => {
      if (!document.hidden && visible && !rafId) {
        lastNow = performance.now();
        rafId = window.requestAnimationFrame(loop);
      }
    });

    rafId = window.requestAnimationFrame(loop);
  } catch (_err) {
    container.classList.add('is-3d-fallback');
  }
}

export function initWebGLScenes(): void {
  initHeroMonolith3D('#hero-3d-canvas');
  initFinaleGlobe3D('#finale-3d-globe');
}
