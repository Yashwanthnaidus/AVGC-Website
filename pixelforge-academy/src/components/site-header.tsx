import { Link } from "@tanstack/react-router";
import { Zap, Menu } from "lucide-react";
import { useState } from "react";

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full">
      <div className="mx-auto mt-4 flex max-w-7xl items-center justify-between rounded-2xl glass px-5 py-3 md:px-7">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <div className="relative grid h-9 w-9 place-items-center overflow-hidden rounded-xl bg-gradient-hero shadow-glow">
            <Zap className="relative h-5 w-5 text-primary-foreground fill-current" />
          </div>
          <span className="font-display text-lg font-bold tracking-tight">
            Monz<span className="text-gradient"> Creative</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-7 text-sm md:flex">
          <Link to="/courses" className="text-muted-foreground transition hover:text-foreground" activeProps={{ className: "text-foreground" }}>Courses</Link>
          <Link to="/syllabus" className="text-muted-foreground transition hover:text-foreground" activeProps={{ className: "text-foreground" }}>Syllabus</Link>
          <Link to="/showreel" className="text-muted-foreground transition hover:text-foreground" activeProps={{ className: "text-foreground" }}>Showreel</Link>
          <Link to="/antigravity" className="text-muted-foreground transition hover:text-foreground" activeProps={{ className: "text-foreground" }}>Antigravity</Link>
        </nav>

        {/* CTA + mobile toggle */}
        <div className="flex items-center gap-3">
          <Link
            to="/apply"
            className="rounded-full bg-gradient-hero px-5 py-2 text-sm font-semibold text-primary-foreground shadow-glow transition hover:-translate-y-0.5"
          >
            Apply Now
          </Link>
          <button
            className="grid h-9 w-9 place-items-center rounded-xl glass md:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Mobile nav */}
      {mobileOpen && (
        <div className="mx-auto mt-2 max-w-7xl rounded-2xl glass px-5 py-4 md:hidden">
          <nav className="flex flex-col gap-4 text-sm">
            <Link to="/courses" className="text-muted-foreground transition hover:text-foreground" onClick={() => setMobileOpen(false)}>Courses</Link>
            <Link to="/syllabus" className="text-muted-foreground transition hover:text-foreground" onClick={() => setMobileOpen(false)}>Syllabus</Link>
            <Link to="/showreel" className="text-muted-foreground transition hover:text-foreground" onClick={() => setMobileOpen(false)}>Showreel</Link>
            <Link to="/antigravity" className="text-muted-foreground transition hover:text-foreground" onClick={() => setMobileOpen(false)}>Antigravity</Link>
          </nav>
        </div>
      )}
    </header>
  );
}
