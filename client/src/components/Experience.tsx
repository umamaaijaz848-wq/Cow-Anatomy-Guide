import React, { useState } from 'react';
import cowImage from '@assets/Gemini_Generated_Image_vd5cg7vd5cg7vd5c_1767631239861.png';

interface BeefCut {
  name: string;
  description: string;
  top: string;
  left: string;
  width: string;
  height: string;
}

const BEEF_CUTS: BeefCut[] = [
  {
    name: "Chuck",
    description: "The shoulder area. Known for rich flavor and good marbling. Best for slow-cooking and pot roasts.",
    top: "15%",
    left: "25%",
    width: "15%",
    height: "25%",
  },
  {
    name: "Rib",
    description: "Located along the back ribs. Home to the Prime Rib and Ribeye steaks. Highly marbled and tender.",
    top: "13%",
    left: "40%",
    width: "12%",
    height: "22%",
  },
  {
    name: "Short Loin",
    description: "The most tender part of the cow. Source of T-bone, Porterhouse, and Filet Mignon steaks.",
    top: "12%",
    left: "52%",
    width: "10%",
    height: "20%",
  },
  {
    name: "Sirloin",
    description: "Between the loin and the round. Leaner but still very flavorful. Great for grilling.",
    top: "12%",
    left: "62%",
    width: "12%",
    height: "22%",
  },
  {
    name: "Round",
    description: "The hindquarters and back leg. Lean and muscular. Often used for roasts or ground beef.",
    top: "15%",
    left: "74%",
    width: "12%",
    height: "40%",
  },
  {
    name: "Brisket",
    description: "The lower chest. A tough cut with lots of connective tissue, perfect for low-and-slow smoking.",
    top: "40%",
    left: "28%",
    width: "14%",
    height: "15%",
  },
  {
    name: "Flank",
    description: "Abdominal muscles. A long, thin cut with distinct grain. Best marinated and grilled quickly.",
    top: "45%",
    left: "52%",
    width: "15%",
    height: "12%",
  },
  {
    name: "Plate",
    description: "The 'Short Plate' is located below the rib. It's the source of skirt steak and often used for ground beef or fatty roasts.",
    top: "35%",
    left: "40%",
    width: "12%",
    height: "15%",
  },
  {
    name: "Shank",
    description: "The leg portion. Extremely tough with a lot of connective tissue. Best braised to make it tender and flavorful.",
    top: "55%",
    left: "75%",
    width: "10%",
    height: "25%",
  },
];

export const Experience = () => {
  const [activeCut, setActiveCut] = useState<BeefCut | null>(null);

  return (
    <div className="min-h-screen bg-neutral-50 p-8 md:p-12 flex flex-col items-center">
      <div className="max-w-6xl w-full">
        <header className="mb-12">
          <h1 className="text-6xl font-display font-bold text-primary tracking-tighter mb-4">
            The Master's Guide
          </h1>
          <p className="text-xl text-muted-foreground font-light max-w-2xl leading-relaxed">
            Hover over the anatomical regions to explore premium beef cuts. Click to lock the selection and view details.
          </p>
        </header>

        <div className="relative group [perspective:1000px]">
          <div className="relative rounded-3xl overflow-hidden bg-white shadow-[0_50px_100px_-20px_rgba(0,0,0,0.25),0_30px_60px_-30px_rgba(0,0,0,0.3)] border border-neutral-200 p-4 transition-all duration-700 ease-out hover:scale-[1.02] hover:[transform:rotateX(2deg)_rotateY(-2deg)] hover:shadow-[0_70px_120px_-20px_rgba(0,0,0,0.35),0_40px_80px_-30px_rgba(0,0,0,0.4)]">
            <div className="absolute inset-0 bg-gradient-to-tr from-black/5 to-transparent pointer-events-none z-10" />
            <img 
              src={cowImage} 
              alt="Anatomical Cow" 
              className="w-full h-auto object-contain select-none transition-transform duration-700 hover:scale-[1.05]"
            />
            
            {/* Interactive Overlays */}
            {BEEF_CUTS.map((cut) => (
              <div
                key={cut.name}
                className={`absolute cursor-pointer transition-all duration-300 rounded-lg flex items-center justify-center z-20
                  ${activeCut?.name === cut.name 
                    ? 'bg-primary/20 border-2 border-primary ring-4 ring-primary/10 shadow-[0_0_30px_rgba(255,77,109,0.4)] scale-110' 
                    : 'bg-transparent hover:bg-primary/10 hover:border-2 hover:border-primary/50'
                  }`}
                style={{
                  top: cut.top,
                  left: cut.left,
                  width: cut.width,
                  height: cut.height,
                }}
                onMouseEnter={() => setActiveCut(cut)}
                onClick={() => setActiveCut(cut)}
                onMouseLeave={() => activeCut?.name === cut.name ? null : setActiveCut(null)}
              >
                <div className={`
                  px-3 py-1.5 rounded-full bg-white/90 backdrop-blur-md shadow-lg border border-primary/20
                  transition-all duration-300 transform
                  ${activeCut?.name === cut.name ? 'scale-110 opacity-100' : 'scale-90 opacity-0 group-hover:opacity-40'}
                `}>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-primary">
                    {cut.name}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Info Card */}
          <div className={`
            mt-12 p-8 rounded-3xl border border-neutral-200 bg-white shadow-xl transition-all duration-500
            ${activeCut ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0 pointer-events-none'}
          `}>
            {activeCut && (
              <div className="flex flex-col md:flex-row md:items-center gap-8 animate-in fade-in slide-in-from-bottom-4">
                <div className="flex-1">
                  <div className="flex items-center gap-4 mb-3">
                    <span className="h-px w-8 bg-primary"></span>
                    <span className="text-xs font-bold uppercase tracking-[0.3em] text-primary">
                      Primal Cut Selection
                    </span>
                  </div>
                  <h2 className="text-4xl font-display font-bold mb-4">{activeCut.name}</h2>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    {activeCut.description}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        <footer className="mt-20 pt-8 border-t border-neutral-200 flex justify-between items-center text-[10px] font-bold text-neutral-400 uppercase tracking-widest">
          <div>Interactive Anatomical Map v2.0</div>
          <div>Scroll to Rotate (Locked)</div>
        </footer>
      </div>
    </div>
  );
};
