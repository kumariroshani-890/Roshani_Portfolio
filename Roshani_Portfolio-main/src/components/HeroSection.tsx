import { Download, Github, Linkedin, Youtube, ArrowUpRight, ArrowDown } from "lucide-react";

const SOCIAL_LINKS = [
  { url: "https://github.com/kumariroshani-890", icon: Github, label: "GitHub" },
  { url: "https://www.linkedin.com/in/roshani-kumari-0b9b9028a/", icon: Linkedin, label: "LinkedIn" },
  { url: "https://www.youtube.com/@DebugWithRoshani", icon: Youtube, label: "YouTube" },
];

const STATS = [
  { value: "3+", label: "Projects" },
  { value: "4+", label: "Certifications" },
  { value: "50d", label: "LeetCode Streak" },
];

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-4 py-24">

      {/* ── Background layers ── */}
      {/* Mesh gradient — two soft orbs, no stacking */}
      <div
        className="pointer-events-none absolute inset-0 z-0"
        aria-hidden="true"
        style={{
          background: `
            radial-gradient(ellipse 60% 50% at 20% 15%, hsl(185 80% 50% / 0.07) 0%, transparent 65%),
            radial-gradient(ellipse 50% 60% at 80% 85%, hsl(185 80% 50% / 0.05) 0%, transparent 60%),
            radial-gradient(ellipse 40% 35% at 65% 8%,  hsl(245 60% 65% / 0.04) 0%, transparent 55%)
          `,
        }}
      />

      {/* Subtle grid — data science aesthetic */}
      <div
        className="pointer-events-none absolute inset-0 z-0 opacity-[0.025]"
        aria-hidden="true"
        style={{
          backgroundImage: `
            linear-gradient(hsl(185 80% 50%) 1px, transparent 1px),
            linear-gradient(90deg, hsl(185 80% 50%) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
        }}
      />

      {/* ── Glassmorphism card ── */}
      <div
        className="relative z-10 w-full max-w-2xl text-center rounded-3xl p-10 md:p-14"
        style={{
          background: "rgba(var(--card-rgb, 13 17 23) / 0.55)",
          border: "1px solid hsl(185 80% 50% / 0.12)",
          backdropFilter: "blur(24px)",
          WebkitBackdropFilter: "blur(24px)",
          boxShadow: `
            0 0 0 1px hsl(185 80% 50% / 0.05),
            0 32px 64px hsl(0 0% 0% / 0.35),
            inset 0 1px 0 hsl(0 0% 100% / 0.04)
          `,
        }}
      >
        {/* Top edge glow line */}
        <div
          className="absolute top-0 left-12 right-12 h-px"
          aria-hidden="true"
          style={{
            background: "linear-gradient(90deg, transparent, hsl(185 80% 50% / 0.45), transparent)",
          }}
        />

        {/* ── Avatar ── */}
        <div className="relative w-24 h-24 mx-auto mb-7">
          {/* Spinning conic ring */}
          <div
            className="absolute inset-[-3px] rounded-full"
            aria-hidden="true"
            style={{
              background: "conic-gradient(from 0deg, hsl(185 80% 50%), hsl(245 60% 65%), hsl(185 80% 50%))",
              animation: "hero-spin 5s linear infinite",
            }}
          />
          {/* Inner mask */}
          <div className="absolute inset-[2px] rounded-full bg-card z-10" aria-hidden="true" />
          {/* Photo */}
          <div className="absolute inset-[2px] rounded-full overflow-hidden z-20">
            <img
              src="/profile-photo.jpg"
              alt="Roshani Kumari"
              width={88}
              height={88}
              loading="eager"
              decoding="async"
              className="w-full h-full object-cover"
              onError={(e) => {
                (e.target as HTMLImageElement).src =
                  "https://ui-avatars.com/api/?name=RK&background=0ea5e9&color=fff&size=200";
              }}
            />
          </div>
        </div>

        {/* ── Availability badge ── */}
        <div className="inline-flex items-center gap-2 mb-7 px-3.5 py-1.5 rounded-full border border-primary/20 bg-primary/5 text-primary text-[11px] font-semibold tracking-[0.08em] uppercase">
          <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse shrink-0" aria-hidden="true" />
          Open to Opportunities
        </div>

        {/* ── Eyebrow / discipline line ── */}
        <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-primary/70 mb-3">
          Python · Data Science · Machine Learning
        </p>

        {/* ── Name ── */}
        <h1
          className="font-heading font-black tracking-tight leading-[1.05] mb-3 text-foreground"
          style={{ fontSize: "clamp(2.4rem, 6vw, 3.5rem)" }}
        >
          Roshani{" "}
          <span className="text-gradient">Kumari</span>
        </h1>

        {/* ── Subtitle ── */}
        <p className="text-base md:text-lg font-heading font-semibold text-muted-foreground mb-5 tracking-[0.01em]">
          CSE Undergraduate &nbsp;·&nbsp; Aspiring Data Scientist
        </p>

        {/* ── Description ── */}
        <p className="mx-auto mb-8 max-w-md text-sm md:text-base leading-relaxed text-muted-foreground">
          Building <span className="text-foreground font-semibold">end-to-end data projects</span> at
          Lovely Professional University. Focused on{" "}
          <span className="text-foreground font-semibold">ML pipelines, Python, and visualization</span>{" "}
          — turning raw datasets into decisions.
        </p>

        {/* ── Stats ── */}
        <div className="flex items-stretch justify-center border-y border-white/[0.06] py-5 mb-8">
          {STATS.map(({ value, label }, i) => (
            <div
              key={label}
              className={`flex-1 px-4 cursor-default group ${
                i !== STATS.length - 1 ? "border-r border-white/[0.06]" : ""
              }`}
            >
              <div className="text-2xl font-heading font-black text-foreground tabular-nums transition-colors duration-200 group-hover:text-primary">
                {value}
              </div>
              <div className="text-[11px] text-muted-foreground uppercase tracking-[0.08em] font-medium mt-0.5">
                {label}
              </div>
            </div>
          ))}
        </div>

        {/* ── CTAs ── */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-7">
          {/* Primary */}
          <a
            href="#projects"
            className="group inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-primary-foreground font-bold text-sm tracking-[0.01em] hover:opacity-90 transition-all duration-200 hover:scale-[1.02] hover:shadow-[0_8px_24px_hsl(185_80%_50%/0.25)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            View My Work
            <ArrowUpRight
              size={14}
              aria-hidden="true"
              className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>

          {/* Secondary */}
          <a
            href="https://drive.google.com/file/d/1feGhVrsj6aGWyrv3vyGelZ4oezdsgIdp/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-white/[0.12] text-foreground font-semibold text-sm hover:border-primary/35 hover:text-primary transition-all duration-200 hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <Download size={14} aria-hidden="true" />
            Resume
          </a>
        </div>

        {/* ── Socials ── */}
        <div className="flex items-center justify-center gap-2">
          {SOCIAL_LINKS.map(({ url, icon: Icon, label }) => (
            <a
              key={url}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="w-9 h-9 rounded-xl border border-white/[0.08] text-muted-foreground/60 flex items-center justify-center hover:border-primary/30 hover:text-primary hover:bg-primary/[0.06] transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <Icon size={15} aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>

      {/* ── Scroll cue ── */}
      <a
        href="#about"
        aria-label="Scroll to about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1.5 text-muted-foreground/30 hover:text-muted-foreground/60 transition-colors duration-300 group"
      >
        <span className="text-[9px] tracking-[0.2em] uppercase font-medium">scroll</span>
        <ArrowDown
          size={12}
          aria-hidden="true"
          className="transition-transform duration-300 group-hover:translate-y-1"
        />
      </a>

      {/* Scoped spin keyframe */}
      <style>{`
        @keyframes hero-spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </section>
  );
};

export default HeroSection;