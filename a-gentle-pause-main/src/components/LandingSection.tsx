import { useState } from "react";

const LandingSection = ({ onOpen }: { onOpen: () => void }) => {
  const [clicked, setClicked] = useState(false);

  return (
    <section className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute top-1/3 left-1/3 w-[400px] h-[400px] rounded-full bg-glow/15 blur-[120px] animate-breathe" />
      <div className="absolute bottom-1/3 right-1/3 w-[300px] h-[300px] rounded-full bg-glow-soft/12 blur-[100px] animate-breathe" style={{ animationDelay: '2s' }} />
      <div className="absolute top-1/2 left-2/3 w-[250px] h-[250px] rounded-full bg-glow-secondary/10 blur-[100px] animate-breathe" style={{ animationDelay: '4s' }} />
      
      {/* Floating particles */}
      {[...Array(6)].map((_, i) => (
        <div
          key={i}
          className="particle"
          style={{
            top: `${20 + Math.random() * 60}%`,
            left: `${10 + Math.random() * 80}%`,
            animationDelay: `${i * 1.3}s`,
            animationDuration: `${6 + Math.random() * 4}s`,
          }}
        />
      ))}

      <div className={`text-center relative z-10 transition-all duration-1000 ${clicked ? 'opacity-0 scale-95' : 'opacity-100'}`}>
        <h1 className="font-heading font-light text-3xl md:text-5xl lg:text-6xl text-warm-bright glow-text mb-12 leading-relaxed">
          Yoo...kuch kalakari ki hai aapke liye
        </h1>
        <button
          onClick={() => { setClicked(true); setTimeout(onOpen, 800); }}
          className="font-body text-lg px-8 py-4 rounded-full border border-glow/30 text-warm-bright bg-glow/5 hover:bg-glow/10 hover:border-glow/50 transition-all duration-500 animate-soft-pulse"
        >
          Open when you need a pause
        </button>
      </div>
    </section>
  );
};

export default LandingSection;
