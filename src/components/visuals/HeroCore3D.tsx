import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Pause, Play } from 'lucide-react';

export interface ArchitectureNodeInfo {
  id: string;
  label: string;
  tech: string;
  color: number;
  position: [number, number, number];
}

const ARCHITECTURE_NODES: ArchitectureNodeInfo[] = [
  { id: 'erp', label: 'Web & ERP', tech: 'React / TypeScript', color: 0x38bdf8, position: [-1.75, 0.85, 0.45] },
  { id: 'db', label: 'Multi-Tenant DB', tech: 'Isolated PostgreSQL / MongoDB', color: 0x60a5fa, position: [1.75, 0.85, 0.35] },
  { id: 'iot', label: 'Mobile & IoT', tech: 'React Native / ESP32 MQTT', color: 0x4ade80, position: [-1.65, -0.85, 0.55] },
  { id: 'queue', label: 'Automation Queue', tech: 'BullMQ / Redis Workers', color: 0xfbbf24, position: [1.65, -0.85, 0.45] },
  { id: 'cloud', label: 'Cloud & API', tech: 'Node.js / Vercel / Docker', color: 0x00d2ff, position: [0, 1.45, -0.55] },
  { id: 'security', label: 'Security Layer', tech: 'RBAC / JWT / Tenant Shield', color: 0x93c5fd, position: [0, -1.4, -0.45] },
];

interface HeroCore3DProps {
  dpr: number;
  onFallback: () => void;
}

