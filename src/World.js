import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

// Vol de caméra : une station 3D par chapitre, alignées sur l'axe Z. Le scroll pilote la caméra.
const R = Math.random, TAU = Math.PI * 2, SP = 14;
const sstep = (t) => t * t * (3 - 2 * t), clamp01 = (v) => Math.min(1, Math.max(0, v));
const M = (c) => new THREE.MeshStandardMaterial({ color: c, metalness: 0.92, roughness: 0.2 });
const W = (c, o = 0.32) => new THREE.MeshBasicMaterial({ color: c, wireframe: true, transparent: true, opacity: o });
const mesh = (g, m) => new THREE.Mesh(g, m);
const sph = (r) => { const u = R() * 2 - 1, a = R() * TAU, s = Math.sqrt(1 - u * u); return new THREE.Vector3(s * Math.cos(a), u, s * Math.sin(a)).multiplyScalar(r); };
const spin = (g, o, x, y, z) => { (g.userData.sp ||= []).push([o, x, y, z]); return o; };

const BUILD = [
  /* 0 prologue : nœud chromé */ (a, b) => { const g = new THREE.Group(); spin(g, g.add(mesh(new THREE.TorusKnotGeometry(1.25, 0.38, 260, 36, 2, 3), M(a))) && g.children[0], 0.1, 0.25, 0.05); spin(g, g.add(mesh(new THREE.IcosahedronGeometry(2.5, 2), W(b))) && g.children[1], 0.04, -0.06, 0); return g; },
  /* 1 constat : éclats dispersés */ (a, b) => { const g = new THREE.Group(); for (let i = 0; i < 70; i++) { const m = mesh(i % 3 ? new THREE.TetrahedronGeometry(0.15 + R() * 0.4) : new THREE.BoxGeometry(0.2, 0.2 + R() * 0.7, 0.2), i % 4 ? M(a) : W(b, 0.5)); m.position.set((R() - 0.5) * 11, (R() - 0.5) * 7, (R() - 0.5) * 5); m.rotation.set(R() * 3, R() * 3, 0); spin(g, g.add(m) && m, R() * 0.8 - 0.4, R() * 0.8 - 0.4, R() * 0.4); } return g; },
  /* 2 union : quatre sphères autour d'un cœur */ (a, b) => { const g = new THREE.Group(); [[1, 1, 1], [-1, -1, 1], [-1, 1, -1], [1, -1, -1]].forEach((p) => { const s = mesh(new THREE.SphereGeometry(0.5, 48, 32), M(a)); s.position.set(...p).multiplyScalar(1.5); g.add(s); }); g.add(mesh(new THREE.OctahedronGeometry(0.7), M(b))); g.add(new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(3, 3, 3)), new THREE.LineBasicMaterial({ color: b, transparent: true, opacity: 0.5 }))); spin(g, g, 0.1, 0.3, 0); return g; },
  /* 3 communication : ondes */ (a, b) => { const g = new THREE.Group(); for (let k = 0; k < 6; k++) { const t = mesh(new THREE.TorusGeometry(0.7 + k * 0.42, 0.03 + (k % 2) * 0.02, 12, 160), k % 2 ? M(a) : M(b)); t.rotation.x = 1.1; spin(g, g.add(t) && t, 0, 0, 0.25 * (k % 2 ? -1 : 1) / (1 + k * 0.15)); } return g; },
  /* 4 recrutement : réseau */ (a, b) => { const g = new THREE.Group(), P = Array.from({ length: 18 }, () => sph(2.3)); P.forEach((p, i) => { const s = mesh(new THREE.SphereGeometry(i % 5 ? 0.09 : 0.2, 24, 16), M(i % 5 ? b : a)); s.position.copy(p); g.add(s); }); const v = []; P.forEach((p, i) => P.slice(i + 1).forEach((q) => { if (p.distanceTo(q) < 2.9) v.push(p.x, p.y, p.z, q.x, q.y, q.z); })); const lg = new THREE.BufferGeometry(); lg.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); g.add(new THREE.LineSegments(lg, new THREE.LineBasicMaterial({ color: b, transparent: true, opacity: 0.45 }))); spin(g, g, 0.05, 0.18, 0); return g; },
  /* 5 photo/vidéo : diaphragme */ (a, b) => { const g = new THREE.Group(); g.add(mesh(new THREE.TorusGeometry(2.4, 0.05, 16, 200), M(b))); const bl = new THREE.Group(); for (let k = 0; k < 8; k++) { const m = mesh(new THREE.BoxGeometry(1.9, 0.04, 0.9), M(a)); const t = (k / 8) * TAU; m.position.set(Math.cos(t) * 1.3, Math.sin(t) * 1.3, 0); m.rotation.z = t + 0.9; bl.add(m); } g.add(bl); spin(g, bl, 0, 0, 0.18); spin(g, g, 0.12, 0.2, 0); return g; },
  /* 6 réseaux sociaux : orbites */ (a, b) => { const g = new THREE.Group(); g.add(mesh(new THREE.SphereGeometry(0.55, 48, 32), M(a))); for (let k = 0; k < 5; k++) { const pv = new THREE.Group(); pv.rotation.set(k * 0.7, 0, k * 0.5); const r = 1.3 + k * 0.4; pv.add(mesh(new THREE.TorusGeometry(r, 0.008, 6, 160), W(b, 0.6))); const s = mesh(new THREE.SphereGeometry(0.13 + (k % 2) * 0.06, 24, 16), M(k % 2 ? b : a)); s.position.x = r; pv.add(s); spin(g, g.add(pv) && pv, 0, 0, 0); pv.userData.o = 0.5 + k * 0.18; g.userData.sp[g.userData.sp.length - 1] = [pv, 0, 0.5 + k * 0.18, 0]; } return g; },
  /* 7 méthode : hélice de marches */ (a, b) => { const g = new THREE.Group(); for (let i = 0; i < 40; i++) { const y = -2.8 + (i / 39) * 5.6, an = y * 2.4 + (i % 2) * Math.PI; const m = mesh(new THREE.BoxGeometry(0.5, 0.08, 0.22), M(i % 2 ? a : b)); m.position.set(Math.cos(an) * 1.3, y, Math.sin(an) * 1.3); m.rotation.y = -an; g.add(m); } spin(g, g, 0, 0.3, 0); return g; },
  /* 8 finale : dodécaèdre */ (a, b) => { const g = new THREE.Group(); spin(g, g.add(mesh(new THREE.DodecahedronGeometry(1.7), M(a))) && g.children[0], 0.1, 0.2, 0); spin(g, g.add(mesh(new THREE.IcosahedronGeometry(2.6, 1), W(b))) && g.children[1], -0.05, -0.1, 0.05); return g; },
];

