import React, { useMemo, useLayoutEffect, useRef } from 'react';
import { Instance, Instances } from '@react-three/drei';
import * as THREE from 'three';
import { ThreeElements } from '@react-three/fiber';

declare global {
  namespace JSX {
    interface IntrinsicElements extends ThreeElements {}
  }
}

// --- Procedural Rugged Mountains (Volcanic Harrah) ---
// Generates a heightmap based mesh to simulate the rugged basalt terrain
export const RuggedMountains = ({ position, width, depth, heightScale = 10, seed = 1 }: { position: [number, number, number], width: number, depth: number, heightScale?: number, seed?: number }) => {
  const meshRef = useRef<THREE.Mesh>(null);

  const geometry = useMemo(() => {
    // High resolution plane for detail
    const geo = new THREE.PlaneGeometry(width, depth, 64, 64);
    const posAttribute = geo.attributes.position;
    
    for (let i = 0; i < posAttribute.count; i++) {
      const x = posAttribute.getX(i);
      const y = posAttribute.getY(i); // This corresponds to Z in world space before rotation
      
      // Multi-layer noise for ruggedness
      const noise1 = Math.sin(x * 0.15 + seed) * Math.cos(y * 0.15 + seed);
      const noise2 = Math.sin(x * 0.5 + y * 0.3) * 0.5; // High frequency detail
      const noise3 = Math.abs(Math.cos(x * 0.05) * Math.sin(y * 0.05)) * 4; // Large swells

      // Combine and clamp to create peaks
      let z = (noise1 + noise2 + noise3) * (heightScale * 0.3);
      
      // Make it sharper (volcanic rock feel)
      z = Math.pow(Math.abs(z), 1.2);
      if(z < 0) z = 0;

      // Taper edges to blend with ground
      const distFromCenter = Math.sqrt(x*x + y*y);
      const maxDist = Math.min(width, depth) * 0.45;
      if (distFromCenter > maxDist) {
        z *= Math.max(0, 1 - (distFromCenter - maxDist) / 10);
      }

      posAttribute.setZ(i, z);
    }
    
    geo.computeVertexNormals();
    return geo;
  }, [width, depth, heightScale, seed]);

  return (
    <mesh 
      ref={meshRef} 
      position={position} 
      rotation={[-Math.PI / 2, 0, 0]} 
      geometry={geometry}
      receiveShadow
      castShadow
    >
      {/* Dark Volcanic Basalt Material */}
      <meshStandardMaterial 
        color="#2c241b" 
        roughness={0.9} 
        flatShading={true} // Low poly aesthetic but high density looks like rocks
      />
    </mesh>
  );
};

