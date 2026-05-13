import { Link } from "@tanstack/react-router";
import { Sparkles, Instagram, Youtube, Twitter, Github, Mail, MapPin, ArrowRight } from "lucide-react";

const gifs = [
  "https://media.giphy.com/media/3o7TKsQ8Xb3qFnPQXm/giphy.gif",
  "https://media.giphy.com/media/l0HlNQ03J5JxX6lva/giphy.gif",
  "https://media.giphy.com/media/3o7aTskHEUdgCQAXde/giphy.gif",
  "https://media.giphy.com/media/xT9IgG50Fb7Mi0prBC/giphy.gif",
  "https://media.giphy.com/media/3oz8xKaR836UJOYeOc/giphy.gif",
  "https://media.giphy.com/media/l0MYt5jPR6QX5pnqM/giphy.gif",
];

export function SiteFooter() {
  return (
    <footer className="mt-32">
      {/* GIF strip header */}
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-3 gap-2 overflow-hidden rounded-3xl md:grid-cols-6">
          {gifs.map((g, i) => (
            <div key={i} className="relative aspect-square overflow-hidden">
              <img src={g} alt="" className="h-full w-full object-cover transition hover:scale-110" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-t from-background/70 to-transparent" />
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
                Get studio drops in your inbox.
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
                <Sparkles className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="font-display text-xl font-bold">
                Pixel<span className="text-gradient">Forge</span>
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm text-muted-foreground">
              Where storytellers, animators, and digital artists are forged.
              Live mentorship, studio-grade curriculum, real industry portfolios.
            </p>
            <div className="mt-5 space-y-2 text-sm text-muted-foreground">
              <p className="flex items-center gap-2"><Mail className="h-4 w-4 text-orange" /> hello@pixelforge.academy</p>
              <p className="flex items-center gap-2"><MapPin className="h-4 w-4 text-orange" /> Bengaluru · Mumbai · Online</p>
            </div>
            <div className="mt-6 flex gap-3">
              {[Instagram, Youtube, Twitter, Github].map((Icon, i) => (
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
              <li><a href="#" className="transition hover:text-orange">About</a></li>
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
          <p>© {new Date().getFullYear()} PixelForge Academy. Crafted with pixels & passion.</p>
          <p>Privacy · Terms · Code of Conduct</p>
        </div>
      </div>
    </footer>
  );
}