export function startWorld(canvas) {
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' }); } catch { return null; }
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.75));
  renderer.setClearColor(0x05060a, 1);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(0x05060a, 10, 46);
  const pm = new THREE.PMREMGenerator(renderer);
  scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture; scene.environmentIntensity = 0.55;
  const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 80);
  scene.add(new THREE.AmbientLight(0xffffff, 0.2));
  const key = new THREE.DirectionalLight(0xffffff, 1.6); key.position.set(4, 5, 6); scene.add(key);
  const glow = new THREE.PointLight(0xd4ff3a, 40, 30); scene.add(glow);

  let lastW = 0, lastH = 0, anchors = [], stations = [], dust, vh = 1, sy = scrollY, wide = true, loaded = performance.now(), vel = 0, lastSy = scrollY, pulseAt = -1e9;
  const cur = { f: 0, a: new THREE.Color('#d4ff3a') }, tmp = new THREE.Color(), mouse = { x: 0, y: 0 };
  const build = () => {
    const K = anchors.length; if (stations.length || K < 2) return;
    anchors.forEach((an, k) => { if (an.dim <= 0) return; const g = BUILD[an.shape](an.a, an.b); g.position.z = -k * SP; scene.add(g); stations.push({ g, k, an }); });
    const n = 1500, p = new Float32Array(n * 3); for (let i = 0; i < n; i++) p.set([(R() - 0.5) * 28, (R() - 0.5) * 18, 8 - R() * (K * SP + 12)], i * 3);
    const dg = new THREE.BufferGeometry(); dg.setAttribute('position', new THREE.BufferAttribute(p, 3));
    dust = new THREE.Points(dg, new THREE.PointsMaterial({ size: 0.035, color: 0xf2efe8, transparent: true, opacity: 0.6, depthWrite: false })); scene.add(dust);
  };
  const measure = () => {
    const vw = innerWidth; vh = innerHeight; wide = vw / vh > 0.9;
    if (vw !== lastW || vh !== lastH) { lastW = vw; lastH = vh; renderer.setSize(vw, vh, false); camera.aspect = vw / vh; camera.updateProjectionMatrix(); }
    anchors = [...document.querySelectorAll('[data-ch]')].map((el) => { const d = el.dataset, [a, b] = d.c.split(','); return { top: el.getBoundingClientRect().top + scrollY, shape: +d.shape, side: +d.side, dim: +d.dim, a: new THREE.Color('#' + a), b: new THREE.Color('#' + b) }; });
    build();
  };
  const ro = new ResizeObserver(measure); ro.observe(document.body);
  addEventListener('resize', measure); visualViewport?.addEventListener('resize', measure);
  const onScroll = () => { sy = scrollY; }; addEventListener('scroll', onScroll, { passive: true });
  const onMove = (e) => { mouse.x = e.clientX / innerWidth - 0.5; mouse.y = e.clientY / innerHeight - 0.5; };
  const onDown = () => { pulseAt = performance.now(); };
  addEventListener('pointermove', onMove, { passive: true }); addEventListener('pointerdown', onDown, { passive: true });

  let raf = 0, prev = performance.now();
  const frame = (now) => {
    raf = requestAnimationFrame(frame);
    const K = anchors.length; if (K < 2) return;
    const dt = Math.min(0.05, (now - prev) / 1000); prev = now;
    let F = 0; for (let k = 1; k < K; k++) F += sstep(clamp01((vh * 0.95 - (anchors[k].top - sy)) / (vh * 0.85)));
    cur.f += (F - cur.f) * (reduced ? 1 : 0.06);
    vel += (Math.max(-1, Math.min(1, (sy - lastSy) / 50)) - vel) * 0.1; lastSy = sy;
    const kick = reduced ? 0 : Math.max(0, 1 - (now - pulseAt) / 1000), intro = reduced ? 1 : 1 - Math.pow(1 - clamp01((now - loaded - 200) / 2200), 3);
    const i = Math.min(Math.floor(cur.f), K - 2), t = cur.f - i;
    cur.a.lerp(tmp.copy(anchors[i].a).lerp(anchors[i + 1].a, t), 0.08); glow.color.copy(cur.a);
    camera.position.set(mouse.x * 0.9, -mouse.y * 0.6, 9 - cur.f * SP + (1 - intro) * 14);
    camera.rotation.set(mouse.y * 0.05, -mouse.x * 0.07, -vel * 0.05 - mouse.x * 0.03);
    camera.fov = 45 + kick * 14 + Math.abs(vel) * 8; camera.updateProjectionMatrix();
    glow.position.set(camera.position.x + 2, camera.position.y + 3, camera.position.z - 4);
    stations.forEach(({ g, k, an }) => {
      const near = Math.abs(cur.f - k) < 1.2; g.visible = near; if (!near) return;
      const s = (wide ? 1 : 0.74) * (an.dim < 0.5 ? 0.45 : 1) * (0.9 + 0.1 * intro);
      g.scale.setScalar(s); g.position.x = wide ? an.side * 3.2 : 0; g.position.y = 0;
      if (an.dim < 0.5) g.position.z = -k * SP - 5;
      const boost = 1 + kick * 9 + Math.abs(vel) * 4;
      (g.userData.sp || []).forEach(([o, x, y, z]) => { if (o === g) { g.rotation.y += y * dt * boost + (mouse.x * 0.4 - g.rotation.y * 0) * 0; return; } o.rotation.x += x * dt * boost; o.rotation.y += y * dt * boost; o.rotation.z += z * dt * boost; });
      if (!reduced) g.rotation.x += (mouse.y * 0.5 - g.rotation.x) * 0.04;
    });
    renderer.render(scene, camera);
  };
  measure(); raf = requestAnimationFrame(frame);
  return {
    pulse: () => { pulseAt = performance.now(); },
    stop: () => { cancelAnimationFrame(raf); ro.disconnect(); removeEventListener('resize', measure); visualViewport?.removeEventListener('resize', measure); removeEventListener('scroll', onScroll); removeEventListener('pointermove', onMove); removeEventListener('pointerdown', onDown); scene.traverse((o) => { o.geometry?.dispose(); o.material?.dispose?.(); }); pm.dispose(); renderer.dispose(); },
  };
}
