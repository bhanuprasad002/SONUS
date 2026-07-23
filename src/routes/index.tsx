import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import {
  ChevronRight,
  Heart,
  ListMusic,
  Music2,
  Plus,
  Sparkles,
} from "lucide-react";

import { AppShell } from "@/components/sonus/AppShell";
import { GlassCard } from "@/components/sonus/GlassCard";
import { SearchBar } from "@/components/sonus/SearchBar";
import { Equalizer } from "@/components/sonus/Equalizer";
import ProtectedRoute from "@/components/ProtectedRoute";
import { useAuth } from "@/context/AuthContext";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "SONUS · Your Library" },
      {
        name: "description",
        content:
          "SONUS — a premium collaborative music streaming experience. Feel every beat, together.",
      },
      {
        property: "og:title",
        content: "SONUS · Feel Every Beat Together",
      },
      {
        property: "og:description",
        content:
          "A luxurious mobile music experience with collaborative Jams.",
      },
      {
        property: "og:type",
        content: "website",
      },
      {
        name: "twitter:card",
        content: "summary_large_image",
      },
    ],
  }),
  component: LibraryPage,
});

const shortcuts = [
  {
    title: "Import from Spotify",
    sub: "Sync your playlists",
    tint: "from-green-500/40 to-emerald-700/20",
    icon: ListMusic,
  },
  {
    title: "Audius Library",
    sub: "Web3 native music",
    tint: "from-fuchsia-500/40 to-red-600/20",
    icon: Sparkles,
  },
  {
    title: "Favorite Songs",
    sub: "428 tracks",
    tint: "from-red-500/50 to-black/40",
    icon: Heart,
  },
  {
    title: "Create Playlist",
    sub: "Start fresh",
    tint: "from-white/20 to-white/5",
    icon: Plus,
  },
];

const playlists = [
  {
    title: "Neon Nocturne",
    meta: "42 songs · Kaida",
    grad: "from-red-600 via-red-900 to-black",
  },
  {
    title: "After Hours",
    meta: "18 songs · You",
    grad: "from-red-500 via-black to-red-800",
  },
  {
    title: "Slow Burn",
    meta: "26 songs · Mira Vale",
    grad: "from-black via-red-900 to-red-500",
  },
  {
    title: "Static Bloom",
    meta: "31 songs · Odalys",
    grad: "from-red-700 via-black to-red-950",
  },
];

const recent = [
  {
    title: "Midnight Pulse",
    artist: "Kaida",
    playing: true,
  },
  {
    title: "Velvet Static",
    artist: "Odalys",
  },
  {
    title: "Crimson Tide",
    artist: "Neon Bloom",
  },
  {
    title: "Halo of Rust",
    artist: "Mira Vale",
  },
];

function LibraryPage() {
  const { user } = useAuth();

  return (
    <ProtectedRoute>
      <AppShell>
        <motion.header
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 flex items-center justify-between"
        >
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-white/40">
              Welcome back
            </p>

            <h1 className="mt-1 text-3xl font-bold tracking-tight text-gradient-red">
              {user?.displayName ?? "Your"}'s Library
            </h1>
          </div>

          {user?.photoURL ? (
            <img
              src={user.photoURL}
              alt="Profile"
              className="h-11 w-11 rounded-full border border-red-500 object-cover"
            />
          ) : (
            <div className="grid h-11 w-11 place-items-center rounded-full bg-gradient-to-br from-red-500 to-red-800 text-sm font-bold text-white red-glow">
              {user?.displayName?.charAt(0) ?? "U"}
            </div>
          )}
        </motion.header>

        <div className="mb-6">
          <SearchBar />
        </div>

        <section className="mb-8 grid grid-cols-2 gap-3">
          {shortcuts.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 * i }}
              whileTap={{ scale: 0.97 }}
            >
              <GlassCard
                className={`relative h-24 overflow-hidden bg-gradient-to-br ${s.tint} p-4`}
              >
                <s.icon className="mb-2 h-5 w-5 text-white" />
                <p className="text-[13px] font-semibold leading-tight text-white">
                  {s.title}
                </p>
                <p className="text-[11px] text-white/60">{s.sub}</p>
              </GlassCard>
            </motion.div>
          ))}
        </section>

        <section className="mb-8">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-white">
              My Playlists
            </h2>

            <button className="flex items-center gap-1 text-xs text-white/50">
              See all
              <ChevronRight className="h-3 w-3" />
            </button>
          </div>

          <div className="-mx-5 flex gap-4 overflow-x-auto px-5 pb-2">
            {playlists.map((p, i) => (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.05 * i }}
                whileHover={{ y: -4 }}
                className="w-40 shrink-0"
              >
                <div
                  className={`relative aspect-square overflow-hidden rounded-2xl bg-gradient-to-br ${p.grad} shadow-[0_20px_40px_-20px_rgba(220,38,38,0.6)]`}
                >
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.25),transparent_60%)]" />

                  <Music2 className="absolute right-3 top-3 h-4 w-4 text-white/60" />

                  {i === 0 && (
                    <div className="absolute bottom-3 left-3 flex items-center gap-1.5 rounded-full glass px-2 py-1">
                      <Equalizer bars={3} className="h-3" />
                      <span className="text-[10px] font-medium text-white">
                        Playing
                      </span>
                    </div>
                  )}
                </div>

                <p className="mt-3 text-sm font-semibold text-white">
                  {p.title}
                </p>

                <p className="text-xs text-white/50">{p.meta}</p>
              </motion.div>
            ))}
          </div>
        </section>

        <section>
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-white">
              Recently Played
            </h2>

            <button className="text-xs text-white/50">Shuffle</button>
          </div>

          <GlassCard className="p-2">
            {recent.map((t, i) => (
              <Link
                key={t.title}
                to="/jams/$id"
                params={{ id: "featured" }}
                className="flex items-center gap-3 rounded-2xl p-3 transition hover:bg-white/5"
              >
                <div
                  className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br ${
                    i % 2
                      ? "from-red-700 to-black"
                      : "from-black to-red-800"
                  }`}
                >
                  <Music2 className="h-4 w-4 text-white/70" />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-white">
                    {t.title}
                  </p>

                  <p className="truncate text-xs text-white/50">
                    {t.artist}
                  </p>
                </div>

                {t.playing ? (
                  <Equalizer bars={4} />
                ) : (
                  <span className="text-xs text-white/40">3:24</span>
                )}
              </Link>
            ))}
          </GlassCard>
        </section>
      </AppShell>
    </ProtectedRoute>
  );
}