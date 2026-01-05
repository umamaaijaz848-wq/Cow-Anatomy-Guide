import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment, ContactShadows, PerspectiveCamera } from '@react-three/drei';
import { CowModel } from './CowModel';
import { Suspense } from 'react';

export const Experience = () => {
  return (
    <div className="w-full h-screen bg-neutral-100 dark:bg-neutral-900 transition-colors duration-500">
      <Canvas shadows dpr={[1, 2]}>
        <PerspectiveCamera makeDefault position={[0, 2, 8]} fov={45} />
        
        <Suspense fallback={null}>
          <group position={[0, -0.5, 0]}>
             <CowModel />
          </group>
          
          <ContactShadows 
            position={[0, -2.2, 0]} 
            opacity={0.5} 
            scale={20} 
            blur={2} 
            far={4.5} 
          />
          
          <Environment preset="studio" />
          <ambientLight intensity={0.5} />
          <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} shadow-mapSize={[2048, 2048]} castShadow />
        </Suspense>
        
        <OrbitControls 
          enablePan={false} 
          minPolarAngle={0} 
          maxPolarAngle={Math.PI / 2}
          minDistance={4}
          maxDistance={12}
        />
      </Canvas>
      
      {/* UI Overlay */}
      <div className="absolute top-0 left-0 w-full p-8 pointer-events-none">
         <div className="max-w-4xl mx-auto flex justify-between items-start">
            <div className="pointer-events-auto">
                <h1 className="text-5xl font-display font-bold text-primary mb-2 tracking-tighter">The Butcher's Guide</h1>
                <p className="text-muted-foreground text-lg max-w-md">
                    Interactive beef cuts explorer. Click on a section of the cow to learn more about the cut.
                </p>
            </div>
         </div>
      </div>
      
       <div className="absolute bottom-8 right-8 pointer-events-none">
           <div className="bg-white/80 dark:bg-black/80 backdrop-blur-sm p-4 rounded-full border border-border shadow-sm">
                <p className="text-xs font-mono font-medium opacity-70">ROTATE TO VIEW 360°</p>
           </div>
       </div>
    </div>
  );
};
