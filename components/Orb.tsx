"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { PerspectiveCamera } from "@react-three/drei/core/PerspectiveCamera.js";
import { useMemo, useRef } from "react";
import { CatmullRomCurve3, Group, MathUtils, ShaderMaterial, Vector3 } from "three";

const particleVertex = `
  uniform float phase;
  varying float light;
  void main() {
    vec3 moved = position;
    moved.y += sin(phase + position.x * 5.0) * 0.11;
    light = 0.36 + 0.46 * pow(0.5 + 0.5 * sin(position.z * 6.0 + phase), 2.0);
    vec4 eye = modelViewMatrix * vec4(moved, 1.0);
    gl_PointSize = 16.0 / max(2.0, -eye.z);
    gl_Position = projectionMatrix * eye;
  }
`;
const particleFragment = `
  varying float light;
  void main() {
    float edge = 1.0 - smoothstep(0.18, 0.5, length(gl_PointCoord - vec2(0.5)));
    gl_FragColor = vec4(0.25, 0.47, 0.33, edge * light);
  }
`;

function Sculpture() {
  const assembly = useRef<Group>(null);
  const particles = useRef<ShaderMaterial>(null);
  const uniforms = useMemo(() => ({ phase: { value: 0 } }), []);
  const curves = useMemo(() => Array.from({ length: 3 }, (_, layer) => {
    const size = 1.27 - layer * .085;
    return new CatmullRomCurve3(Array.from({ length: 144 }, (_, index) => {
      const t = index / 144 * Math.PI * 2;
      const radius = size + .38 * Math.cos(3 * t);
      return new Vector3(radius * Math.cos(2 * t), radius * Math.sin(2 * t), .48 * Math.sin(3 * t) + (layer - 1) * .15);
    }), true);
  }), []);
  const points = useMemo(() => Float32Array.from({ length: 540 }, (_, i) => (Math.sin((i + 1) * 127.1) * 43758.5453 % 1) * 3.4), []);
  useFrame(({ pointer, clock }, dt) => {
    const group = assembly.current;
    if (!group) return;
    group.rotation.x = MathUtils.damp(group.rotation.x, .36 - pointer.y * .4, 3, dt);
    group.rotation.y = MathUtils.damp(group.rotation.y, -.38 + pointer.x * .45, 3, dt);
    if (particles.current) particles.current.uniforms.phase.value = clock.elapsedTime * .7;
    group.rotation.z = -.24 + Math.sin(clock.elapsedTime * .34) * .15;
  });
  return <group ref={assembly} rotation={[.36, -.38, -.24]}>
    {curves.map((curve, i) => <mesh key={i} castShadow receiveShadow>
      <tubeGeometry args={[curve, 240, i === 0 ? .115 : .043, 12, true]} />
      <meshPhysicalMaterial color={["#50836a", "#a1c0a0", "#244f41"][i]} metalness={.54} roughness={.27} clearcoat={.85} />
    </mesh>)}
    <mesh position={[.08, -.04, .12]} rotation={[.2, .35, .4]}><icosahedronGeometry args={[.42, 1]} /><meshPhysicalMaterial color="#d6ed72" metalness={.44} roughness={.23} flatShading /></mesh>
    <points>
      <bufferGeometry><bufferAttribute attach="attributes-position" args={[points, 3]} /></bufferGeometry>
      <shaderMaterial ref={particles} vertexShader={particleVertex} fragmentShader={particleFragment} uniforms={uniforms} transparent depthWrite={false} />
    </points>
  </group>;
}

export default function Orb({ running }: { running: boolean }) {
  return <Canvas dpr={[1, 1.5]} frameloop={running ? "always" : "never"} gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}>
    <PerspectiveCamera makeDefault position={[0, 0, 6.15]} fov={44} />
    <ambientLight intensity={1.48} />
    <directionalLight position={[-3, 5, 4]} color="#f8ffe7" intensity={3.6} />
    <directionalLight position={[4, -3, -4]} color="#83ffd5" intensity={3.1} />
    <Sculpture />
  </Canvas>;
}
