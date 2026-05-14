import { createFileRoute, Link } from "@tanstack/react-router";
import { Check, Download, ArrowRight } from "lucide-react";
import { PageShell } from "@/components/page-shell";

export const Route = createFileRoute("/syllabus")({
  head: () => ({
    meta: [
      { title: "Syllabus — Monz Creative School" },
      { name: "description", content: "Module-by-module breakdown of the Monz Creative School AVGC studio curriculum. 26 weeks of live studio-grade training." },
      { property: "og:title", content: "Syllabus — Monz Creative School" },
    ],
  }),
  component: SyllabusPage,
});

const modules = [
  { m: "01", title: "Foundations & Visual Language", weeks: "Weeks 1–4", points: ["Composition, color & cinematography", "Drawing fundamentals & gesture", "Intro to 3D pipelines"] },
  { m: "02", title: "Modeling, Sculpt & Texture", weeks: "Weeks 5–10", points: ["Hard-surface & organic modeling", "Substance Painter workflows", "PBR materials & UVs"] },
  { m: "03", title: "Rigging & Animation Acting", weeks: "Weeks 11–16", points: ["Body mechanics, walk cycles", "Facial rigs & lip sync", "Acting for animation"] },
  { m: "04", title: "Lighting, FX & Compositing", weeks: "Weeks 17–22", points: ["Arnold/Redshift lighting", "Houdini FX basics", "Nuke compositing"] },
  { m: "05", title: "Capstone Studio Production", weeks: "Weeks 23–26", points: ["Pitch & pre-viz", "Reel-grade final shot", "Industry mentor reviews"] },
];

function SyllabusPage() {
  return (
    <PageShell
      eyebrow="Curriculum"
      title={<>Built like a <span className="text-gradient">production house.</span></>}
      description="A 26-week deep dive structured around real studio milestones. Live sessions, recorded assets, and 1:1 mentor reviews every week."
      gif="https://media.giphy.com/media/l0HlQ7LRalQqdWfao/giphy.gif"
    >
      <div className="mb-10 flex flex-wrap gap-3">
        <a href="#" className="inline-flex items-center gap-2 rounded-full bg-gradient-hero px-6 py-3 text-sm font-semibold text-primary-foreground shadow-glow transition hover:-translate-y-0.5">
          <Download className="h-4 w-4" /> Download PDF
        </a>
        <Link to="/apply" className="inline-flex items-center gap-2 rounded-full glass px-6 py-3 text-sm font-semibold transition hover:-translate-y-0.5">
          Apply now <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
      <div className="space-y-5">
        {modules.map((mod) => (
          <article key={mod.m} className="grid gap-6 rounded-3xl glass p-6 shadow-card md:grid-cols-[120px_1fr_1fr] md:p-8">
            <div className="font-display text-5xl font-bold text-gradient">{mod.m}</div>
            <div>
              <div className="text-xs uppercase tracking-widest text-muted-foreground">{mod.weeks}</div>
              <h3 className="mt-2 font-display text-2xl font-bold">{mod.title}</h3>
            </div>
            <ul className="space-y-2">
              {mod.points.map((p) => (
                <li key={p} className="flex items-start gap-2 text-sm">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-orange" /> {p}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </PageShell>
  );
}
