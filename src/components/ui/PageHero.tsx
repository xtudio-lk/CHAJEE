import { cn } from "@/lib/cn";

export function PageHero({ title, intro, children, className, crumbs }: { title: React.ReactNode; intro?: React.ReactNode; children?: React.ReactNode; className?: string; crumbs?: React.ReactNode }) {
  return (
    <section className={cn("relative overflow-hidden pb-12 pt-10 sm:pt-14 lg:pb-16 lg:pt-20", className)}>
      <div aria-hidden className="pointer-events-none absolute -top-40 left-1/2 h-[420px] w-[900px] -translate-x-1/2 rounded-[50%] bg-[radial-gradient(closest-side,rgba(255,214,0,0.10),transparent)]" />
      <div className="container-x relative">
        {crumbs}
        <h1 className="anim-rise mt-6 max-w-[16ch] text-[clamp(2.4rem,1.6rem+3.6vw,4.8rem)] leading-[1] tracking-[-0.045em]">{title}</h1>
        {intro && <p className="anim-rise text-lead mt-5 max-w-[52ch] text-muted" style={{ ["--d" as string]: "100ms" }}>{intro}</p>}
        {children}
      </div>
    </section>
  );
}
