import { useScrollReveal } from "@/hooks/useScrollReveal";

const ImageSection = () => {
  const { ref, isVisible } = useScrollReveal(0.15);

  const images = [
    { id: 1, src: "/WhatsApp Image 2026-05-03 at 8.42.31 PM.jpeg", alt: "Memory 1" },
    { id: 2, src: "/WhatsApp Image 2026-05-03 at 8.43.51 PM.jpeg", alt: "Memory 2" },
    { id: 3, src: "/WhatsApp Image 2026-05-03 at 8.44.49 PM.jpeg", alt: "Memory 3" },
    { id: 4, src: "/WhatsApp Image 2026-05-03 at 8.45.20 PM.jpeg", alt: "Memory 4" },
  ];

  return (
    <section ref={ref} className="min-h-screen flex flex-col items-center justify-center px-6 py-20 relative">
      <div className="absolute top-0 right-0 w-[400px] h-[400px] rounded-full bg-glow-soft/5 blur-[100px]" />
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] rounded-full bg-glow-secondary/4 blur-[80px]" />

      <p className={`font-heading text-2xl md:text-3xl text-warm-dim font-light mb-16 text-center transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
        Aur in sab ke beech...
      </p>

      <div className="grid grid-cols-2 gap-4 md:gap-6 max-w-2xl w-full mb-16">
        {images.map((image, i) => (
          <div
            key={image.id}
            className={`aspect-square rounded-2xl border border-border/50 bg-secondary/30 flex items-center justify-center transition-all duration-700 glow-box overflow-hidden ${
              isVisible ? "opacity-100 scale-100" : "opacity-0 scale-90"
            }`}
            style={{ transitionDelay: isVisible ? `${300 + i * 150}ms` : "0ms" }}
          >
            <img
              src={image.src}
              alt={image.alt}
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
        ))}
      </div>

      <div className="space-y-4 text-center max-w-xl">
        <p className={`font-heading text-2xl md:text-3xl text-warm-bright font-light transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`} style={{ transitionDelay: "900ms" }}>
          Khud ko kabhi mat bhoolna.
        </p>
        <p className={`font-heading text-xl md:text-2xl text-warm-dim font-light transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`} style={{ transitionDelay: "1100ms" }}>
          Tum sirf exam dene wale insaan nahi ho, tumhe is smile ka bhi dhyan rakhna hai
        </p>
        <p className={`font-heading text-xl md:text-2xl text-warm-dim font-light transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`} style={{ transitionDelay: "1300ms" }}>
          Tum strong ho, dil ke achi ho, aur bahut capable ho aur tumhari jitni tareef karo utna kam hai  
        </p>
        <p className={`font-heading text-xl md:text-2xl text-warm-dim font-light transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`} style={{ transitionDelay: "1500ms" }}>
          Issliye don't let it affect you (bina baal ke achhi nhi lagegi iykyk😉)
        </p>
      </div>
    </section>
  );
};

export default ImageSection;
