import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Text } from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";
import "./Cove3D.css";

function CoveObject() {
  const group = useRef();

  useFrame((state) => {
    if (!group.current) return;

    const { mouse } = state;

    // Slow continuous rotation
    group.current.rotation.y += 0.003;

    // React to cursor movement
    group.current.rotation.x = THREE.MathUtils.lerp(
      group.current.rotation.x,
      mouse.y * 0.15,
      0.04
    );

    group.current.rotation.z = THREE.MathUtils.lerp(
      group.current.rotation.z,
      -mouse.x * 0.08,
      0.04
    );
  });

  return (
    <group ref={group}>
      {/* Main body */}
      <mesh>
        <boxGeometry args={[2.8, 3.5, 0.45]} />

        <meshStandardMaterial
          color="#15191b"
          roughness={0.28}
          metalness={0.65}
        />
      </mesh>

      {/* Front panel */}
      <mesh position={[0, 0, 0.25]}>
        <boxGeometry args={[2.35, 3.05, 0.04]} />

        <meshStandardMaterial
          color="#20282b"
          roughness={0.45}
          metalness={0.3}
        />
      </mesh>

      {/* COVE logo */}
      <Text
        position={[0, 0.35, 0.29]}
        fontSize={0.42}
        maxWidth={2}
        anchorX="center"
        anchorY="middle"
        color="#f2f0e8"
        letterSpacing={0.08}
      >
        COVE
      </Text>

      {/* Subtitle */}
      <Text
        position={[0, -0.2, 0.29]}
        fontSize={0.11}
        maxWidth={2}
        anchorX="center"
        anchorY="middle"
        color="#6f8a91"
        letterSpacing={0.15}
      >
        STREETWEAR / 026
      </Text>

      {/* Accent line */}
      <mesh position={[0, -1.05, 0.29]}>
        <boxGeometry args={[0.55, 0.025, 0.02]} />

        <meshStandardMaterial
          color="#c8ff00"
          emissive="#c8ff00"
          emissiveIntensity={0.35}
        />
      </mesh>
    </group>
  );
}

function Cove3D() {
  return (
    <section className="cove-3d">
      <div className="cove-3d-content">
        <p className="cove-3d-label">
          COVE / OBJECT 026
        </p>

        <h2>
          SOMETHING
          <span>DIFFERENT.</span>
        </h2>

        <p className="cove-3d-description">
          A visual expression of COVE.
          Move around it. Explore it.
          Stay curious.
        </p>
      </div>

      <div className="cove-3d-scene">
        <Canvas
          camera={{
            position: [0, 0, 7],
            fov: 35,
          }}
          dpr={[1, 1.5]}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: "high-performance",
          }}
        >
          {/* Base illumination */}
          <ambientLight intensity={0.35} />

          {/* Main soft light */}
          <directionalLight
            position={[4, 5, 6]}
            intensity={2.5}
          />

          {/* Cool side light */}
          <pointLight
            position={[-4, -2, 3]}
            intensity={8}
            distance={10}
            color="#6f8a91"
          />

          {/* Subtle lime rim light */}
          <pointLight
            position={[3, -3, -2]}
            intensity={4}
            distance={8}
            color="#c8ff00"
          />

          {/* Soft top light */}
          <pointLight
            position={[0, 5, 1]}
            intensity={3}
            distance={10}
            color="#ffffff"
          />

          <Float
            speed={1.5}
            rotationIntensity={0.35}
            floatIntensity={0.7}
          >
            <CoveObject />
          </Float>
        </Canvas>
      </div>

      <div className="cove-3d-footer">
        <span>INTERACTIVE OBJECT</span>
        <span>MOVE YOUR CURSOR</span>
      </div>
    </section>
  );
}

export default Cove3D;