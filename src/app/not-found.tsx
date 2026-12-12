import Link from "@/lib/AppLink";
import { buttonClass } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="grid min-h-[70vh] place-items-center py-20 text-center">
      <div className="container-x">
        <p className="font-display text-[6rem] font-extrabold leading-none tracking-[-0.06em] text-brand">404</p>
        <h1 className="mt-4 text-h2">This page took a wrong turn.</h1>
        <p className="mt-3 text-muted">Let&apos;s get you back on track.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/" className={buttonClass("primary", "md")}>Go home</Link>
          <Link href="/services/" className={buttonClass("secondary", "md")}>Explore services</Link>
        </div>
      </div>
    </section>
  );
}
