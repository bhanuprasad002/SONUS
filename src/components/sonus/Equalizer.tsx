export function Equalizer({ bars = 4, className = "" }: { bars?: number; className?: string }) {
  return (
    <div className={`flex h-4 items-end gap-[3px] ${className}`}>
      {Array.from({ length: bars }).map((_, i) => (
        <span
          key={i}
          className="eq-bar"
          style={{ animationDelay: `${i * 0.12}s`, animationDuration: `${0.7 + (i % 3) * 0.15}s` }}
        />
      ))}
    </div>
  );
}

export function Waveform({ className = "" }: { className?: string }) {
  const bars = 48;
  return (
    <div className={`flex h-16 items-center gap-[3px] ${className}`}>
      {Array.from({ length: bars }).map((_, i) => (
        <span
          key={i}
          className="w-[3px] rounded-full bg-gradient-to-t from-primary via-red-400 to-white"
          style={{
            height: `${20 + Math.abs(Math.sin(i * 0.55)) * 80}%`,
            opacity: 0.4 + Math.abs(Math.sin(i * 0.3)) * 0.6,
            animation: `eq-bar ${0.8 + (i % 5) * 0.12}s ease-in-out ${i * 0.03}s infinite`,
            transformOrigin: "center",
          }}
        />
      ))}
    </div>
  );
}
