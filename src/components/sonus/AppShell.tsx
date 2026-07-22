import type { ReactNode } from "react";
import { FloatingNavbar } from "./FloatingNavbar";
import { FloatingPlayer } from "./FloatingPlayer";
import { Particles } from "./Particles";

export function AppShell({ children, showPlayer = true }: { children: ReactNode; showPlayer?: boolean }) {
  return (
    <div className="relative min-h-screen">
      <div className="ambient-bg" />
      <Particles />
      <main className="relative z-10 mx-auto w-full max-w-[480px] px-5 pb-44 pt-8">
        {children}
      </main>
      {showPlayer && <FloatingPlayer />}
      <FloatingNavbar />
    </div>
  );
}
