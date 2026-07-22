import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { Crown, Plus, Radio, Users, Volume2 } from "lucide-react";
import { AppShell } from "@/components/sonus/AppShell";
import { GlassCard } from "@/components/sonus/GlassCard";
import { Equalizer } from "@/components/sonus/Equalizer";

export const Route = createFileRoute("/jams")({
  head: () => ({
    meta: [
      { title: "SONUS · Jams — Listen Together" },
      { name: "description", content: "Start a Host or Collaborative Jam and share the moment with your people." },
      { property: "og:title", content: "SONUS · Jams" },
      { property: "og:description", content: "Live collaborative listening rooms with queue voting and chat." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: JamsPage,
});

const activeJams = [
  { id: "featured", title: "Late Night Drive", host: "Kaida", listeners: 128, mode: "Host" },
  { id: "collab-1", title: "Open Decks", host: "Odalys", listeners: 42, mode: "Collab" },
  { id: "collab-2", title: "Rooftop Sessions", host: "Mira", listeners: 87, mode: "Host" },
];

function JamsPage() {
  return (
    <AppShell>
      <motion.header initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
        <p className="text-xs uppercase tracking-[0.3em] text-white/40">Feel every beat</p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight text-gradient-red">Jams</h1>
      </motion.header>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <GlassCard className="relative overflow-hidden p-6">
          <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-primary/40 blur-3xl" />
          <p className="text-xs uppercase tracking-widest text-red-300">New Jam</p>
          <h2 className="mt-2 text-2xl font-bold text-white">Start something loud</h2>
          <p className="mt-1 text-sm text-white/60">Choose your energy. Invite your people.</p>
          <button className="mt-4 flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-red-500 px-5 py-3 text-sm font-semibold text-white red-glow transition-transform hover:scale-[1.02]">
            <Plus className="h-4 w-4" /> Create New Jam
          </button>
        </GlassCard>
      </motion.div>

      <div className="mb-8 grid gap-3">
        <ModeCard
          icon={Crown}
          title="Host Mode"
          desc="Only the host controls playback. Members tune in."
          tint="from-primary/40 via-red-700/20 to-transparent"
          accent="text-red-300"
        />
        <ModeCard
          icon={Users}
          title="Collaborative"
          desc="Everyone adds songs. Queue voting decides what's next."
          tint="from-white/25 via-white/5 to-transparent"
          accent="text-white"
        />
      </div>

      <section className="mb-8">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-white">Active Jams</h2>
          <span className="flex items-center gap-1.5 text-xs text-red-300">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-red-500" /> Live
          </span>
        </div>
        <div className="grid gap-3">
          {activeJams.map((j, i) => (
            <motion.div key={j.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 * i }}>
              <Link to="/jams/$id" params={{ id: j.id }}>
                <GlassCard className="flex items-center gap-4 p-4 transition hover:bg-white/[0.09]">
                  <div className="relative grid h-14 w-14 shrink-0 place-items-center overflow-hidden rounded-2xl bg-gradient-to-br from-red-600 via-red-900 to-black">
                    <Radio className="h-5 w-5 text-white" />
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.3),transparent_60%)]" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <p className="truncate text-sm font-semibold text-white">{j.title}</p>
                      <span className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${j.mode === "Host" ? "bg-primary/20 text-red-300" : "bg-white/10 text-white"}`}>{j.mode}</span>
                    </div>
                    <p className="mt-0.5 flex items-center gap-2 text-xs text-white/50">
                      <span>hosted by {j.host}</span>
                      <span>·</span>
                      <Volume2 className="h-3 w-3" /> {j.listeners}
                    </p>
                  </div>
                  <Equalizer bars={4} />
                </GlassCard>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-3 text-lg font-semibold text-white">Suggested Public Jams</h2>
        <div className="-mx-5 flex gap-4 overflow-x-auto px-5 pb-2">
          {["Crimson Room", "Slow Bloom", "Static Diner", "Neon Church"].map((t, i) => (
            <div key={t} className="w-44 shrink-0">
              <div className={`relative aspect-[4/5] overflow-hidden rounded-3xl bg-gradient-to-br ${i % 2 ? "from-red-600 to-black" : "from-black via-red-900 to-red-500"} shadow-[0_20px_40px_-20px_rgba(220,38,38,0.6)]`}>
                <div className="absolute inset-x-3 bottom-3 glass rounded-2xl p-3">
                  <p className="text-sm font-semibold text-white">{t}</p>
                  <p className="mt-0.5 flex items-center gap-1 text-[11px] text-white/60">
                    <Users className="h-3 w-3" /> {40 + i * 27} listeners
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </AppShell>
  );
}

function ModeCard({
  icon: Icon,
  title,
  desc,
  tint,
  accent,
}: {
  icon: typeof Crown;
  title: string;
  desc: string;
  tint: string;
  accent: string;
}) {
  return (
    <motion.button
      whileTap={{ scale: 0.98 }}
      whileHover={{ y: -2 }}
      className={`glass relative w-full overflow-hidden rounded-3xl bg-gradient-to-br ${tint} p-5 text-left`}
    >
      <div className="flex items-start gap-4">
        <div className={`grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-white/10 ${accent}`}>
          <Icon className="h-5 w-5" />
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-base font-semibold text-white">{title}</p>
          <p className="mt-1 text-xs text-white/60">{desc}</p>
        </div>
      </div>
    </motion.button>
  );
}
