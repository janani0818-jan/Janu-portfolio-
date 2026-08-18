import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { LabZone } from '../../types';
import { playTechClick } from '../../utils/audio';

interface LabCanvas3DProps {
  activeZone: LabZone;
  onSelectZone: (zone: LabZone) => void;
  reducedMotion?: boolean;
}

interface ZoneNode3D {
  zone: LabZone;
  name: string;
  code: string;
  position: THREE.Vector3;
  color: number;
  coreMesh?: THREE.Mesh;
  outerWireMesh?: THREE.Mesh;
  haloMesh?: THREE.Mesh;
  reticleGroup?: THREE.Group;
  bracketGroup?: THREE.Group;
  light?: THREE.PointLight;
}

export const LabCanvas3D: React.FC<LabCanvas3DProps> = ({
  activeZone,
  onSelectZone,
  reducedMotion = false
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [webGlSupported, setWebGlSupported] = useState(true);
  const [hoveredZone, setHoveredZone] = useState<{ zone: LabZone; name: string; code: string } | null>(null);

  // Keep a ref to activeZone and hoveredZone for the render loop
  const activeZoneRef = useRef<LabZone>(activeZone);
  const hoveredZoneRef = useRef<LabZone | null>(null);

  useEffect(() => {
    activeZoneRef.current = activeZone;
  }, [activeZone]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Check WebGL availability
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
      if (!gl) {
        setWebGlSupported(false);
        return;
      }
    } catch {
      setWebGlSupported(false);
      return;
    }

    let width = container.clientWidth || window.innerWidth;
    let height = container.clientHeight || window.innerHeight;

    // Scene, Camera, Renderer
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x05070a, 0.022);

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.set(0, 0, 24);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance'
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;

    // Clear previous children
    while (container.firstChild) {
      container.removeChild(container.firstChild);
    }
    container.appendChild(renderer.domElement);

    // ==========================================
    // POST-PROCESSING: SUBTLE OPTICAL BLOOM PASS
    // ==========================================
    const renderScene = new RenderPass(scene, camera);

    // UnrealBloomPass parameters: (resolution, strength, radius, threshold)
    // Tuned specifically for laboratory instrument precision (tight optical bloom on active/hovered nodes, non-glary background)
    const bloomPass = new UnrealBloomPass(
      new THREE.Vector2(width, height),
      0.85, // subtle strength
      0.45, // tight radius for crisp optical focus
      0.18  // threshold (only light-emitting nodes & core bloom)
    );

    const outputPass = new OutputPass();

    const composer = new EffectComposer(renderer);
    composer.addPass(renderScene);
    composer.addPass(bloomPass);
    composer.addPass(outputPass);

    // Group for entire interactive world
    const worldGroup = new THREE.Group();
    scene.add(worldGroup);

    // Ambient Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);

    const centralLight = new THREE.PointLight(0x00FFC2, 2.0, 30);
    centralLight.position.set(0, 0, 0);
    scene.add(centralLight);

    // ==========================================
    // 1. CENTRAL QUANTUM CORE (Physical Lab Apparatus)
    // ==========================================
    const coreGroup = new THREE.Group();
    worldGroup.add(coreGroup);

    // Inner Glowing Core (Intense photonic center)
    const innerCoreGeo = new THREE.IcosahedronGeometry(2.0, 3);
    const innerCoreMat = new THREE.MeshBasicMaterial({
      color: 0x00FFC2,
      wireframe: true,
      transparent: true,
      opacity: 0.55
    });
    const innerCoreMesh = new THREE.Mesh(innerCoreGeo, innerCoreMat);
    coreGroup.add(innerCoreMesh);

    // Solid inner photonic bead
    const beadGeo = new THREE.SphereGeometry(0.8, 16, 16);
    const beadMat = new THREE.MeshBasicMaterial({
      color: 0x00FFC2,
      transparent: true,
      opacity: 0.9
    });
    const beadMesh = new THREE.Mesh(beadGeo, beadMat);
    coreGroup.add(beadMesh);

    // Outer Geodesic shield
    const outerGeo = new THREE.IcosahedronGeometry(3.2, 1);
    const outerMat = new THREE.MeshBasicMaterial({
      color: 0x00E6AF,
      wireframe: true,
      transparent: true,
      opacity: 0.22
    });
    const outerMesh = new THREE.Mesh(outerGeo, outerMat);
    coreGroup.add(outerMesh);

    // Holographic Laser Gyro Rings
    const ringMat1 = new THREE.MeshBasicMaterial({
      color: 0x00FFC2,
      wireframe: true,
      transparent: true,
      opacity: 0.6
    });
    const ringMat2 = new THREE.MeshBasicMaterial({
      color: 0x10B981,
      wireframe: true,
      transparent: true,
      opacity: 0.4
    });

    const ring1 = new THREE.Mesh(new THREE.TorusGeometry(4.2, 0.03, 8, 48), ringMat1);
    ring1.rotation.x = Math.PI / 3;
    coreGroup.add(ring1);

    const ring2 = new THREE.Mesh(new THREE.TorusGeometry(5.0, 0.025, 8, 48), ringMat2);
    ring2.rotation.y = Math.PI / 4;
    ring2.rotation.x = -Math.PI / 6;
    coreGroup.add(ring2);

    // ==========================================
    // 2. TECHNICAL LAB FLOOR & QUANTUM PARTICLES
    // ==========================================
    const gridHelper = new THREE.GridHelper(40, 40, 0x00FFC2, 0x141A22);
    gridHelper.position.y = -6.5;
    scene.add(gridHelper);

    // Particle Cloud (Floating Quantum States)
    const particleCount = 160;
    const particleGeo = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount * 3; i += 3) {
      particlePositions[i] = (Math.random() - 0.5) * 36;
      particlePositions[i + 1] = (Math.random() - 0.5) * 24;
      particlePositions[i + 2] = (Math.random() - 0.5) * 20;
    }
    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0x00FFC2,
      size: 0.09,
      transparent: true,
      opacity: 0.35
    });
    const particleCloud = new THREE.Points(particleGeo, particleMat);
    scene.add(particleCloud);

    // ==========================================
    // 3. HIGH-PRECISION LAB ZONE NODES WITH BLOOM
    // ==========================================
    const zoneNodes: ZoneNode3D[] = [
      { zone: 'core', name: 'CORE IDENTITY', code: 'NODE-01 // CORE', position: new THREE.Vector3(0, 5.2, 0), color: 0x00FFC2 },
      { zone: 'experience', name: 'EXPERIENCE & TENURE', code: 'NODE-02 // EXP', position: new THREE.Vector3(-6.8, 2.5, 1.5), color: 0x38BDF8 },
      { zone: 'jarvis', name: 'J.A.R.V.I.S COMPUTING CORE', code: 'NODE-03 // JARVIS', position: new THREE.Vector3(-6.2, -3.2, 2.5), color: 0x00FFC2 },
      { zone: 'neuromorphic', name: 'NEUROMORPHIC LAB', code: 'NODE-04 // SNN-LAB', position: new THREE.Vector3(6.2, -3.2, 2.5), color: 0xFB923C },
      { zone: 'projects', name: 'PROJECT MATRIX', code: 'NODE-05 // PROJECTS', position: new THREE.Vector3(0, -5.0, 1.0), color: 0x00FFC2 },
      { zone: 'skills', name: 'SKILLS TAXONOMY', code: 'NODE-06 // SKILLS', position: new THREE.Vector3(6.8, 2.5, 1.5), color: 0x34D399 },
      { zone: 'security', name: 'DEFENSIVE SECURITY', code: 'NODE-07 // SEC-OPS', position: new THREE.Vector3(0, 0, 5.5), color: 0xF43F5E }
    ];

    const clickableMeshes: THREE.Mesh[] = [];
    const connectionLinesGroup = new THREE.Group();
    worldGroup.add(connectionLinesGroup);

    // Pulse signal packets traveling along connection lines
    const signalPackets: { mesh: THREE.Mesh; start: THREE.Vector3; end: THREE.Vector3; progress: number; speed: number; color: number }[] = [];

    // Helper: Create Precision Reticle Brackets (for high-precision lab HUD around node)
    const createReticleBrackets = (radius: number, color: number) => {
      const group = new THREE.Group();
      const bracketMat = new THREE.LineBasicMaterial({
        color: color,
        transparent: true,
        opacity: 0.85
      });

      const s = radius * 0.4;
      const r = radius * 1.15;

      // 4 Precision Corner Brackets: Top-Left, Top-Right, Bottom-Left, Bottom-Right
      const corners = [
        [[-r, r - s], [-r, r], [-r + s, r]], // TL
        [[r - s, r], [r, r], [r, r - s]],     // TR
        [[r, -r + s], [r, -r], [r - s, -r]],  // BR
        [[-r + s, -r], [-r, -r], [-r, -r + s]] // BL
      ];

      corners.forEach(pts => {
        const geo = new THREE.BufferGeometry().setFromPoints(
          pts.map(p => new THREE.Vector3(p[0], p[1], 0))
        );
        const line = new THREE.Line(geo, bracketMat);
        group.add(line);
      });

      return group;
    };

    // Instantiate Node Components
    zoneNodes.forEach((node) => {
      const nodeGroup = new THREE.Group();
      nodeGroup.position.copy(node.position);
      worldGroup.add(nodeGroup);

      // A. Solid Photonic Core (High-Emissive Bloom Target)
      const coreGeo = new THREE.IcosahedronGeometry(0.42, 2);
      const coreMat = new THREE.MeshBasicMaterial({
        color: node.color,
        transparent: true,
        opacity: 0.95
      });
      const coreMesh = new THREE.Mesh(coreGeo, coreMat);
      nodeGroup.add(coreMesh);
      node.coreMesh = coreMesh;

      // B. Outer Precision Wireframe Sphere
      const outerGeo = new THREE.IcosahedronGeometry(0.68, 1);
      const outerMat = new THREE.MeshBasicMaterial({
        color: node.color,
        wireframe: true,
        transparent: true,
        opacity: 0.5
      });
      const outerWireMesh = new THREE.Mesh(outerGeo, outerMat);
      nodeGroup.add(outerWireMesh);
      node.outerWireMesh = outerWireMesh;

      // C. Rotating Concentric Calibration Halo
      const haloGeo = new THREE.RingGeometry(0.82, 0.96, 32);
      const haloMat = new THREE.MeshBasicMaterial({
        color: node.color,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.4
      });
      const haloMesh = new THREE.Mesh(haloGeo, haloMat);
      nodeGroup.add(haloMesh);
      node.haloMesh = haloMesh;

      // D. Outer Calibration Tick Ring
      const tickRingGeo = new THREE.RingGeometry(1.08, 1.14, 6);
      const tickRingMat = new THREE.MeshBasicMaterial({
        color: node.color,
        wireframe: true,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.35
      });
      const tickRingMesh = new THREE.Mesh(tickRingGeo, tickRingMat);
      nodeGroup.add(tickRingMesh);

      // E. Precision HUD Reticle Brackets (High-precision instrument targeting)
      const reticle = createReticleBrackets(0.85, node.color);
      reticle.visible = false; // toggled on hover/active
      nodeGroup.add(reticle);
      node.reticleGroup = reticle;

      // F. Local Point Light for Real Optical Radiance
      const nodeLight = new THREE.PointLight(node.color, 0.5, 6);
      nodeGroup.add(nodeLight);
      node.light = nodeLight;

      // Clickable Hitbox Sphere
      const hitSphereGeo = new THREE.SphereGeometry(1.1, 12, 12);
      const hitSphereMat = new THREE.MeshBasicMaterial({
        visible: false
      });
      const hitMesh = new THREE.Mesh(hitSphereGeo, hitSphereMat);
      hitMesh.userData = { zone: node.zone, name: node.name, code: node.code };
      nodeGroup.add(hitMesh);
      clickableMeshes.push(hitMesh);

      // G. Synaptic Optical Connection Line from Core (0,0,0) to Node
      const lineGeo = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(0, 0, 0),
        node.position
      ]);
      const lineMat = new THREE.LineBasicMaterial({
        color: node.color,
        transparent: true,
        opacity: 0.35
      });
      const line = new THREE.Line(lineGeo, lineMat);
      connectionLinesGroup.add(line);

      // Signal photon packet
      const packetGeo = new THREE.SphereGeometry(0.12, 8, 8);
      const packetMat = new THREE.MeshBasicMaterial({
        color: node.color,
        transparent: true,
        opacity: 0.95
      });
      const packetMesh = new THREE.Mesh(packetGeo, packetMat);
      worldGroup.add(packetMesh);
      signalPackets.push({
        mesh: packetMesh,
        start: new THREE.Vector3(0, 0, 0),
        end: node.position.clone(),
        progress: Math.random(),
        speed: 0.25 + Math.random() * 0.25,
        color: node.color
      });
    });

    // Secondary Synaptic Grid Connections
    const interNodePairs: [number, number][] = [
      [1, 2], // Experience -> JARVIS
      [5, 3], // Skills -> Neuromorphic
      [2, 4], // JARVIS -> Projects
      [3, 4], // Neuromorphic -> Projects
      [1, 0], // Experience -> Core
      [5, 0], // Skills -> Core
      [4, 6]  // Projects -> Security
    ];

    interNodePairs.forEach(([idxA, idxB]) => {
      if (zoneNodes[idxA] && zoneNodes[idxB]) {
        const interLineGeo = new THREE.BufferGeometry().setFromPoints([
          zoneNodes[idxA].position,
          zoneNodes[idxB].position
        ]);
        const interLineMat = new THREE.LineDashedMaterial({
          color: 0x334155,
          dashSize: 0.4,
          gapSize: 0.25,
          transparent: true,
          opacity: 0.25
        });
        const interLine = new THREE.Line(interLineGeo, interLineMat);
        interLine.computeLineDistances();
        connectionLinesGroup.add(interLine);
      }
    });

    // ==========================================
    // INTERACTION & RAYCASTING
    // ==========================================
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2(-1000, -1000);
    const targetCameraRot = new THREE.Vector2(0, 0);

    const onPointerMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      mouse.x = x;
      mouse.y = y;

      if (!reducedMotion) {
        targetCameraRot.x = x * 0.35;
        targetCameraRot.y = y * 0.25;
      }

      // Raycast against node hitboxes
      raycaster.setFromCamera(mouse, camera);
      const intersects = raycaster.intersectObjects(clickableMeshes);
      if (intersects.length > 0) {
        const intersected = intersects[0].object;
        const data = intersected.userData as { zone: LabZone; name: string; code: string };
        hoveredZoneRef.current = data.zone;
        setHoveredZone(data);
        container.style.cursor = 'pointer';
      } else {
        hoveredZoneRef.current = null;
        setHoveredZone(null);
        container.style.cursor = 'default';
      }
    };

    const onClick = () => {
      raycaster.setFromCamera(mouse, camera);
      const intersects = raycaster.intersectObjects(clickableMeshes);
      if (intersects.length > 0) {
        const targetZone = intersects[0].object.userData.zone as LabZone;
        playTechClick(1050, 0.04);
        onSelectZone(targetZone);
      }
    };

    window.addEventListener('mousemove', onPointerMove);
    container.addEventListener('click', onClick);

    // Resize Handler
    const handleResize = () => {
      if (!container) return;
      width = container.clientWidth;
      height = container.clientHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
      composer.setSize(width, height);
      bloomPass.setSize(width, height);
    };
    window.addEventListener('resize', handleResize);

    // ==========================================
    // ANIMATION & BLOOM MODULATION LOOP
    // ==========================================
    let animationFrameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const delta = Math.min(clock.getDelta(), 0.1);
      const elapsed = clock.getElapsedTime();

      const currentActiveZone = activeZoneRef.current;
      const currentHoveredZone = hoveredZoneRef.current;

      // Base Bloom Modulation: If any node is hovered or active, heighten bloom slightly for lab precision
      let targetBloomStrength = 0.85;
      if (currentHoveredZone || currentActiveZone) {
        targetBloomStrength = 1.15;
      }
      bloomPass.strength += (targetBloomStrength - bloomPass.strength) * 0.1;

      if (!reducedMotion) {
        // Rotate Core Apparatus
        innerCoreMesh.rotation.y += delta * 0.3;
        innerCoreMesh.rotation.x += delta * 0.18;
        outerMesh.rotation.y -= delta * 0.15;
        outerMesh.rotation.z += delta * 0.12;

        ring1.rotation.z += delta * 0.35;
        ring2.rotation.z -= delta * 0.3;

        // Subtle World Dynamic Parallax
        worldGroup.rotation.y += (targetCameraRot.x - worldGroup.rotation.y) * 0.06;
        worldGroup.rotation.x += (-targetCameraRot.y - worldGroup.rotation.x) * 0.06;

        // Quantum Particles Drift
        particleCloud.rotation.y = elapsed * 0.025;
        particleCloud.rotation.x = Math.sin(elapsed * 0.1) * 0.05;
      }

      // Dynamic Node Precision State Updates (Bloom, Scale, Reticle, Pulses)
      zoneNodes.forEach((zn, i) => {
        const isActive = zn.zone === currentActiveZone;
        const isHovered = zn.zone === currentHoveredZone;

        // Face reticles and halos toward the camera
        if (zn.haloMesh) {
          zn.haloMesh.lookAt(camera.position);
        }
        if (zn.reticleGroup) {
          zn.reticleGroup.lookAt(camera.position);
        }

        // Calculate Target Scales & Opacities based on Active/Hover state
        let targetCoreScale = 1.0;
        let targetCoreOpacity = 0.85;
        let targetOuterScale = 1.0;
        let targetHaloScale = 1.0;
        let targetHaloOpacity = 0.35;
        let targetLightIntensity = 0.4;
        let reticleVisible = false;

        if (isActive) {
          // Sustained high-precision resonance for the Active Node
          const pulse = Math.sin(elapsed * 4.0 + i) * 0.15;
          targetCoreScale = 1.35 + pulse;
          targetCoreOpacity = 1.0;
          targetOuterScale = 1.25 + pulse * 0.5;
          targetHaloScale = 1.35 + Math.sin(elapsed * 3.0) * 0.2;
          targetHaloOpacity = 0.9;
          targetLightIntensity = 2.8;
          reticleVisible = true;
        } else if (isHovered) {
          // Crisp optical surge when cursor hovers
          targetCoreScale = 1.25;
          targetCoreOpacity = 1.0;
          targetOuterScale = 1.2;
          targetHaloScale = 1.25;
          targetHaloOpacity = 0.85;
          targetLightIntensity = 2.2;
          reticleVisible = true;
        } else {
          // Normal Idle Precision State
          const idleWave = Math.sin(elapsed * 2.0 + i * 0.8) * 0.06;
          targetHaloScale = 1.0 + idleWave;
          targetHaloOpacity = 0.3 + idleWave;
        }

        // Apply smooth interpolations
        if (zn.coreMesh) {
          zn.coreMesh.scale.lerp(new THREE.Vector3(targetCoreScale, targetCoreScale, targetCoreScale), 0.12);
          const mat = zn.coreMesh.material as THREE.MeshBasicMaterial;
          mat.opacity += (targetCoreOpacity - mat.opacity) * 0.15;
          if (!reducedMotion) {
            zn.coreMesh.rotation.y += delta * (isActive ? 1.5 : isHovered ? 1.0 : 0.4);
            zn.coreMesh.rotation.x += delta * 0.3;
          }
        }

        if (zn.outerWireMesh) {
          zn.outerWireMesh.scale.lerp(new THREE.Vector3(targetOuterScale, targetOuterScale, targetOuterScale), 0.12);
          if (!reducedMotion) {
            zn.outerWireMesh.rotation.y -= delta * (isActive ? 0.8 : 0.25);
            zn.outerWireMesh.rotation.z += delta * 0.2;
          }
        }

        if (zn.haloMesh) {
          zn.haloMesh.scale.lerp(new THREE.Vector3(targetHaloScale, targetHaloScale, targetHaloScale), 0.12);
          const mat = zn.haloMesh.material as THREE.MeshBasicMaterial;
          mat.opacity += (targetHaloOpacity - mat.opacity) * 0.15;
          if (!reducedMotion) {
            zn.haloMesh.rotation.z += delta * (isActive ? 1.8 : isHovered ? 1.2 : 0.5);
          }
        }

        if (zn.reticleGroup) {
          zn.reticleGroup.visible = reticleVisible;
          if (reticleVisible && !reducedMotion) {
            zn.reticleGroup.rotation.z -= delta * (isActive ? 0.6 : 0.3);
          }
        }

        if (zn.light) {
          zn.light.intensity += (targetLightIntensity - zn.light.intensity) * 0.15;
        }
      });

      // Animate Traveling Signal Packets (Photons moving along synapses)
      signalPackets.forEach((pkt) => {
        pkt.progress += delta * pkt.speed;
        if (pkt.progress > 1.0) {
          pkt.progress = 0;
        }
        pkt.mesh.position.lerpVectors(pkt.start, pkt.end, pkt.progress);
        const scale = 0.8 + Math.sin(pkt.progress * Math.PI) * 0.6;
        pkt.mesh.scale.set(scale, scale, scale);
      });

      // Render via Post-Processing Effect Composer (Bloom Enabled)
      composer.render();
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', onPointerMove);
      container.removeEventListener('click', onClick);
      window.removeEventListener('resize', handleResize);
      composer.dispose();
      renderer.dispose();
      while (container.firstChild) {
        container.removeChild(container.firstChild);
      }
    };
  }, [onSelectZone, reducedMotion]);

  if (!webGlSupported) {
    return (
      <div 
        id="webgl-fallback-card"
        className="w-full h-full flex flex-col items-center justify-center bg-[#050505] border border-[#1A1A1A] rounded-none p-6 text-center text-[#AAA]"
      >
        <div className="text-[#00FFC2] font-mono text-xs uppercase tracking-wider mb-2">2D Engineering Lab Schematic</div>
        <p className="text-xs sm:text-sm max-w-md text-[#888] mb-4 font-sans">
          Hardware acceleration inactive. Switching to high-density 2D telemetry mode. All engineering zones are fully active below.
        </p>
        <div className="flex flex-wrap gap-2 justify-center max-w-lg">
          {(['core', 'experience', 'jarvis', 'neuromorphic', 'projects', 'skills', 'security'] as LabZone[]).map((z) => (
            <button
              key={z}
              id={`fallback-zone-btn-${z}`}
              onClick={() => {
                playTechClick();
                onSelectZone(z);
              }}
              className={`px-3 py-1.5 rounded-none text-xs font-mono border transition-all cursor-pointer ${
                activeZone === z
                  ? 'bg-[#00FFC2] text-black font-bold border-[#00FFC2]'
                  : 'bg-[#080808] border-[#1A1A1A] text-[#888] hover:border-[#333] hover:text-white'
              }`}
            >
              {z.toUpperCase()}
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full h-[380px] md:h-[480px] lg:h-[540px] rounded-none overflow-hidden bg-[#050505] border border-[#1A1A1A] shadow-2xl">
      {/* HUD Telemetry Overlay */}
      <div className="absolute top-4 left-4 z-10 pointer-events-none flex flex-col gap-1">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-none bg-[#00FFC2] animate-pulse shadow-[0_0_8px_#00FFC2]" />
          <span className="text-[11px] font-mono font-bold text-[#00FFC2] tracking-wider">
            3D COMPUTATIONAL CORE // PHOTONIC TOPOLOGY ACTIVE
          </span>
        </div>
        <div className="text-[10px] font-mono text-[#666]">
          NODES: 07 // OPTICAL BLOOM: ENABLED // INTERACTION: ROTATE & CLICK
        </div>
      </div>

      {/* Hovered Target HUD Reticle Overlay */}
      {hoveredZone && (
        <div className="absolute top-4 right-4 z-10 pointer-events-none bg-[#080808]/95 border border-[#00FFC2]/60 backdrop-blur-md px-3.5 py-2 rounded-none shadow-[0_0_15px_rgba(0,255,194,0.15)] flex flex-col gap-0.5 animate-fadeIn">
          <div className="flex items-center justify-between gap-4">
            <span className="text-[9px] font-mono text-[#00FFC2] tracking-wider uppercase">TARGET OPTIC LOCK</span>
            <span className="w-1.5 h-1.5 bg-[#00FFC2] rounded-full animate-ping" />
          </div>
          <div className="text-xs font-mono font-bold text-white uppercase tracking-tight">{hoveredZone.name}</div>
          <div className="text-[10px] font-mono text-[#888]">{hoveredZone.code}</div>
        </div>
      )}

      {/* 3D WebGL Canvas Mount */}
      <div ref={containerRef} className="w-full h-full" />

      {/* Quick Zone Navigator Pill Bar */}
      <div className="absolute bottom-4 inset-x-4 z-10 flex items-center justify-between pointer-events-auto bg-[#080808]/90 backdrop-blur-md border border-[#1A1A1A] px-3 py-2 rounded-none">
        <span className="text-[11px] font-mono text-[#888] hidden sm:inline">
          FOCUS LAB ZONE:
        </span>
        <div className="flex flex-wrap gap-1.5 overflow-x-auto py-0.5 no-scrollbar">
          {[
            { id: 'core', label: 'CORE' },
            { id: 'experience', label: 'EXPERIENCE' },
            { id: 'jarvis', label: 'J.A.R.V.I.S' },
            { id: 'neuromorphic', label: 'NEUROMORPHIC' },
            { id: 'projects', label: 'PROJECTS' },
            { id: 'skills', label: 'SKILLS' },
            { id: 'languages', label: 'LANGUAGES' },
            { id: 'certifications', label: 'CERTIFICATIONS' },
            { id: 'security', label: 'SECURITY' }
          ].map((item) => (
            <button
              key={item.id}
              id={`hud-zone-pill-${item.id}`}
              onClick={() => {
                playTechClick(880, 0.03);
                onSelectZone(item.id as LabZone);
              }}
              className={`px-2.5 py-1 rounded-none text-[11px] font-mono transition-all duration-200 whitespace-nowrap cursor-pointer ${
                activeZone === item.id
                  ? 'bg-[#00FFC2] text-black font-bold shadow-[0_0_12px_rgba(0,255,194,0.3)]'
                  : 'text-[#888] hover:text-[#E0E0E0] hover:bg-[#151515]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
