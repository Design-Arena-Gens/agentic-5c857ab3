import Stripe from 'stripe';
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  const key = process.env.STRIPE_SECRET_KEY;
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!key || !secret) {
    return NextResponse.json({ ok: true });
  }
  const stripe = new Stripe(key, { apiVersion: '2024-06-20' });
  const sig = request.headers.get('stripe-signature') as string;
  const body = await request.text();

  try {
    const event = stripe.webhooks.constructEvent(body, sig, secret);
    switch (event.type) {
      case 'checkout.session.completed':
        // In a real app, mark user as premium here
        break;
      default:
        break;
    }
    return NextResponse.json({ received: true });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 400 });
  }
}
