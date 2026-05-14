import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Play, Clock, Users, Star, Wand2, Film, Gamepad2, Palette, Box, Camera } from "lucide-react";
import heroImg from "@/assets/hero.jpg";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Monz Creative School — AVGC Animation, VFX, Gaming & Comics" },
      { name: "description", content: "Learn Animation, VFX, Gaming, and Comics from industry mentors at Monz Creative School. Build a real studio portfolio." },
      { property: "og:title", content: "Monz Creative School — AVGC Animation, VFX, Gaming & Comics" },
      { property: "og:description", content: "Studio-grade AVGC courses in Animation, VFX, Gaming & Comics at Monz Creative School." },
    ],
  }),
  component: Home,
});

const courses = [
  { icon: Box, tag: "3D", title: "3D Animation & Character Rigging", desc: "Maya, Blender, advanced rigging and acting for animation.", duration: "6 months", level: "Beginner → Pro", color: "from-pink-500/30 to-violet-500/30" },
  { icon: Film, tag: "VFX", title: "VFX & Compositing", desc: "Houdini, Nuke, After Effects. Build cinematic shots.", duration: "5 months", level: "Intermediate", color: "from-cyan-500/30 to-blue-500/30" },
  { icon: Wand2, tag: "Motion", title: "Motion Graphics Mastery", desc: "Kinetic typography, brand motion, 2.5D storytelling.", duration: "4 months", level: "Beginner", color: "from-yellow-400/30 to-pink-500/30" },
  { icon: Gamepad2, tag: "Game", title: "Game Art & Unreal Engine", desc: "Stylized environments, lighting, real-time pipelines.", duration: "6 months", level: "Intermediate", color: "from-violet-500/30 to-cyan-400/30" },
  { icon: Palette, tag: "2D", title: "2D Animation & Illustration", desc: "Frame-by-frame, ToonBoom, character design fundamentals.", duration: "5 months", level: "Beginner", color: "from-pink-500/30 to-yellow-400/30" },
  { icon: Camera, tag: "Film", title: "Filmmaking & Post Production", desc: "Cinematography, editing in DaVinci & Premiere, color grading.", duration: "4 months", level: "All levels", color: "from-cyan-400/30 to-violet-500/30" },
];

