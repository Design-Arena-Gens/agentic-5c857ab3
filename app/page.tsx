import Link from 'next/link';
import { Sparkles, Play, Zap, Download } from 'lucide-react';

export default function HomePage() {
  return (
    <div className="relative">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-neon-blue/10 via-transparent to-transparent" />
      <section className="container mx-auto px-4 py-20">
        <div className="max-w-3xl">
          <h1 className="text-4xl sm:text-6xl font-bold tracking-tight neon-text">
            Create viral Shorts, Reels, and TikToks with AI
          </h1>
          <p className="mt-6 text-lg text-white/70">
            Paste a script or idea. Get a ready-to-publish short video with AI voice, music, and visuals. Live preview, one-click download.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/dashboard" className="btn-primary">
              <Play className="h-4 w-4 mr-2" /> Generate Now
            </Link>
            <Link href="#features" className="btn-secondary">
              <Sparkles className="h-4 w-4 mr-2" /> See Features
            </Link>
          </div>
          <div className="mt-12 glass rounded-2xl p-4">
            <video className="w-full rounded-xl border border-white/10" autoPlay muted loop playsInline src="/demo.mp4" />
          </div>
        </div>
      </section>

      <section id="features" className="container mx-auto px-4 pb-20">
        <div className="grid sm:grid-cols-3 gap-4">
          <div className="glass rounded-2xl p-6">
            <h3 className="font-semibold">Auto Voice + Music</h3>
            <p className="text-white/70 mt-2 text-sm">AI voiceover, trending music styles, and beat-synced visuals.</p>
          </div>
          <div className="glass rounded-2xl p-6">
            <h3 className="font-semibold">Live Preview</h3>
            <p className="text-white/70 mt-2 text-sm">See results instantly. Edit timing and style before export.</p>
          </div>
          <div className="glass rounded-2xl p-6">
            <h3 className="font-semibold">One-Click Export</h3>
            <p className="text-white/70 mt-2 text-sm">Download MP4/WebM or share directly to socials.</p>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <div className="btn-secondary"><Zap className="h-4 w-4 mr-2" /> Daily templates</div>
          <div className="btn-secondary"><Download className="h-4 w-4 mr-2" /> HD export</div>
        </div>
      </section>
    </div>
  );
}
