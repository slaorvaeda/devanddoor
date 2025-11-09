export const navLinks = [
  { label: 'Features', href: '/features' },
  { label: 'Developers', href: '/developers' },
  { label: 'Company', href: '#company' },
  { label: 'Blog', href: '#blog' },
  { label: 'Changelog', href: '#changelog' },
];

export const tabs = [
  'Instant Reviews',
  'Credibility',
  'Advice',
  'Key Sessions',
  'Spaces',
  'Campaigns',
];

export const featureCards = [
  {
    title: 'KYC-Verified Credibility',
    description:
      'Every interaction is backed by verified identity while staying pseudonymous to the public.',
  },
  {
    title: 'Community Reviews & Discussions',
    description:
      'Join conversations behind any page and instantly see what the community is saying.',
  },
  {
    title: 'Creator Monetization',
    description:
      'Accept tips, lock premium content, and grow your audience with gated experiences.',
  },
  {
    title: 'Business Promotions & Analytics',
    description:
      'Claim your domain, respond to reviews, and access real-time insights to drive action.',
  },
  {
    title: 'Bot-Free Conversations',
    description:
      'AI-assisted moderation ensures authentic engagement and keeps spam out of your layer.',
  },
  {
    title: 'Credibility Scoring',
    description:
      'Build trust over time with measurable impact and showcase your verified influence.',
  },
];

export const pricingPlans = [
  {
    name: 'Pricing',
    price: '$0/mo',
    description: [
      'View discussions',
      'Join discussions',
      'Credibility Scoring',
      'Community by others',
    ],
    cta: 'Start free',
  },
  {
    name: 'Pro',
    price: '$79/mo',
    description: [
      'All Free features',
      'Monetization tools',
      'Insight analytics',
      'Custom Branding',
    ],
    cta: 'Upgrade now',
    isHighlighted: true,
  },
  {
    name: 'Business',
    price: '$149/mo',
    description: [
      'All Pro features',
      'AI chatbot',
      'Private workspaces',
      'Marketplace',
    ],
    cta: 'Upgrade now',
  },
];

export const footerColumns = [
  {
    title: 'Product',
    items: ['Features', 'Integrations', 'Security', 'FAQ', 'Pricing', 'Notes'],
  },
  {
    title: 'Company',
    items: ['About', 'Blog', 'Careers', 'Manifesto', 'Press'],
  },
  {
    title: 'Resources',
    items: ['Examples', 'Community', 'Docs', 'Guides'],
  },
  {
    title: 'Legal',
    items: ['Privacy', 'Terms', 'Security'],
  },
];

export const featureDetails = [
  {
    id: 'credibility-lab',
    label: 'Credibility Lab',
    headline: 'Turn every claim into a verifiable receipt.',
    description:
      'Drop screenshots, voice notes, or raw files into the layer. AI redacts sensitive data and auto-generates a proof summary your audience can trust.',
    image: '/feature-credibility.svg',
    bullets: [
      'Auto-redaction for PII + watermarks',
      'Timeline view for every receipt revision',
      'Shareable proof links with expiration controls',
    ],
  },
  {
    id: 'monetization-suite',
    label: 'Monetization Suite',
    headline: 'Ship premium rooms, office hours, and drop-tips in minutes.',
    description:
      'Gate high-signal discussions, launch limited-time drops, and accept tips without leaving the layer. Members pay once and unlock across your entire network.',
    image: '/feature-monetization.svg',
    bullets: [
      'Stripe & Razorpay payouts, instant settlements',
      'Smart gating with reputation + membership tiers',
      'Auto-renewing passes and one-off tips supported',
    ],
  },
  {
    id: 'ai-moderation',
    label: 'AI Moderation',
    headline: 'Keep bots out and high-trust voices centered.',
    description:
      'Adaptive moderation flags risky patterns before they publish. Route escalations to humans, auto-mute suspected accounts, and restore context in one click.',
    image: '/feature-moderation.svg',
    bullets: [
      'Behavioral fingerprinting to spot sockpuppets',
      'Policy playbooks tuned for your community',
      'One-click recovery for false positives',
    ],
  },
  {
    id: 'integrations',
    label: 'Integrations',
    headline: 'Connect to the tools you already love.',
    description:
      'Sync conversations to Notion, dispatch alerts in Discord, and push insights to your CRM. Flexible webhooks let you automate every workflow.',
    image: '/feature-integrations.svg',
    bullets: [
      'Out-of-the-box Notion, Airtable, Slack hooks',
      'Event bridge for custom CRMs and data lakes',
      'Realtime export API with signed requests',
    ],
  },
];

export const developerHeroMetrics = [
  { label: 'Avg. setup time', value: '12 mins' },
  { label: 'Requests / day', value: '2.6B' },
  { label: 'SDK installs', value: '43K+' },
];