function Home() {
  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <SiteHeader />

      {/* HERO */}
      <section className="relative mx-auto max-w-7xl px-6 pt-16 pb-24 md:pt-24">
        <div className="pointer-events-none absolute -top-24 right-0 h-96 w-96 animate-blob bg-[var(--brand-pink)]/30 blur-3xl" />
        <div className="pointer-events-none absolute top-40 -left-20 h-80 w-80 animate-blob bg-[var(--brand-cyan)]/25 blur-3xl" />

        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="relative z-10">
            <span className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-medium tracking-wide text-muted-foreground">
              <span className="h-2 w-2 rounded-full bg-[var(--brand-pink)] animate-pulse" />
              Admissions open · AVGC Batch 2026
            </span>
            <h1 className="mt-6 font-display text-5xl font-bold leading-[1.05] md:text-7xl">
              Create worlds <br />
              <span className="text-gradient">in AVGC & beyond.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-muted-foreground">
              India's premier AVGC school for animators, VFX artists,
              game designers and comic creators. Mentored by people who actually ship.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link to="/courses" className="group inline-flex items-center gap-2 rounded-full bg-gradient-hero px-6 py-3 font-semibold text-primary-foreground shadow-glow transition hover:-translate-y-0.5">
                Explore courses
                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
              </Link>
              <Link to="/showreel" className="inline-flex items-center gap-2 rounded-full glass px-6 py-3 font-semibold transition hover:-translate-y-0.5">
                <Play className="h-4 w-4 fill-current" /> Watch showreel
              </Link>
            </div>
            <div className="mt-12 grid max-w-md grid-cols-3 gap-6">
              {[["12K+","Alumni"],["94%","Placed"],["80+","Mentors"]].map(([n,l]) => (
                <div key={l}>
                  <div className="font-display text-3xl font-bold text-gradient">{n}</div>
                  <div className="text-xs uppercase tracking-widest text-muted-foreground">{l}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-6 rounded-[2rem] bg-gradient-hero opacity-40 blur-3xl" />
            <div className="relative overflow-hidden rounded-[2rem] glass shadow-card">
              <img src={heroImg} alt="Animated character with vibrant paint splashes" width={1536} height={1024} className="h-full w-full object-cover" />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-2xl glass p-3">
                <div className="flex -space-x-2">
                  {["bg-[var(--brand-pink)]","bg-[var(--brand-cyan)]","bg-[var(--brand-yellow)]"].map(c => (
                    <div key={c} className={`h-8 w-8 rounded-full border-2 border-background ${c}`} />
                  ))}
                </div>
                <div className="text-xs">
                  <div className="font-semibold">Live class in session</div>
                  <div className="text-muted-foreground">Character animation · 320 watching</div>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-4 -left-4 hidden rounded-2xl glass p-4 shadow-card md:block animate-float">
              <div className="flex items-center gap-3">
                <Star className="h-5 w-5 fill-[var(--brand-yellow)] text-[var(--brand-yellow)]" />
                <div>
                  <div className="font-display text-lg font-bold">4.9 / 5</div>
                  <div className="text-xs text-muted-foreground">2,400+ reviews</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* marquee */}
        <div className="mt-20 overflow-hidden">
          <div className="flex w-max gap-12 opacity-60 animate-marquee">
            {[..."Pixar · Netflix · DNEG · MPC · Framestore · Disney · Ubisoft · Riot Games · Pixar · Netflix · DNEG · MPC · Framestore · Disney · Ubisoft · Riot Games".split("·")].map((s,i)=>(
              <span key={i} className="font-display text-2xl font-bold tracking-widest text-muted-foreground">{s.trim()}</span>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="relative mx-auto max-w-7xl px-6 py-24">
        <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="aspect-square rounded-3xl bg-gradient-hero shadow-glow animate-float" />
                <div className="aspect-[4/5] rounded-3xl bg-gradient-card glass p-6">
                  <Wand2 className="h-8 w-8 text-[var(--brand-yellow)]" />
                  <div className="mt-3 font-display text-xl font-bold">Studio-led<br/>curriculum</div>
                </div>
              </div>
              <div className="space-y-4 pt-10">
                <div className="aspect-[4/5] rounded-3xl bg-gradient-card glass p-6">
                  <Users className="h-8 w-8 text-[var(--brand-cyan)]" />
                  <div className="mt-3 font-display text-xl font-bold">1:1 mentor<br/>reviews</div>
                </div>
                <div className="aspect-square rounded-3xl bg-[var(--brand-cyan)]/20 glass" style={{animation:"blob 14s ease-in-out infinite"}} />
              </div>
            </div>
          </div>
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--brand-pink)]">About Monz Creative</span>
            <h2 className="mt-3 font-display text-4xl font-bold md:text-5xl">
              Not a school. <br />
              <span className="text-gradient">A creative studio.</span>
            </h2>
            <p className="mt-6 text-muted-foreground">
              We treat every cohort like a production house. You'll work on real
              briefs, in real teams, on real deadlines — guided by mentors who
              shipped at top studios across India and globally. By month six, you
              don't have a certificate. You have a reel.
            </p>
            <ul className="mt-8 space-y-4">
              {[
                "Industry-standard tools — Maya, Houdini, Nuke, Unreal, Blender",
                "Live cohorts, lifetime access to recordings & assets",
                "Portfolio reviews with hiring managers from top studios",
                "Placement support across India, Dubai & Singapore",
              ].map((t) => (
                <li key={t} className="flex items-start gap-3">
                  <div className="mt-1 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-gradient-hero">
                    <ArrowRight className="h-3 w-3 text-primary-foreground" />
                  </div>
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* COURSES */}
      <section id="courses" className="relative mx-auto max-w-7xl px-6 py-24">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--brand-cyan)]">Programs</span>
            <h2 className="mt-3 font-display text-4xl font-bold md:text-5xl">
              Pick your <span className="text-gradient">craft.</span>
            </h2>
          </div>
          <p className="max-w-md text-muted-foreground">
            Six flagship tracks, each built with studios. Mix electives across
            tracks once you're in.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {courses.map((c) => (
            <article
              key={c.title}
              className={`group relative overflow-hidden rounded-3xl glass p-6 shadow-card transition hover:-translate-y-1 hover:shadow-glow`}
            >
              <div className={`pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-gradient-to-br ${c.color} blur-2xl opacity-70 transition group-hover:scale-125`} />
              <div className="relative">
                <div className="flex items-center justify-between">
                  <div className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-hero shadow-glow">
                    <c.icon className="h-6 w-6 text-primary-foreground" />
                  </div>
                  <span className="rounded-full border border-border/60 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                    {c.tag}
                  </span>
                </div>
                <h3 className="mt-6 font-display text-xl font-bold">{c.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{c.desc}</p>
                <div className="mt-6 flex items-center justify-between border-t border-border/60 pt-4 text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-1.5"><Clock className="h-3.5 w-3.5" />{c.duration}</span>
                  <span>{c.level}</span>
                </div>
                <Link to="/syllabus" className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--brand-pink)] transition group-hover:gap-3">
                  View syllabus <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-hero p-10 shadow-glow md:p-16">
          <div className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 animate-blob bg-white/20 blur-3xl" />
          <div className="relative grid gap-8 md:grid-cols-[1fr_auto] md:items-center">
            <div>
              <h3 className="font-display text-3xl font-bold text-primary-foreground md:text-5xl">
                Your AVGC career starts here.<br/>Let's build it together.
              </h3>
              <p className="mt-3 max-w-xl text-primary-foreground/80">
                Join the next Monz cohort. Limited seats — applications close in 14 days.
              </p>
            </div>
            <Link to="/apply" className="inline-flex items-center justify-center gap-2 rounded-full bg-background px-8 py-4 font-semibold text-foreground shadow-card transition hover:-translate-y-0.5">
              Apply now <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
