import { BookOpen, Award, GraduationCap, ExternalLink, Trophy, Github } from "lucide-react";

interface Certificate {
  title: string;
  org: string;
  link: string;
  preview: string;
}

const GITHUB_USERNAME = "kumariroshani-890";

const CERTIFICATES: Certificate[] = [
  {
    title: "Computational Theory: Language Principle & Finite Automata Theory",
    org: "Infosys",
    link: "https://drive.google.com/file/d/1AXteKTkV8WFLDi8ckGoZdx3wtxKcn9eT/view?usp=drive_link",
    preview: "https://drive.google.com/thumbnail?id=1AXteKTkV8WFLDi8ckGoZdx3wtxKcn9eT&sz=w800",
  },
  {
    title: "Training in Git and GitHub",
    org: "Cipher Schools",
    preview: "/certificates/git-github.jpg",
    link: "/certificates/git-github.pdf",
  },
  {
    title: "Data Analytics Job Simulations — Deloitte",
    org: "Deloitte",
    link: "https://drive.google.com/file/d/14x9bxwi5bWu9iIMuhi7Pg5VkOhzzP0oa/view?usp=drive_link",
    preview: "https://drive.google.com/thumbnail?id=14x9bxwi5bWu9iIMuhi7Pg5VkOhzzP0oa&sz=w800",
  },
  {
    title: "Cloud Computing",
    org: "NPTEL",
    link: "https://drive.google.com/file/d/10DqI5stvOCxWM5yXaKUbTtkPX9hKE_ye/view?usp=drive_link",
    preview: "https://drive.google.com/thumbnail?id=10DqI5stvOCxWM5yXaKUbTtkPX9hKE_ye&sz=w800",
  },
];

const RUNNER_UP = [
  { image: "/achievements/runner-up-1.jpg", link: "https://drive.google.com/file/d/1uEk7s9SqEgXseKfzVEaF0wDv3c24o2Z-/view?usp=sharing", alt: "2nd Runner-Up Coding Quiz — image 1" },
  { image: "/achievements/runner-up-2.jpg", link: "https://drive.google.com/file/d/1YXaygv0BacHJcd8ohXfI7QCm19oyhnGJ/view?usp=sharing", alt: "2nd Runner-Up Coding Quiz — image 2" },
];

const EDUCATION = [
  {
    school: "Lovely Professional University",
    loc: "Punjab, India",
    degree: "Bachelor of Technology — Computer Science and Engineering",
    period: "Aug 2023 – Jun 2027",
    score: "CGPA: 7.23",
  },
  {
    school: "PM Shri Kendriya Vidyalaya No.1, AFS, Agra",
    loc: "Agra, Uttar Pradesh",
    degree: "Intermediate",
    period: "Apr 2021 – Apr 2022",
    score: "71%",
  },
  {
    school: "PM Shri Kendriya Vidyalaya No.2, AFS, Tezpur",
    loc: "Tezpur, Assam",
    degree: "Matriculation",
    period: "Apr 2019 – Apr 2020",
    score: "95%",
  },
];

// ── Reusable section heading ──────────────────────────────────────────────────
const SectionHeading = ({
  icon: Icon,
  label,
}: {
  icon: React.ElementType;
  label: string;
}) => (
  <h3 className="text-2xl font-heading font-bold text-foreground mb-6 flex items-center gap-2.5">
    <span className="p-2 rounded-lg bg-primary/10 text-primary">
      <Icon size={20} aria-hidden="true" />
    </span>
    {label}
  </h3>
);

// ── Card shell ────────────────────────────────────────────────────────────────
const Card = ({ className = "", children }: { className?: string; children: React.ReactNode }) => (
  <div
    className={`rounded-2xl border border-border/60 bg-card/50 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-[0_8px_30px_hsl(185_80%_50%/0.08)] ${className}`}
  >
    {children}
  </div>
);

