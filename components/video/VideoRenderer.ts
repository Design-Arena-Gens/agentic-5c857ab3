"use client";

export type RenderOptions = {
  text: string;
  style: 'trending'|'cinematic'|'tech'|'meme';
  durationSeconds: number;
  music: 'trending'|'cinematic'|'lofi'|'trap';
  watermark: boolean;
  resolution?: '720x1280'|'1080x1920';
};

function chunkSentences(text: string): string[] {
  const parts = text
    .split(/[\.\!\?\n]/)
    .map(p => p.trim())
    .filter(Boolean);
  return parts.slice(0, 6); // up to 6 scenes
}

async function renderCanvasTimeline(opts: RenderOptions, onStatus?: (s:string)=>void): Promise<Blob> {
  const res = opts.resolution || '720x1280';
  const [w,h] = res.split('x').map(n=>parseInt(n,10));
  const width = w || 720; // 9:16
  const height = h || 1280;
  const canvas = document.createElement('canvas');
  canvas.width = width; canvas.height = height;
  const ctx = canvas.getContext('2d')!;

  const stream = (canvas as any).captureStream ? (canvas as any).captureStream(30) : (canvas as any).captureStream?.();
  if (!stream) throw new Error('CaptureStream not supported');
  const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
  const dest = audioCtx.createMediaStreamDestination();
  const combined = new MediaStream([...stream.getVideoTracks(), ...dest.stream.getAudioTracks()]);
  const recorder = new MediaRecorder(combined, { mimeType: 'video/webm;codecs=vp9,opus' });
  const chunks: BlobPart[] = [];
  recorder.ondataavailable = (e) => chunks.push(e.data);
  const resultPromise = new Promise<Blob>((resolve) => {
    recorder.onstop = () => resolve(new Blob(chunks, { type: 'video/webm' }));
  });

  // Simple tone music bed (royalty-free generated)
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  gain.gain.value = 0.03; // quiet background
  osc.type = 'triangle';
  osc.frequency.value = opts.music === 'trap' ? 120 : opts.music === 'cinematic' ? 80 : 100;
  osc.connect(gain).connect(dest);

  const sentences = chunkSentences(opts.text);
  const perScene = Math.max(2, Math.floor(opts.durationSeconds / Math.max(1, sentences.length)));

  let start = 0;
  recorder.start();
  osc.start();

  const startTime = performance.now();

  const bgGradients = [
    ['#0ea5e9','#8b5cf6'],
    ['#06b6d4','#ec4899'],
    ['#22c55e','#06b6d4'],
  ];

  function drawFrame(now: number) {
    const t = (now - startTime) / 1000; // seconds
    const total = opts.durationSeconds;
    const sceneIndex = Math.min(sentences.length - 1, Math.floor(t / perScene));

    // Background animated gradient
    const g = ctx.createLinearGradient(0, 0, width, height);
    const grad = bgGradients[sceneIndex % bgGradients.length];
    g.addColorStop(0, grad[0]); g.addColorStop(1, grad[1]);
    ctx.fillStyle = g; ctx.fillRect(0, 0, width, height);

    // Glass card
    ctx.fillStyle = 'rgba(255,255,255,0.08)';
    ctx.strokeStyle = 'rgba(255,255,255,0.2)';
    const pad = 32;
    const cardW = width - pad*2; const cardH = height - pad*2;
    ctx.fillRect(pad, pad, cardW, cardH);
    ctx.strokeRect(pad, pad, cardW, cardH);

    // Ken Burns text
    const progress = (t % perScene) / perScene;
    const scale = 1.05 + 0.05 * Math.cos(progress * Math.PI * 2);
    ctx.save();
    ctx.translate(width/2, height/2);
    ctx.scale(scale, scale);
    ctx.translate(-width/2, -height/2);

    const text = sentences[sceneIndex] || '';
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const maxWidth = width - 120;
    let fontSize = 48;
    ctx.font = `800 ${fontSize}px Inter, ui-sans-serif`;
    
    // dynamic wrap
    function wrapAndDraw() {
      const words = text.split(' ');
      const lines: string[] = [];
      let line = '';
      for (const w of words) {
        const t = line ? line + ' ' + w : w;
        const m = ctx.measureText(t);
        if (m.width > maxWidth) { lines.push(line); line = w; } else { line = t; }
      }
      if (line) lines.push(line);
      const totalHeight = lines.length * (fontSize + 10);
      let y = height/2 - totalHeight/2;
      for (const ln of lines) {
        ctx.fillText(ln, width/2, y);
        y += fontSize + 10;
      }
    }
    wrapAndDraw();

    ctx.restore();

    // Watermark
    if (opts.watermark) {
      ctx.fillStyle = 'rgba(255,255,255,0.7)';
      ctx.font = 'bold 20px Inter, ui-sans-serif';
      ctx.textAlign = 'right';
      ctx.fillText('AI Reels Maker', width - 16, height - 16);
    }

    if (t < total) {
      requestAnimationFrame(drawFrame);
    } else {
      osc.stop();
      recorder.stop();
    }
  }

  onStatus?.('Rendering preview...');
  requestAnimationFrame(drawFrame);

  return await resultPromise;
}

export const VideoRenderer = {
  async render(opts: RenderOptions, onStatus?: (s:string)=>void): Promise<{ url: string; blob: Blob }>{
    const blob = await renderCanvasTimeline(opts, onStatus);
    const url = URL.createObjectURL(blob);
    return { blob, url };
  }
};
