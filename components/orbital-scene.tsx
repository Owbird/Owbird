"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useLayoutEffect, useRef, type MutableRefObject } from "react";
import { Group, InstancedMesh, MathUtils, Object3D } from "three";

export type OrbitInput = MutableRefObject<{ x: number; y: number }>;

function ScaleMarks() {
  const marks = useRef<InstancedMesh>(null);

  useLayoutEffect(() => {
    const mesh = marks.current;
    if (!mesh) return;
    const tick = new Object3D();
    for (let i = 0; i < 96; i++) {
      const angle = (i / 96) * Math.PI * 2;
      tick.position.set(2.18 * Math.cos(angle), 2.18 * Math.sin(angle), 0);
      tick.rotation.z = angle;
      tick.scale.set(i % 8 === 0 ? 1.8 : 1, 1, 1);
      tick.updateMatrix();
      mesh.setMatrixAt(i, tick.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
  }, []);

  return (
    <instancedMesh ref={marks} args={[undefined, undefined, 96]}>
      <boxGeometry args={[0.047, 0.014, 0.014]} />
      <meshBasicMaterial color="#788ba5" toneMapped={false} />
    </instancedMesh>
  );
}

function Sculpture({ input, animate }: { input: OrbitInput; animate: boolean }) {
  const rig = useRef<Group>(null);
  const globe = useRef<Group>(null);
  const innerRing = useRef<Group>(null);
  const outerRing = useRef<Group>(null);
  const elapsed = useRef(0);
  const invalidate = useThree((state) => state.invalidate);

  useEffect(() => {
    if (animate) invalidate();
  }, [animate, invalidate]);

  useFrame((_, delta) => {
    if (!animate || !rig.current || !globe.current || !innerRing.current || !outerRing.current) return;
    const { rotation } = rig.current;
    const step = Math.min(delta, 0.05);
    const x = 0.17 + input.current.y;
    const y = -0.26 + input.current.x;
    rotation.x = MathUtils.damp(rotation.x, x, 8, step);
    rotation.y = MathUtils.damp(rotation.y, y, 8, step);

    elapsed.current += step;
    const time = elapsed.current;
    globe.current.rotation.y = time * 0.36;
    innerRing.current.rotation.set(1.15 + 0.16 * Math.sin(time * 0.7), -0.28, -0.4 + time * 0.44);
    outerRing.current.rotation.set(-0.22, 0.48 + 0.13 * Math.sin(time * 0.51), 0.28 - time * 0.27);
    invalidate();
  });

  return (
    <group ref={rig} rotation={[0.17, -0.26, -0.4]}>
      <group rotation={[0, 0, 0.24]}>
        <group ref={globe}>
          <mesh rotation={[0.33, 0.54, 0]}>
            <icosahedronGeometry args={[1.13, 3]} />
            <meshStandardMaterial color="#162638" roughness={0.67} metalness={0.62} flatShading />
          </mesh>
          <mesh rotation={[0.33, 0.54, 0]}>
            <icosahedronGeometry args={[1.138, 2]} />
            <meshBasicMaterial color="#5e87a7" transparent opacity={0.13} wireframe />
          </mesh>
        </group>
      </group>
      <group ref={innerRing} rotation={[1.15, -0.28, -0.4]}>
        <mesh>
          <torusGeometry args={[1.44, 0.024, 9, 112]} />
          <meshBasicMaterial color="#f47a32" toneMapped={false} />
        </mesh>
        <mesh position={[0, 0, 0.12]}>
          <torusGeometry args={[1.54, 0.045, 10, 112, Math.PI * 1.64]} />
          <meshStandardMaterial color="#8396a9" roughness={0.32} metalness={0.68} />
        </mesh>
        <mesh position={[1.44, 0, 0]}>
          <sphereGeometry args={[0.069, 16, 12]} />
          <meshBasicMaterial color="#ffac7c" toneMapped={false} />
        </mesh>
      </group>
      <group ref={outerRing} rotation={[-0.22, 0.48, 0.28]}>
        <mesh>
          <torusGeometry args={[1.94, 0.029, 9, 120]} />
          <meshStandardMaterial color="#759bb9" roughness={0.4} metalness={0.6} />
        </mesh>
        <mesh rotation={[0, 0, -0.72]}>
          <torusGeometry args={[1.94, 0.035, 9, 40, 0.84]} />
          <meshBasicMaterial color="#ff8d4f" toneMapped={false} />
        </mesh>
        <mesh>
          <torusGeometry args={[2.25, 0.008, 5, 112]} />
          <meshBasicMaterial color="#576d86" />
        </mesh>
        <mesh position={[-1.91, 0.34, 0]}>
          <octahedronGeometry args={[0.1]} />
          <meshStandardMaterial color="#b7dfff" emissive="#5ca9f3" emissiveIntensity={0.35} />
        </mesh>
        <ScaleMarks />
      </group>
    </group>
  );
}

export default function OrbitalScene({
  input,
  animate,
  renderFrame,
  onReady,
  onFailure,
}: {
  input: OrbitInput;
  animate: boolean;
  renderFrame: MutableRefObject<() => void>;
  onReady: () => void;
  onFailure: () => void;
}) {
  useEffect(() => () => {
    renderFrame.current = () => {};
  }, [renderFrame]);

  return (
    <Canvas
      fallback={null}
      frameloop="demand"
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 7.8], fov: 40 }}
      gl={{ alpha: true, powerPreference: "low-power" }}
      onCreated={({ gl, invalidate }) => {
        renderFrame.current = invalidate;
        gl.domElement.addEventListener("webglcontextlost", onFailure, { once: true });
        onReady();
      }}
    >
      <ambientLight intensity={0.48} color="#9fb6d8" />
      <directionalLight position={[-4, 5, 6]} intensity={3.4} color="#c6e5ff" />
      <directionalLight position={[4, -3, 1]} intensity={2.8} color="#f47a32" />
      <Sculpture input={input} animate={animate} />
    </Canvas>
  );
}
