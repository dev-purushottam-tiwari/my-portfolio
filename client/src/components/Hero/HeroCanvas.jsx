import { Canvas } from "@react-three/fiber";
import { Float, OrbitControls, Stars } from "@react-three/drei";

function LaptopPlaceholder() {
  return (
    <Float
      speed={2}
      rotationIntensity={1}
      floatIntensity={2}
    >
      <mesh>
        <boxGeometry args={[2.5, 1.5, 0.15]} />
        <meshStandardMaterial
          color="#00E5FF"
          metalness={0.6}
          roughness={0.2}
        />
      </mesh>
    </Float>
  );
}

const HeroCanvas = () => {
  return (
    <div className="relative w-full h-[500px]">

      {/* 3D Background */}
      <Canvas camera={{ position: [0, 0, 5] }}>

        <ambientLight intensity={1.2} />

        <directionalLight position={[5, 5, 5]} intensity={2} />

        <Stars
          radius={100}
          depth={50}
          count={3000}
          factor={4}
          fade
        />

        <LaptopPlaceholder />

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate
          autoRotateSpeed={1}
        />

      </Canvas>

      {/* Profile Image */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">

        <img
          src="/profile/profile.png"
          alt="Purushottam Tiwari"
          className="
            w-72
            h-72
            object-cover
            rounded-3xl
            border-4
            border-cyan-400
            shadow-[0_0_50px_rgba(0,229,255,.45)]
            hover:scale-105
            transition-all
            duration-500
            pointer-events-auto
          "
        />

      </div>

    </div>
  );
};

export default HeroCanvas;