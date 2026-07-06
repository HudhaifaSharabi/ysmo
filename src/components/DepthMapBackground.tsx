"use client";
import { useRef, useMemo, useEffect, Suspense } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import * as THREE from "three";
import Image from "next/image";

const vertexShader = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const fragmentShader = `
  uniform sampler2D uImage;
  uniform sampler2D uDepthMap;
  uniform vec2 uMouse;
  varying vec2 vUv;

  void main() {
    // Zoom in UV slightly to provide a 5% margin to hide edge bleeding during parallax
    vec2 zoomedUv = (vUv - 0.5) * 0.9 + 0.5;
    
    vec4 depth = texture2D(uDepthMap, zoomedUv);
    
    // Average RGB for intensity in case it's not a perfect grayscale map
    float intensity = (depth.r + depth.g + depth.b) / 3.0;
    
    // Shift based on mouse position and depth intensity
    vec2 shift = uMouse * intensity * 0.04; 
    
    vec4 color = texture2D(uImage, zoomedUv - shift);
    gl_FragColor = color;
  }
`;

function Scene({ image, depthMap }: { image: string, depthMap: string }) {
  const [imgTex, depthTex] = useTexture([image, depthMap]);
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  
  const targetMouse = useRef({ x: 0, y: 0 });
  const currentMouse = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Normalize mouse to -1 to 1
      targetMouse.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      targetMouse.current.y = -(e.clientY / window.innerHeight - 0.5) * 2; // WebGL Y is up
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  useFrame(() => {
    if (materialRef.current) {
      // Smooth interpolation for silky parallax
      currentMouse.current.x += (targetMouse.current.x - currentMouse.current.x) * 0.08;
      currentMouse.current.y += (targetMouse.current.y - currentMouse.current.y) * 0.08;
      
      materialRef.current.uniforms.uMouse.value.set(currentMouse.current.x, currentMouse.current.y);
    }
  });

  // Calculate the aspect ratio of the image vs screen to make it cover the screen like object-cover
  const { viewport } = useThree();
  const imgAspect = (imgTex.image as HTMLImageElement).width / (imgTex.image as HTMLImageElement).height;
  const viewportAspect = viewport.width / viewport.height;
  
  let scaleX = viewport.width;
  let scaleY = viewport.height;
  
  if (viewportAspect > imgAspect) {
    scaleY = viewport.width / imgAspect;
  } else {
    scaleX = viewport.height * imgAspect;
  }

  const uniforms = useMemo(
    () => ({
      uImage: { value: imgTex },
      uDepthMap: { value: depthTex },
      uMouse: { value: new THREE.Vector2(0, 0) },
    }),
    [imgTex, depthTex]
  );

  return (
    <mesh scale={[scaleX, scaleY, 1]}>
      <planeGeometry args={[1, 1]} />
      <shaderMaterial
        ref={materialRef}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
      />
    </mesh>
  );
}

export default function DepthMapBackground({ image, depthMap }: { image: string, depthMap: string }) {
  return (
    <div className="absolute inset-0 w-full h-full z-0 pointer-events-none">
      {/* Fallback image while Canvas loads */}
      <div className="absolute inset-0 z-[-1]">
        <Image
          src={image}
          alt="Background Fallback"
          fill
          className="object-cover object-center"
          priority
        />
      </div>
      <Canvas orthographic camera={{ position: [0, 0, 1], zoom: 1 }} gl={{ antialias: false, alpha: true }}>
        <Suspense fallback={null}>
          <Scene image={image} depthMap={depthMap} />
        </Suspense>
      </Canvas>
    </div>
  );
}
