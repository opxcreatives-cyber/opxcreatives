/**
 * Glossy abstract 3D object for the hero.
 *
 * A dark liquid-chrome blob with a neon rim, rendered with WebGL. It is
 * loaded lazily so it never blocks the first paint, pauses whenever it is
 * off-screen or the tab is hidden, and degrades to a CSS glow when WebGL is
 * unavailable or the visitor prefers reduced motion.
 */
import { useEffect, useRef, useState } from 'react';

/* Compact 3D simplex noise (after Stefan Gustavson's public-domain reference). */
function createSimplex3D(seed = 7) {
  const p = new Uint8Array(256);
  for (let i = 0; i < 256; i++) p[i] = i;
  let s = seed * 9301 + 49297;
  const random = () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
  for (let i = 255; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    const tmp = p[i];
    p[i] = p[j];
    p[j] = tmp;
  }
  const perm = new Uint8Array(512);
  const permMod12 = new Uint8Array(512);
  for (let i = 0; i < 512; i++) {
    perm[i] = p[i & 255];
    permMod12[i] = perm[i] % 12;
  }
  const grad3 = new Float32Array([1, 1, 0, -1, 1, 0, 1, -1, 0, -1, -1, 0, 1, 0, 1, -1, 0, 1, 1, 0, -1, -1, 0, -1, 0, 1, 1, 0, -1, 1, 0, 1, -1, 0, -1, -1]);
  const F3 = 1 / 3;
  const G3 = 1 / 6;

  return function noise3D(xin: number, yin: number, zin: number): number {
    const s0 = (xin + yin + zin) * F3;
    const i = Math.floor(xin + s0);
    const j = Math.floor(yin + s0);
    const k = Math.floor(zin + s0);
    const t = (i + j + k) * G3;
    const x0 = xin - (i - t);
    const y0 = yin - (j - t);
    const z0 = zin - (k - t);
    let i1: number, j1: number, k1: number, i2: number, j2: number, k2: number;
    if (x0 >= y0) {
      if (y0 >= z0) { i1 = 1; j1 = 0; k1 = 0; i2 = 1; j2 = 1; k2 = 0; }
      else if (x0 >= z0) { i1 = 1; j1 = 0; k1 = 0; i2 = 1; j2 = 0; k2 = 1; }
      else { i1 = 0; j1 = 0; k1 = 1; i2 = 1; j2 = 0; k2 = 1; }
    } else if (y0 < z0) { i1 = 0; j1 = 0; k1 = 1; i2 = 0; j2 = 1; k2 = 1; }
    else if (x0 < z0) { i1 = 0; j1 = 1; k1 = 0; i2 = 0; j2 = 1; k2 = 1; }
    else { i1 = 0; j1 = 1; k1 = 0; i2 = 1; j2 = 1; k2 = 0; }
    const x1 = x0 - i1 + G3, y1 = y0 - j1 + G3, z1 = z0 - k1 + G3;
    const x2 = x0 - i2 + 2 * G3, y2 = y0 - j2 + 2 * G3, z2 = z0 - k2 + 2 * G3;
    const x3 = x0 - 1 + 3 * G3, y3 = y0 - 1 + 3 * G3, z3 = z0 - 1 + 3 * G3;
    const ii = i & 255, jj = j & 255, kk = k & 255;
    let n = 0;
    let t0 = 0.6 - x0 * x0 - y0 * y0 - z0 * z0;
    if (t0 > 0) {
      const g = permMod12[ii + perm[jj + perm[kk]]] * 3;
      t0 *= t0;
      n += t0 * t0 * (grad3[g] * x0 + grad3[g + 1] * y0 + grad3[g + 2] * z0);
    }
    let t1 = 0.6 - x1 * x1 - y1 * y1 - z1 * z1;
    if (t1 > 0) {
      const g = permMod12[ii + i1 + perm[jj + j1 + perm[kk + k1]]] * 3;
      t1 *= t1;
      n += t1 * t1 * (grad3[g] * x1 + grad3[g + 1] * y1 + grad3[g + 2] * z1);
    }
    let t2 = 0.6 - x2 * x2 - y2 * y2 - z2 * z2;
    if (t2 > 0) {
      const g = permMod12[ii + i2 + perm[jj + j2 + perm[kk + k2]]] * 3;
      t2 *= t2;
      n += t2 * t2 * (grad3[g] * x2 + grad3[g + 1] * y2 + grad3[g + 2] * z2);
    }
    let t3 = 0.6 - x3 * x3 - y3 * y3 - z3 * z3;
    if (t3 > 0) {
      const g = permMod12[ii + 1 + perm[jj + 1 + perm[kk + 1]]] * 3;
      t3 *= t3;
      n += t3 * t3 * (grad3[g] * x3 + grad3[g + 1] * y3 + grad3[g + 2] * z3);
    }
    return 32 * n;
  };
}

