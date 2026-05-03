import { useState } from "react";

const StressButton = () => {
  const [active, setActive] = useState(false);

  const calmLines = [
    "Ruko zara sabar karo.",
    "Thodi Gehri- Gehri  saans lo.",
    "Tum theek ho.",
    "Bas ek-ek step lete chalo.",
  ];

  return (
    <section className="min-h-[60vh] flex items-center justify-center px-6 relative">
      {!active ? (
        <button
          onClick={() => setActive(true)}
          className="relative z-10 font-body text-lg px-10 py-5 rounded-full border border-glow/40 text-warm-bright bg-primary/20 hover:bg-primary/30 hover:border-glow/60 transition-all duration-500 animate-soft-pulse"
        >
          You feel overwhelmed, take a break.
        </button>
      ) : (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center animate-fade-in">
          <div className="text-center space-y-8 px-6">
            {calmLines.map((line, i) => (
              <p
                key={i}
                className="font-heading text-2xl md:text-4xl text-warm-bright font-light glow-text opacity-0 animate-fade-in-up"
                style={{ animationDelay: `${i * 800}ms`, animationFillMode: "forwards" }}
              >
                {line}
              </p>
            ))}
            <button
              onClick={() => setActive(false)}
              className="mt-12 text-warm-dim/80 text-base font-body hover:text-warm-bright transition-colors duration-300 opacity-0 animate-fade-in px-8 py-3 rounded-full border border-glow/30 hover:bg-glow/10"
              style={{ animationDelay: "3500ms", animationFillMode: "forwards" }}
            >
              Ab thoda better feel ho raha hai ✨
            </button>
          </div>
        </div>
      )}
    </section>
  );
};

export default StressButton;
