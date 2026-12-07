"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function HeroCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth;
    const height = container.clientHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0, 7.2);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);

    // Sculptural group positioned on the right side on desktop
    const group = new THREE.Group();
    scene.add(group);

    // Core faceted obsidian torus knot
    const knotGeo = new THREE.TorusKnotGeometry(1.35, 0.42, 140, 20, 2, 3);
    const knotMat = new THREE.MeshStandardMaterial({
      color: 0x111116,
      metalness: 0.92,
      roughness: 0.22,
      flatShading: true,
    });
    const knotMesh = new THREE.Mesh(knotGeo, knotMat);
    group.add(knotMesh);

    // Architectural signal-orange wireframe cage
    const wireGeo = new THREE.IcosahedronGeometry(2.35, 1);
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0xff4d00,
      wireframe: true,
      transparent: true,
      opacity: 0.16,
    });
    const wireMesh = new THREE.Mesh(wireGeo, wireMat);
    group.add(wireMesh);

    // Fine outer orbital ring
    const ringGeo = new THREE.TorusGeometry(2.75, 0.012, 12, 120);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xeaeae6,
      transparent: true,
      opacity: 0.24,
    });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.rotation.x = Math.PI * 0.38;
    group.add(ringMesh);

    // Studio three-point lighting
    const ambient = new THREE.AmbientLight(0xffffff, 0.45);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xeaeae6, 2.6);
    keyLight.position.set(5, 6, 5);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0xff4d00, 14, 16);
    rimLight.position.set(-4, -2.5, 3.5);
    scene.add(rimLight);

    const coolFill = new THREE.PointLight(0x8fa4ff, 6, 14);
    coolFill.position.set(3, -4, -2);
    scene.add(coolFill);

    let mx = 0;
    let my = 0;
    let tx = 0;
    let ty = 0;

    const updatePlacement = () => {
      const w = container.clientWidth;
      if (w >= 1024) {
        group.position.set(2.15, 0.05, 0);
        group.scale.setScalar(1);
      } else {
        group.position.set(0.55, 0.35, -0.8);
        group.scale.setScalar(0.72);
      }
    };
    updatePlacement();

    const onPointerMove = (e: MouseEvent) => {
      tx = (e.clientX / window.innerWidth - 0.5) * 2;
      ty = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      updatePlacement();
    };

    window.addEventListener("mousemove", onPointerMove, { passive: true });
    window.addEventListener("resize", onResize);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      const elapsed = clock.getElapsedTime();
      mx += (tx - mx) * 0.045;
      my += (ty - my) * 0.045;

      knotMesh.rotation.y = elapsed * 0.22 + mx * 0.55;
      knotMesh.rotation.x = elapsed * 0.14 + my * 0.35;

      wireMesh.rotation.y = -elapsed * 0.1 + mx * 0.25;
      wireMesh.rotation.z = elapsed * 0.08;

      ringMesh.rotation.z = elapsed * 0.12;
      ringMesh.rotation.y = mx * 0.3;

      const scrollShift = Math.min(1, window.scrollY / 900);
      group.position.y = (window.innerWidth >= 1024 ? 0.05 : 0.35) - scrollShift * 1.1;

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onPointerMove);
      window.removeEventListener("resize", onResize);
      knotGeo.dispose();
      knotMat.dispose();
      wireGeo.dispose();
      wireMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 opacity-90"
    />
  );
}
