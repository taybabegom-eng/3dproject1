import React, { useRef } from 'react';
import { Canvas, useFrame, ThreeElements } from '@react-three/fiber';
import { OrbitControls, Environment, Sky, Text, SoftShadows, ContactShadows } from '@react-three/drei';
import { RuggedMountains, PalmGrove, DetailedFortress, CityCenter, TrenchSystem } from './EnvironmentElements';
import * as THREE from 'three';

declare global {
  namespace JSX {
    interface IntrinsicElements extends ThreeElements {}
  }
}

const CompassLabel = ({ text, position, color = "black", bgColor = "white" }: { text: string, position: [number, number, number], color?: string, bgColor?: string }) => {
    const ref = useRef<THREE.Group>(null);
    useFrame(({ camera }) => {
        if (ref.current) {
            ref.current.lookAt(camera.position);
        }
    });
    return (
        <group ref={ref} position={position}>
            {/* Label Background for readability */}
            <mesh position={[0, 0, -0.1]}>
                <planeGeometry args={[text.length * 1.5, 4]} />
                <meshBasicMaterial color={bgColor} transparent opacity={0.6} side={THREE.DoubleSide} />
            </mesh>
            <Text
                fontSize={2}
                color={color}
                anchorX="center"
                anchorY="middle"
                outlineWidth={0.05}
                outlineColor="white"
                font="https://fonts.gstatic.com/s/notosans/v27/o-0IIpQlx3QUlC5A4PNr5TRA.woff" // Attempting to use a standard font that supports unicode, though R3F default might struggle with complex Bengali script without a specific JSON font. 
                // Fallback: The default font often renders squares for Bengali. 
                // For this demo, we assume the environment handles it or we accept simple rendering.
            >
                {text}
            </Text>
        </group>
    );
};

const MapScene = () => {
  return (
    <Canvas 
        shadows 
        camera={{ position: [0, 60, 80], fov: 40 }}
        dpr={[1, 2]} // High DPI handling
        gl={{ antialias: true, toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.2 }}
    >
      {/* --- ATMOSPHERE & LIGHTING --- */}
      <fog attach="fog" args={['#eecfab', 30, 250]} /> {/* Desert Haze */}
      
      <ambientLight intensity={0.4} color="#ffdcb4" /> {/* Warm Ambient */}
      
      {/* Main Sun */}
      <directionalLight 
        position={[80, 60, -50]} 
        intensity={2.5} 
        castShadow 
        shadow-mapSize={[2048, 2048]} 
        shadow-bias={-0.0001}
      >
        <orthographicCamera attach="shadow-camera" args={[-100, 100, 100, -100]} />
      </directionalLight>

      <Environment preset="sunset" background={false} />
      <Sky sunPosition={[80, 10, -50]} turbidity={8} rayleigh={6} mieCoefficient={0.005} mieDirectionalG={0.8} />
      
      <SoftShadows size={15} samples={16} focus={0.5} />

      {/* --- CONTROLS --- */}
      <OrbitControls 
        enablePan={true} 
        enableZoom={true} 
        maxPolarAngle={Math.PI / 2.05} // Do not go below ground
        minDistance={20}
        maxDistance={180}
        enableDamping={true}
        dampingFactor={0.05}
        rotateSpeed={0.6}
        autoRotate={true}
        autoRotateSpeed={0.5}
      />

      {/* --- GROUND --- */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.2, 0]} receiveShadow>
        <planeGeometry args={[500, 500]} />
        <meshStandardMaterial 
            color="#e6d4b2" // Desert Sand
            roughness={1}
            metalness={0}
        />
      </mesh>
      
      {/* Ground Contact Shadows for grounding objects */}
      <ContactShadows resolution={1024} scale={200} blur={2} opacity={0.3} far={10} color="#000000" />

      {/* --- STRATEGIC GEOGRAPHY --- */}

      {/* 1. CENTER: Medina City */}
      <CityCenter />
      <CompassLabel text="মদীনা" position={[0, 12, 0]} color="#1f2937" />

      {/* 2. EAST (+X): Harrah Waqim (Volcanic Lava Field) */}
      <RuggedMountains position={[50, 0, 0]} width={60} depth={120} heightScale={18} seed={123} />
      <CompassLabel text="পূর্ব (রুক্ষ পাহাড়)" position={[50, 20, 0]} bgColor="#fef3c7" />

      {/* 3. WEST (-X): Harrah al-Wabrah (Volcanic Lava Field) */}
      <RuggedMountains position={[-50, 0, 0]} width={60} depth={120} heightScale={18} seed={456} />
      <CompassLabel text="পশ্চিম (রুক্ষ পাহাড়)" position={[-50, 20, 0]} bgColor="#fef3c7" />

      {/* 4. SOUTH (+Z): Date Palms & Jewish Fortresses */}
      <PalmGrove position={[0, 0, 50]} count={150} radius={40} />
      <DetailedFortress position={[10, 0, 60]} /> 
      <DetailedFortress position={[-15, 0, 55]} />
      <CompassLabel text="দক্ষিণ (জঙ্গল ও বনু কুরায়জা)" position={[0, 25, 60]} bgColor="#dcfce7" />

      {/* 5. NORTH (-Z): Open Flat Land & The Trench */}
      <TrenchSystem />
      <CompassLabel text="উত্তর (পরিখা)" position={[0, 8, -25]} color="#991b1b" bgColor="#fee2e2" />
      
      {/* North Direction Indicator on Ground */}
      <group position={[0, 0.1, -40]}>
         <mesh rotation={[-Math.PI/2, 0, 0]}>
             <circleGeometry args={[5, 32]} />
             <meshBasicMaterial color="#ef4444" transparent opacity={0.3} />
         </mesh>
         <arrowHelper args={[new THREE.Vector3(0, 0, -1), new THREE.Vector3(0, 0, 0), 8, 0xff0000]} />
      </group>

    </Canvas>
  );
};

export default MapScene;