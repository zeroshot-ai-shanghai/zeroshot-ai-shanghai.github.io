import * as THREE from './vendor/three/three.module.js';
import { OrbitControls } from './vendor/three/jsm/controls/OrbitControls.js';
import { RoundedBoxGeometry } from './vendor/three/jsm/geometries/RoundedBoxGeometry.js';

const PALETTE = {
  accent: 0x0071e3,
  cyan: 0x38bdf8,
  beacon: 0xf97316,
  line: 0xd8cec8,
};

function createStudioContext(container, { cameraPos, target = [0, 0, 0], fov = 35, localClipping = true, onEnter = null } = {}) {
  const w = container.clientWidth || 960;
  const h = container.clientHeight || 560;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  } catch (err) {
    container.innerHTML = `<div class="webgl-fallback">WebGL preview unavailable in this browser.</div>`;
    return null;
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(w, h, false);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.04;
  renderer.localClippingEnabled = localClipping;
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();

  const camera = new THREE.PerspectiveCamera(fov, w / h, 0.1, 80);
  camera.position.set(...cameraPos);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.target.set(...target);
  controls.enableDamping = true;
  controls.dampingFactor = 0.065;
  controls.maxPolarAngle = Math.PI * 0.485;
  controls.minPolarAngle = 0.015;
  controls.update();

  const hemi = new THREE.HemisphereLight(0xffffff, 0xe8ded5, 1.32);
  scene.add(hemi);

  const key = new THREE.DirectionalLight(0xfffaf4, 1.48);
  key.position.set(5.5, 9.0, 6.2);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.camera.near = 1;
  key.shadow.camera.far = 28;
  const d = 6;
  key.shadow.camera.left = -d;
  key.shadow.camera.right = d;
  key.shadow.camera.top = d;
  key.shadow.camera.bottom = -d;
  key.shadow.bias = -0.0005;
  scene.add(key);

  const rim = new THREE.DirectionalLight(0xd8e2ec, 0.62);
  rim.position.set(-6.0, 4.5, -5.0);
  scene.add(rim);

  const ro = new ResizeObserver(() => {
    const nw = container.clientWidth;
    const nh = container.clientHeight;
    if (nw <= 0 || nh <= 0) return;
    camera.aspect = nw / nh;
    camera.updateProjectionMatrix();
    renderer.setSize(nw, nh, false);
  });
  ro.observe(container);

  let visible = true;
  let wasVisible = false;
  const io = new IntersectionObserver(
    (entries) => {
      const nowVis = entries.some((e) => e.isIntersecting);
      if (nowVis && !wasVisible && typeof onEnter === 'function') {
        onEnter();
      }
      wasVisible = nowVis;
      visible = nowVis;
    },
    { threshold: 0.12 },
  );
  io.observe(container);

  return {
    renderer,
    scene,
    camera,
    controls,
    isVisible: () => visible && !document.hidden,
  };
}

