import { Link, useRouterState } from "@tanstack/react-router";
import { Library, Radio, User } from "lucide-react";
import { motion } from "motion/react";

const tabs = [
  { to: "/", label: "Library", icon: Library },
  { to: "/jams", label: "Jams", icon: Radio },
  { to: "/profile", label: "Profile", icon: User },
] as const;

export function FloatingNavbar() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  return (
    <nav className="pointer-events-none fixed bottom-4 left-1/2 z-50 w-[min(92vw,420px)] -translate-x-1/2">
      <div className="glass-strong pointer-events-auto flex items-center justify-between rounded-full p-1.5 shadow-[0_20px_60px_-20px_rgba(220,38,38,0.5)]">
        {tabs.map((tab) => {
          const active =
            tab.to === "/"
              ? pathname === "/"
              : pathname.startsWith(tab.to);
          const Icon = tab.icon;
          return (
            <Link
              key={tab.to}
              to={tab.to}
              className="relative flex flex-1 items-center justify-center gap-2 rounded-full px-4 py-3 text-sm font-medium transition-colors"
            >
              {active && (
                <motion.span
                  layoutId="nav-active"
                  className="absolute inset-0 rounded-full bg-gradient-to-br from-primary to-red-500 red-glow"
                  transition={{ type: "spring", stiffness: 400, damping: 32 }}
                />
              )}
              <span className={`relative z-10 flex items-center gap-2 ${active ? "text-white" : "text-white/60"}`}>
                <Icon className="h-4 w-4" strokeWidth={2.4} />
                <span className="text-[13px]">{tab.label}</span>
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
