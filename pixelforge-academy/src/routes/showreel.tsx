import { createFileRoute, Link } from "@tanstack/react-router";
import { Play, ArrowRight } from "lucide-react";
import { PageShell } from "@/components/page-shell";

export const Route = createFileRoute("/showreel")({
  head: () => ({
    meta: [
      { title: "Showreel — Monz Creative School" },
      { name: "description", content: "Student & alumni reels from Monz Creative School — AVGC Animation, VFX, Gaming and Comics." },
      { property: "og:title", content: "Showreel — Monz Creative School" },
    ],
  }),
  component: ShowreelPage,
});

const reels = [
  { title: "Character Animation Reel", artist: "Aanya M. · Cohort 12", gif: "https://media.giphy.com/media/3o7TKsQ8Xb3qFnPQXm/giphy.gif" },
  { title: "Houdini FX Breakdown", artist: "Karan S. · Cohort 11", gif: "https://media.giphy.com/media/l0MYt5jPR6QX5pnqM/giphy.gif" },
  { title: "Stylized Game Art", artist: "Riya P. · Cohort 13", gif: "https://media.giphy.com/media/l0HlNQ03J5JxX6lva/giphy.gif" },
  { title: "Motion Brand Identity", artist: "Dev R. · Cohort 12", gif: "https://media.giphy.com/media/3o7aTskHEUdgCQAXde/giphy.gif" },
  { title: "2D Frame-by-Frame", artist: "Mira K. · Cohort 10", gif: "https://media.giphy.com/media/xT9IgG50Fb7Mi0prBC/giphy.gif" },
  { title: "Cinematic Compositing", artist: "Ishan V. · Cohort 13", gif: "https://media.giphy.com/media/3oz8xKaR836UJOYeOc/giphy.gif" },
];

function ShowreelPage() {
  return (
    <PageShell
      eyebrow="Showreel 2026"
      title={<>Watch what our students <span className="text-gradient">actually shipped.</span></>}
      description="Real reels from current cohorts and alumni — the kind that get callbacks from studios."
      gif="https://media.giphy.com/media/3o7aD2saalBwwftBIY/giphy.gif"
    >
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {reels.map((r) => (
          <article key={r.title} className="group relative overflow-hidden rounded-3xl glass shadow-card transition hover:-translate-y-1 hover:shadow-glow">
            <div className="relative aspect-video overflow-hidden">
              <img src={r.gif} alt={r.title} className="h-full w-full object-cover transition group-hover:scale-105" loading="lazy" />
              <div className="absolute inset-0 grid place-items-center bg-background/20 opacity-0 transition group-hover:opacity-100">
                <div className="grid h-14 w-14 place-items-center rounded-full bg-gradient-hero shadow-glow">
                  <Play className="h-6 w-6 fill-primary-foreground text-primary-foreground" />
                </div>
              </div>
            </div>
            <div className="p-5">
              <h3 className="font-display text-lg font-bold">{r.title}</h3>
              <p className="mt-1 text-xs text-muted-foreground">{r.artist}</p>
            </div>
          </article>
        ))}
      </div>
      <div className="mt-16 flex justify-center">
        <Link to="/apply" className="inline-flex items-center gap-2 rounded-full bg-gradient-hero px-8 py-4 font-semibold text-primary-foreground shadow-glow transition hover:-translate-y-0.5">
          Build your own reel <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </PageShell>
  );
}
