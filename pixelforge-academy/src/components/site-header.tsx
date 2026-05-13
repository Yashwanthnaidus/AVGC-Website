import { Link } from "@tanstack/react-router";
import { Sparkles } from "lucide-react";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 w-full">
      <div className="mx-auto mt-4 flex max-w-7xl items-center justify-between rounded-2xl glass px-5 py-3 md:px-7">
        <Link to="/" className="flex items-center gap-2">
          <div className="relative grid h-9 w-9 place-items-center overflow-hidden rounded-xl bg-gradient-hero shadow-glow">
            <img
              src="https://media.giphy.com/media/3o7aCSPqXE5C6T8tBC/giphy.gif"
              alt=""
              aria-hidden="true"
              className="absolute inset-0 h-full w-full object-cover opacity-50 mix-blend-overlay"
            />
            <Sparkles className="relative h-5 w-5 text-primary-foreground" />
          </div>
          <span className="font-display text-lg font-bold tracking-tight">
            Pixel<span className="text-gradient">Forge</span>
          </span>
        </Link>
        <nav className="hidden items-center gap-7 text-sm md:flex">
          <Link to="/courses" className="text-muted-foreground transition hover:text-foreground" activeProps={{ className: "text-foreground" }}>Courses</Link>
          <Link to="/syllabus" className="text-muted-foreground transition hover:text-foreground" activeProps={{ className: "text-foreground" }}>Syllabus</Link>
          <Link to="/showreel" className="text-muted-foreground transition hover:text-foreground" activeProps={{ className: "text-foreground" }}>Showreel</Link>
          <Link to="/antigravity" className="text-muted-foreground transition hover:text-foreground" activeProps={{ className: "text-foreground" }}>Antigravity</Link>
        </nav>
        <Link
          to="/apply"
          className="rounded-full bg-gradient-hero px-5 py-2 text-sm font-semibold text-primary-foreground shadow-glow transition hover:-translate-y-0.5"
        >
          Apply Now
        </Link>
      </div>
    </header>
  );
}
