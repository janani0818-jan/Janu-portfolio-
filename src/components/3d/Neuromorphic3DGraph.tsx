import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface Neuromorphic3DGraphProps {
  firingRate?: number;
  isSpiking?: boolean;
}

export const Neuromorphic3DGraph: React.FC<Neuromorphic3DGraphProps> = ({
  firingRate = 1.0,
  isSpiking = false
}) => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const width = mount.clientWidth || 320;
    const height = mount.clientHeight || 320;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 0, 14);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    while (mount.firstChild) {
      mount.removeChild(mount.firstChild);
    }
    mount.appendChild(renderer.domElement);

    const group = new THREE.Group();
    scene.add(group);

    // Create 3 layers of neurons (Input -> Interneurons -> Output)
    const layers = [
      { count: 4, x: -4.5, color: 0x00FFC2 },
      { count: 6, x: 0, color: 0x10B981 },
      { count: 3, x: 4.5, color: 0x00FFC2 }
    ];

    const neuronMeshes: { mesh: THREE.Mesh; halo: THREE.Mesh; pos: THREE.Vector3; layerIdx: number }[] = [];
    const synapsesGroup = new THREE.Group();
    group.add(synapsesGroup);

    layers.forEach((layer, layerIdx) => {
      for (let i = 0; i < layer.count; i++) {
        const y = (i - (layer.count - 1) / 2) * 1.8;
        const z = (Math.random() - 0.5) * 1.2;
        const pos = new THREE.Vector3(layer.x, y, z);

        // Neuron soma (cell body)
        const somaGeo = new THREE.SphereGeometry(0.35, 12, 12);
        const somaMat = new THREE.MeshBasicMaterial({
          color: layer.color,
          wireframe: true,
          transparent: true,
          opacity: 0.8
        });
        const soma = new THREE.Mesh(somaGeo, somaMat);
        soma.position.copy(pos);
        group.add(soma);

        // Halo
        const haloGeo = new THREE.RingGeometry(0.42, 0.52, 16);
        const haloMat = new THREE.MeshBasicMaterial({
          color: layer.color,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.35
        });
        const halo = new THREE.Mesh(haloGeo, haloMat);
        halo.position.copy(pos);
        group.add(halo);

        neuronMeshes.push({ mesh: soma, halo, pos, layerIdx });
      }
    });

    // Create synaptic axon lines between Layer 0 -> Layer 1 and Layer 1 -> Layer 2
    const layer0 = neuronMeshes.filter(n => n.layerIdx === 0);
    const layer1 = neuronMeshes.filter(n => n.layerIdx === 1);
    const layer2 = neuronMeshes.filter(n => n.layerIdx === 2);

    const makeSynapses = (srcList: typeof layer0, dstList: typeof layer1) => {
      srcList.forEach(src => {
        dstList.forEach(dst => {
          if (Math.random() > 0.3) {
            const lineGeo = new THREE.BufferGeometry().setFromPoints([src.pos, dst.pos]);
            const lineMat = new THREE.LineBasicMaterial({
              color: 0x334155,
              transparent: true,
              opacity: 0.3
            });
            const line = new THREE.Line(lineGeo, lineMat);
            synapsesGroup.add(line);
          }
        });
      });
    };

    makeSynapses(layer0, layer1);
    makeSynapses(layer1, layer2);

    // Traveling Action Potential Spikes (Pulses)
    const spikeCount = 12;
    const spikeGeo = new THREE.SphereGeometry(0.12, 8, 8);
    const spikeMat = new THREE.MeshBasicMaterial({ color: 0x34d399 });
    const spikePool: { mesh: THREE.Mesh; progress: number; src: THREE.Vector3; dst: THREE.Vector3; speed: number }[] = [];

    for (let k = 0; k < spikeCount; k++) {
      const spMesh = new THREE.Mesh(spikeGeo, spikeMat);
      group.add(spMesh);

      const src = layer0[Math.floor(Math.random() * layer0.length)].pos;
      const dst = layer1[Math.floor(Math.random() * layer1.length)].pos;
      spikePool.push({
        mesh: spMesh,
        progress: Math.random(),
        src,
        dst,
        speed: 0.4 + Math.random() * 0.5
      });
    }

    // Animation Loop
    let animId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const delta = clock.getDelta();
      const elapsed = clock.getElapsedTime();

      group.rotation.y = Math.sin(elapsed * 0.3) * 0.2;
      group.rotation.x = Math.cos(elapsed * 0.2) * 0.1;

      // Update spikes
      spikePool.forEach((sp) => {
        sp.progress += delta * sp.speed * (isSpiking ? 2.2 : firingRate);
        if (sp.progress >= 1.0) {
          sp.progress = 0;
          // reroute
          if (Math.random() > 0.5) {
            sp.src = layer0[Math.floor(Math.random() * layer0.length)].pos;
            sp.dst = layer1[Math.floor(Math.random() * layer1.length)].pos;
          } else {
            sp.src = layer1[Math.floor(Math.random() * layer1.length)].pos;
            sp.dst = layer2[Math.floor(Math.random() * layer2.length)].pos;
          }
        }
        sp.mesh.position.lerpVectors(sp.src, sp.dst, sp.progress);
      });

      // Pulse halos
      neuronMeshes.forEach((nm, idx) => {
        nm.halo.lookAt(camera.position);
        const pulse = 1 + Math.sin(elapsed * 5 + idx * 1.2) * 0.15;
        nm.halo.scale.set(pulse, pulse, pulse);
      });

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
  }, [firingRate, isSpiking]);

  return (
    <div className="relative w-full h-[280px] sm:h-[320px] flex items-center justify-center">
      <div ref={mountRef} className="w-full h-full" />
      <div className="absolute bottom-2 text-center pointer-events-none">
        <span className="text-[10px] font-mono text-emerald-400/80 bg-slate-950/80 px-2.5 py-1 rounded-full border border-emerald-500/20">
          EVENT PROPAGATION BUS // SNN TEMPORAL PULSE TRAIN
        </span>
      </div>
    </div>
  );
};
