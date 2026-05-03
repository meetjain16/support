import { useScrollReveal } from "@/hooks/useScrollReveal";

interface Props {
  lines: string[];
  className?: string;
  highlight?: number[];
}

const RevealLines = ({ lines, className = "", highlight = [] }: Props) => {
  const { ref, isVisible } = useScrollReveal(0.2);

  return (
    <div ref={ref} className={`space-y-4 md:space-y-6 ${className}`}>
      {lines.map((line, i) => (
        <p
          key={i}
          className={`text-xl md:text-2xl lg:text-3xl font-heading font-light leading-relaxed transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          } ${highlight.includes(i) ? "text-warm-bright glow-text" : "text-warm-dim"}`}
          style={{ transitionDelay: isVisible ? `${i * 200}ms` : "0ms" }}
        >
          {line}
        </p>
      ))}
    </div>
  );
};

export default RevealLines;