// --- Realistic Palm Trees (Jungle) ---
export const PalmGrove = ({ position, count = 50, radius = 30 }: { position: [number, number, number], count?: number, radius: number }) => {
  const instances = useMemo(() => {
    const temp = [];
    for (let i = 0; i < count; i++) {
      const r = Math.sqrt(Math.random()) * radius; // Uniform distribution in circle
      const theta = Math.random() * 2 * Math.PI;
      const x = position[0] + r * Math.cos(theta);
      const z = position[2] + r * Math.sin(theta);
      const scale = 0.8 + Math.random() * 0.5;
      const rotation = Math.random() * Math.PI;
      temp.push({ x, z, scale, rotation });
    }
    return temp;
  }, [count, radius, position]);

  return (
    <group>
      {instances.map((data, i) => (
        <group key={i} position={[data.x, 0, data.z]} scale={[data.scale, data.scale, data.scale]} rotation={[0, data.rotation, 0]}>
          {/* Trunk - Curved slightly */}
          <mesh position={[0, 2, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[0.2, 0.3, 4, 6]} />
            <meshStandardMaterial color="#5D4037" roughness={1} />
          </mesh>
          
          {/* Canopy - Stylized Palm Leaves */}
          <group position={[0, 3.8, 0]}>
             {[0, 1, 2, 3, 4, 5].map((angle) => (
               <mesh key={angle} rotation={[0.5, angle * (Math.PI / 3), 0]} position={[0, 0, 0]} castShadow>
                 <coneGeometry args={[0.8, 3, 4]} />
                 <meshStandardMaterial color="#2E7D32" roughness={0.8} />
               </mesh>
             ))}
          </group>
        </group>
      ))}
    </group>
  );
};

// --- Detailed Arab Fortress (Banu Qurayza) ---
export const DetailedFortress = ({ position }: { position: [number, number, number] }) => {
  return (
    <group position={position}>
        {/* Main Walls Compound */}
        <mesh position={[0, 2.5, 0]} castShadow receiveShadow>
            <boxGeometry args={[12, 5, 12]} />
            <meshStandardMaterial color="#d2b48c" roughness={0.8} /> {/* Mud brick color */}
        </mesh>

        {/* Crenellations (Battlements) - Simulated with small boxes on top */}
        {[-5.5, 5.5].map((x) => (
             <group key={x}>
                 <mesh position={[x, 5.25, 0]}>
                    <boxGeometry args={[1, 0.5, 12]} />
                    <meshStandardMaterial color="#c2a47c" />
                 </mesh>
             </group>
        ))}
         {[-5.5, 5.5].map((z) => (
             <group key={z}>
                 <mesh position={[0, 5.25, z]}>
                    <boxGeometry args={[12, 0.5, 1]} />
                    <meshStandardMaterial color="#c2a47c" />
                 </mesh>
             </group>
        ))}

        {/* Corner Watchtowers */}
        {[
            [-6, -6], [-6, 6], [6, -6], [6, 6]
        ].map(([x, z], i) => (
            <group key={i} position={[x, 0, z]}>
                <mesh position={[0, 3.5, 0]} castShadow receiveShadow>
                    <boxGeometry args={[3, 7, 3]} />
                    <meshStandardMaterial color="#d2b48c" roughness={0.7} />
                </mesh>
                {/* Tower Top Detail */}
                <mesh position={[0, 7.2, 0]}>
                    <boxGeometry args={[3.2, 0.4, 3.2]} />
                    <meshStandardMaterial color="#8D6E63" />
                </mesh>
            </group>
        ))}

        {/* Central Keep/Main Building */}
        <mesh position={[0, 4, 0]} castShadow>
            <boxGeometry args={[6, 6, 6]} />
            <meshStandardMaterial color="#e0c090" roughness={0.8} />
        </mesh>
        
        {/* Entrance Gate */}
        <mesh position={[0, 1.5, 6.1]}>
             <boxGeometry args={[3, 3, 0.5]} />
             <meshStandardMaterial color="#3E2723" />
        </mesh>
    </group>
  );
};

// --- City Houses (Center) - High density clusters ---
export const CityCenter = () => {
    // Generate dense cluster of mud houses
    const houses = useMemo(() => {
        const temp = [];
        for(let i=0; i<40; i++) {
            const angle = Math.random() * Math.PI * 2;
            const radius = Math.random() * 12; // Spread
            temp.push({
                x: Math.cos(angle) * radius,
                z: Math.sin(angle) * radius,
                w: 1 + Math.random() * 2,
                h: 1 + Math.random() * 1.5,
                d: 1 + Math.random() * 2,
                rot: Math.random() * Math.PI
            })
        }
        return temp;
    }, []);

    return (
        <group>
            {/* The Prophet's Mosque (Simple Representation - Mud walls, Palm columns) */}
            <group position={[0,0,0]}>
                 <mesh position={[0, 2, 0]} castShadow receiveShadow>
                    <boxGeometry args={[10, 4, 14]} />
                    <meshStandardMaterial color="#f0e6d2" roughness={0.6} />
                 </mesh>
                 {/* Courtyard feel */}
                 <mesh position={[0, 4.1, 0]}>
                    <boxGeometry args={[9, 0.2, 13]} />
                    <meshStandardMaterial color="#dcdcdc" />
                 </mesh>
            </group>

            {/* Dense Housing */}
            {houses.map((h, i) => (
                <mesh key={i} position={[h.x, h.h/2, h.z]} rotation={[0, h.rot, 0]} castShadow receiveShadow>
                    <boxGeometry args={[h.w, h.h, h.d]} />
                    <meshStandardMaterial color="#e6dcc3" roughness={0.9} />
                </mesh>
            ))}
        </group>
    )
}

// --- The Trench (North Marker) - Realistic Earthwork ---
export const TrenchSystem = () => {
    return (
        <group position={[0, 0, -25]}>
             {/* The Ditch (Negative space simulated by dark geometry below ground level if we could punch holes, 
                 but here we build up the ground around it and use a dark strip) */}
            
            {/* The actual trench floor */}
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.05, 0]}>
                <planeGeometry args={[50, 4]} />
                <meshStandardMaterial color="#1a120b" roughness={1} />
            </mesh>

            {/* The Berm (Mound of dug earth on Medina side) */}
            <group rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.5, 2.5]}>
                 <mesh rotation={[0, 0, Math.PI / 2]}>
                    <cylinderGeometry args={[1, 3, 50, 8, 1, false, 0, Math.PI]} /> 
                    <meshStandardMaterial color="#8d6e63" roughness={1} />
                 </mesh>
            </group>
            
            {/* Earth Mound (Dug soil) */}
            <mesh position={[0, 0.6, 3]} rotation={[0, Math.PI/2, Math.PI/2]}>
                <cylinderGeometry args={[0.5, 2, 50, 6]} />
                <meshStandardMaterial color="#8d6e63" roughness={1} />
            </mesh>

             {/* Wooden Stakes / Fortification hints */}
             {new Array(15).fill(0).map((_, i) => (
                 <mesh key={i} position={[(i * 3) - 20, 1, 3]} rotation={[Math.PI/6, 0, 0]}>
                     <cylinderGeometry args={[0.1, 0.1, 3]} />
                     <meshStandardMaterial color="#3E2723" />
                 </mesh>
             ))}
        </group>
    )
}
