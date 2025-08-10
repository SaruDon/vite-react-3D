import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import "./App.css";
import "./index.css";
import { useRef } from "react";

const RotatingCube = () => {
  const meshRef = useRef();
  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.x += 0.01;
      meshRef.current.rotation.y += 0.01;
    }
  });

  return (
    <mesh ref={meshRef}>
      <cylinderGeometry args={[1, 1, 1]} />
      <meshLambertMaterial color={0x2e865f} emissive={0x2e865f} />{" "}
    </mesh>
  );
};

function App() {
  return (
    <>
      <Canvas className="height-screen width-screen  flex justify-center align-center bg-black">
        <OrbitControls enableZoom={true} enablePan={true} enableRotate />
        <directionalLight
          position={[1, 1, 1]}
          intensity={10}
          Color={0x9cdea6}
        />
        <color attach={"background"} args={["#F0F0F0"]} />
        <RotatingCube />
      </Canvas>
    </>
  );
}

export default App;
