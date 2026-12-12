import { useEffect, useRef } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { createCar } from "@/components/three/carModel";
import { cn } from "@/lib/utils";

export default function CarCanvas({ variant = "hero", className }) {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const wire = variant === "wire";
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const compact = window.matchMedia("(max-width: 767px)").matches;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !compact,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch (error) {
      return undefined;
    }
    if (!renderer.getContext()) return undefined;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, compact ? 1.5 : 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    if (!wire) {
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    }

    const canvas = renderer.domElement;
    canvas.style.cssText = "display:block;width:100%;height:100%;";
    mount.appendChild(canvas);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 60);
    const baseZ = wire ? 7.6 : 6.4;
    camera.position.set(0, wire ? 1.7 : 1.45, baseZ);
    camera.lookAt(0, 0.5, 0);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const envRT = pmrem.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envRT.texture;

    scene.add(new THREE.HemisphereLight(0x6fa8c8, 0x05080b, wire ? 0.9 : 0.5));

    const key = new THREE.DirectionalLight(0xffffff, wire ? 1.2 : 2.6);
    key.position.set(3.4, 6, 4.2);
    if (!wire) {
      key.castShadow = true;
      key.shadow.mapSize.set(1024, 1024);
      key.shadow.camera.near = 1;
      key.shadow.camera.far = 22;
      key.shadow.camera.left = -5;
      key.shadow.camera.right = 5;
      key.shadow.camera.top = 5;
      key.shadow.camera.bottom = -5;
      key.shadow.bias = -0.0008;
      key.shadow.camera.updateProjectionMatrix();
    }
    scene.add(key);

    const orangeRim = new THREE.PointLight(0xff6900, wire ? 0 : 70, 18, 2);
    orangeRim.position.set(-3.4, 1.9, -2.8);
    scene.add(orangeRim);

    const greenRim = new THREE.PointLight(0x00d844, wire ? 0 : 45, 16, 2);
    greenRim.position.set(3.2, 1.5, -3.2);
    scene.add(greenRim);

    const fill = new THREE.DirectionalLight(0x8fc7ff, wire ? 0.4 : 0.7);
    fill.position.set(-4, 3, -6);
    scene.add(fill);

    if (!wire) {
      const floor = new THREE.Mesh(
        new THREE.CircleGeometry(9, 48),
        new THREE.MeshStandardMaterial({ color: 0x060b0f, metalness: 0.6, roughness: 0.42 })
      );
      floor.rotation.x = -Math.PI / 2;
      floor.position.y = 0;
      floor.receiveShadow = true;
      scene.add(floor);
    }

    const { group, materials } = createCar({ wireframe: wire });
    scene.add(group);

    const pointer = { x: 0, y: 0 };
    const onPointerMove = (event) => {
      pointer.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.y = (event.clientY / window.innerHeight) * 2 - 1;
    };
    const trackPointer = !wire && !reduce && window.matchMedia("(pointer: fine)").matches;
    if (trackPointer) window.addEventListener("pointermove", onPointerMove, { passive: true });

    const resize = () => {
      const width = mount.clientWidth;
      const height = mount.clientHeight;
      if (!width || !height) return;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.position.z = baseZ + (camera.aspect < 1.3 ? 1.6 : 0);
      camera.updateProjectionMatrix();
      if (reduce) renderer.render(scene, camera);
    };

    const observer = new ResizeObserver(resize);
    observer.observe(mount);
    resize();

    let visible = true;
    const io = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; }, { threshold: 0.01 });
    io.observe(mount);

    const clock = new THREE.Clock();
    let frame = 0;

    const loop = () => {
      frame = requestAnimationFrame(loop);
      if (!visible || document.hidden) return;

      const t = clock.getElapsedTime();

      if (wire) {
        group.rotation.y = t * 0.34;
        group.rotation.x = Math.sin(t * 0.55) * 0.06;
      } else {
        const targetY = -0.62 + pointer.x * 0.45 + Math.sin(t * 0.26) * 0.05;
        group.rotation.y += (targetY - group.rotation.y) * 0.055;
        group.rotation.x += (-pointer.y * 0.05 - group.rotation.x) * 0.05;
        group.position.y = Math.sin(t * 0.85) * 0.015;
        camera.position.x += (pointer.x * 0.45 - camera.position.x) * 0.04;
        camera.position.y += (1.45 - pointer.y * 0.16 - camera.position.y) * 0.04;
        camera.lookAt(0, 0.5, 0);
      }

      renderer.render(scene, camera);
    };

    if (reduce) {
      group.rotation.y = wire ? 0.6 : -0.62;
      renderer.render(scene, camera);
    } else {
      frame = requestAnimationFrame(loop);
    }

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      io.disconnect();
      if (trackPointer) window.removeEventListener("pointermove", onPointerMove);
      Object.values(materials).forEach((material) => material.dispose());
      group.traverse((child) => {
        if (child.isMesh) {
          child.geometry.dispose();
          if (wire && child.material) child.material.dispose();
        }
      });
      envRT.dispose();
      pmrem.dispose();
      renderer.dispose();
      if (canvas.parentNode === mount) mount.removeChild(canvas);
    };
  }, [variant]);

  return <div ref={mountRef} className={cn("h-full w-full", className)} aria-hidden="true" />;
}