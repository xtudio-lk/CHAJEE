import { Breadcrumbs } from "./Breadcrumbs";
import { PreviewTag } from "./PreviewTag";

export function LegalPage({ title, path, sections, pending }: { title: string; path: string; sections: { h: string; p: string[] }[]; pending: string }) {
  return (
    <article className="pb-24 pt-10 sm:pt-14">
      <div className="container-x max-w-3xl">
        <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: title, path }]} />
        <h1 className="mt-6 text-[clamp(2.2rem,1.6rem+2.4vw,3.6rem)] tracking-[-0.045em]">{title}</h1>
        <div className="mt-4"><PreviewTag>Draft · {pending}</PreviewTag></div>
        <div className="mt-10 space-y-10">
          {sections.map((s) => (
            <section key={s.h}>
              <h2 className="font-display text-[1.35rem] font-bold">{s.h}</h2>
              <div className="mt-3 space-y-3 text-[1.0625rem] leading-relaxed text-body">
                {s.p.map((p) => <p key={p}>{p}</p>)}
              </div>
            </section>
          ))}
        </div>
      </div>
    </article>
  );
}
