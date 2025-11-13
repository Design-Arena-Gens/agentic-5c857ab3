import Stripe from 'stripe';
import { NextResponse } from 'next/server';

export async function POST() {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) {
    return NextResponse.json({ url: '/pricing?error=missing_stripe' }, { status: 200 });
  }
  const stripe = new Stripe(key, { apiVersion: '2024-06-20' });
  const origin = process.env.NEXT_PUBLIC_SITE_URL || 'https://agentic-5c857ab3.vercel.app';
  const priceId = process.env.STRIPE_PRICE_ID;

  const session = await stripe.checkout.sessions.create({
    mode: 'subscription',
    payment_method_types: ['card'],
    line_items: priceId ? [{ price: priceId, quantity: 1 }] : [{ price_data: { currency: 'usd', product_data: { name: 'AI Reels Maker Premium' }, unit_amount: 900, recurring: { interval: 'month' } }, quantity: 1 }],
    success_url: `${origin}/dashboard?upgraded=1`,
    cancel_url: `${origin}/pricing`
  });
  if (!session.url) return NextResponse.json({ error: 'no_url' }, { status: 500 });
  return NextResponse.redirect(session.url, { status: 303 });
}
