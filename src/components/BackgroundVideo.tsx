import React, { useEffect, useRef, useState } from 'react';
import { Sliders, Sparkles, Upload, Smartphone, Video } from 'lucide-react';
import * as THREE from 'three';
import { useLanguage } from '../context/LanguageContext';

interface BackgroundVideoProps {
  opacity?: number;
}

export const BackgroundVideo: React.FC<BackgroundVideoProps> = ({
  opacity = 0.8,
}) => {
  const { t } = useLanguage();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [renderEngine, setRenderEngine] = useState<'3d-phone' | 'video-stream'>('3d-phone');
  const [videoOpacity, setVideoOpacity] = useState(opacity);
  const [showControls, setShowControls] = useState(false);
  const [videoSrc, setVideoSrc] = useState<string | null>(
    'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4'
  );
  const [isPlaying, setIsPlaying] = useState(true);

  // Physics and scroll tracking
  const targetScrollProgress = useRef(0);
  const currentScrollProgress = useRef(0);
  const lastScrollY = useRef(0);
  const lastTime = useRef(Date.now());
  const scrollVelocity = useRef(0);

  // Video presets
  const presets = [
    { name: 'Flame Red', url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4' },
    { name: 'Ocean Waves', url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4' },
    { name: 'Red Abstract', url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4' }
  ];

  // Scroll listener for calculating page scroll progress & velocity
  useEffect(() => {
    let animId: number;

    const handleScroll = () => {
      const now = Date.now();
      const currentY = window.scrollY;
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const progress = Math.min(1, Math.max(0, currentY / maxScroll));

      targetScrollProgress.current = progress;

      const deltaY = Math.abs(currentY - lastScrollY.current);
      const deltaTime = Math.max(1, now - lastTime.current);
      scrollVelocity.current = Math.min(15, (deltaY / deltaTime) * 10);

      lastScrollY.current = currentY;
      lastTime.current = now;
    };

    const physicsLoop = () => {
      // Lerp scroll position for smooth 60fps liquid physics
      currentScrollProgress.current +=
        (targetScrollProgress.current - currentScrollProgress.current) * 0.08;

      // Decay velocity
      scrollVelocity.current *= 0.92;

      // Sync HTML5 video scrubbing if in video-stream mode
      if (videoRef.current && videoRef.current.duration) {
        const targetTime = currentScrollProgress.current * videoRef.current.duration;
        if (!isNaN(targetTime) && isFinite(targetTime)) {
          const diff = Math.abs(videoRef.current.currentTime - targetTime);
          if (diff > 0.04) {
            videoRef.current.currentTime = targetTime;
          }
        }
      }

      animId = requestAnimationFrame(physicsLoop);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    animId = requestAnimationFrame(physicsLoop);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      cancelAnimationFrame(animId);
    };
  }, []);

  // Three.js 3D Red iPhone Scene Setup
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || renderEngine !== '3d-phone') return;

    // 1. Scene & Camera setup
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x0A0404, 0.15);

    const camera = new THREE.PerspectiveCamera(
      45,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.set(0, 0, 7.5);

    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // 2. Lights
    const ambientLight = new THREE.AmbientLight(0x5A0A10, 2.5);
    scene.add(ambientLight);

    // Primary Crimson Key Light
    const keyLight = new THREE.DirectionalLight(0xE6192E, 4.0);
    keyLight.position.set(5, 5, 6);
    scene.add(keyLight);

    // Secondary Metallic Rim Light
    const rimLight = new THREE.DirectionalLight(0xFFFFFF, 2.5);
    rimLight.position.set(-5, -3, 4);
    scene.add(rimLight);

    // Bottom Ambient Red Studio Spot
    const spotLight = new THREE.SpotLight(0xE6192E, 6.0, 20, Math.PI / 4, 0.5);
    spotLight.position.set(0, -6, 3);
    scene.add(spotLight);

    // 3. Create 3D iPhone Smartphone Group
    const phoneGroup = new THREE.Group();

    // Smartphone dimensions (Pro Max proportions)
    const phoneWidth = 1.6;
    const phoneHeight = 3.2;
    const phoneDepth = 0.22;
    const cornerRadius = 0.28;

    // Outer Anodized Red Metallic Chassis
    const chassisMat = new THREE.MeshStandardMaterial({
      color: 0xC40C1D,
      metalness: 0.9,
      roughness: 0.18,
    });

    const bodyGeom = new THREE.BoxGeometry(phoneWidth, phoneHeight, phoneDepth);
    const bodyMesh = new THREE.Mesh(bodyGeom, chassisMat);
    phoneGroup.add(bodyMesh);

    // Deep Ruby Red Glass Back Panel
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0x8A0511,
      roughness: 0.08,
      metalness: 0.3,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
      reflectivity: 0.9,
    });
    const backGlassGeom = new THREE.BoxGeometry(phoneWidth * 0.97, phoneHeight * 0.97, 0.02);
    const backGlassMesh = new THREE.Mesh(backGlassGeom, glassMat);
    backGlassMesh.position.z = -phoneDepth / 2 - 0.005;
    phoneGroup.add(backGlassMesh);

    // Front Glass Screen with Dynamic Crimson Display Glow
    const screenMat = new THREE.MeshBasicMaterial({
      color: 0x0F0204,
    });
    const screenGeom = new THREE.PlaneGeometry(phoneWidth * 0.94, phoneHeight * 0.95);
    const screenMesh = new THREE.Mesh(screenGeom, screenMat);
    screenMesh.position.z = phoneDepth / 2 + 0.005;
    phoneGroup.add(screenMesh);

    // Display Wallpaper Glow Canvas Texture
    const displayCanvas = document.createElement('canvas');
    displayCanvas.width = 512;
    displayCanvas.height = 1024;
    const dCtx = displayCanvas.getContext('2d');
    if (dCtx) {
      const grad = dCtx.createRadialGradient(256, 400, 50, 256, 512, 600);
      grad.addColorStop(0, '#E6192E');
      grad.addColorStop(0.6, '#4A050B');
      grad.addColorStop(1, '#0A0404');
      dCtx.fillStyle = grad;
      dCtx.fillRect(0, 0, 512, 1024);

      // Dynamic Island / Notch
      dCtx.fillStyle = '#000000';
      dCtx.beginPath();
      dCtx.roundRect(196, 30, 120, 36, 18);
      dCtx.fill();

      // Stylish UI Lines
      dCtx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
      dCtx.lineWidth = 4;
      dCtx.strokeRect(40, 800, 432, 140);
    }
    const displayTex = new THREE.CanvasTexture(displayCanvas);
    const displayGlowMat = new THREE.MeshBasicMaterial({ map: displayTex });
    const displayGlowMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(phoneWidth * 0.90, phoneHeight * 0.92),
      displayGlowMat
    );
    displayGlowMesh.position.z = phoneDepth / 2 + 0.008;
    phoneGroup.add(displayGlowMesh);

    // Triple Camera Bump Island (Back)
    const cameraIslandGeom = new THREE.BoxGeometry(0.68, 0.68, 0.06);
    const cameraIslandMat = new THREE.MeshStandardMaterial({
      color: 0x6E020A,
      metalness: 0.85,
      roughness: 0.2,
    });
    const cameraIsland = new THREE.Mesh(cameraIslandGeom, cameraIslandMat);
    cameraIsland.position.set(-phoneWidth * 0.22, phoneHeight * 0.28, -phoneDepth / 2 - 0.035);
    phoneGroup.add(cameraIsland);

    // 3 Camera Lenses
    const lensGeom = new THREE.CylinderGeometry(0.12, 0.12, 0.04, 32);
    const lensRingMat = new THREE.MeshStandardMaterial({
      color: 0x1A1A1A,
      metalness: 0.95,
      roughness: 0.1,
    });
    const lensGlassMat = new THREE.MeshPhysicalMaterial({
      color: 0x051A2E,
      metalness: 0.8,
      roughness: 0.02,
      clearcoat: 1.0,
    });

    const lensPositions = [
      [-phoneWidth * 0.28, phoneHeight * 0.33, -phoneDepth / 2 - 0.06],
      [-phoneWidth * 0.28, phoneHeight * 0.23, -phoneDepth / 2 - 0.06],
      [-phoneWidth * 0.16, phoneHeight * 0.28, -phoneDepth / 2 - 0.06],
    ];

    lensPositions.forEach(([x, y, z]) => {
      const ring = new THREE.Mesh(lensGeom, lensRingMat);
      ring.rotation.x = Math.PI / 2;
      ring.position.set(x, y, z);
      phoneGroup.add(ring);

      const glass = new THREE.Mesh(
        new THREE.CylinderGeometry(0.09, 0.09, 0.042, 32),
        lensGlassMat
      );
      glass.rotation.x = Math.PI / 2;
      glass.position.set(x, y, z - 0.005);
      phoneGroup.add(glass);
    });

    // Mirror Apple Logo on Back
    const logoMat = new THREE.MeshStandardMaterial({
      color: 0xFFFFFF,
      metalness: 1.0,
      roughness: 0.05,
    });
    const logoGeom = new THREE.CircleGeometry(0.16, 32);
    const logoMesh = new THREE.Mesh(logoGeom, logoMat);
    logoMesh.position.set(0, -0.1, -phoneDepth / 2 - 0.016);
    logoMesh.rotation.y = Math.PI;
    phoneGroup.add(logoMesh);

    scene.add(phoneGroup);

    // 4. Floating Crimson Ambient Particle Stars
    const particleCount = 120;
    const particleGeom = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount * 3; i += 3) {
      particlePositions[i] = (Math.random() - 0.5) * 12;
      particlePositions[i + 1] = (Math.random() - 0.5) * 12;
      particlePositions[i + 2] = (Math.random() - 0.5) * 8;
    }
    particleGeom.setAttribute(
      'position',
      new THREE.BufferAttribute(particlePositions, 3)
    );

    const particleMat = new THREE.PointsMaterial({
      color: 0xE6192E,
      size: 0.08,
      transparent: true,
      opacity: 0.65,
      blending: THREE.AdditiveBlending,
    });
    const particleSystem = new THREE.Points(particleGeom, particleMat);
    scene.add(particleSystem);

    // 5. Animation Render Loop (Responsive to Scroll)
    let animationId: number;
    let clock = new THREE.Clock();

    const render3D = () => {
      const time = clock.getElapsedTime();
      const scrollP = currentScrollProgress.current;
      const scrollVel = scrollVelocity.current;

      // Smooth 3D Rotation as user scrolls down the page!
      // Full 720 deg rotation over total scroll length + floating breathing
      const targetRotY = scrollP * Math.PI * 3.5;
      const targetRotX = Math.sin(scrollP * Math.PI * 2) * 0.45;
      const targetRotZ = (scrollP - 0.5) * 0.3;

      phoneGroup.rotation.y = THREE.MathUtils.lerp(phoneGroup.rotation.y, targetRotY, 0.1);
      phoneGroup.rotation.x = THREE.MathUtils.lerp(
        phoneGroup.rotation.x,
        targetRotX + Math.sin(time * 1.5) * 0.08,
        0.1
      );
      phoneGroup.rotation.z = THREE.MathUtils.lerp(phoneGroup.rotation.z, targetRotZ, 0.1);

      // Subtle float up/down & scale bounce on scroll speed
      phoneGroup.position.y = Math.sin(time * 2) * 0.15;
      const pulseScale = 1 + scrollVel * 0.02;
      phoneGroup.scale.set(pulseScale, pulseScale, pulseScale);

      // Rotate floating ambient particles
      particleSystem.rotation.y = time * 0.05 + scrollP * 2;
      particleSystem.rotation.x = time * 0.02;

      // Animate Key Light position for dynamic specular shines
      keyLight.position.x = 5 + Math.sin(time * 1.2) * 2;
      keyLight.position.y = 5 + Math.cos(time * 1.5) * 2;

      renderer.render(scene, camera);
      animationId = requestAnimationFrame(render3D);
    };

    render3D();

    // Handle Window Resize
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationId);
      renderer.dispose();
      bodyGeom.dispose();
      chassisMat.dispose();
      glassMat.dispose();
    };
  }, [renderEngine]);

  // Upload custom local MP4 file
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setVideoSrc(url);
      setRenderEngine('video-stream');
      if (videoRef.current) {
        videoRef.current.src = url;
        videoRef.current.play().catch(() => {});
      }
    }
  };

  const togglePlayPause = () => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
    } else {
      videoRef.current.play().catch(() => {});
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <>
      {/* Fixed Background Canvas / Video Viewport */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden select-none bg-[#0A0404]">
        {/* Red Atmosphere Background Glow Spot */}
        <div className="absolute inset-0 bg-radial from-[#E6192E]/25 via-[#0A0404]/80 to-[#0A0404] pointer-events-none" />

        {/* 1. 3D WebGL Canvas Layer */}
        {renderEngine === '3d-phone' && (
          <canvas
            ref={canvasRef}
            className="w-full h-full object-cover transition-opacity duration-700"
            style={{ opacity: videoOpacity }}
          />
        )}

        {/* 2. HTML5 Video Layer */}
        {renderEngine === 'video-stream' && videoSrc && (
          <div
            className="w-full h-full flex items-center justify-center transition-opacity duration-700"
            style={{ opacity: videoOpacity }}
          >
            <video
              ref={videoRef}
              src={videoSrc}
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
              className="w-full h-full object-cover filter brightness-110 contrast-125 shadow-[0_0_80px_rgba(230,25,46,0.5)]"
            />
          </div>
        )}

        {/* Top/Bottom Gradient Vignette to guarantee high text contrast */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A0404]/70 via-transparent to-[#0A0404]/90 pointer-events-none" />
      </div>

      {/* Floating Control Panel Button & Drawer (Bottom Right) */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3">
        {showControls && (
          <div className="bg-[#1A1A1A]/95 border-2 border-[#E6192E] p-5 w-80 sm:w-88 text-white backdrop-blur-xl shadow-2xl space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-200">
            <div className="flex justify-between items-center border-b border-white/10 pb-2">
              <span className="font-display text-xl uppercase tracking-wider text-[#E6192E] flex items-center gap-2">
                <Sparkles size={18} /> Background 3D & Video FX
              </span>
              <button
                onClick={() => setShowControls(false)}
                className="text-white/60 hover:text-white font-bold text-sm cursor-pointer"
              >
                ✕
              </button>
            </div>

            {/* Engine Switcher */}
            <div className="space-y-1.5">
              <label className="text-xs font-['Outfit'] font-bold text-white/50 uppercase">
                {t.bgControls.modeLabel}
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => setRenderEngine('3d-phone')}
                  className={`py-2 px-3 text-xs font-['Outfit'] font-bold uppercase border transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                    renderEngine === '3d-phone'
                      ? 'bg-[#E6192E] text-white border-[#E6192E]'
                      : 'bg-[#0A0404] text-white/60 border-white/10 hover:text-white'
                  }`}
                >
                  <Smartphone size={14} /> {t.bgControls.mode3D}
                </button>
                <button
                  onClick={() => setRenderEngine('video-stream')}
                  className={`py-2 px-3 text-xs font-['Outfit'] font-bold uppercase border transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                    renderEngine === 'video-stream'
                      ? 'bg-[#E6192E] text-white border-[#E6192E]'
                      : 'bg-[#0A0404] text-white/60 border-white/10 hover:text-white'
                  }`}
                >
                  <Video size={14} /> {t.bgControls.modeVideo}
                </button>
              </div>
            </div>

            {/* MP4 File Upload */}
            <div className="space-y-1.5 pt-2 border-t border-white/10">
              <label className="text-xs font-['Outfit'] font-bold text-white/50 uppercase block">
                {t.bgControls.uploadLabel}
              </label>
              <input
                type="file"
                ref={fileInputRef}
                accept="video/mp4,video/webm,video/quicktime"
                onChange={handleFileUpload}
                className="hidden"
              />
              <button
                onClick={() => fileInputRef.current?.click()}
                className="w-full py-2 bg-[#0A0404] border border-[#E6192E] text-white font-['Outfit'] font-bold text-xs uppercase flex items-center justify-center gap-2 hover:bg-[#E6192E] transition-all cursor-pointer"
              >
                <Upload size={14} /> {t.bgControls.uploadButton}
              </button>
            </div>

            {/* Preset Video Selector */}
            {renderEngine === 'video-stream' && (
              <div className="space-y-1.5">
                <label className="text-xs font-['Outfit'] font-bold text-white/50 uppercase block">
                  {t.bgControls.presetsLabel}
                </label>
                <div className="grid grid-cols-3 gap-1.5">
                  {presets.map((preset) => (
                    <button
                      key={preset.name}
                      onClick={() => {
                        setVideoSrc(preset.url);
                        if (videoRef.current) {
                          videoRef.current.src = preset.url;
                          videoRef.current.play().catch(() => {});
                        }
                      }}
                      className="py-1.5 px-2 bg-[#0A0404] border border-white/10 text-[10px] font-['Outfit'] font-bold text-white/80 hover:border-[#E6192E] hover:text-white uppercase truncate cursor-pointer"
                    >
                      {preset.name}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Background Opacity Slider */}
            <div className="space-y-1 pt-2 border-t border-white/10">
              <div className="flex justify-between text-xs font-['Outfit'] font-bold">
                <span className="text-white/50 uppercase">{t.bgControls.brightnessLabel}</span>
                <span className="text-[#E6192E]">
                  {Math.round(videoOpacity * 100)}%
                </span>
              </div>
              <input
                type="range"
                min="0.2"
                max="1.0"
                step="0.05"
                value={videoOpacity}
                onChange={(e) => setVideoOpacity(parseFloat(e.target.value))}
                className="w-full accent-[#E6192E] bg-[#0A0404] cursor-pointer"
              />
            </div>

            <div className="text-[11px] font-['Outfit'] text-white/60 italic leading-snug">
              {t.bgControls.scrollHint}
            </div>
          </div>
        )}

        {/* Floating Toggle Pill Button */}
        <button
          onClick={() => setShowControls(!showControls)}
          className="px-4 py-3 bg-[#1A1A1A] border-2 border-[#E6192E] text-white font-['Outfit'] font-bold text-xs uppercase tracking-wider hover:bg-[#E6192E] transition-all shadow-2xl flex items-center gap-2 cursor-pointer"
        >
          <span className="w-2.5 h-2.5 rounded-full bg-[#E6192E] animate-ping" />
          <Sliders size={16} />
          <span>{t.bgControls.toggleButton}</span>
        </button>
      </div>
    </>
  );
};
