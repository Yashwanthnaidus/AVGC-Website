import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Clock, Box, Film, Wand2, Gamepad2, Palette, Camera } from "lucide-react";
import { PageShell } from "@/components/page-shell";

export const Route = createFileRoute("/courses")({
  head: () => ({
    meta: [
      { title: "Explore Courses — Monz Creative School" },
      { name: "description", content: "Browse all flagship AVGC tracks: 3D Animation, VFX, Motion Graphics, Game Art, 2D Animation and Filmmaking at Monz Creative School." },
      { property: "og:title", content: "Explore Courses — Monz Creative School" },
    ],
  }),
  component: CoursesPage,
});

const courses = [
  { icon: Box, tag: "3D", title: "3D Animation & Character Rigging", desc: "Maya, Blender, advanced rigging and acting for animation.", duration: "6 months", level: "Beginner → Pro" },
  { icon: Film, tag: "VFX", title: "VFX & Compositing", desc: "Houdini, Nuke, After Effects. Build cinematic shots.", duration: "5 months", level: "Intermediate" },
  { icon: Wand2, tag: "Motion", title: "Motion Graphics Mastery", desc: "Kinetic typography, brand motion, 2.5D storytelling.", duration: "4 months", level: "Beginner" },
  { icon: Gamepad2, tag: "Game", title: "Game Art & Unreal Engine", desc: "Stylized environments, lighting, real-time pipelines.", duration: "6 months", level: "Intermediate" },
  { icon: Palette, tag: "2D", title: "2D Animation & Illustration", desc: "Frame-by-frame, ToonBoom, character design fundamentals.", duration: "5 months", level: "Beginner" },
  { icon: Camera, tag: "Film", title: "Filmmaking & Post Production", desc: "Cinematography, editing, color grading.", duration: "4 months", level: "All levels" },
];

function CoursesPage() {
  return (
    <PageShell
      eyebrow="All Programs"
      title={<>Find your <span className="text-gradient">craft.</span></>}
      description="Six flagship tracks built with working studios. Mix electives across tracks once you're enrolled."
      gif="https://media.giphy.com/media/3oKIPnAiaMCws8nOsE/giphy.gif"
    >
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {courses.map((c) => (
          <article key={c.title} className="group relative overflow-hidden rounded-3xl glass p-6 shadow-card transition hover:-translate-y-1 hover:shadow-glow">
            <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-gradient-hero opacity-30 blur-2xl transition group-hover:scale-125" />
            <div className="relative">
              <div className="flex items-center justify-between">
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-hero shadow-glow">
                  <c.icon className="h-6 w-6 text-primary-foreground" />
                </div>
                <span className="rounded-full border border-border/60 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-muted-foreground">{c.tag}</span>
              </div>
              <h3 className="mt-6 font-display text-xl font-bold">{c.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{c.desc}</p>
              <div className="mt-6 flex items-center justify-between border-t border-border/60 pt-4 text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-1.5"><Clock className="h-3.5 w-3.5" />{c.duration}</span>
                <span>{c.level}</span>
              </div>
              <Link to="/syllabus" className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-orange transition group-hover:gap-3">
                View syllabus <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </PageShell>
  );
}
