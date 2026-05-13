import { ReactNode } from "react";
import { SiteHeader } from "./site-header";
import { SiteFooter } from "./site-footer";

export function PageShell({
  eyebrow,
  title,
  description,
  gif,
  children,
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: string;
  gif?: string;
  children?: ReactNode;
}) {
  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <SiteHeader />
      <section className="relative mx-auto max-w-7xl px-6 pt-16 pb-10 md:pt-24">
        <div className="pointer-events-none absolute -top-24 right-0 h-96 w-96 animate-blob bg-[var(--brand-pink)]/30 blur-3xl" />
        <div className="pointer-events-none absolute top-40 -left-20 h-80 w-80 animate-blob bg-[var(--brand-cyan)]/25 blur-3xl" />
        <div className="relative grid items-center gap-10 lg:grid-cols-[1.2fr_1fr]">
          <div>
            {eyebrow && (
              <span className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-medium tracking-widest uppercase text-muted-foreground">
                <span className="h-2 w-2 rounded-full bg-[var(--brand-orange)] animate-pulse" />
                {eyebrow}
              </span>
            )}
            <h1 className="mt-6 font-display text-5xl font-bold leading-[1.05] md:text-6xl">{title}</h1>
            {description && (
              <p className="mt-5 max-w-xl text-lg text-muted-foreground">{description}</p>
            )}
          </div>
          {gif && (
            <div className="relative">
              <div className="absolute -inset-6 rounded-[2rem] bg-gradient-hero opacity-40 blur-3xl" />
              <div className="relative overflow-hidden rounded-[2rem] glass shadow-card">
                <img src={gif} alt="" className="h-72 w-full object-cover md:h-96" loading="lazy" />
              </div>
            </div>
          )}
        </div>
      </section>
      <main className="relative mx-auto max-w-7xl px-6 pb-24">{children}</main>
      <SiteFooter />
    </div>
  );
}
