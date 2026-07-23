import { createFileRoute } from "@tanstack/react-router";
import { motion } from "motion/react";
import { GlassCard } from "@/components/sonus/GlassCard";
import { Waveform } from "@/components/sonus/Equalizer";
import { Particles } from "@/components/sonus/Particles";
import { useNavigate } from "@tanstack/react-router";
import { signInWithGoogle } from "@/firebase/auth";
import { createUserDocument } from "@/firebase/firestore";
import { useAuth } from "@/context/AuthContext";
import { useEffect } from "react";


export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [
      { title: "SONUS · Sign in" },
      { name: "description", content: "Sign in to SONUS — Feel Every Beat Together." },
      { property: "og:title", content: "SONUS · Sign in" },
      { property: "og:description", content: "Enter the collaborative listening experience." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AuthPage,
});

  function AuthPage() {
  const navigate = useNavigate();
  const { user, loading } = useAuth();
useEffect(() => {
  if (!loading && user) {
    navigate({ to: "/" });
  }
}, [user, loading, navigate]);
const handleGoogleLogin = async () => {
  try {
    const result = await signInWithGoogle();

    await createUserDocument(result.user);

    navigate({ to: "/" });
  } catch (error: any) {
  console.error(error);
  alert(error.code + "\n\n" + error.message);
}
};
  return (
    <div className="relative flex min-h-screen items-center justify-center px-5">
      <div className="ambient-bg" />
      <Particles count={30} />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 w-full max-w-sm"
      >
        <div className="mb-8 text-center">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.1 }}
          >
            <h1 className="text-6xl font-black tracking-tight text-gradient-red">SONUS</h1>
          </motion.div>
          <Waveform className="mx-auto mt-4 w-40" />
          <p className="mt-6 text-base font-medium text-white/80">Feel Every Beat Together.</p>
        </div>

        <GlassCard className="p-6">
          <h2 className="text-lg font-semibold text-white">Welcome back</h2>
          <p className="mt-1 text-sm text-white/60">Sign in to continue your listening story.</p>

          <button
  onClick={handleGoogleLogin} className="mt-6 flex w-full items-center justify-center gap-3 rounded-2xl bg-white px-4 py-3.5 text-sm font-semibold text-black transition-transform hover:scale-[1.01]">
            <svg className="h-4 w-4" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.5 12.3c0-.8-.1-1.5-.2-2.2H12v4.2h5.9c-.3 1.4-1 2.6-2.2 3.4v2.8h3.6c2.1-2 3.2-4.8 3.2-8.2z"/>
              <path fill="#34A853" d="M12 23c2.9 0 5.4-1 7.2-2.6l-3.6-2.8c-1 .7-2.3 1.1-3.7 1.1-2.8 0-5.2-1.9-6.1-4.5H2.1v2.8C3.9 20.6 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.9 14.2c-.2-.7-.4-1.4-.4-2.2s.1-1.5.4-2.2V7H2.1C1.4 8.5 1 10.2 1 12s.4 3.5 1.1 5l3.8-2.8z"/>
              <path fill="#EA4335" d="M12 5.4c1.6 0 3 .5 4.1 1.6l3.1-3.1C17.4 2.1 14.9 1 12 1 7.7 1 3.9 3.4 2.1 7l3.8 2.8c.9-2.6 3.3-4.4 6.1-4.4z"/>
            </svg>
            Continue with Google
          </button>


          <p className="mt-5 text-center text-[11px] text-white/40">
            By continuing you agree to our Terms & Privacy.
          </p>
        </GlassCard>
      </motion.div>
    </div>
  );
}
