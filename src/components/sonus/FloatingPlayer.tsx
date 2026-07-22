import { Heart, Pause, Play, SkipBack, SkipForward } from "lucide-react";
import { useState } from "react";
import { Equalizer } from "./Equalizer";

export function FloatingPlayer() {
  const [playing, setPlaying] = useState(true);

  return (
    <div className="pointer-events-none fixed bottom-24 left-1/2 z-40 w-[min(92vw,420px)] -translate-x-1/2">
      <div className="glass-strong pointer-events-auto flex items-center gap-3 rounded-2xl p-2.5 pr-4 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.9)]">
        <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl bg-gradient-to-br from-red-600 to-black">
          <div className={`absolute inset-0 ${playing ? "spin-slow" : ""}`}>
            <div className="absolute inset-2 rounded-full bg-gradient-to-br from-red-500 via-red-800 to-black" />
            <div className="absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-black" />
          </div>
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <p className="truncate text-sm font-semibold text-white">Midnight Pulse</p>
            <Equalizer bars={3} className="h-3" />
          </div>
          <p className="truncate text-[11px] text-white/50">Kaida · Nocturne EP</p>
        </div>
        <button className="rounded-full p-2 text-white/60 hover:text-white">
          <Heart className="h-4 w-4" />
        </button>
        <button className="rounded-full p-2 text-white/60 hover:text-white">
          <SkipBack className="h-4 w-4" />
        </button>
        <button
          onClick={() => setPlaying((p) => !p)}
          className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-primary to-red-500 red-glow text-white transition-transform hover:scale-105"
        >
          {playing ? <Pause className="h-4 w-4" /> : <Play className="ml-0.5 h-4 w-4" />}
        </button>
        <button className="rounded-full p-2 text-white/60 hover:text-white">
          <SkipForward className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