/** Unit icosphere with shared vertices, so vertex normals stay smooth. */
function createIcosphere(detail: number) {
  const t = (1 + Math.sqrt(5)) / 2;
  const vertices: number[] = [-1, t, 0, 1, t, 0, -1, -t, 0, 1, -t, 0, 0, -1, t, 0, 1, t, 0, -1, -t, 0, 1, -t, t, 0, -1, t, 0, 1, -t, 0, -1, -t, 0, 1];
  for (let i = 0; i < vertices.length; i += 3) {
    const length = Math.hypot(vertices[i], vertices[i + 1], vertices[i + 2]);
    vertices[i] /= length;
    vertices[i + 1] /= length;
    vertices[i + 2] /= length;
  }
  let faces: number[] = [
    0, 11, 5, 0, 5, 1, 0, 1, 7, 0, 7, 10, 0, 10, 11, 1, 5, 9, 5, 11, 4, 11, 10, 2, 10, 7, 6, 7, 1, 8,
    3, 9, 4, 3, 4, 2, 3, 2, 6, 3, 6, 8, 3, 8, 9, 4, 9, 5, 2, 4, 11, 6, 2, 10, 8, 6, 7, 9, 8, 1,
  ];
  const cache = new Map<string, number>();
  const midpoint = (a: number, b: number) => {
    const key = a < b ? `${a}_${b}` : `${b}_${a}`;
    const cached = cache.get(key);
    if (cached !== undefined) return cached;
    const x = vertices[a * 3] + vertices[b * 3];
    const y = vertices[a * 3 + 1] + vertices[b * 3 + 1];
    const z = vertices[a * 3 + 2] + vertices[b * 3 + 2];
    const length = Math.hypot(x, y, z);
    const index = vertices.length / 3;
    vertices.push(x / length, y / length, z / length);
    cache.set(key, index);
    return index;
  };
  for (let level = 0; level < detail; level++) {
    const next: number[] = [];
    for (let i = 0; i < faces.length; i += 3) {
      const a = faces[i];
      const b = faces[i + 1];
      const c = faces[i + 2];
      const ab = midpoint(a, b);
      const bc = midpoint(b, c);
      const ca = midpoint(c, a);
      next.push(a, ab, ca, b, bc, ab, c, ca, bc, ab, bc, ca);
    }
    faces = next;
  }
  return { positions: new Float32Array(vertices), indices: new Uint32Array(faces) };
}

