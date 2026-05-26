"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function DataBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!canvasRef.current) return;

    const canvas = canvasRef.current;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      60,
      canvas.clientWidth / canvas.clientHeight,
      0.1,
      100
    );

    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
    });

    renderer.setSize(canvas.clientWidth, canvas.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor("#ffffff", 0);

    camera.position.z = 5;

    // 🎨 textura rosé mais viva
    const createCircleTexture = () => {
      const size = 128;
      const canvas = document.createElement("canvas");
      canvas.width = size;
      canvas.height = size;

      const ctx = canvas.getContext("2d")!;

      const gradient = ctx.createRadialGradient(
        size / 2,
        size / 2,
        0,
        size / 2,
        size / 2,
        size / 2
      );

      gradient.addColorStop(0, "rgba(201,148,139,0.9)");
      gradient.addColorStop(0.25, "rgba(201,148,139,0.45)");
      gradient.addColorStop(0.5, "rgba(201,148,139,0.18)");
      gradient.addColorStop(1, "rgba(201,148,139,0)");

      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, size, size);

      return new THREE.CanvasTexture(canvas);
    };

    const texture = createCircleTexture();

    // 🔥 MAIS VISÍVEL AGORA
    const count = 120;

    const positions = new Float32Array(count * 3);
    const speeds: number[] = [];

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 12;
      positions[i * 3 + 1] = Math.random() * -10;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 4;

      speeds.push(0.0025 + Math.random() * 0.005);
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute(
      "position",
      new THREE.BufferAttribute(positions, 3)
    );

    const material = new THREE.PointsMaterial({
      map: texture,
      size: 0.32,
      transparent: true,
      depthWrite: false,
      opacity: 0.55,
      blending: THREE.AdditiveBlending,
    });

    const particles = new THREE.Points(geometry, material);
    scene.add(particles);

    let time = 0;

    const animate = () => {
      requestAnimationFrame(animate);
      time += 0.01;

      const pos = geometry.attributes.position.array as Float32Array;

      for (let i = 0; i < count; i++) {
        const i3 = i * 3;

        pos[i3 + 1] += speeds[i];

        // leve flutuação visível (mais “vida”)
        pos[i3] += Math.sin(time + i * 0.2) * 0.003;

        if (pos[i3 + 1] > 7) {
          pos[i3 + 1] = -9;
          pos[i3] = (Math.random() - 0.5) * 12;
        }
      }

      geometry.attributes.position.needsUpdate = true;
      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;

      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      renderer.dispose();
      geometry.dispose();
      material.dispose();
      texture.dispose();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full z-0"
    />
  );
}