export function Particles({ count = 18 }: { count?: number }) {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {Array.from({ length: count }).map((_, i) => (
        <span
          key={i}
          className="particle"
          style={{
            left: `${(i * 53) % 100}%`,
            bottom: `-10px`,
            animationDuration: `${8 + (i % 6) * 2}s`,
            animationDelay: `${(i % 5) * 1.4}s`,
            opacity: 0.4 + (i % 4) * 0.1,
          }}
        />
      ))}
    </div>
  );
}