export default function GlossyBlob({ className = '' }: { className?: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    let disposed = false;
    let teardown: (() => void) | undefined;

    (async () => {
      try {
        const THREE = await import('three');
        if (disposed) return;

        const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        /* ---------------- renderer ---------------- */
        const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
        renderer.setClearColor(0x000000, 0);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.2;

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
        camera.position.set(0, 0, 9);

        /* ---------------- studio environment ---------------- */
        const pmrem = new THREE.PMREMGenerator(renderer);
        const envScene = new THREE.Scene();
        envScene.background = new THREE.Color(0x000000);
        const envDisposables: { dispose: () => void }[] = [];
        const addPanel = (w: number, h: number, color: number, intensity: number, x: number, y: number, z: number) => {
          const panelGeometry = new THREE.PlaneGeometry(w, h);
          const panelMaterial = new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(intensity), side: THREE.DoubleSide });
          const mesh = new THREE.Mesh(panelGeometry, panelMaterial);
          mesh.position.set(x, y, z);
          mesh.lookAt(0, 0, 0);
          envScene.add(mesh);
          envDisposables.push(panelGeometry, panelMaterial);
        };
        addPanel(7, 1.1, 0xc8ff00, 4.2, -7, 5, 3); // neon key strip, upper left
        addPanel(1.1, 9, 0xc8ff00, 3.4, 8, 0, -4); // neon rim strip, right rear
        addPanel(5, 5, 0xffffff, 1.7, 6, 6, 6); // soft white, top right
        addPanel(9, 0.5, 0xc8ff00, 1.8, 0, -7, 2); // neon floor line
        addPanel(3, 3, 0x55661f, 0.7, -6, -3, 6); // dim green fill
        const envTarget = pmrem.fromScene(envScene, 0.035);
        scene.environment = envTarget.texture;
        pmrem.dispose();
        envDisposables.forEach((item) => item.dispose());

        /* ---------------- material ---------------- */
        const material = new THREE.MeshPhysicalMaterial({
          color: 0x0b0d08,
          metalness: 1,
          roughness: 0.15,
          clearcoat: 1,
          clearcoatRoughness: 0.08,
          envMapIntensity: 1.15,
        });
        material.onBeforeCompile = (shader) => {
          shader.uniforms.uRimColor = { value: new THREE.Color(0xc8ff00) };
          shader.uniforms.uRimPower = { value: 3.2 };
          shader.uniforms.uRimStrength = { value: 1.0 };
          shader.fragmentShader = shader.fragmentShader
            .replace('#include <common>', '#include <common>\nuniform vec3 uRimColor;\nuniform float uRimPower;\nuniform float uRimStrength;')
            .replace(
              '#include <emissivemap_fragment>',
              '#include <emissivemap_fragment>\n  float opxRim = pow( 1.0 - saturate( dot( normalize( normal ), normalize( vViewPosition ) ) ), uRimPower );\n  totalEmissiveRadiance += uRimColor * opxRim * uRimStrength;',
            );
        };

        /* ---------------- blob ---------------- */
        const sphere = createIcosphere(5);
        const geometry = new THREE.BufferGeometry();
        const position = new THREE.BufferAttribute(sphere.positions, 3);
        position.setUsage(THREE.DynamicDrawUsage);
        geometry.setAttribute('position', position);
        geometry.setIndex(new THREE.BufferAttribute(sphere.indices, 1));
        geometry.computeVertexNormals();
        const base = new Float32Array(sphere.positions);
        const noise = createSimplex3D(11);

        const blob = new THREE.Mesh(geometry, material);
        const group = new THREE.Group();
        group.add(blob);

        /* small satellites for depth */
        const satelliteGeometry = new THREE.SphereGeometry(1, 40, 28);
        const satellites = [
          { mesh: new THREE.Mesh(satelliteGeometry, material), radius: 0.17, orbit: 1.72, speed: 0.34, phase: 0.4, tilt: 0.5 },
          { mesh: new THREE.Mesh(satelliteGeometry, material), radius: 0.1, orbit: 1.95, speed: -0.26, phase: 2.6, tilt: -0.35 },
          { mesh: new THREE.Mesh(satelliteGeometry, material), radius: 0.065, orbit: 1.55, speed: 0.5, phase: 4.4, tilt: 0.9 },
        ];
        satellites.forEach((satellite) => {
          satellite.mesh.scale.setScalar(satellite.radius);
          group.add(satellite.mesh);
        });

        const keyLight = new THREE.PointLight(0xc8ff00, 46, 30);
        keyLight.position.set(-4.5, 3.2, 5);
        const fillLight = new THREE.DirectionalLight(0xffffff, 1.3);
        fillLight.position.set(5, 4, 3);
        scene.add(group, keyLight, fillLight);

        /* ---------------- sizing ---------------- */
        let baseY = 0;
        const resize = () => {
          const rect = container.getBoundingClientRect();
          const width = Math.max(1, rect.width);
          const height = Math.max(1, rect.height);
          renderer.setSize(width, height, false);
          camera.aspect = width / height;
          camera.updateProjectionMatrix();
          const visibleHeight = 2 * camera.position.z * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
          const visibleWidth = visibleHeight * camera.aspect;
          const target = Math.min(visibleHeight * 0.62, visibleWidth * 0.94);
          group.scale.setScalar(target / 2.5);
          baseY = -visibleHeight * 0.085;
        };
        resize();

        /* ---------------- animation ---------------- */
        const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
        const onPointerMove = (event: PointerEvent) => {
          pointer.tx = (event.clientX / window.innerWidth) * 2 - 1;
          pointer.ty = (event.clientY / window.innerHeight) * 2 - 1;
        };

        const displace = (time: number) => {
          const array = position.array as Float32Array;
          for (let i = 0; i < array.length; i += 3) {
            const x = base[i];
            const y = base[i + 1];
            const z = base[i + 2];
            const n =
              noise(x * 0.85 + time * 0.2, y * 0.85 - time * 0.16, z * 0.85 + time * 0.12) * 0.21 +
              noise(x * 2.1 - time * 0.28, y * 2.1 + time * 0.2, z * 2.1) * 0.05;
            const r = 1 + n;
            array[i] = x * r;
            array[i + 1] = y * r;
            array[i + 2] = z * r;
          }
          position.needsUpdate = true;
          geometry.computeVertexNormals();
        };

        const renderAt = (time: number) => {
          pointer.x += (pointer.tx - pointer.x) * 0.05;
          pointer.y += (pointer.ty - pointer.y) * 0.05;
          blob.rotation.y = time * 0.11 + pointer.x * 0.55;
          blob.rotation.x = Math.sin(time * 0.27) * 0.1 - pointer.y * 0.35;
          blob.rotation.z = Math.cos(time * 0.19) * 0.06;
          group.position.y = baseY + Math.sin(time * 0.55) * 0.07;
          satellites.forEach((satellite) => {
            const angle = time * satellite.speed + satellite.phase;
            satellite.mesh.position.set(
              Math.cos(angle) * satellite.orbit,
              Math.sin(angle * 0.8 + satellite.phase) * satellite.tilt,
              Math.sin(angle) * satellite.orbit * 0.7,
            );
          });
          renderer.render(scene, camera);
        };

        let raf = 0;
        let onScreen = true;
        let revealed = false;
        const start = performance.now();
        const loop = (now: number) => {
          raf = requestAnimationFrame(loop);
          if (!onScreen || document.hidden) return;
          const time = (now - start) / 1000;
          displace(time);
          renderAt(time);
          if (!revealed) {
            revealed = true;
            canvas.style.opacity = '1';
          }
        };

        const observer = new IntersectionObserver((entries) => {
          onScreen = entries.some((entry) => entry.isIntersecting);
        });
        observer.observe(container);

        const onContextLost = (event: Event) => {
          event.preventDefault();
          setFailed(true);
        };
        canvas.addEventListener('webglcontextlost', onContextLost);

        if (reducedMotion) {
          displace(1.5);
          renderAt(1.5);
          canvas.style.opacity = '1';
        } else {
          window.addEventListener('pointermove', onPointerMove, { passive: true });
          raf = requestAnimationFrame(loop);
        }

        const resizeObserver = new ResizeObserver(resize);
        resizeObserver.observe(container);

        teardown = () => {
          cancelAnimationFrame(raf);
          observer.disconnect();
          resizeObserver.disconnect();
          window.removeEventListener('pointermove', onPointerMove);
          canvas.removeEventListener('webglcontextlost', onContextLost);
          geometry.dispose();
          satelliteGeometry.dispose();
          material.dispose();
          envTarget.dispose();
          renderer.dispose();
        };
      } catch (error) {
        console.warn('[OPX] 3D hero is unavailable — using the CSS glow instead.', error);
        if (!disposed) setFailed(true);
      }
    })();

    return () => {
      disposed = true;
      teardown?.();
    };
  }, []);

  return (
    <div ref={containerRef} className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden>
      {/* Soft glow: visible while WebGL starts and kept as a fallback */}
      <div
        className="absolute left-1/2 top-1/2 h-[min(74vw,640px)] w-[min(74vw,640px)] -translate-x-1/2 -translate-y-[46%] rounded-full opacity-80 blur-3xl"
        style={{
          background:
            'radial-gradient(circle at 34% 30%, rgba(200,255,0,0.20) 0%, rgba(200,255,0,0.06) 38%, rgba(5,5,5,0) 68%)',
        }}
      />
      {!failed && <canvas ref={canvasRef} className="absolute inset-0 h-full w-full opacity-0 transition-opacity duration-1000" />}
    </div>
  );
}
