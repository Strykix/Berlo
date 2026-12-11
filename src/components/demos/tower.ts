import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { clamp, ease, lerp } from "@/lib/anim";

/**
 * Résidence 3D qui se construit étage par étage, puis passe du jour à la nuit.
 * Tout est généré en code (aucun modèle ni image).
 */

const backOut = (t: number) => {
  const c = 1.4;
  return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2);
};

const FLOORS = 7;
const FH = 1.15;
const BW = 9;
const BD = 5.2;

export type TowerOpts = { shiftRight?: boolean; small?: boolean; distance?: number };

export function createTower(canvas: HTMLCanvasElement, opts: TowerOpts = {}) {
  const small = !!opts.small;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: !small, alpha: false, powerPreference: "high-performance" });
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  const envTex = pmrem.fromScene(room, 0.04).texture;
  room.dispose(); // l'éclairage est déjà calculé dans envTex
  scene.environment = envTex;

  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 300);

  // Ciel dégradé
  const skyU = { uTop: { value: new THREE.Color() }, uBot: { value: new THREE.Color() } };
  const sky = new THREE.Mesh(
    new THREE.SphereGeometry(120, 32, 16),
    new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      uniforms: skyU,
      vertexShader: "varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",
      fragmentShader:
        "uniform vec3 uTop; uniform vec3 uBot; varying vec3 vP; void main(){ float h = clamp(normalize(vP).y*1.6+0.12, 0.0, 1.0); gl_FragColor = vec4(mix(uBot, uTop, pow(h, 0.8)), 1.0); }",
    }),
  );
  scene.add(sky);
  scene.fog = new THREE.Fog(0xffffff, 40, 110);

  // Lumières
  const hemi = new THREE.HemisphereLight(0xdfe8f2, 0x8a7a66, 0.9);
  scene.add(hemi);
  const sun = new THREE.DirectionalLight(0xffd2a0, 2.6);
  sun.position.set(14, 12, 9);
  sun.castShadow = true;
  sun.shadow.mapSize.set(small ? 512 : 1536, small ? 512 : 1536);
  Object.assign(sun.shadow.camera, { left: -18, right: 18, top: 18, bottom: -18, near: 1, far: 60 });
  sun.shadow.bias = -0.0005;
  scene.add(sun);
  const moon = new THREE.DirectionalLight(0x8aa2e0, 0);
  moon.position.set(-10, 14, -6);
  scene.add(moon);

  // Sol et jardin
  const groundMat = new THREE.MeshStandardMaterial({ color: 0xd3c9b9, roughness: 1 });
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(260, 260), groundMat);
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  scene.add(ground);
  const lawnMat = new THREE.MeshStandardMaterial({ color: 0x8fa774, roughness: 1 });
  const lawn = new THREE.Mesh(new THREE.BoxGeometry(26, 0.06, 17), lawnMat);
  lawn.position.y = 0.03;
  lawn.receiveShadow = true;
  scene.add(lawn);
  const pathMat = new THREE.MeshStandardMaterial({ color: 0xe9e1d3, roughness: 0.9 });
  const path = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.08, 8), pathMat);
  path.position.set(0, 0.05, BD / 2 + 4.2);
  path.receiveShadow = true;
  scene.add(path);
  const podium = new THREE.Mesh(new THREE.BoxGeometry(BW + 1.4, 0.2, BD + 1.4), pathMat);
  podium.position.y = 0.1;
  podium.receiveShadow = true;
  scene.add(podium);

  // Arbres
  const trunkGeo = new THREE.CylinderGeometry(0.09, 0.13, 1, 6);
  const leafGeo = new THREE.IcosahedronGeometry(1, 1);
  const trunkMat = new THREE.MeshStandardMaterial({ color: 0x6b5643, roughness: 1 });
  const leafMats = [0x6f8f55, 0x7e9c5f, 0x5f7f4c].map((c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.95, flatShading: true }));
  const trees: THREE.Group[] = [];
  const spots = [
    [-11, -5], [-11.5, 1], [-10, 6.5], [-6, 8], [6, 8.2], [10.5, 6], [11.5, 0.5], [11, -5.5], [-7, -7.5], [7.5, -7.5], [-3, 9.5], [3.4, 9.8], [-13.5, -1.5], [13.5, 3],
  ];
  spots.forEach(([x, z], i) => {
    const g = new THREE.Group();
    const s = 0.8 + ((i * 37) % 10) / 20;
    const trunk = new THREE.Mesh(trunkGeo, trunkMat);
    trunk.position.y = 0.5 * s;
    trunk.scale.set(s, s, s);
    trunk.castShadow = true;
    const leaf = new THREE.Mesh(leafGeo, leafMats[i % 3]);
    leaf.position.y = 1.5 * s;
    leaf.scale.set(0.85 * s, 1.05 * s, 0.85 * s);
    leaf.castShadow = true;
    g.add(trunk, leaf);
    g.position.set(x, 0, z);
    scene.add(g);
    trees.push(g);
  });

  // Réverbères (allumés la nuit)
  const lampGlow = new THREE.MeshBasicMaterial({ color: 0x332a1e, toneMapped: false });
  const postMat = new THREE.MeshStandardMaterial({ color: 0x2b2f36, roughness: 0.6, metalness: 0.4 });
  const lamps: THREE.PointLight[] = [];
  [[-1.8, BD / 2 + 2.5], [1.8, BD / 2 + 2.5], [-1.8, BD / 2 + 6], [1.8, BD / 2 + 6]].forEach(([x, z]) => {
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.05, 1.4, 6), postMat);
    post.position.set(x, 0.7, z);
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.11, 12, 8), lampGlow);
    bulb.position.set(x, 1.45, z);
    const light = new THREE.PointLight(0xffc27a, 0, 6, 1.6);
    light.position.set(x, 1.5, z);
    scene.add(post, bulb, light);
    lamps.push(light);
  });

  // Bâtiment
  const building = new THREE.Group();
  building.position.y = 0.2;
  scene.add(building);
  const slabMat = new THREE.MeshStandardMaterial({ color: 0xeee8de, roughness: 0.7 });
  const glassMat = new THREE.MeshStandardMaterial({ color: 0x3a4a5c, roughness: 0.08, metalness: 0.85, envMapIntensity: 1.2 });
  const finMat = new THREE.MeshStandardMaterial({ color: 0xf5f1ea, roughness: 0.5 });
  const railMat = new THREE.MeshStandardMaterial({ color: 0xcfe2ef, roughness: 0.1, metalness: 0.2, transparent: true, opacity: 0.28 });
  const planterMat = new THREE.MeshStandardMaterial({ color: 0x6f8f55, roughness: 1, flatShading: true });

  const winGeo = new THREE.PlaneGeometry(BW / 8 - 0.16, FH - 0.42);
  const sideWinGeo = new THREE.PlaneGeometry(BD / 4 - 0.18, FH - 0.42);
  const winMat = new THREE.MeshBasicMaterial({ toneMapped: false });
  const windows = new THREE.InstancedMesh(winGeo, winMat, FLOORS * 16);
  const sideWindows = new THREE.InstancedMesh(sideWinGeo, winMat, FLOORS * 8);
  const thresholds: number[] = [];
  const floorOf: number[] = [];
  const sideFloorOf: number[] = [];
  let seed = 11;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

  const floors: THREE.Group[] = [];
  const m4 = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const v = new THREE.Vector3();
  const one = new THREE.Vector3(1, 1, 1);
  let wi = 0;
  let si = 0;

  for (let i = 0; i < FLOORS; i++) {
    const f = new THREE.Group();
    f.position.y = i * FH;
    const slab = new THREE.Mesh(new THREE.BoxGeometry(BW + 0.35, 0.16, BD + 0.35), slabMat);
    slab.position.y = 0.08;
    slab.castShadow = slab.receiveShadow = true;
    const glass = new THREE.Mesh(new THREE.BoxGeometry(BW - 0.1, FH - 0.16, BD - 0.1), glassMat);
    glass.position.y = 0.16 + (FH - 0.16) / 2;
    glass.castShadow = glass.receiveShadow = true;
    f.add(slab, glass);
    for (let k = 0; k <= 8; k++) {
      for (const side of [1, -1]) {
        const fin = new THREE.Mesh(new THREE.BoxGeometry(0.07, FH - 0.16, 0.16), finMat);
        fin.position.set(-BW / 2 + (k * BW) / 8, glass.position.y, (side * BD) / 2);
        fin.castShadow = true;
        f.add(fin);
      }
    }
    if (i > 0) {
      const balcony = new THREE.Mesh(new THREE.BoxGeometry(BW * 0.92, 0.08, 1), slabMat);
      balcony.position.set(0, 0.06, BD / 2 + 0.55);
      balcony.castShadow = balcony.receiveShadow = true;
      const rail = new THREE.Mesh(new THREE.BoxGeometry(BW * 0.92, 0.42, 0.02), railMat);
      rail.position.set(0, 0.31, BD / 2 + 1.04);
      f.add(balcony, rail);
    }
    if (i === FLOORS - 1) {
      const roof = new THREE.Mesh(new THREE.BoxGeometry(BW + 0.35, 0.14, BD + 0.35), slabMat);
      roof.position.y = FH + 0.07;
      roof.castShadow = true;
      f.add(roof);
      for (let k = 0; k < 6; k++) {
        const pl = new THREE.Mesh(new THREE.IcosahedronGeometry(0.32, 0), planterMat);
        pl.position.set(-BW / 2 + 0.8 + k * ((BW - 1.6) / 5), FH + 0.4, BD / 2 - 0.4);
        pl.castShadow = true;
        f.add(pl);
      }
      const pergola = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.06, 2), finMat);
      pergola.position.set(BW / 2 - 2, FH + 1.1, 0);
      pergola.castShadow = true;
      f.add(pergola);
    }
    building.add(f);
    floors.push(f);

    // Fenêtres façades avant et arrière
    for (let k = 0; k < 8; k++) {
      for (const side of [1, -1]) {
        v.set(-BW / 2 + (k + 0.5) * (BW / 8), i * FH + 0.2 + 0.16 + (FH - 0.16) / 2, (side * (BD - 0.1)) / 2 + side * 0.012);
        q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), side > 0 ? 0 : Math.PI);
        m4.compose(v, q, one);
        windows.setMatrixAt(wi, m4);
        thresholds[wi] = 0.05 + rnd() * 1.2;
        floorOf[wi] = i;
        wi++;
      }
    }
    // Fenêtres pignons
    for (let k = 0; k < 4; k++) {
      for (const side of [1, -1]) {
        v.set((side * (BW - 0.1)) / 2 + side * 0.012, i * FH + 0.2 + 0.16 + (FH - 0.16) / 2, -BD / 2 + (k + 0.5) * (BD / 4));
        q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), (side * Math.PI) / 2);
        m4.compose(v, q, one);
        sideWindows.setMatrixAt(si, m4);
        thresholds[FLOORS * 16 + si] = 0.05 + rnd() * 1.2;
        sideFloorOf[si] = i;
        si++;
      }
    }
  }
  windows.instanceMatrix.needsUpdate = true;
  sideWindows.instanceMatrix.needsUpdate = true;
  scene.add(windows, sideWindows);
  const baseMatrices = { front: [] as THREE.Matrix4[], side: [] as THREE.Matrix4[] };
  for (let k = 0; k < windows.count; k++) {
    const m = new THREE.Matrix4();
    windows.getMatrixAt(k, m);
    baseMatrices.front.push(m);
  }
  for (let k = 0; k < sideWindows.count; k++) {
    const m = new THREE.Matrix4();
    sideWindows.getMatrixAt(k, m);
    baseMatrices.side.push(m);
  }

  // Grue de chantier
  const craneMat = new THREE.MeshStandardMaterial({ color: 0xf2b134, roughness: 0.6 });
  const crane = new THREE.Group();
  const mast = new THREE.Mesh(new THREE.BoxGeometry(0.32, 12, 0.32), craneMat);
  mast.position.y = 6;
  const jib = new THREE.Group();
  jib.position.y = 12;
  const arm = new THREE.Mesh(new THREE.BoxGeometry(10, 0.26, 0.26), craneMat);
  arm.position.x = -3.2;
  const counter = new THREE.Mesh(new THREE.BoxGeometry(1, 0.6, 0.6), new THREE.MeshStandardMaterial({ color: 0x3a3f46 }));
  counter.position.x = 2;
  const cable = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 4, 4), new THREE.MeshBasicMaterial({ color: 0x222222 }));
  cable.position.set(-6, -2, 0);
  jib.add(arm, counter, cable);
  crane.add(mast, jib);
  crane.position.set(BW / 2 + 2.6, 0, -BD / 2 - 1);
  [mast, arm, counter].forEach((m) => (m.castShadow = true));
  scene.add(crane);

  // Couleurs jour / nuit
  const C = (h: number) => new THREE.Color(h);
  // Couleurs du halo des lampadaires, créées une fois (et non à chaque image).
  const LAMP_OFF = C(0x332a1e);
  const LAMP_ON = C(0xffd59a);
  const col = {
    skyTopDay: C(0x9fbcd8), skyBotDay: C(0xf6dcc2), skyTopNight: C(0x040814), skyBotNight: C(0x1a2142),
    groundDay: C(0xd3c9b9), groundNight: C(0x10141c), lawnDay: C(0x8fa774), lawnNight: C(0x17221b),
    glassDay: C(0x9db4c9), glassNight: C(0x0b1018), warm: C(0xffc27c), warm2: C(0xffe0b0),
  };
  const tmp = new THREE.Color();

  let W = 1;
  const resize = (w: number, h: number) => {
    W = w;
    const dpr = Math.min(window.devicePixelRatio || 1, small ? 1.5 : 1.75);
    renderer.setPixelRatio(dpr);
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    if (opts.shiftRight && w > 900) camera.setViewOffset(w * 1.42, h, 0, 0, w, h);
    else camera.clearViewOffset();
    camera.updateProjectionMatrix();
  };

  const update = (p: number, t: number) => {
    const pb = clamp(p / 0.52);
    const n = ease(clamp((p - 0.66) / 0.3));
    // Étages
    for (let i = 0; i < FLOORS; i++) {
      const k = clamp(pb * (FLOORS + 0.6) - i);
      const s = k <= 0 ? 0.0001 : backOut(k);
      floors[i].scale.set(lerp(0.9, 1, Math.min(1, k)), s, lerp(0.9, 1, Math.min(1, k)));
      floors[i].visible = k > 0;
    }
    // Fenêtres : visibles avec leur étage, allumées la nuit
    const setWin = (mesh: THREE.InstancedMesh, idx: number, floor: number, base: THREE.Matrix4, th: number) => {
      const k = clamp(pb * (FLOORS + 0.6) - floor);
      if (k < 0.85) {
        m4.makeScale(0, 0, 0);
        mesh.setMatrixAt(idx, m4);
      } else mesh.setMatrixAt(idx, base);
      tmp.copy(col.glassDay).lerp(col.glassNight, n);
      const lit = clamp((n - th) / 0.08);
      if (lit > 0) tmp.lerp(th > 0.5 ? col.warm : col.warm2, lit * (0.85 + 0.15 * Math.sin(t * 0.7 + th * 40)));
      mesh.setColorAt(idx, tmp);
    };
    for (let k = 0; k < windows.count; k++) setWin(windows, k, floorOf[k], baseMatrices.front[k], thresholds[k]);
    for (let k = 0; k < sideWindows.count; k++) setWin(sideWindows, k, sideFloorOf[k], baseMatrices.side[k], thresholds[FLOORS * 16 + k]);
    windows.instanceMatrix.needsUpdate = sideWindows.instanceMatrix.needsUpdate = true;
    if (windows.instanceColor) windows.instanceColor.needsUpdate = true;
    if (sideWindows.instanceColor) sideWindows.instanceColor.needsUpdate = true;

    // Grue : tourne pendant le chantier, puis s'en va
    const leave = ease(clamp((p - 0.5) / 0.12));
    crane.position.y = -leave * 13;
    crane.visible = leave < 0.999;
    jib.rotation.y = Math.sin(t * 0.35) * 0.6 + pb * 2;

    // Ciel, sol, lumières
    skyU.uTop.value.copy(col.skyTopDay).lerp(col.skyTopNight, n);
    skyU.uBot.value.copy(col.skyBotDay).lerp(col.skyBotNight, n);
    (scene.fog as THREE.Fog).color.copy(skyU.uBot.value);
    groundMat.color.copy(col.groundDay).lerp(col.groundNight, n);
    lawnMat.color.copy(col.lawnDay).lerp(col.lawnNight, n);
    sun.intensity = lerp(2.6, 0.05, n);
    sun.position.set(14, lerp(12, 3, n), 9);
    hemi.intensity = lerp(0.9, 0.12, n);
    moon.intensity = lerp(0, 0.45, n);
    scene.environmentIntensity = lerp(1, 0.12, n);
    lampGlow.color.copy(LAMP_OFF).lerp(LAMP_ON, n);
    lamps.forEach((l) => (l.intensity = n * 3));

    // Caméra : un lent travelling autour de la résidence
    const e = ease(p);
    const a = lerp(-0.95, 0.6, e) + Math.sin(t * 0.15) * 0.02;
    const wide = W > 900;
    const r = lerp(33, 27, ease(clamp(p / 0.7))) * (opts.distance ?? (wide ? 1 : Math.max(1.3, 0.8 / camera.aspect)));
    const y = lerp(5, 7.5, e);
    camera.position.set(Math.sin(a) * r, y, Math.cos(a) * r);
    camera.lookAt(0, lerp(2.4, 4.6, ease(pb)) - (wide || opts.distance ? 0 : 2.6), 0);
    renderer.render(scene, camera);
  };

  // Libération dans l'ordre : objets de la scène, environnement, puis le moteur de rendu et son contexte WebGL.
  const dispose = () => {
    scene.traverse((o) => {
      const m = o as THREE.Mesh;
      if (m.geometry) m.geometry.dispose();
      const mat = m.material as THREE.Material | THREE.Material[] | undefined;
      if (Array.isArray(mat)) mat.forEach((x) => x.dispose());
      else mat?.dispose();
    });
    windows.dispose();
    sideWindows.dispose();
    envTex.dispose();
    pmrem.dispose();
    renderer.dispose();
    renderer.forceContextLoss();
  };

  return { resize, update, dispose };
}
