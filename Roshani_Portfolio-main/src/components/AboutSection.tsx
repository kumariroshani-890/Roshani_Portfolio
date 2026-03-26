const SKILLS = [
  "Data Science", "Machine Learning", "Python", "Java",
  "DSA", "DevOps", "Analytics", "Visualization", "Problem Solving",
];

const MARQUEE_ITEMS = [...SKILLS, ...SKILLS]; // duplicate for seamless loop

const AboutSection = () => {
  return (
    <section id="about" className="section-padding">
      <div className="container mx-auto px-6 max-w-3xl">

        {/* ── Heading ── */}
        <h2 className="text-3xl md:text-4xl font-heading font-extrabold text-foreground mb-10 text-center">
          About <span className="text-gradient">Me</span>
        </h2>

        {/* ── Marquee ──
          Uses a self-contained keyframe (marquee-loop) defined below.
          Starts at translateX(0) and ends at translateX(-50%) — moves
          exactly one copy's worth, so the loop is seamless with no snap.
          Pill badges instead of plain text for a richer look.
        */}
        <div
          className="overflow-hidden mb-12 py-3"
          aria-label={`Skills: ${SKILLS.join(", ")}`}
        >
          <div
            className="flex gap-3 w-max"
            style={{ animation: "marquee-loop 20s linear infinite" }}
          >
            {MARQUEE_ITEMS.map((skill, i) => (
              <span
                key={i}
                aria-hidden={i >= SKILLS.length ? "true" : undefined}
                className="whitespace-nowrap px-4 py-1.5 rounded-full border border-primary/25 bg-primary/10 text-primary text-xs font-semibold tracking-wide uppercase"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* ── Bio card ── */}
        <div className="rounded-2xl border border-border/60 bg-card/40 backdrop-blur-sm p-8 space-y-5 text-muted-foreground text-base md:text-lg leading-relaxed">
          <p>
            Hello! I&apos;m{" "}
            <span className="text-foreground font-semibold">Roshani Kumari</span>, a B.Tech
            Computer Science &amp; Engineering student at{" "}
            <span className="text-foreground font-semibold">Lovely Professional University</span>,
            specializing in Data Science with an open minor in DevOps.
          </p>
          <p>
            I&apos;m passionate about technology, problem solving, and building practical solutions
            using data and software. Currently strengthening my skills in{" "}
            <span className="text-primary font-medium">Data Structures &amp; Algorithms</span> while
            working on projects using Python and Java.
          </p>
          <p>
            I enjoy learning by building and experimenting with real projects, and I&apos;m also
            exploring <span className="text-primary font-medium">DevOps practices</span> and modern
            development workflows.
          </p>
          <p>
            My goal is to grow into a skilled software engineer who can build{" "}
            <span className="text-primary font-medium">scalable and impactful</span> technology
            solutions.
          </p>
        </div>
      </div>

      {/* Scoped keyframe — fixes the old translateX(100% → -100%) snap bug */}
      <style>{`
        @keyframes marquee-loop {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  );
};

export default AboutSection;