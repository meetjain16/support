const colors = [
  'bg-white/35',
  'bg-glow/55',
  'bg-glow-soft/45',
  'bg-glow-secondary/45',
  'bg-glow-tertiary/40',
];

const FloatingParticles = () => {
  return (
    <div
      className="fixed inset-0 pointer-events-none z-[1] overflow-hidden"
      aria-hidden
    >
      {[...Array(36)].map((_, i) => (
        <div
          key={i}
          className={`absolute rounded-full ${colors[i % colors.length]} animate-float blur-[0.5px] shadow-[0_0_10px_rgba(255,255,255,0.25)]`}
          style={{
            width: `${4 + Math.random() * 8}px`,
            height: `${4 + Math.random() * 8}px`,
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 8}s`,
            animationDuration: `${8 + Math.random() * 6}s`,
          }}
        />
      ))}
    </div>
  );
};

export default FloatingParticles;
