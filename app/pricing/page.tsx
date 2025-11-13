import Link from 'next/link';
import { Check } from 'lucide-react';

export default function PricingPage() {
  return (
    <div className="container mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold text-center mb-10">Pricing</h1>
      <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
        <div className="glass rounded-2xl p-6">
          <div className="text-sm text-white/60 mb-2">Free</div>
          <div className="text-3xl font-semibold mb-4">$0</div>
          <ul className="space-y-2 text-sm">
            <li className="flex items-center gap-2"><Check className="h-4 w-4 text-neon-blue"/> Watermarked export</li>
            <li className="flex items-center gap-2"><Check className="h-4 w-4 text-neon-blue"/> Live preview</li>
            <li className="flex items-center gap-2"><Check className="h-4 w-4 text-neon-blue"/> Basic styles</li>
          </ul>
          <div className="mt-6">
            <Link href="/dashboard" className="btn-secondary w-full">Start free</Link>
          </div>
        </div>
        <div className="glass rounded-2xl p-6 border border-neon-blue/30">
          <div className="text-sm text-white/60 mb-2">Premium</div>
          <div className="text-3xl font-semibold mb-4">$9<span className="text-base text-white/60">/mo</span></div>
          <ul className="space-y-2 text-sm">
            <li className="flex items-center gap-2"><Check className="h-4 w-4 text-neon-blue"/> No watermark</li>
            <li className="flex items-center gap-2"><Check className="h-4 w-4 text-neon-blue"/> HD export</li>
            <li className="flex items-center gap-2"><Check className="h-4 w-4 text-neon-blue"/> Priority templates</li>
          </ul>
          <div className="mt-6">
            <form action="/api/create-checkout-session" method="POST">
              <button className="btn-primary w-full" type="submit">Go Premium</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
