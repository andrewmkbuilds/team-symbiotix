import { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * The SYMBIOTIX hero object, built procedurally in three.js:
 * a sculptural tree whose roots turn into circuit traces, whose branches carry
 * real leaves, and whose base holds a sensor module — nature and engineering
 * in one object, lit like a studio product shot.
 *
 * Everything is disposed on unmount, the animation loop stops when the object
 * scrolls out of view or the tab is hidden, and visitors who prefer reduced
 * motion get a single still frame.
 */

const NIGHT_SKY = 0x08160f;

/* ── deterministic randomness so the tree is always the same tree ── */
function makeRandom(seed) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/* ── studio environment: a soft gradient sky used for reflections ── */
function makeEnvironment(renderer) {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");
  const sky = ctx.createLinearGradient(0, 0, 0, canvas.height);
  sky.addColorStop(0, "#d7ead9");
  sky.addColorStop(0.45, "#3f6d59");
  sky.addColorStop(1, "#06120e");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // soft key "softbox" so polished parts have a highlight to reflect
  const box = ctx.createRadialGradient(80, 26, 2, 80, 26, 70);
  box.addColorStop(0, "rgba(255,251,238,1)");
  box.addColorStop(1, "rgba(255,251,238,0)");
  ctx.fillStyle = box;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  const texture = new THREE.CanvasTexture(canvas);
  texture.mapping = THREE.EquirectangularReflectionMapping;
  texture.colorSpace = THREE.SRGBColorSpace;

  const pmrem = new THREE.PMREMGenerator(renderer);
  const env = pmrem.fromEquirectangular(texture).texture;
  pmrem.dispose();
  texture.dispose();
  return env;
}

/* ── soft round glow sprite used for the illuminated nodes ── */
function makeGlowTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");
  const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, "rgba(150,255,220,0.95)");
  g.addColorStop(0.35, "rgba(70,200,170,0.35)");
  g.addColorStop(1, "rgba(70,200,170,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function leafShapeGeometry() {
  const shape = new THREE.Shape();
  shape.moveTo(0, 0);
  shape.bezierCurveTo(0.05, 0.045, 0.055, 0.14, 0, 0.2);
  shape.bezierCurveTo(-0.055, 0.14, -0.05, 0.045, 0, 0);
  return new THREE.ShapeGeometry(shape, 10);
}

