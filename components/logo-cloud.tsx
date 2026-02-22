'use client';

import { InfiniteSlider } from '@/components/ui/infinite-slider';

const logos = [
  'Notion',
  'Linear',
  'Vercel',
  'Figma',
  'Stripe',
  'Slack',
  'GitHub',
  'Framer',
];

export function LogoCloud() {
  return (
    <div className="rounded-xl border bg-card/50 p-4">
      <InfiniteSlider gap={24} duration={28} durationOnHover={40}>
        {logos.map((name) => (
          <div
            key={name}
            className="flex h-12 w-32 items-center justify-center rounded-md border bg-background/60 text-sm font-medium text-muted-foreground"
            aria-label={name}
          >
            {name}
          </div>
        ))}
      </InfiniteSlider>
    </div>
  );
}