export const developerHighlights = [
  {
    eyebrow: 'Real-time APIs',
    title: 'Stream live signals to every client.',
    description:
      'Webhooks, WebSockets, and server-sent events keep your layer synced in milliseconds. Reconcile edits, receipts, and moderation events instantly.',
    bullets: ['Event replay with automatic backfill', 'Replay dedupe and signature verification', 'Global edge fan-out'],
  },
  {
    eyebrow: 'Secure by default',
    title: 'Ship zero trust experiences from day one.',
    description:
      'Every endpoint uses scoped tokens, rotating secrets, and field-level access control. Audit every action with immutable trails.',
    bullets: ['Fine-grained role scopes', 'Vetted SDK secrets manager', 'Hardware-backed signing option'],
  },
  {
    eyebrow: 'Flexible data model',
    title: 'Model truth once, render anywhere.',
    description:
      'Use our GraphQL schema or REST resources to project reviews, claims, and conversations into any product surface.',
    bullets: ['Composable fragments', 'Schema stitching support', 'Typed clients for TypeScript & Kotlin'],
  },
];

export const developerBuildSteps = [
  {
    step: '01',
    title: 'Create an environment',
    description: 'Provision staging and production spaces with region-level controls, rate limits, and secret rotation.',
  },
  {
    step: '02',
    title: 'Wire the proof layer',
    description: 'Drop in the script tag, subscribe to the review_created event, and stream context into your UI.',
  },
  {
    step: '03',
    title: 'Automate trust loops',
    description: 'Trigger workflows for moderation, payouts, and CRM syncs with signed webhooks or serverless functions.',
  },
];

export const developerSDKs = [
  {
    name: 'JavaScript',
    badge: 'Browser & Node',
    description: 'Typed client with tree-shakeable imports and React hooks for declarative data fetching.',
  },
  {
    name: 'Python',
    badge: 'Async ready',
    description: 'Supports FastAPI, Flask, and Django with background task helpers and signature verification.',
  },
  {
    name: 'Kotlin',
    badge: 'Android & JVM',
    description: 'Suspend functions, Flow streams, and Retrofit adapters built in for mobile and server apps.',
  },
  {
    name: 'Go',
    badge: 'Microservices',
    description: 'Lightweight client with context-aware retries and automatic circuit-breaking.',
  },
];

export const developerResources = [
  {
    title: 'Quickstart',
    description: 'Launch your first space in under 10 minutes with copy-ready code samples.',
    ctaLabel: 'Run the template',
  },
  {
    title: 'API Reference',
    description: 'OpenAPI + GraphQL playgrounds, webhook schemas, and error catalogue in one place.',
    ctaLabel: 'View endpoints',
  },
  {
    title: 'Cookbook',
    description: 'Production patterns for gating, verification tiers, and advanced analytics exports.',
    ctaLabel: 'Browse recipes',
  },
  {
    title: 'Community',
    description: 'Join weekly build sessions, office hours, and get priority responses from our engineers.',
    ctaLabel: 'Meet developers',
  },
];

export const developerFaqs = [
  {
    question: 'How do I authenticate API requests?',
    answer: 'Use project-scoped keys with HMAC signatures. Our SDKs handle key rotation and replay protection automatically.',
  },
  {
    question: 'Do you support on-prem or private cloud?',
    answer: 'Yes. Enterprise plans deploy to your VPC with managed updates, audit tooling, and SLAs tuned to your compliance needs.',
  },
  {
    question: 'Can I extend the schema?',
    answer: 'Compose custom fields with our metadata builder or stitch our GraphQL schema into your existing gateway.',
  },
  {
    question: 'What sandbox limits should I expect?',
    answer: 'Sandbox handles 50K requests per day with burstable limits. Scale instantly by linking a billing profile.',
  },
];

export const developerCodeExamples = [
  {
    language: 'JavaScript',
    label: 'Next.js + Edge',
    code: `import { LayerClient } from '@cogito/js';
import { NextResponse } from 'next/server';

const client = new LayerClient({
  projectId: process.env.COGITO_PROJECT_ID!,
  secret: process.env.COGITO_SECRET!,
});

export async function POST(request) {
  const payload = await request.json();

  await client.webhooks.verify(payload);
  await client.events.publish('review.created', payload);

  return NextResponse.json({ ok: true });
}`,
  },
  {
    language: 'Python',
    label: 'FastAPI Worker',
    code: `import os
from fastapi import FastAPI, Request
from cogito import CogitoClient

client = CogitoClient(
    project_id=os.getenv("COGITO_PROJECT_ID"),
    secret=os.getenv("COGITO_SECRET"),
)

app = FastAPI()

@app.post("/moderation")
async def moderation_hook(request: Request):
    payload = await request.json()
    client.verify_webhook(payload)
    client.moderation.auto_route(payload)
    return {"status": "queued"}`,
  },
  {
    language: 'Go',
    label: 'Edge Function',
    code: `package handler

import (
  "context"
  "net/http"
  "github.com/cogito/sdk-go/layer"
)

var client = layer.New(layer.Config{
  ProjectID: os.Getenv("COGITO_PROJECT_ID"),
  Secret:    os.Getenv("COGITO_SECRET"),
})

func Handle(w http.ResponseWriter, r *http.Request) {
  event := layer.ParseRequest(r)
  client.Verify(event)
  client.Streams.Notify(context.Background(), event)
  w.WriteHeader(http.StatusOK)
}`,
  },
];