// ── GitHub section ────────────────────────────────────────────────────────────
const GitHubActivity = ({ username }: { username: string }) => {
  const profileUrl = `https://github.com/${username}`;

  // github-readme-stats and github-readme-streak-stats are widely used
  // open-source services that render live SVG cards from the GitHub API.
  // They render as <img> tags so no iframe / CORS issues.
  const theme = "transparent";
  const borderColor = "30363d"; // matches dark border
  const titleColor = "22d3ee";  // primary teal
  const textColor  = "8b949e";
  const iconColor  = "22d3ee";
  const bgColor    = "00000000"; // transparent

  const statsUrl =
    `https://github-readme-stats.vercel.app/api?username=${username}` +
    `&show_icons=true&theme=${theme}&hide_border=false` +
    `&border_color=${borderColor}&title_color=${titleColor}` +
    `&text_color=${textColor}&icon_color=${iconColor}&bg_color=${bgColor}` +
    `&count_private=true&include_all_commits=true&rank_icon=github`;

  const streakUrl =
    `https://github-readme-streak-stats.herokuapp.com/?user=${username}` +
    `&theme=transparent&hide_border=false` +
    `&border=${borderColor}&ring=${titleColor}&fire=${titleColor}` +
    `&currStreakLabel=${titleColor}&sideLabels=${textColor}` +
    `&dates=${textColor}&background=${bgColor}`;

  const topLangsUrl =
    `https://github-readme-stats.vercel.app/api/top-langs/?username=${username}` +
    `&layout=compact&theme=${theme}&hide_border=false` +
    `&border_color=${borderColor}&title_color=${titleColor}` +
    `&text_color=${textColor}&bg_color=${bgColor}&langs_count=6`;

  const contribUrl =
    `https://github-readme-activity-graph.vercel.app/graph?username=${username}` +
    `&theme=react-dark&hide_border=true&bg_color=00000000` +
    `&color=22d3ee&line=22d3ee&point=ffffff&area=true&area_color=22d3ee`;

  return (
    <div className="space-y-4">

      {/* Stats + Streak side by side */}
      <div className="grid sm:grid-cols-2 gap-4">
        <Card className="p-4 flex items-center justify-center overflow-hidden">
          <img
            src={statsUrl}
            alt={`${username}'s GitHub stats`}
            loading="lazy"
            decoding="async"
            className="w-full h-auto"
            onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
          />
        </Card>
        <Card className="p-4 flex items-center justify-center overflow-hidden">
          <img
            src={streakUrl}
            alt={`${username}'s GitHub streak`}
            loading="lazy"
            decoding="async"
            className="w-full h-auto"
            onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
          />
        </Card>
      </div>

      {/* Top languages */}
      <Card className="p-4 flex items-center justify-center overflow-hidden">
        <img
          src={topLangsUrl}
          alt={`${username}'s top languages`}
          loading="lazy"
          decoding="async"
          className="w-full max-w-sm h-auto mx-auto"
          onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
        />
      </Card>

      {/* Contribution graph — full width */}
      <Card className="p-4 overflow-hidden">
        <img
          src={contribUrl}
          alt={`${username}'s GitHub contribution graph`}
          loading="lazy"
          decoding="async"
          className="w-full h-auto"
          onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
        />
      </Card>

      {/* View profile CTA */}
      <div className="text-center pt-1">
        <a
          href={profileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-border/60 bg-card/50 text-sm font-medium text-foreground hover:border-primary/40 hover:text-primary transition-all duration-200 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          <Github size={15} aria-hidden="true" />
          View Full Profile on GitHub
        </a>
      </div>
    </div>
  );
};

const JourneySection = () => {
  return (
    <section id="journey" className="section-padding">
      <div className="container mx-auto px-6 max-w-4xl">

        {/* ── Heading ── */}
        <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-12 text-center">
          Journey in <span className="text-gradient">Data Science</span>
        </h2>

        {/* ── Currently Learning / Hands-on ── */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          <Card className="p-6">
            <h3 className="text-base font-heading font-semibold text-primary mb-3">Currently Learning</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {[
                "Data analysis using Python",
                "Data Structures & Algorithms for strong problem-solving",
                "Data visualization tools and analytical techniques",
                "Basics of DevOps practices and automation",
                "Linux and development workflows",
              ].map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="text-primary mt-0.5 shrink-0">•</span>
                  {item}
                </li>
              ))}
            </ul>
          </Card>

          <Card className="p-6">
            <h3 className="text-base font-heading font-semibold text-primary mb-3">Hands-on Practice</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {[
                "Building data analysis and visualization projects",
                "Implementing DSA problem-solving solutions",
                "Developing Python and Java-based applications",
                "Exploring tools and workflows used in modern software development",
              ].map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="text-primary mt-0.5 shrink-0">•</span>
                  {item}
                </li>
              ))}
            </ul>
          </Card>
        </div>

        {/* ── Quote ── */}
        <blockquote className="relative text-center text-base text-muted-foreground italic border border-primary/20 bg-primary/5 rounded-2xl px-8 py-6 max-w-2xl mx-auto mb-16">
          <span className="absolute top-3 left-5 text-4xl text-primary/20 font-serif leading-none select-none">"</span>
          My goal is to combine data science, problem solving, and modern development practices to build efficient and scalable technology solutions.
          <span className="absolute bottom-1 right-5 text-4xl text-primary/20 font-serif leading-none select-none">"</span>
        </blockquote>

        {/* ── Training ── */}
        <div className="mb-16">
          <SectionHeading icon={BookOpen} label="Training" />
          <Card className="p-6 md:p-8">
            <div className="flex flex-col md:flex-row gap-6">
              <div className="flex-1">
                <h4 className="font-heading font-semibold text-foreground">
                  Data Structures &amp; Algorithm using Java
                </h4>
                <p className="text-sm text-muted-foreground mt-1">Cipher Schools · Jun – Jul 2025</p>
                <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                  {[
                    "Built a strong foundation in core data structures — arrays, linked lists, stacks, queues, and recursion using Java",
                    "Strengthened problem-solving skills by implementing algorithms with a focus on time and space complexity",
                    "Applied OOP principles to design efficient, modular, and reusable solutions",
                  ].map((item) => (
                    <li key={item} className="flex gap-2">
                      <span className="text-primary mt-0.5 shrink-0">•</span>
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-2 mt-4">
                  {["Java", "OOP Concepts", "Data Structures & Algorithms"].map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 rounded-md bg-secondary text-secondary-foreground text-xs font-semibold hover:bg-primary/20 hover:text-primary transition-colors cursor-default"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
              <div className="md:w-44 shrink-0">
                <a
                  href="https://drive.google.com/file/d/1Uy1bidKgkQG6i-Klx0UTD7BV6xGq8qcA/view?usp=sharing"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block rounded-xl overflow-hidden border border-border hover:border-primary/50 transition-colors"
                  aria-label="View DSA Training Certificate"
                >
                  <img
                    src="/certificates/training-dsa.jpg"
                    alt="DSA Training Certificate"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-auto"
                  />
                  <p className="text-xs text-primary text-center py-2 bg-card/80">
                    View Certificate →
                  </p>
                </a>
              </div>
            </div>
          </Card>
        </div>

        {/* ── Certificates ── */}
        <div className="mb-16">
          <SectionHeading icon={Award} label="Certificates" />
          <div className="grid sm:grid-cols-2 gap-4">
            {CERTIFICATES.map((c) => (
              <div
                key={c.title}
                className="group rounded-2xl border border-border/60 bg-card/50 backdrop-blur-sm overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-[0_8px_30px_hsl(185_80%_50%/0.08)]"
              >
                <a href={c.link} target="_blank" rel="noopener noreferrer" tabIndex={-1} aria-hidden="true">
                  <img
                    src={c.preview}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className="w-full h-40 object-cover object-top border-b border-border/60 transition-transform duration-500 group-hover:scale-105"
                    onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
                  />
                </a>
                <div className="p-4 text-center">
                  <p className="font-heading font-semibold text-foreground text-sm leading-snug">{c.title}</p>
                  <p className="text-xs text-muted-foreground mt-1">{c.org}</p>
                  <a
                    href={c.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs text-primary mt-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
                  >
                    View Certificate <ExternalLink size={11} aria-hidden="true" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── GitHub Activity ── */}
        <div className="mb-16">
          <SectionHeading icon={Github} label="GitHub Activity" />
          <GitHubActivity username={GITHUB_USERNAME} />
        </div>

        {/* ── Achievements ── */}
        <div className="mb-16">
          <SectionHeading icon={Trophy} label="Achievements" />
          <div className="grid sm:grid-cols-2 gap-4">
            <a
              href="https://leetcode.com/medal/?showImg=0&id=8122549&isLevel=false"
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-2xl border border-border/60 bg-card/50 backdrop-blur-sm overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-[0_8px_30px_hsl(185_80%_50%/0.08)] block"
            >
              <div className="w-full h-48 bg-secondary/50 flex items-center justify-center p-6">
                <img
                  src="/achievements/leetcode-badge.png"
                  alt="LeetCode 50-Day Badge"
                  loading="lazy"
                  decoding="async"
                  className="h-full object-contain transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="p-4 text-center border-t border-border/60">
                <p className="text-sm font-semibold text-foreground">🏆 50-Day LeetCode Badge</p>
                <p className="text-xs text-muted-foreground mt-1">LeetCode &amp; GeeksforGeeks</p>
              </div>
            </a>

            <Card className="p-5">
              <p className="text-sm font-semibold text-foreground text-center">🏆 2nd Runner-Up in Coding Quiz</p>
              <p className="text-xs text-muted-foreground mt-1 text-center">LPU CPE</p>
              <div className="grid grid-cols-2 gap-3 mt-4">
                {RUNNER_UP.map((item, i) => (
                  <a
                    key={item.link}
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-xl overflow-hidden border border-border/60 hover:border-primary/50 transition-colors"
                    aria-label={`Open coding quiz achievement image ${i + 1}`}
                  >
                    <img src={item.image} alt={item.alt} loading="lazy" decoding="async" className="w-full h-36 object-cover" />
                  </a>
                ))}
              </div>
            </Card>
          </div>
        </div>

        {/* ── Education ── */}
        <div>
          <SectionHeading icon={GraduationCap} label="Education" />
          <div className="space-y-4">
            {EDUCATION.map((e) => (
              <Card key={e.school} className="p-5">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                  <div>
                    <h4 className="font-heading font-semibold text-foreground">{e.school}</h4>
                    <p className="text-xs text-muted-foreground mt-0.5">{e.loc}</p>
                    <p className="text-sm text-muted-foreground mt-1">{e.degree}</p>
                  </div>
                  <div className="sm:text-right shrink-0">
                    <p className="text-xs text-muted-foreground">{e.period}</p>
                    <p className="text-sm text-primary font-semibold mt-0.5">{e.score}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default JourneySection;