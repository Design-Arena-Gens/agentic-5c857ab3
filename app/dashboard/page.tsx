"use client";
import { useEffect, useMemo, useRef, useState } from 'react';
import { Play, Download, Sparkles, Mic, Music, ImageIcon, Wand2 } from 'lucide-react';
import Link from 'next/link';
import { VideoRenderer } from '@/components/video/VideoRenderer';
import { usePremium } from '@/lib/premium';

export default function DashboardPage() {
  const [script, setScript] = useState<string>("Top 3 productivity hacks in 15 seconds. 1) Use the 2-minute rule. 2) Time block your deep work. 3) Batch similar tasks to reduce context switching.");
  const [style, setStyle] = useState<'trending'|'cinematic'|'tech'|'meme'>('trending');
  const [status, setStatus] = useState<string>('Idle');
  const [isRendering, setIsRendering] = useState(false);
  const [blobUrl, setBlobUrl] = useState<string|undefined>();
  const premium = usePremium();

  const handleRender = async () => {
    setStatus('Generating visuals and timing...');
    setIsRendering(true);
    const { url } = await VideoRenderer.render({
      text: script,
      style,
      watermark: !premium,
      resolution: premium ? '1080x1920' : '720x1280',
      durationSeconds: 15,
      music: 'trending'
    }, (s) => setStatus(s));
    setBlobUrl(url);
    setIsRendering(false);
    setStatus('Done');
  };

  return (
    <div className="container mx-auto px-4 py-10 grid lg:grid-cols-[1fr_380px] gap-6">
      <div className="space-y-4">
        <div className="glass rounded-2xl p-4">
          <div className="flex items-center justify-between mb-2">
            <h2 className="font-semibold">Live Preview</h2>
            <div className="text-xs text-white/60">{status}</div>
          </div>
          <div className="aspect-[9/16] w-full max-w-[360px] mx-auto bg-black/60 rounded-xl overflow-hidden border border-white/10">
            {blobUrl ? (
              <video src={blobUrl} controls className="w-full h-full" />
            ) : (
              <div className="w-full h-full grid place-items-center text-white/40">Your video will appear here</div>
            )}
          </div>
        </div>

        <div className="flex gap-3">
          <button onClick={handleRender} disabled={isRendering} className="btn-primary disabled:opacity-50">
            <Play className="h-4 w-4 mr-2"/> Generate Preview
          </button>
          {blobUrl && (
            <a download="ai-reel.webm" href={blobUrl} className="btn-secondary">
              <Download className="h-4 w-4 mr-2"/> Download
            </a>
          )}
        </div>
      </div>

      <div className="space-y-4">
        <div className="glass rounded-2xl p-4 space-y-3">
          <label className="text-sm font-medium">Script or Idea</label>
          <textarea value={script} onChange={(e)=>setScript(e.target.value)} rows={8} className="w-full glass rounded-xl p-3 outline-none" placeholder="Paste your script or idea..." />
        </div>

        <div className="glass rounded-2xl p-4 space-y-3">
          <label className="text-sm font-medium">Style</label>
          <div className="grid grid-cols-2 gap-2">
            {(['trending','cinematic','tech','meme'] as const).map((s)=> (
              <button key={s} onClick={()=>setStyle(s)} className={`rounded-xl p-3 border ${style===s? 'border-neon-blue bg-neon-blue/10': 'border-white/10 hover:bg-white/5'}`}>
                <div className="capitalize">{s}</div>
              </button>
            ))}
          </div>
        </div>

        <div className="glass rounded-2xl p-4 space-y-3">
          <div className="text-sm font-medium">What you get</div>
          <div className="flex flex-col gap-2 text-sm text-white/70">
            <div className="flex items-center gap-2"><Mic className="h-4 w-4"/> AI voiceover</div>
            <div className="flex items-center gap-2"><Music className="h-4 w-4"/> Auto music</div>
            <div className="flex items-center gap-2"><ImageIcon className="h-4 w-4"/> Stock visuals</div>
            <div className="flex items-center gap-2"><Wand2 className="h-4 w-4"/> Templates updated daily</div>
          </div>
        </div>

        <div className="glass rounded-2xl p-4">
          <div className="text-xs text-white/60">Ads (Free tier)</div>
          <div className="mt-2 h-24 rounded-xl bg-white/5 grid place-items-center text-white/40 text-sm">Your AdSense slot here</div>
        </div>
      </div>
    </div>
  );
}
