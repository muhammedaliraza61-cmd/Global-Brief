import React, { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { RotateCcw, Play, Pause, GitBranch, Plus, Minus, Compass } from 'lucide-react';
import { DIPLOMATIC_ARCS } from '../data/geopoliticsData';

export interface GlobeMarker {
  id: string;
  label: string;
  region: string;
  category: string;
  lat: number;
  lng: number;
  tone?: 'emerald' | 'gold';
}

interface Globe3DProps {
  markers: GlobeMarker[];
  selectedMarkerId?: string | null;
  onSelectMarker?: (marker: GlobeMarker) => void;
  heightClass?: string;
  showArcsDefault?: boolean;
  caption?: string;
}

function latLngToVector3(lat: number, lng: number, radius: number): THREE.Vector3 {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lng + 180) * (Math.PI / 180);
  const x = -radius * Math.sin(phi) * Math.cos(theta);
  const z = radius * Math.sin(phi) * Math.sin(theta);
  const y = radius * Math.cos(phi);
  return new THREE.Vector3(x, y, z);
}

// Simplified equirectangular continent polygons (lat, lng pairs) for clean procedural cartography
const CONTINENT_POLYGONS: [number, number][][] = [
  // North America
  [[70,-165],[71,-130],[68,-95],[62,-75],[52,-56],[44,-66],[38,-75],[25,-80],[21,-87],[15,-84],[9,-78],[14,-92],[20,-105],[32,-117],[48,-125],[59,-138],[61,-155],[66,-168]],
  // Greenland
  [[82,-30],[77,-18],[68,-26],[60,-44],[68,-53],[77,-68],[82,-45]],
  // South America
  [[11,-74],[10,-62],[4,-51],[-5,-35],[-15,-39],[-24,-42],[-38,-57],[-54,-68],[-50,-75],[-38,-73],[-18,-71],[-5,-81],[5,-77]],
  // Europe
  [[36,-9],[43,-9],[48,-4],[51,2],[55,8],[60,5],[70,20],[70,40],[62,55],[52,48],[46,38],[42,29],[38,24],[40,16],[44,9],[42,3],[37,-2]],
  // Africa
  [[35,-6],[37,10],[32,15],[31,32],[22,37],[12,44],[11,51],[2,45],[-10,40],[-25,33],[-34,25],[-34,18],[-22,14],[-6,12],[4,9],[5,-8],[14,-17],[23,-16]],
  // Madagascar
  [[-12,49],[-18,50],[-25,47],[-24,44],[-15,46]],
  // Asia + Middle East + South Asia + East Asia
  [[41,28],[42,41],[47,48],[55,58],[68,68],[73,105],[70,145],[65,175],[58,162],[52,141],[42,132],[38,128],[31,122],[22,114],[16,108],[8,105],[2,103],[8,98],[16,96],[22,91],[16,81],[8,77],[20,73],[25,66],[26,56],[24,51],[13,44],[20,39],[31,34],[36,36]],
  // Japan
  [[45,142],[41,141],[35,140],[33,131],[36,136],[40,140]],
  // UK & Ireland
  [[58,-5],[55,-1],[50,-5],[52,-5]],
  // Indonesia / Maritime SE Asia islands
  [[5,96],[-5,105],[-8,114],[-6,107]],
  [[1,109],[2,118],[-3,116],[-3,110]],
  [[-1,132],[-5,140],[-9,140],[-4,132]],
  // Australia
  [[-12,130],[-12,136],[-15,141],[-11,142],[-20,149],[-28,153],[-38,148],[-38,140],[-32,132],[-35,118],[-22,114],[-15,125]],
  // New Zealand
  [[-35,174],[-41,175],[-46,168],[-42,171]],
];

