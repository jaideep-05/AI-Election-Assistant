import { useEffect, useRef } from "react";
import * as THREE from "three";

export function AIAvatar({ state = "idle" }) {
  const mountRef = useRef(null);
  const stateRef = useRef(state);

  // Keep state updated in ref for use inside requestAnimationFrame loop
  useEffect(() => {
    stateRef.current = state;
  }, [state]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth;
    const height = container.clientHeight;

    // 1. Scene, Camera, Renderer
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.z = 8;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // 2. Create Particle Texture (Hologram circle glow)
    const createParticleTexture = () => {
      const canvas = document.createElement("canvas");
      canvas.width = 16;
      canvas.height = 16;
      const ctx = canvas.getContext("2d");
      const grad = ctx.createRadialGradient(8, 8, 0, 8, 8, 8);
      grad.addColorStop(0, "rgba(255, 255, 255, 1)");
      grad.addColorStop(0.3, "rgba(255, 255, 255, 0.8)");
      grad.addColorStop(1, "rgba(255, 255, 255, 0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 16, 16);
      return new THREE.CanvasTexture(canvas);
    };

    // 3. Create Sphere Geometry
    const particleCount = 600;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const initialPositions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    const radius = 2.0;

    for (let i = 0; i < particleCount; i++) {
      // Golden spiral distribution on sphere
      const phi = Math.acos(-1 + (2 * i) / particleCount);
      const theta = Math.sqrt(particleCount * Math.PI) * phi;

      const x = radius * Math.sin(phi) * Math.cos(theta);
      const y = radius * Math.sin(phi) * Math.sin(theta);
      const z = radius * Math.cos(phi);

      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;

      initialPositions[i * 3] = x;
      initialPositions[i * 3 + 1] = y;
      initialPositions[i * 3 + 2] = z;
    }

    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    // 4. Material
    const material = new THREE.PointsMaterial({
      size: 0.15,
      map: createParticleTexture(),
      vertexColors: true,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    // 5. Create Points Mesh
    const particleSystem = new THREE.Points(geometry, material);
    scene.add(particleSystem);

    // Color definitions
    const colorIdle = new THREE.Color("#6366f1"); // Indigo
    const colorList = new THREE.Color("#a855f7"); // Purple/Violet
    const colorThink = new THREE.Color("#f59e0b"); // Gold
    const colorSpeak = new THREE.Color("#06b6d4"); // Cyan
    const currentColor = new THREE.Color().copy(colorIdle);

    // 6. Animation variables
    let clock = new THREE.Clock();
    let animId;

    const animate = () => {
      const elapsedTime = clock.getElapsedTime();
      const currentState = stateRef.current;

      const posAttr = geometry.attributes.position;
      const colorAttr = geometry.attributes.color;

      // Select target color and morphing factors based on state
      let targetColor = colorIdle;
      let rotSpeed = 0.15;
      let sizeFactor = 0.14;

      if (currentState === "listening") {
        targetColor = colorList;
        rotSpeed = 0.25;
        sizeFactor = 0.18;
      } else if (currentState === "thinking") {
        targetColor = colorThink;
        rotSpeed = 0.8; // Spin faster
        sizeFactor = 0.12;
      } else if (currentState === "speaking") {
        targetColor = colorSpeak;
        rotSpeed = 0.3;
        sizeFactor = 0.16;
      }

      // Smoothly morph color
      currentColor.lerp(targetColor, 0.08);
      material.size = sizeFactor + Math.sin(elapsedTime * 5) * 0.02;

      // Update particle positions and colors
      for (let i = 0; i < particleCount; i++) {
        const ix = i * 3;
        const iy = i * 3 + 1;
        const iz = i * 3 + 2;

        const x0 = initialPositions[ix];
        const y0 = initialPositions[iy];
        const z0 = initialPositions[iz];

        let x = x0;
        let y = y0;
        let z = z0;

        if (currentState === "idle") {
          // Slow breathing scale
          const scale = 1.0 + Math.sin(elapsedTime * 1.5 + x0) * 0.06;
          x *= scale;
          y *= scale;
          z *= scale;
        } else if (currentState === "listening") {
          // Micro-pulses along the height axis
          const wave = Math.sin(elapsedTime * 6 + y0 * 2) * 0.12;
          x += x0 * wave;
          y += y0 * wave;
          z += z0 * wave;
        } else if (currentState === "thinking") {
          // Swirling vortex: pull particles closer to center axis (y-axis)
          const angle = elapsedTime * 4 + z0;
          const pull = 0.6 + Math.sin(elapsedTime * 3) * 0.1;
          x = (x0 * Math.cos(angle) - z0 * Math.sin(angle)) * pull;
          z = (x0 * Math.sin(angle) + z0 * Math.cos(angle)) * pull;
          y = y0 * (1.2 - pull * 0.2);
        } else if (currentState === "speaking") {
          // Wave displacement radiating from top to bottom
          const wave = Math.sin(elapsedTime * 10 - y0 * 4) * 0.2;
          x += (x0 / radius) * wave;
          y += (y0 / radius) * wave;
          z += (z0 / radius) * wave;
        }

        posAttr.setXYZ(i, x, y, z);

        // Apply dynamic color gradient + state color base
        const gradColor = currentColor.clone();
        if (currentState === "speaking") {
          // Alternate with white flashes
          if (Math.sin(elapsedTime * 15 + i) > 0.8) {
            gradColor.setRGB(1.0, 1.0, 1.0);
          }
        }
        colorAttr.setXYZ(i, gradColor.r, gradColor.g, gradColor.b);
      }

      posAttr.needsUpdate = true;
      colorAttr.needsUpdate = true;

      // Rotate the entire particle system
      particleSystem.rotation.y = elapsedTime * rotSpeed;
      particleSystem.rotation.x = elapsedTime * (rotSpeed * 0.3);

      renderer.render(scene, camera);
      animId = requestAnimationFrame(animate);
    };

    animate();

    // 7. Handle Resize inside container
    const resizeObserver = new ResizeObserver((entries) => {
      for (let entry of entries) {
        const { width: w, height: h } = entry.contentRect;
        renderer.setSize(w, h);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      }
    });
    resizeObserver.observe(container);

    // Clean up
    return () => {
      cancelAnimationFrame(animId);
      resizeObserver.disconnect();
      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      geometry.dispose();
      material.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center">
      {/* ThreeJS Container */}
      <div ref={mountRef} className="w-full h-4/5" />
      
      {/* State Badge */}
      <div className="absolute bottom-2 flex flex-col items-center">
        <span className="text-xs font-semibold text-slate-300 uppercase tracking-widest bg-slate-900/60 px-3 py-1 rounded-full border border-slate-700/40 backdrop-blur-sm">
          Election AI
        </span>
        <div className="flex items-center gap-1.5 mt-1">
          <span className={`w-2 h-2 rounded-full ${
            state === "listening" ? "bg-election-secondary animate-ping" :
            state === "thinking" ? "bg-election-gold animate-pulse" :
            state === "speaking" ? "bg-election-accent animate-ping" :
            "bg-election-primary"
          }`} />
          <span className="text-[10px] text-slate-400 capitalize font-medium tracking-wide">
            {state}
          </span>
        </div>
      </div>
    </div>
  );
}