export const HeroCore3D: React.FC<HeroCore3DProps> = ({ dpr, onFallback }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [selectedNodeId, setSelectedNodeId] = useState<string>('erp');
  const [isPaused, setIsPaused] = useState<boolean>(false);

  const selectedNodeRef = useRef<string>(selectedNodeId);
  const isPausedRef = useRef<boolean>(isPaused);

  useEffect(() => {
    selectedNodeRef.current = selectedNodeId;
  }, [selectedNodeId]);

  useEffect(() => {
    isPausedRef.current = isPaused;
  }, [isPaused]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      onFallback();
      return;
    }

    const width = Math.max(container.clientWidth, 320);
    const height = Math.max(container.clientHeight, 220);

    renderer.setPixelRatio(dpr);
    renderer.setSize(width, height, false);
    renderer.setClearColor(0x000000, 0);

    const canvas = renderer.domElement;
    canvas.setAttribute('aria-hidden', 'true');
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.display = 'block';
    container.appendChild(canvas);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0, 5.4);

    // Subtle corporate lighting
    const ambientLight = new THREE.AmbientLight(0xdbeafe, 0.9);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0x38bdf8, 1.35);
    keyLight.position.set(4, 5, 6);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x1769e0, 0.95);
    rimLight.position.set(-5, -3, -4);
    scene.add(rimLight);

    const rootGroup = new THREE.Group();
    rootGroup.scale.setScalar(0.82);
    scene.add(rootGroup);

    // Disposables tracker for guaranteed cleanup
    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];

    // 1. Central Technology Core (faceted navy icosahedron + royal blue wireframe)
    const coreGeo = new THREE.IcosahedronGeometry(0.72, 1);
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0x0b2554,
      metalness: 0.35,
      roughness: 0.45,
      flatShading: true,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    rootGroup.add(coreMesh);
    geometries.push(coreGeo);
    materials.push(coreMat);

    const wireGeo = new THREE.IcosahedronGeometry(0.84, 1);
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0x1769e0,
      wireframe: true,
      transparent: true,
      opacity: 0.52,
    });
    const wireMesh = new THREE.Mesh(wireGeo, wireMat);
    rootGroup.add(wireMesh);
    geometries.push(wireGeo);
    materials.push(wireMat);

    const innerCrystalGeo = new THREE.OctahedronGeometry(0.36, 0);
    const innerCrystalMat = new THREE.MeshBasicMaterial({
      color: 0x00d2ff,
      wireframe: true,
      transparent: true,
      opacity: 0.7,
    });
    const innerCrystal = new THREE.Mesh(innerCrystalGeo, innerCrystalMat);
    rootGroup.add(innerCrystal);
    geometries.push(innerCrystalGeo);
    materials.push(innerCrystalMat);

    // 2. Two architectural orbital rings
    const ringGeo1 = new THREE.TorusGeometry(1.38, 0.012, 12, 84);
    const ringMat1 = new THREE.MeshBasicMaterial({
      color: 0x1769e0,
      transparent: true,
      opacity: 0.42,
    });
    const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
    ring1.rotation.x = Math.PI * 0.36;
    ring1.rotation.y = Math.PI * 0.14;
    rootGroup.add(ring1);
    geometries.push(ringGeo1);
    materials.push(ringMat1);

    const ringGeo2 = new THREE.TorusGeometry(1.78, 0.009, 12, 96);
    const ringMat2 = new THREE.MeshBasicMaterial({
      color: 0x00d2ff,
      transparent: true,
      opacity: 0.28,
    });
    const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
    ring2.rotation.x = -Math.PI * 0.28;
    ring2.rotation.y = Math.PI * 0.22;
    rootGroup.add(ring2);
    geometries.push(ringGeo2);
    materials.push(ringMat2);

    // 3. Connected System Nodes + Connecting Lines
    const nodeGeo = new THREE.SphereGeometry(0.115, 20, 20);
    geometries.push(nodeGeo);

    const nodeHaloGeo = new THREE.RingGeometry(0.16, 0.195, 28);
    geometries.push(nodeHaloGeo);

    const nodeMeshes: Array<{
      id: string;
      mesh: THREE.Mesh;
      halo: THREE.Mesh;
      basePos: THREE.Vector3;
    }> = [];

    const linePositions: number[] = [];

    ARCHITECTURE_NODES.forEach((node) => {
      const mat = new THREE.MeshStandardMaterial({
        color: node.color,
        emissive: node.color,
        emissiveIntensity: 0.32,
        roughness: 0.3,
        metalness: 0.2,
      });
      materials.push(mat);

      const mesh = new THREE.Mesh(nodeGeo, mat);
      mesh.position.set(...node.position);
      rootGroup.add(mesh);

      const haloMat = new THREE.MeshBasicMaterial({
        color: node.color,
        transparent: true,
        opacity: 0.22,
        side: THREE.DoubleSide,
      });
      materials.push(haloMat);

      const halo = new THREE.Mesh(nodeHaloGeo, haloMat);
      halo.position.copy(mesh.position);
      rootGroup.add(halo);

      nodeMeshes.push({
        id: node.id,
        mesh,
        halo,
        basePos: new THREE.Vector3(...node.position),
      });

      // Connect each node to the central core (0,0,0)
      linePositions.push(0, 0, 0, node.position[0], node.position[1], node.position[2]);
    });

    // Connect peer nodes in a clean structural ring
    for (let i = 0; i < ARCHITECTURE_NODES.length; i++) {
      const a = ARCHITECTURE_NODES[i].position;
      const b = ARCHITECTURE_NODES[(i + 1) % ARCHITECTURE_NODES.length].position;
      linePositions.push(a[0], a[1], a[2], b[0], b[1], b[2]);
    }

    const linesGeo = new THREE.BufferGeometry();
    linesGeo.setAttribute('position', new THREE.Float32BufferAttribute(linePositions, 3));
    const linesMat = new THREE.LineBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.26,
    });
    const connectionLines = new THREE.LineSegments(linesGeo, linesMat);
    rootGroup.add(connectionLines);
    geometries.push(linesGeo);
    materials.push(linesMat);

    // 4. Controlled subtle ambient particles (48 points max)
    const particleCount = 48;
    const particlePositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const theta = (i / particleCount) * Math.PI * 2;
      const radius = 2.0 + ((i * 37) % 100) / 85;
      const y = (((i * 53) % 100) / 100 - 0.5) * 2.8;
      particlePositions[i * 3] = Math.cos(theta) * radius;
      particlePositions[i * 3 + 1] = y;
      particlePositions[i * 3 + 2] = Math.sin(theta) * radius * 0.65;
    }
    const particlesGeo = new THREE.BufferGeometry();
    particlesGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    const particlesMat = new THREE.PointsMaterial({
      color: 0x7dd3fc,
      size: 0.032,
      transparent: true,
      opacity: 0.45,
    });
    const particles = new THREE.Points(particlesGeo, particlesMat);
    rootGroup.add(particles);
    geometries.push(particlesGeo);
    materials.push(particlesMat);

    // Interaction & lifecycle state
    let pointerX = 0;
    let pointerY = 0;
    let isInViewport = true;
    let isTabVisible = typeof document !== 'undefined' ? !document.hidden : true;
    let frameId = 0;
    let isDisposed = false;
    let elapsed = 0;
    let lastTime = performance.now();

    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      pointerX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      pointerY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };

    const handlePointerLeave = () => {
      pointerX = 0;
      pointerY = 0;
    };

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      cancelAnimationFrame(frameId);
      onFallback();
    };

    const handleVisibilityChange = () => {
      isTabVisible = !document.hidden;
      if (isTabVisible && isInViewport && !isDisposed) {
        lastTime = performance.now();
        scheduleFrame();
      }
    };

    container.addEventListener('pointermove', handlePointerMove, { passive: true });
    container.addEventListener('pointerleave', handlePointerLeave, { passive: true });
    canvas.addEventListener('webglcontextlost', handleContextLost, false);
    document.addEventListener('visibilitychange', handleVisibilityChange);

    let intersectionObserver: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== 'undefined') {
      intersectionObserver = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          isInViewport = Boolean(entry?.isIntersecting);
          if (isInViewport && isTabVisible && !isDisposed) {
            lastTime = performance.now();
            scheduleFrame();
          }
        },
        { threshold: 0.05 }
      );
      intersectionObserver.observe(container);
    }

    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver((entries) => {
        if (!renderer || isDisposed) return;
        const entry = entries[0];
        if (!entry) return;
        const nextW = Math.max(Math.floor(entry.contentRect.width), 280);
        const nextH = Math.max(Math.floor(entry.contentRect.height), 210);
        camera.aspect = nextW / nextH;
        camera.updateProjectionMatrix();
        renderer.setSize(nextW, nextH, false);
        renderer.render(scene, camera);
      });
      resizeObserver.observe(container);
    }

    const renderFrame = (now: number) => {
      if (isDisposed || !renderer) return;
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      // Smooth entrance scale to 1.0
      if (rootGroup.scale.x < 0.999) {
        const nextScale = rootGroup.scale.x + (1 - rootGroup.scale.x) * Math.min(dt * 4.5, 1);
        rootGroup.scale.setScalar(nextScale);
      }

      if (!isPausedRef.current) {
        elapsed += dt;
        coreMesh.rotation.y += dt * 0.24;
        coreMesh.rotation.x += dt * 0.1;
        wireMesh.rotation.y -= dt * 0.16;
        innerCrystal.rotation.y += dt * 0.45;
        ring1.rotation.z += dt * 0.14;
        ring2.rotation.z -= dt * 0.1;
        particles.rotation.y += dt * 0.04;
      }

      // Gentle pointer-responsive orientation
      const targetRotY = pointerX * 0.22;
      const targetRotX = pointerY * 0.16;
      rootGroup.rotation.y += (targetRotY - rootGroup.rotation.y) * Math.min(dt * 4.5, 1);
      rootGroup.rotation.x += (targetRotX - rootGroup.rotation.x) * Math.min(dt * 4.5, 1);

      // Highlight selected system node
      const activeId = selectedNodeRef.current;
      nodeMeshes.forEach(({ id, mesh, halo }) => {
        const isSelected = id === activeId;
        const targetScale = isSelected ? 1.48 : 1.0;
        const nextS = mesh.scale.x + (targetScale - mesh.scale.x) * Math.min(dt * 8, 1);
        mesh.scale.setScalar(nextS);

        const haloScale = isSelected ? 1.55 + Math.sin(elapsed * 3.2) * 0.12 : 1.0;
        halo.scale.setScalar(haloScale);
        halo.lookAt(camera.position);

        const mat = halo.material as THREE.MeshBasicMaterial;
        mat.opacity = isSelected ? 0.68 : 0.18;
      });

      renderer.render(scene, camera);

      if (isInViewport && isTabVisible && !isDisposed) {
        frameId = requestAnimationFrame(renderFrame);
      } else {
        frameId = 0;
      }
    };

    const scheduleFrame = () => {
      if (!frameId && !isDisposed) {
        frameId = requestAnimationFrame(renderFrame);
      }
    };

    scheduleFrame();

    return () => {
      isDisposed = true;
      if (frameId) cancelAnimationFrame(frameId);
      container.removeEventListener('pointermove', handlePointerMove);
      container.removeEventListener('pointerleave', handlePointerLeave);
      canvas.removeEventListener('webglcontextlost', handleContextLost);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      if (intersectionObserver) intersectionObserver.disconnect();
      if (resizeObserver) resizeObserver.disconnect();

      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      if (renderer) {
        renderer.dispose();
      }
      if (canvas.parentNode === container) {
        container.removeChild(canvas);
      }
    };
  }, [dpr, onFallback]);

  const activeNode = ARCHITECTURE_NODES.find((n) => n.id === selectedNodeId) || ARCHITECTURE_NODES[0];

  return (
    <div className="hero-3d-wrap">
      <div
        ref={containerRef}
        className="hero-3d-canvas-host"
        style={{
          position: 'relative',
          width: '100%',
          height: '238px',
          borderRadius: '14px',
          background: 'radial-gradient(circle at 50% 48%, rgba(23, 105, 224, 0.22) 0%, rgba(7, 26, 58, 0.05) 70%)',
          border: '1px solid rgba(255, 255, 255, 0.08)',
          overflow: 'hidden',
        }}
      >
        {/* Subtle Interactive Node Info Pill */}
        <div
          style={{
            position: 'absolute',
            top: '0.65rem',
            left: '0.75rem',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.45rem',
            padding: '0.28rem 0.65rem',
            borderRadius: '999px',
            background: 'rgba(7, 19, 38, 0.82)',
            border: '1px solid rgba(56, 189, 248, 0.32)',
            fontSize: '0.7rem',
            color: '#E2E8F0',
            pointerEvents: 'none',
          }}
        >
          <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#00D2FF' }} />
          <strong>{activeNode.label}:</strong>
          <span style={{ color: '#93C5FD', fontFamily: 'var(--font-mono)' }}>{activeNode.tech}</span>
        </div>

        {/* Accessible Pause / Resume Motion Control */}
        <button
          type="button"
          onClick={() => setIsPaused((prev) => !prev)}
          aria-label={isPaused ? 'Resume 3D architecture animation' : 'Pause 3D architecture animation'}
          aria-pressed={isPaused}
          style={{
            position: 'absolute',
            top: '0.6rem',
            right: '0.65rem',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.3rem',
            padding: '0.28rem 0.58rem',
            borderRadius: '999px',
            background: 'rgba(7, 19, 38, 0.82)',
            border: '1px solid rgba(255, 255, 255, 0.16)',
            color: '#CBD5E1',
            fontSize: '0.68rem',
            fontWeight: 600,
            cursor: 'pointer',
          }}
        >
          {isPaused ? <Play size={11} /> : <Pause size={11} />}
          {isPaused ? 'Resume' : 'Pause'}
        </button>
      </div>

      {/* Accessible Interactive Node Selector */}
      <div
        role="group"
        aria-label="Inspect architecture nodes in 3D scene"
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '0.38rem',
          marginTop: '0.65rem',
        }}
      >
        {ARCHITECTURE_NODES.map((node) => {
          const isSelected = node.id === selectedNodeId;
          return (
            <button
              key={node.id}
              type="button"
              onClick={() => setSelectedNodeId(node.id)}
              aria-pressed={isSelected}
              style={{
                padding: '0.28rem 0.62rem',
                borderRadius: '999px',
                border: `1px solid ${isSelected ? '#00D2FF' : 'rgba(255, 255, 255, 0.12)'}`,
                background: isSelected ? 'rgba(0, 210, 255, 0.16)' : 'rgba(255, 255, 255, 0.04)',
                color: isSelected ? '#FFFFFF' : '#94A3B8',
                fontSize: '0.7rem',
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'border-color 180ms ease, background-color 180ms ease, color 180ms ease',
              }}
            >
              {node.label}
            </button>
          );
        })}
      </div>
    </div>
  );
};