function createGlobeTexture(maxAnisotropy: number, darkMode: boolean): THREE.CanvasTexture {
  const width = 2048;
  const height = 1024;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d')!;

  // Deep ocean gradient
  const oceanGrad = ctx.createLinearGradient(0, 0, 0, height);
  if (darkMode) {
    oceanGrad.addColorStop(0, '#0C1B17');
    oceanGrad.addColorStop(0.5, '#102620');
    oceanGrad.addColorStop(1, '#0A1613');
  } else {
    oceanGrad.addColorStop(0, '#102E25');
    oceanGrad.addColorStop(0.5, '#163D31');
    oceanGrad.addColorStop(1, '#0F2B22');
  }
  ctx.fillStyle = oceanGrad;
  ctx.fillRect(0, 0, width, height);

  // Subtle graticule lines every 15 deg
  ctx.strokeStyle = 'rgba(167, 189, 170, 0.14)';
  ctx.lineWidth = 1;
  for (let lng = -165; lng <= 180; lng += 15) {
    const x = ((lng + 180) / 360) * width;
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, height);
    ctx.stroke();
  }
  for (let lat = -75; lat <= 75; lat += 15) {
    const y = ((90 - lat) / 180) * height;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(width, y);
    ctx.stroke();
  }

  // Equator subtle gold meridian highlight
  ctx.strokeStyle = 'rgba(197, 166, 106, 0.25)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(0, height / 2);
  ctx.lineTo(width, height / 2);
  ctx.stroke();

  // Continents in warm ivory / parchment sage
  ctx.fillStyle = darkMode ? '#C7C1B0' : '#E7E3D5';
  ctx.strokeStyle = darkMode ? '#859E8A' : '#A7BDAA';
  ctx.lineWidth = 2;

  for (const poly of CONTINENT_POLYGONS) {
    ctx.beginPath();
    poly.forEach(([lat, lng], idx) => {
      const x = ((lng + 180) / 360) * width;
      const y = ((90 - lat) / 180) * height;
      if (idx === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = Math.min(8, maxAnisotropy || 4);
  tex.needsUpdate = true;
  return tex;
}

export const Globe3D: React.FC<Globe3DProps> = ({
  markers,
  selectedMarkerId,
  onSelectMarker,
  heightClass = 'h-[420px] sm:h-[480px]',
  showArcsDefault = true,
  caption = 'Interactive 3D Geopolitical & Strategic Corridor Globe',
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [webglFailed, setWebglFailed] = useState(false);
  const [autoRotate, setAutoRotate] = useState(true);
  const [showArcs, setShowArcs] = useState(showArcsDefault);
  const [hoveredMarker, setHoveredMarker] = useState<{ marker: GlobeMarker; x: number; y: number } | null>(null);

  const autoRotateRef = useRef(autoRotate);
  autoRotateRef.current = autoRotate;
  const showArcsRef = useRef(showArcs);
  showArcsRef.current = showArcs;

  const controlsRef = useRef<OrbitControls | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const arcsGroupRef = useRef<THREE.Group | null>(null);
  const markerMeshesRef = useRef<{ mesh: THREE.Mesh; ring: THREE.Mesh; marker: GlobeMarker }[]>([]);
  const targetCameraPosRef = useRef<THREE.Vector3 | null>(null);
  const onSelectRef = useRef(onSelectMarker);
  onSelectRef.current = onSelectMarker;

  // Toggle arc visibility immediately
  useEffect(() => {
    if (arcsGroupRef.current) {
      arcsGroupRef.current.visible = showArcs;
    }
  }, [showArcs]);

  // Smoothly pan camera when selectedMarkerId changes
  useEffect(() => {
    const match = markers.find((m) => m.id === selectedMarkerId);
    if (match && cameraRef.current) {
      const dist = cameraRef.current.position.length() || 3.15;
      targetCameraPosRef.current = latLngToVector3(match.lat, match.lng, dist);
    }
    markerMeshesRef.current.forEach(({ mesh, ring, marker }) => {
      const isSelected = marker.id === selectedMarkerId;
      mesh.scale.setScalar(isSelected ? 1.55 : 1.0);
      ring.scale.setScalar(isSelected ? 1.85 : 1.0);
    });
  }, [selectedMarkerId, markers]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 640;
    const height = container.clientHeight || 440;

    // Detect software WebGL cleanly without changing scene structure
    let isSoftwareGL = false;
    try {
      const probeCanvas = document.createElement('canvas');
      const gl = probeCanvas.getContext('webgl2') || probeCanvas.getContext('webgl');
      if (!gl) {
        setWebglFailed(true);
        return;
      }
      const dbg = gl.getExtension('WEBGL_debug_renderer_info');
      const rendererName = dbg ? String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL)) : '';
      isSoftwareGL = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(rendererName);
    } catch {
      setWebglFailed(true);
      return;
    }

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGL,
        powerPreference: isSoftwareGL ? 'low-power' : 'high-performance',
        alpha: true,
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isSoftwareGL ? 1 : 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTex = pmrem.fromScene(roomEnv).texture;
    scene.environment = envTex;

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.copy(latLngToVector3(26, 48, 3.15));
    cameraRef.current = camera;

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = !isSoftwareGL;
    controls.dampingFactor = 0.06;
    controls.enablePan = false;
    controls.minDistance = 1.85;
    controls.maxDistance = 5.0;
    controls.rotateSpeed = 0.65;
    controls.autoRotate = autoRotateRef.current;
    controls.autoRotateSpeed = 0.45;
    controlsRef.current = controls;

    // Lighting
    const hemi = new THREE.HemisphereLight('#F7F6F0', '#174C3C', 1.1);
    scene.add(hemi);
    const keyLight = new THREE.DirectionalLight('#FFF6E3', 1.9);
    keyLight.position.set(4, 3, 5);
    scene.add(keyLight);
    const rimLight = new THREE.DirectionalLight('#A7BDAA', 0.85);
    rimLight.position.set(-4, -2, -4);
    scene.add(rimLight);

    // Globe sphere
    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    const globeTex = createGlobeTexture(maxAniso, document.documentElement.classList.contains('dark'));
    const globeGeo = new THREE.SphereGeometry(1, isSoftwareGL ? 40 : 64, isSoftwareGL ? 32 : 48);
    const globeMat = new THREE.MeshStandardMaterial({
      map: globeTex,
      roughness: 0.72,
      metalness: 0.08,
    });
    const globeMesh = new THREE.Mesh(globeGeo, globeMat);
    scene.add(globeMesh);

    // Subtle brass equatorial ring
    const ringGeo = new THREE.TorusGeometry(1.035, 0.0035, 12, 96);
    const ringMat = new THREE.MeshStandardMaterial({
      color: '#C5A66A',
      roughness: 0.35,
      metalness: 0.85,
      transparent: true,
      opacity: 0.48,
    });
    const eqRing = new THREE.Mesh(ringGeo, ringMat);
    eqRing.rotation.x = Math.PI / 2;
    scene.add(eqRing);

    // Atmospheric rim sphere
    const atmosGeo = new THREE.SphereGeometry(1.06, 36, 28);
    const atmosMat = new THREE.MeshBasicMaterial({
      color: '#A7BDAA',
      transparent: true,
      opacity: 0.08,
      side: THREE.BackSide,
    });
    scene.add(new THREE.Mesh(atmosGeo, atmosMat));

    // Diplomatic arcs
    const arcsGroup = new THREE.Group();
    arcsGroup.visible = showArcsRef.current;
    const arcGeos: THREE.BufferGeometry[] = [];
    const arcMats: THREE.Material[] = [];

    DIPLOMATIC_ARCS.forEach((arc) => {
      const start = latLngToVector3(arc.fromLat, arc.fromLng, 1.008);
      const end = latLngToVector3(arc.toLat, arc.toLng, 1.008);
      const mid = start.clone().add(end).multiplyScalar(0.5);
      const dist = start.distanceTo(end);
      mid.normalize().multiplyScalar(1.08 + dist * 0.24);
      const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
      const points = curve.getPoints(44);
      const geo = new THREE.BufferGeometry().setFromPoints(points);
      const mat = new THREE.LineBasicMaterial({
        color: arc.tone === 'gold' ? '#C5A66A' : '#52B788',
        transparent: true,
        opacity: 0.75,
      });
      arcGeos.push(geo);
      arcMats.push(mat);
      arcsGroup.add(new THREE.Line(geo, mat));
    });
    arcsGroupRef.current = arcsGroup;
    scene.add(arcsGroup);

    // Interactive hotspot markers
    const markerGeo = new THREE.SphereGeometry(0.023, 16, 16);
    const haloGeo = new THREE.RingGeometry(0.03, 0.044, 24);
    const createdMats: THREE.Material[] = [];
    const markerList: { mesh: THREE.Mesh; ring: THREE.Mesh; marker: GlobeMarker }[] = [];

    markers.forEach((m) => {
      const pos = latLngToVector3(m.lat, m.lng, 1.015);
      const color = m.tone === 'emerald' ? '#174C3C' : '#C5A66A';
      const mat = new THREE.MeshStandardMaterial({
        color,
        emissive: color,
        emissiveIntensity: 0.35,
        roughness: 0.25,
        metalness: 0.45,
      });
      const ringM = new THREE.MeshBasicMaterial({
        color: '#C5A66A',
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.85,
      });
      createdMats.push(mat, ringM);

      const pin = new THREE.Mesh(markerGeo, mat);
      pin.position.copy(pos);
      pin.userData = { marker: m };

      const halo = new THREE.Mesh(haloGeo, ringM);
      halo.position.copy(latLngToVector3(m.lat, m.lng, 1.012));
      halo.lookAt(pos.clone().multiplyScalar(2));

      scene.add(pin);
      scene.add(halo);
      markerList.push({ mesh: pin, ring: halo, marker: m });
    });
    markerMeshesRef.current = markerList;

    // Raycaster interaction
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let downX = 0;
    let downY = 0;

    const getHitMarker = (clientX: number, clientY: number) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(
        markerList.map((entry) => entry.mesh),
        false
      );
      if (hits.length > 0) {
        const hitMarker = hits[0].object.userData?.marker as GlobeMarker | undefined;
        return hitMarker ? { marker: hitMarker, x: clientX - rect.left, y: clientY - rect.top } : null;
      }
      return null;
    };

    const onPointerDown = (e: PointerEvent) => {
      downX = e.clientX;
      downY = e.clientY;
      targetCameraPosRef.current = null;
    };

    const onPointerMove = (e: PointerEvent) => {
      const hit = getHitMarker(e.clientX, e.clientY);
      setHoveredMarker(hit);
      renderer.domElement.style.cursor = hit ? 'pointer' : 'grab';
    };

    const onPointerUp = (e: PointerEvent) => {
      const moved = Math.hypot(e.clientX - downX, e.clientY - downY);
      if (moved < 6) {
        const hit = getHitMarker(e.clientX, e.clientY);
        if (hit && onSelectRef.current) {
          onSelectRef.current(hit.marker);
        }
      }
    };

    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointermove', onPointerMove);
    renderer.domElement.addEventListener('pointerup', onPointerUp);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setWebglFailed(true);
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);

    const resizeObserver = new ResizeObserver(() => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (w > 0 && h > 0) {
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      }
    });
    resizeObserver.observe(container);

    let rafId = 0;
    let timeoutId = 0;
    let disposed = false;

    const animate = () => {
      if (disposed) return;
      controls.autoRotate = autoRotateRef.current && !targetCameraPosRef.current;

      if (targetCameraPosRef.current) {
        camera.position.lerp(targetCameraPosRef.current, 0.08);
        camera.position.normalize().multiplyScalar(targetCameraPosRef.current.length());
        if (camera.position.distanceTo(targetCameraPosRef.current) < 0.04) {
          targetCameraPosRef.current = null;
        }
      }

      controls.update();
      renderer.render(scene, camera);

      if (isSoftwareGL) {
        timeoutId = window.setTimeout(() => {
          rafId = requestAnimationFrame(animate);
        }, 55);
      } else {
        rafId = requestAnimationFrame(animate);
      }
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      clearTimeout(timeoutId);
      resizeObserver.disconnect();
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      controls.dispose();
      globeGeo.dispose();
      globeMat.dispose();
      globeTex.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      atmosGeo.dispose();
      atmosMat.dispose();
      markerGeo.dispose();
      haloGeo.dispose();
      arcGeos.forEach((g) => g.dispose());
      arcMats.forEach((m) => m.dispose());
      createdMats.forEach((m) => m.dispose());
      envTex.dispose();
      roomEnv.dispose();
      pmrem.dispose();
      renderer.dispose();
    };
  }, [markers]);

  const handleReset = () => {
    if (cameraRef.current) {
      targetCameraPosRef.current = latLngToVector3(26, 48, 3.15);
    }
  };

  const handleZoom = (delta: number) => {
    if (!cameraRef.current) return;
    const len = cameraRef.current.position.length();
    const next = Math.max(1.85, Math.min(4.8, len + delta));
    cameraRef.current.position.normalize().multiplyScalar(next);
  };

  const fallbackList = useMemo(() => markers.slice(0, 8), [markers]);

  if (webglFailed) {
    return (
      <div className="rounded-xl border border-[#E2DFD5] dark:border-[#22342D] bg-[#102B22] p-6 text-[#F7F6F0]">
        <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#C5A66A] mb-3">
          <Compass className="h-4 w-4" /> Interactive Geographic Directory (2D Fallback)
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
          {fallbackList.map((m) => (
            <button
              key={m.id}
              onClick={() => onSelectMarker?.(m)}
              className="text-left rounded-lg border border-white/15 bg-white/5 px-3 py-2.5 hover:bg-white/10 transition-colors"
            >
              <div className="text-xs text-[#C5A66A]">{m.region}</div>
              <div className="text-sm font-medium mt-0.5">{m.label}</div>
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="relative overflow-hidden rounded-xl border border-[#E2DFD5] dark:border-[#22342D] bg-[#0B1C17]">
      <div ref={containerRef} className={`w-full ${heightClass} touch-none`} />

      {hoveredMarker && (
        <div
          className="pointer-events-none absolute z-20 rounded-md border border-[#C5A66A]/60 bg-[#0D1613]/95 px-2.5 py-1.5 text-xs text-[#F7F6F0] shadow-md"
          style={{
            left: Math.min(hoveredMarker.x + 12, 260),
            top: Math.max(hoveredMarker.y - 38, 12),
          }}
        >
          <div className="font-semibold text-[#C5A66A]">{hoveredMarker.marker.label}</div>
          <div className="text-[11px] text-[#A7BDAA]">{hoveredMarker.marker.region} • Click to inspect</div>
        </div>
      )}

      {/* Consolidated bottom control bar (solid dark surface, no backdrop-filter over WebGL) */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-[#0D1915] px-4 py-2.5 text-xs text-[#E7E3D5]">
        <span className="text-[#A7BDAA]">{caption}</span>
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setAutoRotate((v) => !v)}
            className="inline-flex items-center gap-1 rounded-md border border-white/15 px-2.5 py-1 hover:bg-white/10 transition-colors"
          >
            {autoRotate ? <Pause className="h-3.5 w-3.5 text-[#C5A66A]" /> : <Play className="h-3.5 w-3.5 text-[#C5A66A]" />}
            <span>{autoRotate ? 'Pause Spin' : 'Rotate'}</span>
          </button>
          <button
            type="button"
            onClick={() => setShowArcs((v) => !v)}
            className={`inline-flex items-center gap-1 rounded-md border px-2.5 py-1 transition-colors ${
              showArcs ? 'border-[#C5A66A] text-[#C5A66A]' : 'border-white/15 text-[#E7E3D5]'
            }`}
          >
            <GitBranch className="h-3.5 w-3.5" />
            <span>Corridors</span>
          </button>
          <button
            type="button"
            onClick={() => handleZoom(-0.4)}
            aria-label="Zoom in"
            className="rounded-md border border-white/15 p-1 hover:bg-white/10 transition-colors"
          >
            <Plus className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => handleZoom(0.4)}
            aria-label="Zoom out"
            className="rounded-md border border-white/15 p-1 hover:bg-white/10 transition-colors"
          >
            <Minus className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1 rounded-md border border-white/15 px-2.5 py-1 hover:bg-white/10 transition-colors"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset</span>
          </button>
        </div>
      </div>
    </div>
  );
};
