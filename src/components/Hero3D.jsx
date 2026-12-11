import React, { useState, useMemo } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Float } from '@react-three/drei';
import { useSpring, animated, config } from '@react-spring/three';

// Hacker / Cyber Matrix Cube Colors
const COLORS = {
  base: '#06281e',
  right: '#00ff41',  // Matrix Green
  left: '#06b6d4',   // Cyber Cyan
  top: '#4ade80',    // Neon Mint
  bottom: '#84cc16', // Lime Pulse
  front: '#10b981',  // Emerald Core
  back: '#22d3ee',   // Terminal Cyan
};

function Cubie({ position, hovered }) {
  const [x, y, z] = position;

  const materials = useMemo(() => {
    return [
      x === 1 ? COLORS.right : COLORS.base,
      x === -1 ? COLORS.left : COLORS.base,
      y === 1 ? COLORS.top : COLORS.base,
      y === -1 ? COLORS.bottom : COLORS.base,
      z === 1 ? COLORS.front : COLORS.base,
      z === -1 ? COLORS.back : COLORS.base,
    ];
  }, [x, y, z]);

  const { pos } = useSpring({
    pos: hovered ? [x * 1.6, y * 1.6, z * 1.6] : [x, y, z],
    config: config.wobbly,
  });

  return (
    <animated.mesh position={pos}>
      <boxGeometry args={[0.95, 0.95, 0.95]} />

      {materials.map((color, i) => (
        <meshPhysicalMaterial
          key={i}
          attach={`material-${i}`}
          color={color}
          transparent={true}
          opacity={0.5}
          transmission={0.55}
          roughness={0.12}
          metalness={0.2}
          reflectivity={0.85}
          thickness={1.5}
          ior={1.5}
          emissive={color === COLORS.base ? '#02150c' : color}
          emissiveIntensity={color === COLORS.base ? 0.25 : 1.3}
        />
      ))}
    </animated.mesh>
  );
}

function RubiksCube() {
  const [hovered, setHover] = useState(false);

  const cubies = useMemo(() => {
    const temp = [];
    for (let x = -1; x <= 1; x++) {
      for (let y = -1; y <= 1; y++) {
        for (let z = -1; z <= 1; z++) {
          temp.push([x, y, z]);
        }
      }
    }
    return temp;
  }, []);

  return (
    <group
      onPointerOver={() => setHover(true)}
      onPointerOut={() => setHover(false)}
      scale={0.8}
      rotation={[0.5, 0.5, 0]}
    >
      <Float speed={2} rotationIntensity={1} floatIntensity={1}>
        <group>
          {cubies.map((pos, i) => (
            <Cubie key={i} position={pos} hovered={hovered} />
          ))}
        </group>
      </Float>
    </group>
  );
}

export default function Hero3D() {
  return (
    <div className="h-[500px] w-full cursor-pointer">
      <Canvas camera={{ position: [0, 0, 8], fov: 45 }}>
        <ambientLight intensity={0.4} />
        <spotLight position={[0, 0, -10]} intensity={2} color="#00ff41" />
        <pointLight position={[10, 10, 10]} intensity={3} color="#00ff41" />
        <pointLight position={[-10, -10, 10]} intensity={3} color="#06b6d4" />
        <RubiksCube />
        <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={2} />
      </Canvas>
    </div>
  );
}
