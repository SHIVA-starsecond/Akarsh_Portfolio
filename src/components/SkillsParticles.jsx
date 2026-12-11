import React, { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Text, Float, OrbitControls } from '@react-three/drei';

// 1. Matrix Particle Cloud Component
function ParticleCloud({ count = 2000 }) {
  const mesh = useRef();

  const particles = useMemo(() => {
    const temp = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      temp[i * 3] = (Math.random() - 0.5) * 25;
      temp[i * 3 + 1] = (Math.random() - 0.5) * 25;
      temp[i * 3 + 2] = (Math.random() - 0.5) * 25;
    }
    return temp;
  }, [count]);

  useFrame((state, delta) => {
    if (mesh.current) {
      mesh.current.rotation.y += delta * 0.05;
      mesh.current.rotation.x += delta * 0.02;
    }
  });

  return (
    <points ref={mesh}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={particles.length / 3}
          array={particles}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.15}
        color="#00ff41"
        sizeAttenuation={true}
        transparent
        opacity={0.75}
      />
    </points>
  );
}

// 2. Individual Floating Skill Text
function SkillText({ label, position, color }) {
  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
      <Text
        position={position}
        fontSize={0.8}
        color={color}
        anchorX="center"
        anchorY="middle"
        fontWeight="bold"
        outlineWidth={0.04}
        outlineColor="#020604"
      >
        {label}
      </Text>
    </Float>
  );
}

export default function SkillsParticles() {
  const skills = [
    { name: 'React', color: '#22d3ee', pos: [-4, 2, 0] },
    { name: 'Express', color: '#d1fae5', pos: [4, -2, 2] },
    { name: 'Node.js', color: '#00ff41', pos: [0, 4, -3] },
    { name: 'WebRTC', color: '#38bdf8', pos: [-5, -3, 1] },
    { name: 'JS', color: '#a3e635', pos: [5, 3, -2] },
    { name: 'MySQL', color: '#06b6d4', pos: [0, -5, 0] },
    { name: 'C++', color: '#34d399', pos: [-6, 0, 4] },
    { name: 'SQL', color: '#67e8f9', pos: [6, 0, -4] },
    { name: 'MongoDB', color: '#4ade80', pos: [2, 6, 2] },
    { name: 'Tailwind', color: '#22d3ee', pos: [-2, -6, -2] },
    { name: 'Docker', color: '#38bdf8', pos: [3, -3, 5] },
    { name: 'AWS', color: '#84cc16', pos: [-3, 3, -5] },
  ];

  return (
    <div className="h-[500px] w-full cursor-move">
      <Canvas camera={{ position: [0, 0, 18], fov: 60 }}>
        <fog attach="fog" args={['#020604', 10, 40]} />
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} color="#00ff41" />

        <ParticleCloud />

        <group>
          {skills.map((skill, i) => (
            <SkillText
              key={i}
              label={skill.name}
              color={skill.color}
              position={skill.pos}
            />
          ))}
        </group>

        <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.5} />
      </Canvas>
    </div>
  );
}
