"use client";

import type { Visual } from "@/data/services";
import { CompareSlider, DesignVisual, EcommerceVisual, LeadVisual, SocialVisual, TrackingVisual, VideoVisual, PerformanceVisual } from "@/components/home/BentoVisuals";
import { Glyph } from "@/components/visuals/Glyph";

function ChatVisual({ dm }: { dm?: boolean }) {
  const lines = dm
    ? [{ me: false, t: "Hi! Saw your ad. Is this in stock?" }, { me: true, t: "Yes! Which size do you need?" }, { me: false, t: "Medium please" }]
    : [{ me: false, t: "Hello, I saw your ad. Price please?" }, { me: true, t: "Hi! It's on offer this week." }, { me: false, t: "Can you deliver to Kandy?" }];
  return (
    <div className="mx-auto mt-6 w-full max-w-[340px] rounded-[26px] border border-white/10 bg-[#141414] p-4" aria-hidden>
      <div className="flex items-center gap-3 border-b border-white/10 pb-3">
        <span className="size-9 rounded-full bg-brand" />
        <span><span className="block text-[14px] font-semibold text-paper">Your business</span><span className="block text-[12px] text-muted">{dm ? "Instagram Direct" : "WhatsApp"}</span></span>
      </div>
      <div className="space-y-2 pt-4">
        {lines.map((l, i) => (
          <p key={i} className={`anim-rise max-w-[80%] rounded-2xl px-3.5 py-2 text-[14px] ${l.me ? "ml-auto rounded-br-md bg-brand text-ink" : "rounded-bl-md bg-white/[0.07] text-paper"}`} style={{ ["--d" as string]: `${i * 250}ms` }}>
            {l.t}
          </p>
        ))}
      </div>
      <p className="mt-4 text-center text-[12px] text-muted">Example conversation. Replies are handled by your team.</p>
    </div>
  );
}

function GlyphHero({ name }: { name: Visual }) {
  return (
    <div className="relative mt-6 grid aspect-[16/10] place-items-center overflow-hidden rounded-[24px] border border-line bg-ink-2" aria-hidden>
      <div className="grid-fade absolute inset-0" />
      <div className="absolute size-64 rounded-full bg-[radial-gradient(closest-side,rgba(255,214,0,0.18),transparent)]" />
      <span className="relative grid size-28 place-items-center rounded-[28px] bg-brand text-ink shadow-[0_20px_60px_-20px_rgba(255,214,0,0.5)]">
        <Glyph name={name} className="size-14" />
      </span>
    </div>
  );
}

export function ServiceVisual({ visual }: { visual: Visual }) {
  switch (visual) {
    case "cart":
      return <div className="on-light rounded-[24px] bg-paper p-6"><EcommerceVisual /></div>;
    case "funnel":
      return <div className="rounded-[24px] border border-line bg-card p-6"><LeadVisual /></div>;
    case "chat":
      return <ChatVisual />;
    case "dm":
      return <ChatVisual dm />;
    case "posts":
      return <div className="rounded-[24px] border border-line bg-card p-6"><SocialVisual /></div>;
    case "palette":
      return <div className="rounded-[24px] border border-line bg-card p-6"><DesignVisual /></div>;
    case "ai":
      return <div className="on-light rounded-[24px] bg-paper p-6"><CompareSlider /></div>;
    case "video":
      return <div className="rounded-[24px] border border-line bg-card p-6"><VideoVisual /></div>;
    case "pixel":
      return <div className="rounded-[24px] border border-line bg-card p-6"><TrackingVisual /></div>;
    case "chart":
      return <div className="on-brand rounded-[24px] bg-brand p-6 text-ink"><PerformanceVisual /></div>;
    default:
      return <GlyphHero name={visual} />;
  }
}
