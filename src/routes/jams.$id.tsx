import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { ArrowLeft, Crown, Heart, MessageCircle, Send, Share2, ThumbsUp, Users } from "lucide-react";
import { useState } from "react";
import { AppShell } from "@/components/sonus/AppShell";
import { GlassCard } from "@/components/sonus/GlassCard";
import { Waveform } from "@/components/sonus/Equalizer";

export const Route = createFileRoute("/jams/$id")({
  head: () => ({
    meta: [
      { title: "SONUS · Live Jam" },
      { name: "description", content: "You're inside a live SONUS Jam. Queue, chat, and vote in real time." },
      { property: "og:title", content: "SONUS · Live Jam" },
      { property: "og:description", content: "Collaborative listening with real-time queue and chat." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: JamRoom,
});

const queue = [
  { title: "Halo of Rust", artist: "Mira Vale", votes: 24, up: true },
  { title: "Static Bloom", artist: "Odalys", votes: 18 },
  { title: "Crimson Tide", artist: "Neon Bloom", votes: 12 },
  { title: "Velvet Static", artist: "Kaida", votes: 9 },
];

const chat = [
  { who: "Kaida", msg: "This part 🔥🔥", host: true },
  { who: "Odalys", msg: "Queue Halo of Rust next pls" },
  { who: "You", msg: "voted 👍", me: true },
  { who: "Mira", msg: "cinema" },
];

function JamRoom() {
  const { id } = Route.useParams();
  const [message, setMessage] = useState("");

  return (
    <AppShell showPlayer={false}>
      <motion.header initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-6 flex items-center justify-between">
        <Link to="/jams" className="grid h-10 w-10 place-items-center rounded-full glass">
          <ArrowLeft className="h-4 w-4 text-white" />
        </Link>
        <div className="text-center">
          <p className="text-[10px] uppercase tracking-[0.3em] text-red-300">Live Jam</p>
          <p className="text-sm font-semibold text-white">Late Night Drive</p>
        </div>
        <button className="grid h-10 w-10 place-items-center rounded-full glass">
          <Share2 className="h-4 w-4 text-white" />
        </button>
      </motion.header>

      <motion.section
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="mb-6 flex flex-col items-center"
      >
        <div className="relative mb-6 aspect-square w-64">
          <div className="absolute inset-0 rounded-full bg-primary/40 blur-3xl" />
          <div className="spin-slow absolute inset-0 rounded-full bg-gradient-to-br from-red-500 via-red-900 to-black shadow-[0_30px_80px_-20px_rgba(220,38,38,0.7)]">
            <div className="absolute inset-6 rounded-full bg-[conic-gradient(from_0deg,#000,#450a0a,#000,#7f1d1d,#000)]" />
            <div className="absolute inset-16 rounded-full bg-gradient-to-br from-red-500 to-red-900" />
            <div className="absolute left-1/2 top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-black ring-4 ring-white/20" />
          </div>
        </div>
        <h2 className="text-2xl font-bold text-white">Midnight Pulse</h2>
        <p className="mt-1 text-sm text-white/60">Kaida · Nocturne EP</p>

        <Waveform className="mt-6 w-full" />
        <div className="mt-2 flex w-full items-center justify-between text-[11px] text-white/50">
          <span>1:24</span>
          <span>3:52</span>
        </div>
      </motion.section>

      <GlassCard className="mb-6 flex items-center gap-3 p-3">
        <div className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-primary to-red-800 text-xs font-bold text-white">K</div>
        <div className="min-w-0 flex-1">
          <p className="flex items-center gap-1.5 text-sm font-semibold text-white">
            Kaida <Crown className="h-3 w-3 text-red-300" />
          </p>
          <p className="text-[11px] text-white/50">Hosting · Jam {id}</p>
        </div>
        <div className="flex -space-x-2">
          {["#dc2626", "#7f1d1d", "#450a0a"].map((c, i) => (
            <div key={i} className="h-7 w-7 rounded-full border-2 border-background" style={{ background: c }} />
          ))}
        </div>
        <span className="ml-1 flex items-center gap-1 text-xs text-white/60">
          <Users className="h-3 w-3" /> 128
        </span>
      </GlassCard>

      <section className="mb-6">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-base font-semibold text-white">Up Next</h3>
          <span className="text-xs text-white/50">Vote to reorder</span>
        </div>
        <GlassCard className="p-2">
          {queue.map((q, i) => (
            <div key={q.title} className="flex items-center gap-3 rounded-2xl p-3 transition hover:bg-white/5">
              <span className="w-4 text-center text-xs text-white/40">{i + 1}</span>
              <div className={`grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br ${i % 2 ? "from-red-700 to-black" : "from-black to-red-800"}`}>
                <Heart className="h-3.5 w-3.5 text-white/70" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-white">{q.title}</p>
                <p className="truncate text-xs text-white/50">{q.artist}</p>
              </div>
              <button className={`flex items-center gap-1 rounded-full px-2.5 py-1.5 text-xs font-medium transition ${q.up ? "bg-primary/20 text-red-300" : "bg-white/5 text-white/60"}`}>
                <ThumbsUp className="h-3 w-3" /> {q.votes}
              </button>
            </div>
          ))}
        </GlassCard>
      </section>

      <section className="mb-8">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="flex items-center gap-2 text-base font-semibold text-white">
            <MessageCircle className="h-4 w-4" /> Live Chat
          </h3>
          <span className="text-xs text-white/50">Mira is typing…</span>
        </div>
        <GlassCard className="p-4">
          <div className="mb-4 flex flex-col gap-3">
            {chat.map((c, i) => (
              <div key={i} className={`flex gap-2 ${c.me ? "flex-row-reverse" : ""}`}>
                {!c.me && (
                  <div className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-gradient-to-br from-red-600 to-black text-[10px] font-bold text-white">
                    {c.who[0]}
                  </div>
                )}
                <div className={`max-w-[75%] rounded-2xl px-3.5 py-2 text-sm ${c.me ? "bg-gradient-to-br from-primary to-red-500 text-white" : "bg-white/[0.08] text-white"}`}>
                  {!c.me && (
                    <p className="mb-0.5 flex items-center gap-1 text-[10px] font-semibold text-red-300">
                      {c.who}
                      {c.host && <Crown className="h-2.5 w-2.5" />}
                    </p>
                  )}
                  {c.msg}
                </div>
              </div>
            ))}
          </div>
          <div className="flex items-center gap-2 rounded-full bg-white/5 px-4 py-2">
            <input
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Send a reaction…"
              className="min-w-0 flex-1 bg-transparent text-sm text-white placeholder:text-white/40 focus:outline-none"
            />
            <div className="flex gap-1 text-base">
              {["🔥", "❤️", "🎧"].map((e) => (
                <button key={e} className="rounded-full px-1.5 hover:scale-110">{e}</button>
              ))}
            </div>
            <button className="grid h-8 w-8 place-items-center rounded-full bg-gradient-to-br from-primary to-red-500 text-white">
              <Send className="h-3.5 w-3.5" />
            </button>
          </div>
        </GlassCard>
      </section>
    </AppShell>
  );
}
