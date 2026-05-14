import { Link } from "@tanstack/react-router";
import { Zap, Instagram, Youtube, Twitter, Linkedin, Mail, MapPin, ArrowRight } from "lucide-react";

const showcaseItems = [
  { bg: "bg-gradient-to-br from-pink-500/40 to-violet-600/40", label: "Animation" },
  { bg: "bg-gradient-to-br from-cyan-500/40 to-blue-600/40", label: "VFX" },
  { bg: "bg-gradient-to-br from-yellow-400/40 to-orange-500/40", label: "Gaming" },
  { bg: "bg-gradient-to-br from-violet-500/40 to-pink-500/40", label: "Comics" },
  { bg: "bg-gradient-to-br from-orange-500/40 to-red-500/40", label: "Motion" },
  { bg: "bg-gradient-to-br from-cyan-400/40 to-violet-500/40", label: "3D" },
];

export function SiteFooter() {
  return (
    <footer className="mt-32">
      {/* Discipline strip */}
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-3 gap-2 overflow-hidden rounded-3xl md:grid-cols-6">
          {showcaseItems.map((item, i) => (
            <div key={i} className={`relative aspect-square overflow-hidden rounded-2xl ${item.bg} flex items-end p-3`}>
              <span className="font-display text-xs font-bold text-white/80 uppercase tracking-widest">{item.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Newsletter / CTA band */}
      <div className="mx-auto mt-10 max-w-7xl px-6">
        <div className="relative overflow-hidden rounded-[2rem] bg-gradient-hero p-8 shadow-glow md:p-12">
          <div className="pointer-events-none absolute -bottom-16 -right-16 h-64 w-64 animate-blob bg-white/20 blur-3xl" />
          <div className="relative grid items-center gap-6 md:grid-cols-[1fr_auto]">
            <div>
              <h3 className="font-display text-2xl font-bold text-primary-foreground md:text-4xl">
                Get AVGC updates in your inbox.
              </h3>
              <p className="mt-2 text-sm text-primary-foreground/80">
                New tutorials, mentor sessions and cohort openings. Once a week. No spam.
              </p>
            </div>
            <form onSubmit={(e) => e.preventDefault()} className="flex w-full max-w-md gap-2 md:w-auto">
              <input
                type="email"
                required
                placeholder="you@studio.com"
                className="flex-1 rounded-full border border-white/30 bg-white/10 px-5 py-3 text-sm text-primary-foreground placeholder:text-primary-foreground/60 outline-none transition focus:bg-white/20"
              />
              <button className="inline-flex items-center gap-2 rounded-full bg-background px-5 py-3 text-sm font-semibold text-foreground shadow-card transition hover:-translate-y-0.5">
                Subscribe <ArrowRight className="h-4 w-4" />
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="mx-auto mt-16 max-w-7xl border-t border-border/60 px-6 py-16">
        <div className="grid gap-12 md:grid-cols-5">
          <div className="md:col-span-2">
            <Link to="/" className="flex items-center gap-2">
              <div className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-hero shadow-glow">
                <Zap className="h-5 w-5 text-primary-foreground fill-current" />
              </div>
              <span className="font-display text-xl font-bold">
                Monz<span className="text-gradient"> Creative</span>
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm text-muted-foreground">
              India's premier AVGC school — where animators, VFX artists, game designers
              and comic creators are forged with live mentorship and studio-grade curriculum.
            </p>
            <div className="mt-5 space-y-2 text-sm text-muted-foreground">
              <p className="flex items-center gap-2"><Mail className="h-4 w-4 text-orange" /> hello@monzcreative.in</p>
              <p className="flex items-center gap-2"><MapPin className="h-4 w-4 text-orange" /> Bengaluru · Hyderabad · Online</p>
            </div>
            <div className="mt-6 flex gap-3">
              {[Instagram, Youtube, Twitter, Linkedin].map((Icon, i) => (
                <a key={i} href="#" aria-label="social" className="grid h-10 w-10 place-items-center rounded-xl glass transition hover:-translate-y-0.5 hover:shadow-glow">
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-widest text-muted-foreground">Learn</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/courses" className="transition hover:text-orange">All Courses</Link></li>
              <li><Link to="/syllabus" className="transition hover:text-orange">Syllabus</Link></li>
              <li><Link to="/showreel" className="transition hover:text-orange">Showreel</Link></li>
              <li><Link to="/apply" className="transition hover:text-orange">Apply</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-widest text-muted-foreground">Studio</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="transition hover:text-orange">About Monz</a></li>
              <li><a href="#" className="transition hover:text-orange">Mentors</a></li>
              <li><a href="#" className="transition hover:text-orange">Careers</a></li>
              <li><Link to="/antigravity" className="transition hover:text-orange">Antigravity</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-widest text-muted-foreground">Support</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="transition hover:text-orange">FAQ</a></li>
              <li><a href="#" className="transition hover:text-orange">Scholarships</a></li>
              <li><a href="#" className="transition hover:text-orange">Contact</a></li>
              <li><a href="#" className="transition hover:text-orange">Press</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-border/60 pt-6 text-xs text-muted-foreground md:flex-row">
          <p>© {new Date().getFullYear()} Monz Creative School. Crafted with passion & pixels.</p>
          <p>Privacy · Terms · Code of Conduct</p>
        </div>
      </div>
    </footer>
  );
}
