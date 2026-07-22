import { createFileRoute } from "@tanstack/react-router";
import { motion } from "motion/react";
import { Award, Clock, Flame, Headphones, ListMusic, LogOut, Radio, Settings, Sparkles } from "lucide-react";
import { AppShell } from "@/components/sonus/AppShell";
import { GlassCard } from "@/components/sonus/GlassCard";

export const Route = createFileRoute("/profile")({
  head: () => ({
    meta: [
      { title: "SONUS · Profile" },
      { name: "description", content: "Your SONUS listening identity — stats, badges, and jam history." },
      { property: "og:title", content: "SONUS · Profile" },
      { property: "og:description", content: "Track your listening story on SONUS." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ProfilePage,
});

const stats = [
  { label: "Songs Played", value: "12,438", icon: Headphones },
  { label: "Playlists", value: "36", icon: ListMusic },
  { label: "Jams Joined", value: "84", icon: Radio },
  { label: "Hours Listened", value: "612", icon: Clock },
];

const badges = [
  { title: "Night Owl", desc: "500h after midnight", icon: Sparkles },
  { title: "Jam Host", desc: "Hosted 20+ jams", icon: Flame },
  { title: "Curator", desc: "10k playlist plays", icon: Award },
];

function ProfilePage() {
  return (
    <AppShell showPlayer={false}>
      <motion.header initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} className="mb-6 flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight text-gradient-red">Profile</h1>
        <button className="grid h-10 w-10 place-items-center rounded-full glass">
          <Settings className="h-4 w-4 text-white" />
        </button>
      </motion.header>

      <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }}>
        <GlassCard className="relative mb-6 overflow-hidden p-6 text-center">
          <div className="absolute -top-16 left-1/2 h-40 w-40 -translate-x-1/2 rounded-full bg-primary/40 blur-3xl" />
          <div className="relative mx-auto mb-4 h-24 w-24 rounded-full bg-gradient-to-br from-red-500 via-red-800 to-black p-[3px] red-glow">
            <div className="grid h-full w-full place-items-center rounded-full bg-background text-3xl font-bold text-white">
              KL
            </div>
          </div>
          <h2 className="text-xl font-bold text-white">Kai Lennox</h2>
          <p className="text-sm text-white/60">kai@sonus.fm</p>
          <div className="mt-3 flex items-center justify-center gap-2 text-xs text-white/50">
            <span>27 · Non-binary</span>
            <span>·</span>
            <span className="text-red-300">SONUS+ Member</span>
          </div>
        </GlassCard>
      </motion.div>

      <section className="mb-6 grid grid-cols-2 gap-3">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 * i }}
          >
            <GlassCard className="p-4">
              <s.icon className="mb-2 h-4 w-4 text-red-300" />
              <p className="text-2xl font-bold text-white">{s.value}</p>
              <p className="text-[11px] uppercase tracking-wider text-white/50">{s.label}</p>
            </GlassCard>
          </motion.div>
        ))}
      </section>

      <section className="mb-6">
        <h3 className="mb-3 text-lg font-semibold text-white">Achievements</h3>
        <div className="grid gap-3">
          {badges.map((b, i) => (
            <motion.div key={b.title} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.05 * i }}>
              <GlassCard className="flex items-center gap-4 p-4">
                <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-primary to-red-800 red-glow">
                  <b.icon className="h-5 w-5 text-white" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-white">{b.title}</p>
                  <p className="text-xs text-white/50">{b.desc}</p>
                </div>
                <span className="text-[10px] uppercase tracking-widest text-red-300">Unlocked</span>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </section>

      <button className="glass flex w-full items-center justify-center gap-2 rounded-2xl py-4 text-sm font-medium text-white/70 transition hover:text-white">
        <LogOut className="h-4 w-4" /> Sign out
      </button>
    </AppShell>
  );
}
