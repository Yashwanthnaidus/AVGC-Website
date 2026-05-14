import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Sparkles, Check } from "lucide-react";
import { PageShell } from "@/components/page-shell";

export const Route = createFileRoute("/apply")({
  head: () => ({
    meta: [
      { title: "Apply — Monz Creative School" },
      { name: "description", content: "Apply for the next Monz Creative School cohort. Limited seats — AVGC Animation, VFX, Gaming & Comics." },
      { property: "og:title", content: "Apply — Monz Creative School" },
    ],
  }),
  component: ApplyPage,
});

function ApplyPage() {
  const [sent, setSent] = useState(false);
  return (
    <PageShell
      eyebrow="Admissions 2026"
      title={<>Let's build your <span className="text-gradient">reel.</span></>}
      description="Tell us about you. Our admissions team reaches out within 48 hours with portfolio guidance and next steps."
      gif="https://media.giphy.com/media/26tn33aiTi1jkl6H6/giphy.gif"
    >
      <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr]">
        <form
          onSubmit={(e) => { e.preventDefault(); setSent(true); }}
          className="rounded-3xl glass p-8 shadow-card"
        >
          {sent ? (
            <div className="flex flex-col items-center py-10 text-center">
              <div className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-hero shadow-glow">
                <Check className="h-7 w-7 text-primary-foreground" />
              </div>
              <h3 className="mt-5 font-display text-2xl font-bold">Application received!</h3>
              <p className="mt-2 max-w-sm text-sm text-muted-foreground">We'll email you within 48 hours with portfolio guidance and your interview slot.</p>
            </div>
          ) : (
            <div className="grid gap-5">
              {[
                { label: "Full name", type: "text", placeholder: "Aanya Mehra" },
                { label: "Email", type: "email", placeholder: "you@studio.com" },
                { label: "Phone", type: "tel", placeholder: "+91 98 ..." },
              ].map((f) => (
                <label key={f.label} className="block">
                  <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">{f.label}</span>
                  <input required type={f.type} placeholder={f.placeholder} className="mt-2 w-full rounded-xl border border-border bg-background/40 px-4 py-3 outline-none transition focus:border-orange focus:ring-2 focus:ring-orange/30" />
                </label>
              ))}
              <label className="block">
                <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Track</span>
                <select className="mt-2 w-full rounded-xl border border-border bg-background/40 px-4 py-3 outline-none transition focus:border-orange focus:ring-2 focus:ring-orange/30">
                  <option>3D Animation</option><option>VFX & Compositing</option><option>Motion Graphics</option>
                  <option>Game Art</option><option>2D Animation</option><option>Filmmaking</option>
                </select>
              </label>
              <label className="block">
                <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Tell us about your work</span>
                <textarea rows={4} placeholder="Portfolio links, what you want to build..." className="mt-2 w-full rounded-xl border border-border bg-background/40 px-4 py-3 outline-none transition focus:border-orange focus:ring-2 focus:ring-orange/30" />
              </label>
              <button type="submit" className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-hero px-6 py-3 font-semibold text-primary-foreground shadow-glow transition hover:-translate-y-0.5">
                <Sparkles className="h-4 w-4" /> Submit application
              </button>
            </div>
          )}
        </form>
        <aside className="space-y-4">
          {[
            { t: "Live mentorship", d: "Weekly 1:1 reviews from working studio artists." },
            { t: "Studio briefs", d: "Real production deadlines, not toy projects." },
            { t: "Placement support", d: "Hiring intros across India, Dubai & Singapore." },
            { t: "Lifetime access", d: "Recordings, assets, alumni network forever." },
          ].map((b) => (
            <div key={b.t} className="rounded-2xl glass p-5">
              <h4 className="font-display text-lg font-bold">{b.t}</h4>
              <p className="mt-1 text-sm text-muted-foreground">{b.d}</p>
            </div>
          ))}
        </aside>
      </div>
    </PageShell>
  );
}