function makePlate(w, h, d, color, edgeColor) {
  const group = new THREE.Group();
  const geo = new RoundedBoxGeometry(w, h, d, 3, Math.min(0.08, h * 0.4));
  const mat = new THREE.MeshStandardMaterial({
    color,
    roughness: 0.42,
    metalness: 0.05,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  group.add(mesh);

  if (edgeColor !== undefined) {
    const edges = new THREE.EdgesGeometry(geo, 22);
    const line = new THREE.LineSegments(
      edges,
      new THREE.LineBasicMaterial({ color: edgeColor, transparent: true, opacity: 0.45 }),
    );
    group.add(line);
  }
  return { group, mesh, mat };
}

function buildExtrudedLayerGeometry(flatPolys, centerX, centerY, spanLimit, yBottom, yTop) {
  const positions = [];
  const normals = [];
  const height = yTop - yBottom;

  for (let pIdx = 0; pIdx < flatPolys.length; pIdx++) {
    const flat = flatPolys[pIdx];
    if (!flat || flat.length < 6) continue;

    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    for (let i = 0; i < flat.length; i += 2) {
      const x = flat[i] - centerX;
      const y = flat[i + 1] - centerY;
      if (x < minX) minX = x;
      if (x > maxX) maxX = x;
      if (y < minY) minY = y;
      if (y > maxY) maxY = y;
    }
    if (maxX < -spanLimit || minX > spanLimit || maxY < -spanLimit || minY > spanLimit) continue;

    const pts = [];
    for (let i = 0; i < flat.length; i += 2) {
      const px = flat[i] - centerX;
      const pz = -(flat[i + 1] - centerY);
      const prev = pts[pts.length - 1];
      if (!prev || (px - prev.x) * (px - prev.x) + (pz - prev.y) * (pz - prev.y) > 0.000036) {
        pts.push(new THREE.Vector2(px, pz));
      }
    }
    if (pts.length > 2) {
      const first = pts[0], last = pts[pts.length - 1];
      if (first.distanceToSquared(last) < 0.000018) pts.pop();
    }
    if (pts.length < 3) continue;

    if (THREE.ShapeUtils.isClockWise(pts)) pts.reverse();
    const tris = THREE.ShapeUtils.triangulateShape(pts, []);
    if (!tris || !tris.length) continue;

    for (let t = 0; t < tris.length; t++) {
      const [a, b, c] = tris[t];
      const va = pts[a], vb = pts[b], vc = pts[c];
      positions.push(va.x, yTop, va.y, vb.x, yTop, vb.y, vc.x, yTop, vc.y);
      normals.push(0, 1, 0, 0, 1, 0, 0, 1, 0);
    }

    if (height > 0.001) {
      for (let i = 0; i < pts.length; i++) {
        const p0 = pts[i];
        const p1 = pts[(i + 1) % pts.length];
        const dx = p1.x - p0.x;
        const dz = p1.y - p0.y;
        const len = Math.hypot(dx, dz);
        if (len < 1e-6) continue;
        const nx = dz / len;
        const nz = -dx / len;

        positions.push(
          p0.x, yBottom, p0.y,
          p1.x, yBottom, p1.y,
          p1.x, yTop, p1.y,
          p0.x, yBottom, p0.y,
          p1.x, yTop, p1.y,
          p0.x, yTop, p0.y,
        );
        for (let k = 0; k < 6; k++) normals.push(nx, 0, nz);
      }
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  return geo;
}

function initOpc3D() {
  const container = document.getElementById('opc-3d-canvas');
  if (!container) return;

  let sweepPhase = 0;
  const ctx = createStudioContext(container, {
    cameraPos: [0.0, 2.75, 0.045],
    target: [0, 0.05, 0],
    fov: 35,
    localClipping: true,
    onEnter: () => {
      sweepPhase = 0;
    },
  });
  if (!ctx) return;

  const { renderer, scene, camera, controls, isVisible } = ctx;
  controls.minDistance = 1.0;
  controls.maxDistance = 8.5;

  const softFill = new THREE.DirectionalLight(0xffffff, 0.68);
  softFill.position.set(-3.5, 5.2, 4.8);
  scene.add(softFill);

  const SPAN_HALF = 2.52;
  const pedestal = makePlate(SPAN_HALF * 2 + 0.16, 0.18, SPAN_HALF * 2 + 0.16, 0xfcf9f5, PALETTE.line);
  pedestal.group.position.y = -0.10;
  scene.add(pedestal.group);

  const waferGrid = new THREE.GridHelper(SPAN_HALF * 2, 12, 0xdad2cc, 0xeee8e3);
  waferGrid.position.y = -0.008;
  scene.add(waferGrid);

  const planeR0 = new THREE.Plane(new THREE.Vector3(-1, 0, 0), 0.0);
  const planeOpt = new THREE.Plane(new THREE.Vector3(1, 0, 0), 0.0);

  const wiperGroup = new THREE.Group();
  scene.add(wiperGroup);
  const blade = new THREE.Mesh(
    new THREE.BoxGeometry(0.012, 0.68, SPAN_HALF * 2 + 0.16),
    new THREE.MeshPhysicalMaterial({
      color: PALETTE.accent,
      transparent: true,
      opacity: 0.22,
      roughness: 0.1,
      depthWrite: false,
    }),
  );
  blade.position.y = 0.34;
  wiperGroup.add(blade);

  const bladeEdges = new THREE.LineSegments(
    new THREE.EdgesGeometry(new THREE.BoxGeometry(0.014, 0.68, SPAN_HALF * 2 + 0.16)),
    new THREE.LineBasicMaterial({ color: PALETTE.accent, transparent: true, opacity: 0.8 }),
  );
  bladeEdges.position.y = 0.34;
  wiperGroup.add(bladeEdges);

  const bladeRail = new THREE.Mesh(
    new THREE.BoxGeometry(0.024, 0.018, SPAN_HALF * 2 + 0.18),
    new THREE.MeshBasicMaterial({ color: PALETTE.accent }),
  );
  bladeRail.position.y = 0.006;
  wiperGroup.add(bladeRail);

  const bladeTopBar = new THREE.Mesh(
    new THREE.BoxGeometry(0.016, 0.014, SPAN_HALF * 2 + 0.18),
    new THREE.MeshBasicMaterial({ color: PALETTE.cyan, transparent: true, opacity: 0.92 }),
  );
  bladeTopBar.position.y = 0.105;
  wiperGroup.add(bladeTopBar);

  const beaconRing = new THREE.Mesh(
    new THREE.RingGeometry(0.11, 0.145, 40),
    new THREE.MeshBasicMaterial({ color: PALETTE.beacon, side: THREE.DoubleSide, transparent: true, opacity: 0.85 }),
  );
  beaconRing.rotation.x = -Math.PI / 2;
  beaconRing.position.set(0, 0.15, 0);
  scene.add(beaconRing);

  const layerState = {
    target_30: true,
    wafer_nom_5: true,
    pv_band_6: false,
    opc_mask_101: false,
    sraf_40: false,
  };
  let wipeFrac = 0.50;
  let sweepActive = true;
  let exploded = false;

  const r0Meshes = {};
  const optMeshes = {};

  function updateClipping() {
    const xSplit = THREE.MathUtils.lerp(-SPAN_HALF, SPAN_HALF, wipeFrac);
    planeR0.constant = xSplit;
    planeOpt.constant = -xSplit;
    wiperGroup.position.x = xSplit;
    wiperGroup.visible = wipeFrac > 0.02 && wipeFrac < 0.98;
    const readout = document.getElementById('opc3d-readout');
    if (readout) {
      if (wipeFrac >= 0.96) readout.textContent = 'VIEW: BASELINE R0';
      else if (wipeFrac <= 0.04) readout.textContent = 'VIEW: ZEROSHOT OPTIMIZED (-83% MAX EPE)';
      else readout.textContent = `WIPER ${Math.round(wipeFrac * 100)}% · R0 ◀ ▶ ZeroShot (-83%)`;
    }
  }

  function applyVisibility() {
    Object.keys(layerState).forEach((k) => {
      if (r0Meshes[k]) r0Meshes[k].visible = layerState[k];
      if (optMeshes[k]) optMeshes[k].visible = layerState[k];
    });
  }

  const wipeSlider = document.getElementById('opc3d-wipe');
  const wipeVal = document.getElementById('opc3d-wipe-val');
  const modeBtns = Array.from(document.querySelectorAll('#opc3d-modes button'));
  const camBtns = Array.from(document.querySelectorAll('#opc3d-cams button[data-opc-cam]'));
  const layerBtns = Array.from(document.querySelectorAll('#opc3d-layers button'));
  const explodeBtn = document.getElementById('opc3d-explode');

  modeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      modeBtns.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      const m = btn.dataset.opcMode;
      sweepActive = m === 'sweep';
      if (m === 'r0') wipeFrac = 1.0;
      else if (m === 'opt') wipeFrac = 0.0;
      else if (m === 'split') wipeFrac = 0.50;
      if (wipeSlider) wipeSlider.value = String(Math.round(wipeFrac * 100));
      if (wipeVal) wipeVal.textContent = `${Math.round(wipeFrac * 100)}%`;
      updateClipping();
    });
  });

  if (wipeSlider) {
    wipeSlider.addEventListener('input', () => {
      sweepActive = false;
      wipeFrac = Number(wipeSlider.value) / 100;
      if (wipeVal) wipeVal.textContent = `${Math.round(wipeFrac * 100)}%`;
      modeBtns.forEach((b) => b.setAttribute('aria-pressed', 'false'));
      updateClipping();
    });
  }

  camBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      camBtns.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      const c = btn.dataset.opcCam;
      if (c === 'top') {
        camera.position.set(0.0, 2.75, 0.045);
        controls.target.set(0, 0.05, 0);
        exploded = false;
        if (explodeBtn) explodeBtn.setAttribute('aria-pressed', 'false');
      } else if (c === 'topfull') {
        camera.position.set(0.0, 6.20, 0.10);
        controls.target.set(0, 0.05, 0);
        exploded = false;
        if (explodeBtn) explodeBtn.setAttribute('aria-pressed', 'false');
      } else if (c === 'hotspot') {
        camera.position.set(1.32, 1.48, 1.82);
        controls.target.set(0, 0.05, 0);
      }
      controls.update();
    });
  });

  layerBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const k = btn.dataset.layer;
      layerState[k] = !layerState[k];
      btn.classList.toggle('on', layerState[k]);
      applyVisibility();
    });
  });

  if (explodeBtn) {
    explodeBtn.addEventListener('click', () => {
      exploded = !exploded;
      explodeBtn.setAttribute('aria-pressed', String(exploded));
      if (exploded && controls.getPolarAngle() < 0.28) {
        camera.position.set(1.65, 1.75, 2.25);
        controls.target.set(0, 0.14, 0);
        controls.update();
        camBtns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.opcCam === 'hotspot')));
      }
    });
  }

  fetch('./assets/opc_interactive_data.json')
    .then((r) => r.json())
    .then((data) => {
      const [hx, hy] = data.hotspot_xy_um;
      const spec = [
        { key: 'target_30', y0: 0.00, y1: 0.036, r0Col: 0xddd6d0, optCol: 0xddd6d0, emR0: 0xd0c8c1, emOpt: 0xd0c8c1, emInt: 0.38, op: 0.96, shadow: false, lift: 0.0 },
        { key: 'pv_band_6', y0: 0.012, y1: 0.064, r0Col: 0xf4b6a8, optCol: 0x93c5fd, emR0: 0xe89886, emOpt: 0x60a5fa, emInt: 0.34, op: 0.34, shadow: false, lift: 0.07 },
        { key: 'wafer_nom_5', y0: 0.038, y1: 0.092, r0Col: 0xf2957e, optCol: 0x2563eb, emR0: 0xe37d64, emOpt: 0x1d4ed8, emInt: 0.42, op: 0.65, shadow: false, lift: 0.14 },
        { key: 'opc_mask_101', y0: 0.140, y1: 0.180, r0Col: 0xe8cca8, optCol: 0xe8cca8, emR0: 0xd4b28a, emOpt: 0xd4b28a, emInt: 0.34, op: 0.42, shadow: false, lift: 0.28 },
        { key: 'sraf_40', y0: 0.192, y1: 0.230, r0Col: 0x38bdf8, optCol: 0x38bdf8, emR0: 0x0ea5e9, emOpt: 0x0ea5e9, emInt: 0.34, op: 0.88, shadow: false, lift: 0.40 },
      ];

      spec.forEach((s) => {
        const gR0 = buildExtrudedLayerGeometry(data.r0.layers[s.key], hx, hy, SPAN_HALF, s.y0, s.y1);
        const mR0 = new THREE.MeshStandardMaterial({
          color: s.r0Col,
          emissive: s.emR0,
          emissiveIntensity: s.emInt,
          roughness: 0.38,
          metalness: 0.04,
          transparent: s.op < 0.98,
          opacity: s.op,
          depthWrite: s.op >= 0.85,
          side: THREE.DoubleSide,
          clippingPlanes: [planeR0],
          clipShadows: true,
        });
        const meshR0 = new THREE.Mesh(gR0, mR0);
        meshR0.castShadow = s.shadow;
        meshR0.receiveShadow = true;
        meshR0.userData.lift = s.lift;
        scene.add(meshR0);
        r0Meshes[s.key] = meshR0;

        const gOpt = buildExtrudedLayerGeometry(data.opt.layers[s.key], hx, hy, SPAN_HALF, s.y0, s.y1);
        const mOpt = new THREE.MeshStandardMaterial({
          color: s.optCol,
          emissive: s.emOpt,
          emissiveIntensity: s.emInt,
          roughness: 0.38,
          metalness: 0.04,
          transparent: s.op < 0.98,
          opacity: s.op,
          depthWrite: s.op >= 0.85,
          side: THREE.DoubleSide,
          clippingPlanes: [planeOpt],
          clipShadows: true,
        });
        const meshOpt = new THREE.Mesh(gOpt, mOpt);
        meshOpt.castShadow = s.shadow;
        meshOpt.receiveShadow = true;
        meshOpt.userData.lift = s.lift;
        scene.add(meshOpt);
        optMeshes[s.key] = meshOpt;
      });

      applyVisibility();
      updateClipping();
    })
    .catch((err) => {
      console.error('Failed to load 3D OPC polygons:', err);
    });

  const clock = new THREE.Clock();
  function animate() {
    requestAnimationFrame(animate);
    if (!isVisible()) return;

    const dt = Math.min(clock.getDelta(), 0.05);
    const t = clock.elapsedTime;

    if (sweepActive) {
      sweepPhase += dt;
      wipeFrac = 0.50 + 0.28 * Math.sin(sweepPhase * 1.15);
      if (wipeSlider) wipeSlider.value = String(Math.round(wipeFrac * 100));
      if (wipeVal) wipeVal.textContent = `${Math.round(wipeFrac * 100)}%`;
      updateClipping();
    }

    [...Object.values(r0Meshes), ...Object.values(optMeshes)].forEach((m) => {
      const targetY = exploded ? m.userData.lift : 0.0;
      m.position.y += (targetY - m.position.y) * 0.10;
    });

    const pulse = 1.0 + 0.14 * Math.sin(t * 3.0);
    beaconRing.scale.setScalar(pulse);
    beaconRing.position.y = exploded ? 0.24 : 0.13;

    controls.update();
    renderer.render(scene, camera);
  }
  updateClipping();
  animate();
}

initOpc3D();
