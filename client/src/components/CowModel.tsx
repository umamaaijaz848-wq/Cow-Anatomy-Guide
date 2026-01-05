import React, { useState, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';

interface CowPartProps {
  position: [number, number, number];
  size: [number, number, number];
  name: string;
  color?: string;
  hoverColor?: string;
  onHover: (name: string | null) => void;
  onSelect: (name: string) => void;
  selected: boolean;
  description: string;
}

const CowPart: React.FC<CowPartProps> = ({ 
  position, 
  size, 
  name, 
  color = "#e2e2e2", 
  hoverColor = "#ff4d6d", 
  onHover, 
  onSelect, 
  selected,
  description
}) => {
  const mesh = useRef<THREE.Mesh>(null!);
  const [hovered, setHover] = useState(false);

  const handlePointerOver = (e: any) => {
    e.stopPropagation();
    setHover(true);
    onHover(name);
    document.body.style.cursor = 'pointer';
  };

  const handlePointerOut = (e: any) => {
    e.stopPropagation();
    setHover(false);
    onHover(null);
    document.body.style.cursor = 'auto';
  };

  const handleClick = (e: any) => {
    e.stopPropagation();
    onSelect(name);
  };

  // Smooth color transition
  useFrame((state, delta) => {
    if (mesh.current) {
      const material = mesh.current.material as THREE.MeshStandardMaterial;
      const targetColor = new THREE.Color(selected ? hoverColor : (hovered ? hoverColor : color));
      material.color.lerp(targetColor, delta * 10);
    }
  });

  return (
    <group position={position}>
      <mesh 
        ref={mesh}
        onClick={handleClick}
        onPointerOver={handlePointerOver}
        onPointerOut={handlePointerOut}
      >
        <boxGeometry args={size} />
        <meshStandardMaterial 
          color={color} 
          roughness={0.4} 
          metalness={0.1}
        />
        {(hovered || selected) && (
             <Html distanceFactor={10} position={[0, size[1]/2 + 0.5, 0]} className="pointer-events-none">
             <div className="bg-card/90 backdrop-blur-md text-card-foreground p-3 rounded-xl shadow-xl border border-border/50 min-w-[140px] text-center transform -translate-x-1/2 -translate-y-full transition-all duration-200">
               <h3 className="font-display font-bold text-lg leading-none mb-1">{name}</h3>
               <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">Beef Cut</p>
               {selected && <div className="mt-2 pt-2 border-t border-border/50"><p className="text-xs text-muted-foreground leading-relaxed">{description}</p></div>}
             </div>
           </Html>
        )}
      </mesh>
    </group>
  );
};

const Head = () => (
    <group position={[-2.4, 0.4, 0]}>
         <mesh>
            <boxGeometry args={[0.8, 0.9, 0.9]} />
            <meshStandardMaterial color="#f0f0f0" />
         </mesh>
         {/* Horns */}
         <mesh position={[0, 0.6, 0.35]} rotation={[0, 0, -0.2]}>
             <coneGeometry args={[0.05, 0.3, 8]} />
             <meshStandardMaterial color="#333" />
         </mesh>
         <mesh position={[0, 0.6, -0.35]} rotation={[0, 0, -0.2]}>
             <coneGeometry args={[0.05, 0.3, 8]} />
             <meshStandardMaterial color="#333" />
         </mesh>
         {/* Ears */}
         <mesh position={[0.1, 0.2, 0.55]} rotation={[0, 0, 0.3]}>
            <boxGeometry args={[0.1, 0.3, 0.1]} />
            <meshStandardMaterial color="#f0f0f0" />
         </mesh>
         <mesh position={[0.1, 0.2, -0.55]} rotation={[0, 0, 0.3]}>
            <boxGeometry args={[0.1, 0.3, 0.1]} />
            <meshStandardMaterial color="#f0f0f0" />
         </mesh>
         {/* Nose */}
         <mesh position={[-0.45, -0.2, 0]}>
             <boxGeometry args={[0.2, 0.3, 0.7]} />
             <meshStandardMaterial color="#ffbdc9" />
         </mesh>
    </group>
)

const Legs = () => (
    <group>
        {/* Front Left */}
        <mesh position={[-1.5, -1.5, 0.5]}>
            <boxGeometry args={[0.4, 1.2, 0.4]} />
            <meshStandardMaterial color="#f0f0f0" />
        </mesh>
        {/* Front Right */}
        <mesh position={[-1.5, -1.5, -0.5]}>
            <boxGeometry args={[0.4, 1.2, 0.4]} />
            <meshStandardMaterial color="#f0f0f0" />
        </mesh>
        {/* Back Left */}
        <mesh position={[2.2, -1.5, 0.5]}>
            <boxGeometry args={[0.4, 1.2, 0.4]} />
            <meshStandardMaterial color="#f0f0f0" />
        </mesh>
        {/* Back Right */}
        <mesh position={[2.2, -1.5, -0.5]}>
            <boxGeometry args={[0.4, 1.2, 0.4]} />
            <meshStandardMaterial color="#f0f0f0" />
        </mesh>
        {/* Hooves */}
        <mesh position={[-1.5, -2.15, 0.5]}>
             <boxGeometry args={[0.42, 0.1, 0.42]} />
             <meshStandardMaterial color="#1a1a1a" />
        </mesh>
        <mesh position={[-1.5, -2.15, -0.5]}>
             <boxGeometry args={[0.42, 0.1, 0.42]} />
             <meshStandardMaterial color="#1a1a1a" />
        </mesh>
        <mesh position={[2.2, -2.15, 0.5]}>
             <boxGeometry args={[0.42, 0.1, 0.42]} />
             <meshStandardMaterial color="#1a1a1a" />
        </mesh>
        <mesh position={[2.2, -2.15, -0.5]}>
             <boxGeometry args={[0.42, 0.1, 0.42]} />
             <meshStandardMaterial color="#1a1a1a" />
        </mesh>
    </group>
)

export const CowModel = () => {
  const [hovered, setHovered] = useState<string | null>(null);
  const [selected, setSelected] = useState<string | null>(null);

  const parts = [
    {
      name: "Chuck",
      description: "Shoulder area. Great for pot roasts.",
      position: [-1.4, 0.3, 0] as [number, number, number],
      size: [1.1, 1.1, 1.2] as [number, number, number],
    },
    {
        name: "Brisket",
        description: "Breast/Lower Chest. Ideal for smoking.",
        position: [-1.2, -0.6, 0] as [number, number, number],
        size: [1.2, 0.7, 1.0] as [number, number, number],
    },
    {
        name: "Rib",
        description: "Back ribs. Prime rib and ribeye steaks.",
        position: [-0.4, 0.4, 0] as [number, number, number],
        size: [0.9, 0.9, 1.2] as [number, number, number],
    },
    {
        name: "Short Loin",
        description: "Mid-back. T-bone and Porterhouse steaks.",
        position: [0.5, 0.4, 0] as [number, number, number],
        size: [0.9, 0.9, 1.2] as [number, number, number],
    },
    {
        name: "Sirloin",
        description: "Lower back. Flavorful steaks.",
        position: [1.4, 0.4, 0] as [number, number, number],
        size: [0.9, 0.9, 1.2] as [number, number, number],
    },
    {
        name: "Round",
        description: "Rear leg area. Lean cuts for roasting.",
        position: [2.3, 0.0, 0] as [number, number, number],
        size: [0.9, 1.7, 1.2] as [number, number, number],
    },
    {
        name: "Flank",
        description: "Abdominal muscles. Great for grilling.",
        position: [0.5, -0.5, 0] as [number, number, number],
        size: [1.8, 0.6, 1.1] as [number, number, number],
    }
  ];

  return (
    <group rotation={[0, Math.PI / 8, 0]}>
      <Head />
      <Legs />
      {parts.map((part) => (
        <CowPart
          key={part.name}
          {...part}
          onHover={setHovered}
          onSelect={setSelected}
          selected={selected === part.name}
        />
      ))}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2.2, 0]} receiveShadow>
         <planeGeometry args={[10, 10]} />
         <shadowMaterial opacity={0.2} />
      </mesh>
    </group>
  );
};
