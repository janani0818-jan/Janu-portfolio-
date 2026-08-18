import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface Jarvis3DReactorProps {
  isProcessing?: boolean;
  activeModuleIndex?: number;
}

export const Jarvis3DReactor: React.FC<Jarvis3DReactorProps> = ({
  isProcessing = false,
  activeModuleIndex = 0
}) => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const width = mount.clientWidth || 320;
    const height = mount.clientHeight || 320;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.z = 10;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    while (mount.firstChild) {
      mount.removeChild(mount.firstChild);
    }
    mount.appendChild(renderer.domElement);

    // Group for reactor
    const reactorGroup = new THREE.Group();
    scene.add(reactorGroup);

    // Central Sphere (Energy Core)
    const coreGeo = new THREE.IcosahedronGeometry(1.2, 2);
    const coreMat = new THREE.MeshBasicMaterial({
      color: 0x00FFC2,
      wireframe: true,
      transparent: true,
      opacity: 0.7
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    reactorGroup.add(coreMesh);

    // Inner glowing nucleus
    const nucGeo = new THREE.OctahedronGeometry(0.6, 1);
    const nucMat = new THREE.MeshBasicMaterial({
      color: 0x00FFC2,
      wireframe: true,
      transparent: true,
      opacity: 0.9
    });
    const nucMesh = new THREE.Mesh(nucGeo, nucMat);
    reactorGroup.add(nucMesh);

    // Rotating Concentric Gimbal Rings
    const ring1Geo = new THREE.TorusGeometry(2.0, 0.03, 8, 64);
    const ring1Mat = new THREE.MeshBasicMaterial({ color: 0x00FFC2, wireframe: true });
    const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
    reactorGroup.add(ring1);

    const ring2Geo = new THREE.TorusGeometry(2.6, 0.025, 8, 64);
    const ring2Mat = new THREE.MeshBasicMaterial({ color: 0x10B981, wireframe: true });
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2.rotation.x = Math.PI / 3;
    reactorGroup.add(ring2);

    const ring3Geo = new THREE.TorusGeometry(3.2, 0.02, 8, 64);
    const ring3Mat = new THREE.MeshBasicMaterial({ color: 0x00FFC2, wireframe: true });
    const ring3 = new THREE.Mesh(ring3Geo, ring3Mat);
    ring3.rotation.y = Math.PI / 4;
    reactorGroup.add(ring3);

    // Particle Energy Swarm
    const pCount = 80;
    const pGeo = new THREE.BufferGeometry();
    const pPos = new Float32Array(pCount * 3);
    for (let i = 0; i < pCount * 3; i += 3) {
      const radius = 1.6 + Math.random() * 1.8;
      const theta = Math.random() * Math.PI * 2;
      const phi = (Math.random() - 0.5) * Math.PI;
      pPos[i] = radius * Math.cos(phi) * Math.cos(theta);
      pPos[i + 1] = radius * Math.cos(phi) * Math.sin(theta);
      pPos[i + 2] = radius * Math.sin(phi);
    }
    pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
    const pMat = new THREE.PointsMaterial({
      color: 0x00FFC2,
      size: 0.06,
      transparent: true,
      opacity: 0.6
    });
    const particles = new THREE.Points(pGeo, pMat);
    reactorGroup.add(particles);

    // Animation Loop
    let animId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const delta = clock.getDelta();
      const elapsed = clock.getElapsedTime();

      const speedMultiplier = isProcessing ? 2.5 : 1.0;

      coreMesh.rotation.y += delta * 0.4 * speedMultiplier;
      coreMesh.rotation.x += delta * 0.2 * speedMultiplier;
      nucMesh.rotation.y -= delta * 0.8 * speedMultiplier;

      ring1.rotation.z += delta * 0.5 * speedMultiplier;
      ring2.rotation.x += delta * 0.4 * speedMultiplier;
      ring3.rotation.y += delta * 0.3 * speedMultiplier;

      particles.rotation.y += delta * 0.2 * speedMultiplier;

      // Pulse size based on active step
      const targetScale = 1 + Math.sin(elapsed * 4 + activeModuleIndex) * 0.05;
      coreMesh.scale.set(targetScale, targetScale, targetScale);

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      if (!mount) return;
      const w = mount.clientWidth;
      const h = mount.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
      while (mount.firstChild) {
        mount.removeChild(mount.firstChild);
      }
    };
  }, [isProcessing, activeModuleIndex]);

  return (
    <div className="relative w-full h-[280px] sm:h-[320px] flex items-center justify-center">
      <div ref={mountRef} className="w-full h-full" />
      <div className="absolute bottom-2 text-center pointer-events-none">
        <span className="text-[10px] font-mono text-cyan-400/80 bg-slate-950/80 px-2.5 py-1 rounded-full border border-cyan-500/20">
          CORE KERNEL FREQUENCY // {isProcessing ? '2.4 GHz [ACTIVE INGESTION]' : '1.2 GHz [IDLE STANDBY]'}
        </span>
      </div>
    </div>
  );
};
