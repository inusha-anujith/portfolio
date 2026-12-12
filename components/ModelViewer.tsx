"use client";

import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import {
  OrbitControls, useGLTF, Environment, Lightformer, Center, ContactShadows, useProgress,
} from "@react-three/drei";

/* Loads the .glb (the "/draco/" path unpacks the compressed file) */
function Model({ file }: { file: string }) {
  const { scene } = useGLTF(file, "/draco/");
  return (
    <Center top>
      <primitive object={scene} />
    </Center>
  );
}

/* "42%" while loading: a normal HTML overlay OUTSIDE the 3D canvas (avoids the React error) */
function Loading() {
  const { active, progress } = useProgress();
  if (!active) return null;
  return <span className="model__loading">{progress.toFixed(0)}%</span>;
}

export default function ModelViewer({ file }: { file: string }) {
  return (
    <div className="model">
      <Canvas camera={{ position: [0, 1.6, 3.2], fov: 35 }} dpr={[1, 2]}>
        <ambientLight intensity={0.35} />
        <directionalLight position={[3, 5, 2]} intensity={1.3} />

        <Suspense fallback={null}>
          <Model file={file} />

          {/* soft "studio" light so glass and icing reflect nicely */}
          <Environment resolution={256}>
            <Lightformer intensity={2} position={[0, 5, -5]} scale={[10, 5, 1]} />
            <Lightformer intensity={1} position={[-5, 1, -1]} rotation-y={Math.PI / 2} scale={[10, 2, 1]} />
            <Lightformer intensity={1} position={[5, 1, -1]} rotation-y={-Math.PI / 2} scale={[10, 2, 1]} />
            <Lightformer intensity={0.6} color="#4da3ff" position={[0, -1, 5]} scale={[10, 2, 1]} />
          </Environment>

          <ContactShadows position={[0, 0, 0]} opacity={0.55} scale={5} blur={2.4} far={2} />
        </Suspense>

        <OrbitControls
          target={[0, 0.4, 0]}
          autoRotate
          autoRotateSpeed={1.2}
          enablePan={false}
          minDistance={2}
          maxDistance={6}
        />
      </Canvas>

      <Loading />
      <span className="model__hint">Drag to rotate · scroll to zoom</span>
    </div>
  );
}