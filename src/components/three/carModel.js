import * as THREE from "three";

const ORANGE = 0xff6900;
const GREEN = 0x00d844;

function buildMaterials() {
  return {
    body: new THREE.MeshPhysicalMaterial({
      color: ORANGE,
      metalness: 0.45,
      roughness: 0.24,
      clearcoat: 1,
      clearcoatRoughness: 0.1,
    }),
    carbon: new THREE.MeshStandardMaterial({ color: 0x0b1116, metalness: 0.72, roughness: 0.36 }),
    dark: new THREE.MeshStandardMaterial({ color: 0x05080b, metalness: 0.4, roughness: 0.62 }),
    tire: new THREE.MeshStandardMaterial({ color: 0x090b0d, metalness: 0.03, roughness: 0.95 }),
    rim: new THREE.MeshStandardMaterial({ color: 0xd6dde2, metalness: 1, roughness: 0.24 }),
    accent: new THREE.MeshStandardMaterial({
      color: GREEN,
      emissive: GREEN,
      emissiveIntensity: 1.8,
      metalness: 0.2,
      roughness: 0.35,
    }),
    visor: new THREE.MeshPhysicalMaterial({ color: 0x0a1418, metalness: 0.95, roughness: 0.08 }),
  };
}

/**
 * Stylised open-wheel racer built from primitives — no external model download,
 * so the hero never shows a broken or placeholder asset.
 */
export function createCar({ wireframe = false } = {}) {
  const group = new THREE.Group();
  const m = buildMaterials();

  const add = (geometry, material, position, rotation) => {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(position[0], position[1], position[2]);
    if (rotation) mesh.rotation.set(rotation[0], rotation[1], rotation[2]);
    group.add(mesh);
    return mesh;
  };

  const box = (w, h, d, material, position, rotation) =>
    add(new THREE.BoxGeometry(w, h, d), material, position, rotation);

  // Floor and chassis
  box(1.02, 0.06, 3.85, m.carbon, [0, 0.2, -0.1]);
  box(0.58, 0.3, 1.75, m.body, [0, 0.42, 0.05]);
  box(0.44, 0.15, 0.62, m.carbon, [0, 0.56, -0.02]);

  // Nose cone
  add(new THREE.CylinderGeometry(0.06, 0.21, 1.9, 20), m.body, [0, 0.4, 1.45], [Math.PI / 2, 0, 0]);

  // Engine cover
  add(new THREE.CylinderGeometry(0.1, 0.27, 1.25, 16), m.body, [0, 0.5, -1.25], [-Math.PI / 2, 0, 0]);
  box(0.22, 0.16, 0.3, m.carbon, [0, 0.72, -0.42]);

  // Driver and halo
  add(new THREE.SphereGeometry(0.13, 22, 16), m.body, [0, 0.66, 0.04]);
  box(0.17, 0.08, 0.05, m.visor, [0, 0.66, 0.16]);
  add(new THREE.TorusGeometry(0.3, 0.026, 8, 30, Math.PI * 1.3), m.carbon, [0, 0.62, 0.02], [
    -Math.PI / 2,
    0,
    Math.PI * 0.35,
  ]);

  // Sidepods with green accent strips
  [-1, 1].forEach((side) => {
    box(0.3, 0.26, 1.45, m.body, [side * 0.44, 0.38, -0.35], [0, side * 0.04, 0]);
    box(0.18, 0.1, 0.4, m.carbon, [side * 0.5, 0.44, 0.6]);
    box(0.022, 0.022, 1.15, m.accent, [side * 0.6, 0.47, -0.35]);
  });

  // Front wing
  box(1.8, 0.035, 0.46, m.carbon, [0, 0.14, 1.92]);
  box(1.5, 0.03, 0.26, m.carbon, [0, 0.2, 1.8]);
  box(1.78, 0.014, 0.02, m.accent, [0, 0.17, 2.14]);
  [-1, 1].forEach((side) => box(0.03, 0.2, 0.46, m.body, [side * 0.9, 0.17, 1.92]));

  // Rear wing and diffuser
  box(0.98, 0.04, 0.34, m.body, [0, 0.86, -2.0]);
  box(0.9, 0.03, 0.2, m.carbon, [0, 0.93, -2.02]);
  box(0.06, 0.42, 0.1, m.carbon, [0, 0.62, -1.98]);
  box(0.88, 0.014, 0.02, m.accent, [0, 0.9, -1.86]);
  [-1, 1].forEach((side) => box(0.03, 0.34, 0.4, m.carbon, [side * 0.48, 0.72, -2.0]));
  box(0.86, 0.14, 0.5, m.carbon, [0, 0.18, -1.9]);

  // Wheels
  const wheel = (x, z, radius, width) => {
    const hub = new THREE.Group();
    const tire = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, width, 26), m.tire);
    tire.rotation.z = Math.PI / 2;
    hub.add(tire);

    const rim = new THREE.Mesh(
      new THREE.CylinderGeometry(radius * 0.56, radius * 0.56, width + 0.014, 18),
      m.rim
    );
    rim.rotation.z = Math.PI / 2;
    hub.add(rim);

    const ring = new THREE.Mesh(new THREE.TorusGeometry(radius * 0.68, 0.008, 6, 26), m.accent);
    ring.rotation.y = Math.PI / 2;
    ring.position.x = width / 2 + 0.006;
    hub.add(ring);

    hub.position.set(x, radius, z);
    group.add(hub);
    return hub;
  };

  wheel(0.78, 1.32, 0.3, 0.3);
  wheel(-0.78, 1.32, 0.3, 0.3);
  wheel(0.82, -1.32, 0.34, 0.36);
  wheel(-0.82, -1.32, 0.34, 0.36);

  if (wireframe) {
    const wire = new THREE.MeshBasicMaterial({
      color: GREEN,
      wireframe: true,
      transparent: true,
      opacity: 0.55,
    });
    group.traverse((child) => {
      if (child.isMesh) child.material = wire;
    });
  } else {
    group.traverse((child) => {
      if (child.isMesh) {
        child.castShadow = true;
        child.receiveShadow = true;
      }
    });
  }

  return { group, materials: m };
}