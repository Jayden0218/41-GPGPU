import { OrbitControls } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import GPGPU from "./Gpgpu";
import FirstPage from "./firstPage";

function App() {
  return (
    <>
      <FirstPage />
      <Canvas
        camera={{ fov: 35, position: [4.5, 4, 11] }}
        gl={{ antialias: true }}
        style={{ position: "fixed", top: 0, left: 0 }}
      >
        <OrbitControls enableDamping />
        <GPGPU />
      </Canvas>
    </>
  );
}

export default App;
