import React, { useEffect, useRef, useState, useCallback } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { Product, ProductFinish } from '../types';
import { createFurnitureModel, ModelBuildResult } from './furnitureModels';
import {
  RotateCcw,
  Sun,
  Ruler,
  Layers,
  Camera,
  Maximize2,
  ChevronDown,
  ChevronUp,
  Eye,
  Smartphone,
  Share2,
  Download,
  Sparkles,
  Check
} from 'lucide-react';

interface ThreeViewerProps {
  product: Product;
  selectedFinish: ProductFinish;
  onFinishChange?: (finish: ProductFinish) => void;
  onAddToCart?: () => void;
  className?: string;
  initialMode?: '3d' | 'ar';
}

export const ThreeViewer: React.FC<ThreeViewerProps> = ({
  product,
  selectedFinish,
  onFinishChange,
  onAddToCart,
  className = '',
  initialMode = '3d'
}) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const modelControlRef = useRef<ModelBuildResult | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);

  // UI state
  const [isDockCollapsed, setIsDockCollapsed] = useState(false);
  const [activeTab, setActiveTab] = useState<'acabados' | 'despiece' | 'iluminacion' | 'dimensiones'>('acabados');
  const [explodeFactor, setExplodeFactor] = useState(0);
  const [ledColor, setLedColor] = useState<'4000k' | '3000k' | '6000k' | 'off'>('4000k');
  const [showDimensions, setShowDimensions] = useState(false);
  const [isAutoRotate, setIsAutoRotate] = useState(true);
  
  // AR state
  const [mode, setMode] = useState<'3d' | 'ar'>(initialMode);
  const [cameraActive, setCameraActive] = useState(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [arScale, setArScale] = useState(1);
  const [snapshotTaken, setSnapshotTaken] = useState(false);
  const [showQrModal, setShowQrModal] = useState(false);

  // Safe WebGL check
  const isSoftwareGl = useRef<boolean>(false);

  // Initialize Three.js scene
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Detect software gl
    try {
      const gl = document.createElement('canvas').getContext('webgl2');
      if (gl) {
        const ext = gl.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
        const gpu = String(gl.getParameter(param));
        isSoftwareGl.current = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
        gl.getExtension('WEBGL_lose_context')?.loseContext();
      }
    } catch {
      isSoftwareGl.current = true;
    }

    const width = container.clientWidth || 800;
    const height = container.clientHeight || 600;

    // Scene
    const scene = new THREE.Scene();
    sceneRef.current = scene;
    scene.background = null; // transparent so AR video can be under

    // Camera
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(2.8, 2.2, 3.4);
    cameraRef.current = camera;

    // Renderer
    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl.current,
      alpha: true,
      powerPreference: 'high-performance',
      preserveDrawingBuffer: true,
    });
    rendererRef.current = renderer;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setSize(width, height);
    renderer.setPixelRatio(isSoftwareGl.current ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = !isSoftwareGl.current;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    container.appendChild(renderer.domElement);

    // Orbit Controls
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = !isSoftwareGl.current;
    controls.dampingFactor = 0.05;
    controls.maxPolarAngle = Math.PI / 2 + 0.05; // do not go under floor
    controls.minDistance = 1.2;
    controls.maxDistance = 8.0;
    controls.target.set(0, 0.85, 0);
    controls.autoRotate = isAutoRotate;
    controls.autoRotateSpeed = 1.2;
    controlsRef.current = controls;

    // Environment map reflection (RoomEnvironment)
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    scene.environment = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    pmremGenerator.dispose();

    // Studio Lighting Rig
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xfff5ea, 1.8);
    keyLight.position.set(3, 4.5, 2.5);
    keyLight.castShadow = !isSoftwareGl.current;
    if (keyLight.shadow) {
      keyLight.shadow.mapSize.width = 1024;
      keyLight.shadow.mapSize.height = 1024;
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.02;
    }
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xecf8ff, 1.0);
    fillLight.position.set(-3, 3, -2);
    scene.add(fillLight);

    const hemiLight = new THREE.HemisphereLight(0xffffff, 0x334155, 0.5);
    scene.add(hemiLight);

    // Build the 3D model
    const builtModel = createFurnitureModel(product.modelType, selectedFinish, isSoftwareGl.current);
    modelControlRef.current = builtModel;
    scene.add(builtModel.group);

    // Animation frame loop
    let frameId = 0;
    const tick = () => {
      controls.update();
      renderer.render(scene, camera);
      frameId = requestAnimationFrame(tick);
    };
    frameId = requestAnimationFrame(tick);

    // Resize observer
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('resize', handleResize);
      controls.dispose();
      renderer.dispose();
      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [product.modelType]);

  // Update finish when prop changes
  useEffect(() => {
    if (modelControlRef.current) {
      modelControlRef.current.updateFinish(selectedFinish);
    }
  }, [selectedFinish]);

  // Update exploded factor
  useEffect(() => {
    if (modelControlRef.current) {
      modelControlRef.current.updateExplode(explodeFactor);
    }
  }, [explodeFactor]);

  // Update auto-rotate
  useEffect(() => {
    if (controlsRef.current) {
      controlsRef.current.autoRotate = isAutoRotate;
    }
  }, [isAutoRotate]);

  // Update LED color/intensity
  useEffect(() => {
    if (!modelControlRef.current) return;
    if (ledColor === 'off') {
      modelControlRef.current.updateLedIntensity(0, '#000000');
    } else if (ledColor === '3000k') {
      modelControlRef.current.updateLedIntensity(1.5, '#ffd180');
    } else if (ledColor === '4000k') {
      modelControlRef.current.updateLedIntensity(1.5, '#ffffff');
    } else if (ledColor === '6000k') {
      modelControlRef.current.updateLedIntensity(1.5, '#b9e5ff');
    }
  }, [ledColor]);

  // Toggle dimensions
  useEffect(() => {
    if (!sceneRef.current) return;
    const dimGroup = sceneRef.current.getObjectByName('dimGroup');
    if (dimGroup) {
      dimGroup.visible = showDimensions;
    }
  }, [showDimensions]);

  // Handle AR Camera mode start/stop
  const startCamera = async () => {
    setCameraError(null);
    try {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        throw new Error('Navegador no soporta acceso directo a cámara');
      }
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: { ideal: 'environment' } },
        audio: false,
      });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
        setCameraActive(true);
        setIsAutoRotate(false);
      }
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'No se pudo acceder a la cámara';
      setCameraError(message + '. Usa la visualización 3D interactiva o escanea el QR en tu móvil.');
    }
  };

  const stopCamera = useCallback(() => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach((track) => track.stop());
      videoRef.current.srcObject = null;
    }
    setCameraActive(false);
  }, []);

  const toggleMode = (targetMode: '3d' | 'ar') => {
    setMode(targetMode);
    if (targetMode === 'ar') {
      startCamera();
    } else {
      stopCamera();
      setIsAutoRotate(true);
    }
  };

  useEffect(() => {
    return () => {
      stopCamera();
    };
  }, [stopCamera]);

  // Reset Camera View Angle
  const resetCameraView = (view: 'isometric' | 'front' | 'side' | 'top') => {
    if (!cameraRef.current || !controlsRef.current) return;
    setIsAutoRotate(false);
    const camera = cameraRef.current;
    const controls = controlsRef.current;
    
    if (view === 'isometric') {
      camera.position.set(2.8, 2.2, 3.4);
      controls.target.set(0, 0.85, 0);
    } else if (view === 'front') {
      camera.position.set(0, 1.0, 3.6);
      controls.target.set(0, 1.0, 0);
    } else if (view === 'side') {
      camera.position.set(3.6, 1.0, 0);
      controls.target.set(0, 1.0, 0);
    } else if (view === 'top') {
      camera.position.set(0, 4.0, 0.1);
      controls.target.set(0, 0, 0);
    }
    controls.update();
  };

  // Capture snapshot of the 3D / AR view
  const takeSnapshot = () => {
    if (!rendererRef.current) return;
    try {
      const dataUrl = rendererRef.current.domElement.toDataURL('image/png');
      const a = document.createElement('a');
      a.href = dataUrl;
      a.download = `IDL-Mobiliario-${product.sku}-3D-AR.png`;
      a.click();
      setSnapshotTaken(true);
      setTimeout(() => setSnapshotTaken(false), 2500);
    } catch {
      // ignore
    }
  };

  // Adjust scale in AR mode
  const handleScaleChange = (val: number) => {
    setArScale(val);
    if (modelControlRef.current) {
      modelControlRef.current.group.scale.set(val, val, val);
    }
  };

  return (
    <div className={`relative w-full h-full overflow-hidden bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 select-none ${className}`}>
      {/* Background Video for AR Camera Passthrough */}
      <video
        ref={videoRef}
        playsInline
        muted
        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 pointer-events-none ${
          mode === 'ar' && cameraActive ? 'opacity-100 z-0' : 'opacity-0 -z-10'
        }`}
      />

      {/* Holographic floor grid guide for AR or 3D */}
      <div
        className={`absolute inset-0 pointer-events-none transition-opacity duration-500 ${
          mode === 'ar' && cameraActive ? 'opacity-25' : 'opacity-10'
        }`}
        style={{
          backgroundImage:
            'radial-gradient(circle at center, rgba(14, 165, 233, 0.25) 0%, transparent 70%), linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)',
          backgroundSize: '100% 100%, 40px 40px, 40px 40px',
          backgroundPosition: 'center, center, center',
        }}
      />

      {/* Primary WebGL Mount Container */}
      <div ref={mountRef} className="relative z-10 w-full h-full cursor-grab active:cursor-grabbing" />

      {/* Top Header / Mode Switcher & Spec Badge */}
      <div className="absolute top-4 left-4 right-4 z-20 flex flex-wrap items-center justify-between gap-3 pointer-events-none">
        {/* Left: Product & AR Badge */}
        <div className="pointer-events-auto bg-slate-900/85 border border-slate-700/80 rounded-xl px-3.5 py-2 backdrop-blur-md shadow-xl max-w-sm">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-cyan-400"></span>
            <span className="text-xs font-mono tracking-wider uppercase text-cyan-300 font-semibold">
              IDL 3D STUDIO &bull; {product.sku}
            </span>
          </div>
          <h2 className="text-sm font-bold text-white mt-0.5 truncate">{product.name}</h2>
          <div className="flex items-center gap-2 mt-1 text-[11px] text-slate-300 font-mono">
            <span>{product.dimensions.widthMm} x {product.dimensions.heightMm} x {product.dimensions.depthMm} mm</span>
            <span>&bull;</span>
            <span className="text-emerald-400 font-bold">${product.priceCop.toLocaleString('es-CO')} COP</span>
          </div>
        </div>

        {/* Center / Right: Mode Switcher (3D Studio vs Realidad Aumentada) */}
        <div className="pointer-events-auto flex items-center gap-2 bg-slate-900/90 border border-slate-700/80 rounded-xl p-1 backdrop-blur-md shadow-xl">
          <button
            onClick={() => toggleMode('3d')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              mode === '3d'
                ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Estudio 3D</span>
          </button>

          <button
            onClick={() => toggleMode('ar')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              mode === 'ar'
                ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Camera className="w-3.5 h-3.5" />
            <span>Realidad Aumentada (AR)</span>
          </button>

          <button
            onClick={() => setShowQrModal(true)}
            title="Ver en tu celular vía QR"
            className="p-1.5 rounded-lg text-slate-400 hover:text-cyan-300 hover:bg-slate-800 transition"
          >
            <Smartphone className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Floating Action Tools (Quick Views & Snapshot on Right Side) */}
      <div className="absolute top-24 right-4 z-20 flex flex-col gap-2 pointer-events-auto">
        <button
          onClick={() => setIsAutoRotate(!isAutoRotate)}
          title={isAutoRotate ? 'Pausar rotación automática' : 'Iniciar rotación'}
          className={`p-2.5 rounded-xl border backdrop-blur-md transition shadow-lg ${
            isAutoRotate
              ? 'bg-cyan-500/20 border-cyan-500/50 text-cyan-300'
              : 'bg-slate-900/80 border-slate-700 text-slate-300 hover:text-white'
          }`}
        >
          <RotateCcw className="w-4 h-4" />
        </button>

        <button
          onClick={() => setShowDimensions(!showDimensions)}
          title="Ver cotas y dimensiones 3D"
          className={`p-2.5 rounded-xl border backdrop-blur-md transition shadow-lg ${
            showDimensions
              ? 'bg-cyan-500/20 border-cyan-500/50 text-cyan-300'
              : 'bg-slate-900/80 border-slate-700 text-slate-300 hover:text-white'
          }`}
        >
          <Ruler className="w-4 h-4" />
        </button>

        <button
          onClick={takeSnapshot}
          title="Capturar foto en alta resolución"
          className="p-2.5 rounded-xl bg-slate-900/80 border border-slate-700 text-slate-300 hover:text-cyan-300 backdrop-blur-md transition shadow-lg"
        >
          {snapshotTaken ? <Check className="w-4 h-4 text-emerald-400" /> : <Download className="w-4 h-4" />}
        </button>

        {/* Camera Views Menu */}
        <div className="relative group">
          <button
            title="Ángulos de cámara predeterminados"
            className="p-2.5 rounded-xl bg-slate-900/80 border border-slate-700 text-slate-300 hover:text-white backdrop-blur-md transition shadow-lg"
          >
            <Maximize2 className="w-4 h-4" />
          </button>
          <div className="hidden group-hover:flex flex-col gap-1 absolute right-full mr-2 top-0 bg-slate-900/95 border border-slate-700 p-1.5 rounded-xl shadow-2xl backdrop-blur-md min-w-[110px]">
            <button
              onClick={() => resetCameraView('isometric')}
              className="text-left text-xs px-2 py-1 rounded text-slate-300 hover:bg-slate-800 hover:text-cyan-300"
            >
              Isométrico
            </button>
            <button
              onClick={() => resetCameraView('front')}
              className="text-left text-xs px-2 py-1 rounded text-slate-300 hover:bg-slate-800 hover:text-cyan-300"
            >
              Frente
            </button>
            <button
              onClick={() => resetCameraView('side')}
              className="text-left text-xs px-2 py-1 rounded text-slate-300 hover:bg-slate-800 hover:text-cyan-300"
            >
              Lateral
            </button>
            <button
              onClick={() => resetCameraView('top')}
              className="text-left text-xs px-2 py-1 rounded text-slate-300 hover:bg-slate-800 hover:text-cyan-300"
            >
              Planta / Arriba
            </button>
          </div>
        </div>
      </div>

      {/* AR Mode Active Banner & Error Notices */}
      {mode === 'ar' && (
        <div className="absolute top-20 left-4 z-20 max-w-sm pointer-events-auto">
          {cameraActive ? (
            <div className="bg-emerald-950/85 border border-emerald-500/50 rounded-xl p-3 backdrop-blur-md text-emerald-200 text-xs shadow-xl flex items-start gap-2.5">
              <Camera className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
              <div>
                <p className="font-semibold text-white">Cámara AR Activa</p>
                <p className="text-emerald-300/80 mt-0.5">
                  Apunta hacia el piso o pared de tu local. Arrastra para girar o ajusta la escala abajo.
                </p>
              </div>
            </div>
          ) : cameraError ? (
            <div className="bg-amber-950/85 border border-amber-500/50 rounded-xl p-3 backdrop-blur-md text-amber-200 text-xs shadow-xl">
              <p className="font-bold text-white">Aviso de Cámara</p>
              <p className="mt-1">{cameraError}</p>
              <div className="mt-2 flex gap-2">
                <button
                  onClick={startCamera}
                  className="px-2.5 py-1 bg-amber-600 hover:bg-amber-500 text-white rounded text-xs font-semibold"
                >
                  Reintentar Cámara
                </button>
                <button
                  onClick={() => setShowQrModal(true)}
                  className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-cyan-300 rounded text-xs"
                >
                  Abrir en Celular
                </button>
              </div>
            </div>
          ) : null}
        </div>
      )}

      {/* Ergonomic Collapsible Bottom Control Dock (skill directive: bottom 20px, left 50%, no mid-screen side cards) */}
      <div
        className={`absolute bottom-3 left-1/2 -translate-x-1/2 z-30 w-full max-w-3xl px-4 transition-all duration-300 pointer-events-auto ${
          isDockCollapsed ? 'translate-y-[calc(100%-36px)]' : 'translate-y-0'
        }`}
      >
        {/* Dock Collapse Toggle Button */}
        <div className="flex justify-center -mb-2 relative z-10">
          <button
            onClick={() => setIsDockCollapsed(!isDockCollapsed)}
            className="flex items-center gap-1.5 px-3 py-1 bg-slate-900 border border-slate-700 text-slate-300 hover:text-white rounded-t-lg text-xs font-medium backdrop-blur-md shadow-lg"
          >
            {isDockCollapsed ? (
              <>
                <ChevronUp className="w-3.5 h-3.5 text-cyan-400" />
                <span>Mostrar Controles</span>
              </>
            ) : (
              <>
                <ChevronDown className="w-3.5 h-3.5 text-cyan-400" />
                <span>Ocultar Barra</span>
              </>
            )}
          </button>
        </div>

        {/* Main Dock Container */}
        <div className="bg-slate-900/95 border border-slate-700/80 rounded-2xl p-3.5 backdrop-blur-xl shadow-2xl">
          {/* AR Mode Specific Controls */}
          {mode === 'ar' && (
            <div className="mb-3 pb-3 border-b border-slate-800 flex items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <span className="text-xs text-slate-300 font-medium">Escala en espacio:</span>
                <span className="text-xs font-mono text-cyan-400 font-bold">{Math.round(arScale * 100)}%</span>
              </div>
              <input
                type="range"
                min="0.4"
                max="1.6"
                step="0.05"
                value={arScale}
                onChange={(e) => handleScaleChange(parseFloat(e.target.value))}
                className="w-48 accent-cyan-400 cursor-pointer"
              />
              <button
                onClick={() => handleScaleChange(1.0)}
                className="px-2 py-0.5 text-[11px] bg-slate-800 text-slate-300 hover:text-white rounded border border-slate-700"
              >
                1:1 Real
              </button>
            </div>
          )}

          {/* Navigation Tabs */}
          <div className="flex items-center justify-between border-b border-slate-800 pb-2.5 mb-3 gap-2 overflow-x-auto">
            <div className="flex items-center gap-1.5">
              <button
                onClick={() => setActiveTab('acabados')}
                className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold transition ${
                  activeTab === 'acabados'
                    ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Material & Acabado</span>
              </button>

              <button
                onClick={() => setActiveTab('despiece')}
                className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold transition ${
                  activeTab === 'despiece'
                    ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Layers className="w-3.5 h-3.5" />
                <span>Despiece 3D</span>
              </button>

              <button
                onClick={() => setActiveTab('iluminacion')}
                className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold transition ${
                  activeTab === 'iluminacion'
                    ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Sun className="w-3.5 h-3.5" />
                <span>Luz LED</span>
              </button>
            </div>

            {/* Quick Add To Cart Button in Dock */}
            {onAddToCart && (
              <button
                onClick={onAddToCart}
                className="shrink-0 flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white text-xs font-bold shadow-lg transition"
              >
                <span>Comprar</span>
                <span className="font-mono font-normal">(${product.priceCop.toLocaleString('es-CO')})</span>
              </button>
            )}
          </div>

          {/* Tab Content Panels */}
          <div>
            {/* Tab: Acabados */}
            {activeTab === 'acabados' && (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {product.finishes.map((f) => {
                  const isSelected = selectedFinish.id === f.id;
                  return (
                    <button
                      key={f.id}
                      onClick={() => onFinishChange && onFinishChange(f)}
                      className={`text-left p-2 rounded-xl border transition-all ${
                        isSelected
                          ? 'border-cyan-400 bg-cyan-950/40 shadow-md ring-1 ring-cyan-400/50'
                          : 'border-slate-800 bg-slate-800/40 hover:border-slate-700'
                      }`}
                    >
                      <div className="flex items-center gap-2 mb-1">
                        <span
                          className="w-4 h-4 rounded-full border border-slate-600 shrink-0"
                          style={{ backgroundColor: f.colorHex }}
                        />
                        <span className="text-xs font-bold text-white truncate">{f.name}</span>
                      </div>
                      <p className="text-[10px] text-slate-400 line-clamp-1">{f.materialLabel}</p>
                    </button>
                  );
                })}
              </div>
            )}

            {/* Tab: Despiece / Exploded View */}
            {activeTab === 'despiece' && (
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-300 font-medium">Apertura de Despiece Arquitectónico:</span>
                  <span className="text-cyan-400 font-mono font-bold">{Math.round(explodeFactor * 100)}%</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-[11px] text-slate-500">Ensamblado</span>
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.02"
                    value={explodeFactor}
                    onChange={(e) => setExplodeFactor(parseFloat(e.target.value))}
                    className="flex-1 accent-cyan-400 cursor-pointer"
                  />
                  <span className="text-[11px] text-slate-500">Despiece Total</span>
                </div>
                <p className="text-[11px] text-slate-400 text-center">
                  Visualiza las bandejas graduables, cremalleras internas de acero y sistemas de cajonería modular.
                </p>
              </div>
            )}

            {/* Tab: Iluminacion */}
            {activeTab === 'iluminacion' && (
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs text-slate-300">Temperatura de Color LED Comercial:</span>
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => setLedColor('4000k')}
                    className={`px-2.5 py-1 rounded-lg text-xs font-medium transition ${
                      ledColor === '4000k'
                        ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-400'
                        : 'bg-slate-800 text-slate-400 hover:text-white'
                    }`}
                  >
                    Neutro 4000K (Estándar Farmacia)
                  </button>
                  <button
                    onClick={() => setLedColor('3000k')}
                    className={`px-2.5 py-1 rounded-lg text-xs font-medium transition ${
                      ledColor === '3000k'
                        ? 'bg-amber-500/20 text-amber-300 border border-amber-400'
                        : 'bg-slate-800 text-slate-400 hover:text-white'
                    }`}
                  >
                    Cálido 3000K (Ópticas & Madera)
                  </button>
                  <button
                    onClick={() => setLedColor('6000k')}
                    className={`px-2.5 py-1 rounded-lg text-xs font-medium transition ${
                      ledColor === '6000k'
                        ? 'bg-blue-500/20 text-blue-300 border border-blue-400'
                        : 'bg-slate-800 text-slate-400 hover:text-white'
                    }`}
                  >
                    Frío 6000K (Clínico Aséptico)
                  </button>
                  <button
                    onClick={() => setLedColor('off')}
                    className={`px-2.5 py-1 rounded-lg text-xs font-medium transition ${
                      ledColor === 'off'
                        ? 'bg-red-500/20 text-red-300 border border-red-400'
                        : 'bg-slate-800 text-slate-400 hover:text-white'
                    }`}
                  >
                    Apagado
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* QR Modal for Mobile AR QuickLook */}
      {showQrModal && (
        <div className="absolute inset-0 z-50 bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-sm w-full p-6 text-center shadow-2xl relative">
            <h3 className="text-lg font-bold text-white">Visualiza en tu Teléfono Móvil</h3>
            <p className="text-xs text-slate-400 mt-1">
              Escanea con la cámara de tu celular para abrir este mueble directamente en tu espacio comercial.
            </p>
            
            {/* Procedural QR Code Canvas */}
            <div className="my-5 flex justify-center">
              <div className="p-3 bg-white rounded-xl shadow-lg inline-block">
                <svg viewBox="0 0 100 100" className="w-40 h-40">
                  <path
                    d="M10,10 h30 v30 h-30 z M60,10 h30 v30 h-30 z M10,60 h30 v30 h-30 z M18,18 h14 v14 h-14 z M68,18 h14 v14 h-14 z M18,68 h14 v14 h-14 z M45,10 h10 v20 h-10 z M10,45 h20 v10 h-20 z M50,50 h15 v15 h-15 z M75,50 h15 v10 h-15 z M50,75 h25 v15 h-25 z M85,70 h10 v20 h-10 z"
                    fill="#0f172a"
                  />
                </svg>
              </div>
            </div>

            <p className="text-[11px] text-cyan-400 font-mono">
              Soporta iOS QuickLook (Safari) y Android SceneViewer (Chrome)
            </p>

            <button
              onClick={() => setShowQrModal(false)}
              className="mt-5 w-full py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-xl text-xs font-semibold transition"
            >
              Cerrar
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
