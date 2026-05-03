import { useState } from "react";
import LandingSection from "@/components/LandingSection";
import RevealLines from "@/components/RevealLines";
import ImageSection from "@/components/ImageSection";
import StressButton from "@/components/StressButton";
import FloatingParticles from "@/components/FloatingParticles";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const HiddenMessage = () => {
  const { ref, isVisible } = useScrollReveal();
  return (
    <div ref={ref} className={`text-center py-6 transition-all duration-1000 ${isVisible ? "opacity-40" : "opacity-0"}`}>
      <p className="font-body text-xm text-warm-dim/90 italic">
        Aaj agar kisi ne nahi kaha ho toh...tum bahut accha kar rahe ho,तुम हुस्न परी, तुम जाने जहाँ, तुम सबसे हसीं, तुम सबसे जवाँ
      </p>
    </div>
  );
};

const EndingSection = () => {
  const { ref, isVisible } = useScrollReveal(0.3);
  return (
    <section ref={ref} className="min-h-[50vh] flex items-center justify-center px-6 relative">
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[300px] h-[300px] rounded-full bg-glow/8 blur-[80px]" />
      <div className="absolute top-1/4 right-1/4 w-[200px] h-[200px] rounded-full bg-glow-tertiary/5 blur-[60px]" />
      <div
        className={`text-center space-y-6 max-w-3xl mx-auto transition-all duration-1000 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <p className="font-heading text-3xl md:text-4xl text-warm-bright font-light glow-text">
          Always rooting for you and will anytime be एक ख़याल की दूरी पर.❤️
        </p>
        <p className="font-heading text-xl md:text-3xl text-warm-dim font-light">
          And hamesha keeping you in my prayers🧿🌟.
        </p>
      </div>
    </section>
  );
};

const Index = () => {
  const [started, setStarted] = useState(false);

  if (!started) {
    return (
      <div className="relative min-h-screen">
        <FloatingParticles />
        <div className="relative z-10 min-h-screen">
          <LandingSection onOpen={() => setStarted(true)} />
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen">
      <FloatingParticles />

      <div className="relative z-10">
      {/* Acknowledge Feelings */}
      <section className="min-h-screen flex items-center justify-center px-6 py-20">
        <div className="max-w-2xl mx-auto text-center">
          <RevealLines
            lines={[
              "I know it's a lot going on within you.",
              "This is something to cheer you up and brings a smile to your face...",
              "Hope you feel little more relaxed , take a deep breath and keep scrolling down.",
            ]}
            highlight={[2]}
          />
        </div>
      </section>

      {/* Recognizing Effort */}
      <section className="min-h-screen flex items-center justify-center px-6 py-20">
        <div className="max-w-2xl mx-auto text-center">
          <RevealLines
            lines={[
              "I've seen you first hand working so hard.",
              "Tumhari consistency.",
              "Woh mehnat jiske baare mein tum khud bhi itna nhi bolti hogi and itni mehnat main toh kabhi nhi soch sakta krne ka and you still do it.",
              "Mushkil dinon mein bhi tune ruka nahi, this is what makes you special and unique.",
            ]}
            highlight={[0, 3]}
          />
        </div>
      </section>

      {/* Image Section */}
      <ImageSection />

      {/* Reassurance */}
      <section className="min-h-screen flex items-center justify-center px-6 py-20">
        <div className="max-w-2xl mx-auto text-center">
          <RevealLines
            lines={[
              "Yeh exam ki tayyari toh you are doing very well and you know it.",
              "Man toh upar neeche hota rehta and yeh bas ek part and parcel of the process hai.",
              "I know tu pressure nhi leti and that's very great.",
            ]}
            highlight={[0]}
          />
        </div>
      </section>

      {/* Stress Button */}
      <StressButton />

      {/* Final Message */}
      <section className="min-h-screen flex items-center justify-center px-6 py-20">
        <div className="max-w-2xl mx-auto text-center">
          <RevealLines
            lines={[
              "Perfect hona zaroori nahi hai.",
              "Bas jao, apna best do.",
              "Aur sach mein, wahi kaafi hai.",
            ]}
            highlight={[2]}
          />
        </div>
      </section>

      <HiddenMessage />

      {/* Ending */}
      <EndingSection />

      <footer className="px-6 pb-8 text-center">
        <p className="font-body text-sm md:text-base text-warm-dim/80 italic">
         Aur bhi bahut cheeje add krni hai and improve karunga dheere dheere ye toh bas draft hai.Hope it stops your mind from exploding.
        </p>
      </footer>

      <div className="h-20" />
      </div>
    </div>
  );
};

export default Index;