export default function NatureTechScene({ className, onReady }) {
  const mountRef = useRef(null);
  const readyRef = useRef(onReady);
  readyRef.current = onReady;

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return undefined;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isSmall = mount.clientWidth < 640;
    const random = makeRandom(20262027);
    const disposables = [];
    const glows = [];
    const pulses = [];

    let renderer;
    let scene;
    let camera;
    let group;
    let frameId = 0;
    let running = true;
    let pointerX = 0;
    let pointerY = 0;
    let targetX = 0;
    let targetY = 0;

    const track = (item) => {
      disposables.push(item);
      return item;
    };

    try {
      renderer = new THREE.WebGLRenderer({ antialias: !isSmall, alpha: true, powerPreference: "high-performance" });
    } catch (error) {
      console.warn("WebGL unavailable for the hero object.", error);
      return undefined;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isSmall ? 1.5 : 2));
    renderer.setSize(mount.clientWidth, mount.clientHeight, false);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.domElement.style.display = "block";
    mount.appendChild(renderer.domElement);

    scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(NIGHT_SKY, 0.055);
    scene.environment = makeEnvironment(renderer);

    camera = new THREE.PerspectiveCamera(30, mount.clientWidth / Math.max(mount.clientHeight, 1), 0.1, 60);
    camera.position.set(0, 1.5, 6.4);
    camera.lookAt(0, 0.9, 0);

    group = new THREE.Group();
    group.position.y = -0.15;
    scene.add(group);

    /* ── materials ─────────────────────────────────────────────── */
    const bark = track(
      new THREE.MeshStandardMaterial({ color: 0x4a3a2a, roughness: 0.92, metalness: 0.04, envMapIntensity: 0.5 })
    );
    bark.side = THREE.DoubleSide;
    const engineered = track(
      new THREE.MeshStandardMaterial({ color: 0x1b3a30, roughness: 0.34, metalness: 0.72, envMapIntensity: 1.1 })
    );
    engineered.side = THREE.DoubleSide;
    const metal = track(
      new THREE.MeshStandardMaterial({ color: 0xcfd6d2, roughness: 0.26, metalness: 0.95, envMapIntensity: 1.3 })
    );
    const trace = track(
      new THREE.MeshStandardMaterial({
        color: 0x0d2b22,
        emissive: new THREE.Color(0x3ecfa8),
        emissiveIntensity: 1.5,
        roughness: 0.4,
        metalness: 0.3,
      })
    );
    const node = track(
      new THREE.MeshStandardMaterial({
        color: 0x0d2b22,
        emissive: new THREE.Color(0x8ff5cf),
        emissiveIntensity: 2.1,
        roughness: 0.3,
      })
    );
    const leaf = track(
      new THREE.MeshStandardMaterial({
        color: 0x8fb877,
        roughness: 0.62,
        metalness: 0.06,
        side: THREE.DoubleSide,
        envMapIntensity: 0.7,
      })
    );
    const lens = track(
      new THREE.MeshPhysicalMaterial({
        color: 0x0b1a16,
        roughness: 0.08,
        metalness: 0.1,
        clearcoat: 1,
        clearcoatRoughness: 0.05,
        envMapIntensity: 1.4,
      })
    );
    pulses.push(trace, node);

    /* ── ground: soft light pool + a shadow catcher ─────────────── */
    const poolCanvas = document.createElement("canvas");
    poolCanvas.width = 256;
    poolCanvas.height = 256;
    const poolCtx = poolCanvas.getContext("2d");
    const poolGrad = poolCtx.createRadialGradient(128, 128, 8, 128, 128, 128);
    poolGrad.addColorStop(0, "rgba(60,150,125,0.55)");
    poolGrad.addColorStop(0.55, "rgba(24,74,60,0.28)");
    poolGrad.addColorStop(1, "rgba(8,22,15,0)");
    poolCtx.fillStyle = poolGrad;
    poolCtx.fillRect(0, 0, 256, 256);
    const poolTexture = track(new THREE.CanvasTexture(poolCanvas));

    const pool = new THREE.Mesh(
      track(new THREE.CircleGeometry(2.9, 64)),
      track(new THREE.MeshBasicMaterial({ map: poolTexture, transparent: true, depthWrite: false }))
    );
    pool.rotation.x = -Math.PI / 2;
    pool.position.y = -0.002;
    group.add(pool);

    const shadowCatcher = new THREE.Mesh(
      track(new THREE.PlaneGeometry(9, 9)),
      track(new THREE.ShadowMaterial({ color: 0x03100b, opacity: 0.42 }))
    );
    shadowCatcher.rotation.x = -Math.PI / 2;
    shadowCatcher.receiveShadow = true;
    group.add(shadowCatcher);

    /* ── trunk: engineered base flowing up into living wood ─────── */
    const baseProfile = [];
    for (let i = 0; i <= 10; i += 1) {
      const t = i / 10;
      baseProfile.push(new THREE.Vector2(0.235 - t * 0.055 + Math.sin(t * 7) * 0.004, t * 0.62));
    }
    const base = new THREE.Mesh(track(new THREE.LatheGeometry(baseProfile, 44)), engineered);
    base.castShadow = true;
    base.receiveShadow = true;
    group.add(base);

    const trunkProfile = [];
    for (let i = 0; i <= 14; i += 1) {
      const t = i / 14;
      trunkProfile.push(new THREE.Vector2(0.18 - t * 0.09 + Math.sin(t * 9) * 0.006, t * 1.15));
    }
    const trunk = new THREE.Mesh(track(new THREE.LatheGeometry(trunkProfile, 44)), bark);
    trunk.position.y = 0.62;
    trunk.rotation.z = 0.035;
    trunk.castShadow = true;
    trunk.receiveShadow = true;
    group.add(trunk);

    /* ── branches and leaves ───────────────────────────────────── */
    const leafSpots = [];
    const branchOrigin = new THREE.Vector3(-0.06, 1.76, 0.02);

    const grow = (origin, direction, length, radius, depth) => {
      const end = origin.clone().addScaledVector(direction, length);
      const control = origin
        .clone()
        .addScaledVector(direction, length * 0.5)
        .add(new THREE.Vector3((random() - 0.5) * 0.08, 0.03, (random() - 0.5) * 0.08));
      const curve = new THREE.CatmullRomCurve3([origin, control, end]);
      const branch = new THREE.Mesh(
        track(new THREE.TubeGeometry(curve, 10, radius, 7, false)),
        depth > 1 ? bark : engineered
      );
      branch.castShadow = true;
      group.add(branch);

      if (depth === 0 || length < 0.14) {
        leafSpots.push({ position: end, size: 0.85 + random() * 0.7 });
        return;
      }
      const forks = depth > 1 ? 2 : 3;
      for (let i = 0; i < forks; i += 1) {
        const next = direction
          .clone()
          .applyAxisAngle(new THREE.Vector3(0, 1, 0), (random() - 0.5) * 1.5)
          .applyAxisAngle(new THREE.Vector3(0, 0, 1), (random() - 0.5) * 0.9 + 0.12)
          .normalize();
        grow(end, next, length * (0.66 + random() * 0.12), radius * 0.62, depth - 1);
      }
    };

    const firstDirection = new THREE.Vector3(0.06, 1, 0.02).normalize();
    grow(branchOrigin, firstDirection, 0.52, 0.062, 3);
    grow(branchOrigin, new THREE.Vector3(-0.34, 0.95, 0.1).normalize(), 0.42, 0.05, 3);
    grow(branchOrigin, new THREE.Vector3(0.3, 0.92, -0.28).normalize(), 0.4, 0.048, 2);

    const leafGeometry = track(leafShapeGeometry());
    const leafMesh = new THREE.InstancedMesh(leafGeometry, leaf, leafSpots.length);
    leafMesh.castShadow = true;
    const matrix = new THREE.Matrix4();
    const quaternion = new THREE.Quaternion();
    const euler = new THREE.Euler();
    const scale = new THREE.Vector3();
    leafSpots.forEach((spot, index) => {
      euler.set((random() - 0.5) * 2.4, random() * Math.PI * 2, (random() - 0.5) * 1.6);
      quaternion.setFromEuler(euler);
      scale.setScalar(spot.size);
      matrix.compose(spot.position, quaternion, scale);
      leafMesh.setMatrixAt(index, matrix);
    });
    leafMesh.instanceMatrix.needsUpdate = true;
    group.add(leafMesh);

    /* ── roots that become circuit traces ──────────────────────── */
    const traceMaterial = trace;
    const junctionPoints = [];

    for (let i = 0; i < 6; i += 1) {
      const angle = (i / 6) * Math.PI * 2 + 0.35;
      const direction = new THREE.Vector3(Math.cos(angle), -0.42, Math.sin(angle)).normalize();
      const start = new THREE.Vector3(Math.cos(angle) * 0.12, 0.3, Math.sin(angle) * 0.12);
      const end = start.clone().addScaledVector(direction, 0.55);
      const rootCurve = new THREE.CatmullRomCurve3([
        start,
        start.clone().addScaledVector(direction, 0.28),
        end,
      ]);
      const root = new THREE.Mesh(track(new THREE.TubeGeometry(rootCurve, 10, 0.05, 6, false)), engineered);
      root.castShadow = true;
      group.add(root);

      // printed trace continuing outward on the ground plane
      const path = [new THREE.Vector3(end.x, 0.012, end.z)];
      let cursor = path[0].clone();
      let walk = new THREE.Vector3(Math.cos(angle), 0, Math.sin(angle));
      for (let step = 0; step < 3; step += 1) {
        const turn = (random() - 0.5) * 1.1;
        walk = walk.clone().applyAxisAngle(new THREE.Vector3(0, 1, 0), turn).normalize();
        cursor = cursor.clone().addScaledVector(walk, 0.32 + random() * 0.16);
        path.push(new THREE.Vector3(cursor.x, 0.012, cursor.z));
      }
      const traceCurve = new THREE.CatmullRomCurve3(path);
      const printed = new THREE.Mesh(track(new THREE.TubeGeometry(traceCurve, 24, 0.014, 5, false)), traceMaterial);
      group.add(printed);
      junctionPoints.push(path[path.length - 1]);
    }

    // illuminated nodes at the end of each trace
    const glowTexture = track(makeGlowTexture());
    junctionPoints.forEach((point, index) => {
      const bulb = new THREE.Mesh(track(new THREE.SphereGeometry(0.022, 14, 14)), node);
      bulb.position.copy(point);
      group.add(bulb);
      const glow = new THREE.Sprite(
        track(
          new THREE.SpriteMaterial({
            map: glowTexture,
            color: 0x6ff0c4,
            transparent: true,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
            opacity: 0.6,
          })
        )
      );
      glow.position.copy(point).setY(0.05);
      glow.scale.setScalar(0.42 + index * 0.02);
      group.add(glow);
      glows.push({ sprite: glow, offset: index * 0.7 });
    });

    /* ── glowing connections running up through the tree ───────── */
    leafSpots.slice(0, 5).forEach((spot, index) => {
      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0.03, 0.42, 0.03),
        new THREE.Vector3((random() - 0.5) * 0.2, 1.05 + index * 0.05, (random() - 0.5) * 0.2),
        spot.position.clone().multiplyScalar(0.96),
      ]);
      const vein = new THREE.Mesh(track(new THREE.TubeGeometry(curve, 26, 0.007, 5, false)), traceMaterial);
      group.add(vein);
      const halo = new THREE.Sprite(
        track(
          new THREE.SpriteMaterial({
            map: glowTexture,
            color: 0x8ff5cf,
            transparent: true,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
            opacity: 0.4,
          })
        )
      );
      halo.position.copy(spot.position);
      halo.scale.setScalar(0.3);
      group.add(halo);
      glows.push({ sprite: halo, offset: 1.4 + index * 0.5 });
    });

    /* ── sensor module nestled at the base ─────────────────────── */
    const sensor = new THREE.Group();
    sensor.position.set(0.34, 0.13, 0.3);
    sensor.rotation.set(0.22, -0.5, -0.12);

    const body = new THREE.Mesh(track(new THREE.CylinderGeometry(0.082, 0.082, 0.19, 26)), metal);
    body.castShadow = true;
    sensor.add(body);

    const collar = new THREE.Mesh(track(new THREE.TorusGeometry(0.086, 0.011, 12, 34)), traceMaterial);
    collar.rotation.x = Math.PI / 2;
    collar.position.y = 0.07;
    sensor.add(collar);

    const lensMesh = new THREE.Mesh(track(new THREE.SphereGeometry(0.055, 24, 24)), lens);
    lensMesh.position.y = 0.11;
    lensMesh.scale.set(1, 0.8, 1);
    sensor.add(lensMesh);

    const stalk = new THREE.Mesh(track(new THREE.CylinderGeometry(0.008, 0.008, 0.28, 10)), metal);
    stalk.position.y = 0.24;
    sensor.add(stalk);

    const tip = new THREE.Mesh(track(new THREE.SphereGeometry(0.018, 14, 14)), node);
    tip.position.y = 0.39;
    sensor.add(tip);

    const tipGlow = new THREE.Sprite(
      track(
        new THREE.SpriteMaterial({
          map: glowTexture,
          color: 0x9dfbd8,
          transparent: true,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
          opacity: 0.7,
        })
      )
    );
    tipGlow.position.y = 0.39;
    tipGlow.scale.setScalar(0.34);
    sensor.add(tipGlow);
    glows.push({ sprite: tipGlow, offset: 0.2 });

    group.add(sensor);

    /* ── lighting: key, rim, ambient ───────────────────────────── */
    scene.add(new THREE.HemisphereLight(0xa8dcc4, 0x05100c, 0.5));

    const key = new THREE.DirectionalLight(0xfff3e0, 2.3);
    key.position.set(3.1, 5.4, 3.2);
    key.castShadow = true;
    key.shadow.mapSize.set(isSmall ? 512 : 1024, isSmall ? 512 : 1024);
    key.shadow.camera.near = 1;
    key.shadow.camera.far = 14;
    key.shadow.camera.left = -3;
    key.shadow.camera.right = 3;
    key.shadow.camera.top = 3.4;
    key.shadow.camera.bottom = -2.6;
    key.shadow.bias = -0.0006;
    key.shadow.radius = 4;
    scene.add(key);

    const rim = new THREE.DirectionalLight(0x3ecfa8, 2.1);
    rim.position.set(-3.6, 2.6, -3.4);
    scene.add(rim);

    const fill = new THREE.PointLight(0x9abf82, 9, 9, 2);
    fill.position.set(0.9, 1.3, 1.9);
    scene.add(fill);

    /* ── frame loop ────────────────────────────────────────────── */
    const clock = new THREE.Clock();

    const renderFrame = () => {
      const time = clock.getElapsedTime();
      pointerX += (targetX - pointerX) * 0.05;
      pointerY += (targetY - pointerY) * 0.05;

      group.rotation.y = Math.sin(time * 0.14) * 0.1 + pointerX * 0.42;
      group.rotation.x = pointerY * 0.06;
      group.position.y = -0.15 + Math.sin(time * 0.5) * 0.022;

      const pulse = 1 + Math.sin(time * 1.1) * 0.18;
      pulses.forEach((material) => {
        material.emissiveIntensity = material === node ? 2.1 * pulse : 1.5 * pulse;
      });
      glows.forEach(({ sprite, offset }) => {
        sprite.material.opacity = 0.35 + 0.3 * (0.5 + 0.5 * Math.sin(time * 1.3 + offset));
      });

      renderer.render(scene, camera);
    };

    const loop = () => {
      if (!running) return;
      renderFrame();
      frameId = window.requestAnimationFrame(loop);
    };

    const resize = () => {
      const width = mount.clientWidth;
      const height = mount.clientHeight;
      if (!width || !height) return;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      if (!running) renderFrame();
    };

    const resizeObserver = new ResizeObserver(resize);

    // first frame, then hand control to the wrapper so it can fade the canvas in
    renderFrame();
    readyRef.current?.();

    if (!reduceMotion) {
      resizeObserver.observe(mount);
      frameId = window.requestAnimationFrame(loop);

      const onPointerMove = (event) => {
        const rect = mount.getBoundingClientRect();
        targetX = Math.max(-1, Math.min(1, ((event.clientX - rect.left) / rect.width - 0.5) * 2));
        targetY = Math.max(-1, Math.min(1, ((event.clientY - rect.top) / rect.height - 0.5) * 2));
      };
      window.addEventListener("pointermove", onPointerMove, { passive: true });

      const onVisibility = () => {
        running = !document.hidden;
        if (running) frameId = window.requestAnimationFrame(loop);
        else window.cancelAnimationFrame(frameId);
      };
      document.addEventListener("visibilitychange", onVisibility);

      const intersection = new IntersectionObserver(
        (entries) => {
          const visible = entries.some((entry) => entry.isIntersecting);
          if (visible && !running) {
            running = true;
            frameId = window.requestAnimationFrame(loop);
          } else if (!visible && running) {
            running = false;
            window.cancelAnimationFrame(frameId);
          }
        },
        { threshold: 0.05 }
      );
      intersection.observe(mount);

      return () => {
        running = false;
        window.cancelAnimationFrame(frameId);
        window.removeEventListener("pointermove", onPointerMove);
        document.removeEventListener("visibilitychange", onVisibility);
        intersection.disconnect();
        resizeObserver.disconnect();
        disposables.forEach((item) => item.dispose?.());
        renderer.dispose();
        if (renderer.domElement.parentNode) renderer.domElement.parentNode.removeChild(renderer.domElement);
      };
    }

    return () => {
      running = false;
      window.cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      disposables.forEach((item) => item.dispose?.());
      renderer.dispose();
      if (renderer.domElement.parentNode) renderer.domElement.parentNode.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={mountRef} className={className} aria-hidden="true" />;
}