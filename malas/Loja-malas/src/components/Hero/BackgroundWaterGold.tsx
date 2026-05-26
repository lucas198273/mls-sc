"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function BackgroundWaterGold() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!canvasRef.current) return;
    const canvas = canvasRef.current;

    const scene = new THREE.Scene();
    scene.background = null; // transparente

    const camera = new THREE.PerspectiveCamera(50, canvas.clientWidth / canvas.clientHeight, 0.1, 100);
    camera.position.z = 8;

    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true });
    renderer.setSize(canvas.clientWidth, canvas.clientHeight);
    renderer.setPixelRatio(window.devicePixelRatio);

    // 🔶 PARTÍCULAS GRANDES E DOURADAS (efeito água/luxo)
    const count = 120; // menos partículas, mas maiores
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i*3] = (Math.random() - 0.5) * 16;
      positions[i*3+1] = Math.random() * -10;
      positions[i*3+2] = (Math.random() - 0.5) * 6 - 2;
    }
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));

    const material = new THREE.PointsMaterial({
      color: 0xd4af37, // dourado
      size: 0.22,      // maiores
      transparent: true,
      opacity: 0.6,
      blending: THREE.AdditiveBlending,
    });

    const particles = new THREE.Points(geometry, material);
    scene.add(particles);

    // Adiciona um leve brilho ambiente
    const ambientLight = new THREE.AmbientLight(0x332200);
    scene.add(ambientLight);

    let time = 0;
    const animate = () => {
      requestAnimationFrame(animate);
      time += 0.008;

      const positionsAttr = geometry.attributes.position.array;
      for (let i = 0; i < count; i++) {
        const i3 = i * 3;
        // sobe
        positionsAttr[i3+1] += 0.008;
        // movimento horizontal suave
        positionsAttr[i3] += Math.sin(time + i) * 0.0015;
        // reset
        if (positionsAttr[i3+1] > 6) {
          positionsAttr[i3+1] = -7;
          positionsAttr[i3] = (Math.random() - 0.5) * 16;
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
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full z-0" />;
}