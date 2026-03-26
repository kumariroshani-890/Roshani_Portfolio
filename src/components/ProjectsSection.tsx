import { ExternalLink, Github, Calendar } from "lucide-react";

interface Project {
  icon: string;
  title: string;
  problem: string;
  solution: string;
  role: string;
  highlights?: string[];
  techStack: string[];
  outcome: string;
  period: string;
  liveUrl?: string;
  githubUrl?: string;
  coverImage: string;
  coverAlt: string;
}

const PROJECTS: Project[] = [
  {
    icon: "📡",
    title: "Advanced Telecom Customer Churn Analysis Dashboard",
    period: "2025",
    problem: "Telecom companies struggle to identify and reduce customer churn patterns",
    solution: "Power BI dashboard analyzing customer churn with advanced visualizations and actionable insights",
    role: "Data Analyst – Designed interactive Power BI dashboard with churn metrics and trend analysis",
    highlights: ["Customer churn analysis", "Power BI visualizations", "Actionable insights", "Trend identification"],
    techStack: ["Power BI", "Data Analytics", "Dashboard Design", "Data Visualization"],
    outcome: "Provides telecom businesses with clear, data-driven insights to understand churn patterns and take proactive retention measures.",
    githubUrl: "https://github.com/kumariroshani-890/Advanced-Telecom-Customer-Churn-Analysis-Dashboard",
    liveUrl: "https://www.linkedin.com/posts/roshanikumari110_powerbi-dataanalytics-customerchurn-activity-7408097500055818240-MJvC",
    coverImage: "/projects/telecom-dashboard-bg.png",
    coverAlt: "Telecom churn analytics concept visual",
  },
  {
    icon: "📊",
    title: "Public Libraries Interactive Dashboard",
    period: "Mar – Apr 2025",
    problem: "Complex library data across multiple counties is hard to analyze and visualize",
    solution: "Excel-based interactive dashboard to analyze key library metrics with dynamic visuals",
    role: "Data Analyst – Designed PivotTables, charts, slicers, and timelines for data visualization",
    highlights: ["PivotTables & Charts", "Slicers & Timelines", "Multi-county analysis", "Clean dynamic visuals"],
    techStack: ["Excel", "PivotTables", "Charts", "Slicers", "Data Analysis"],
    outcome: "Simplified complex library data into clean, dynamic visuals for better decision-making across multiple counties.",
    githubUrl: "https://github.com/kumariroshani-890/INT217_INTERACTIVEDASHBOARD_PUBLICLIBRARIES",
    liveUrl: "https://www.linkedin.com/posts/roshanikumari110_lpu-cse-datascience-activity-7316789902266773504-2uGJ",
    coverImage: "/projects/public-libraries-bg.png",
    coverAlt: "Public library dashboard project visual",
  },
  {
    icon: "⚙️",
    title: "Java Maven CI/CD Demo",
    period: "2025",
    problem: "Setting up CI/CD pipelines can be complex for Java projects",
    solution: "A demo project showcasing CI/CD pipeline setup using Java and Maven with automated build and deployment",
    role: "Developer – Configured Maven build system and CI/CD pipeline for automated workflows",
    highlights: ["CI/CD Pipeline", "Maven build automation", "Automated testing", "Deployment workflow"],
    techStack: ["Java", "Maven", "CI/CD", "Git"],
    outcome: "Demonstrates end-to-end CI/CD pipeline setup for Java applications, enabling automated builds, tests, and deployments.",
    githubUrl: "https://github.com/kumariroshani-890/java-maven-ci-cd-demo",
    coverImage: "/projects/java-cicd-bg.png",
    coverAlt: "Java CI/CD pipeline architecture visual",
  },
];

const ProjectCard = ({ p }: { p: Project }) => (
  <div className="group rounded-2xl border border-border/60 bg-card/50 backdrop-blur-sm overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-[0_8px_30px_hsl(185_80%_50%/0.08)]">

    {/* Cover image */}
    <div className="overflow-hidden h-48 bg-secondary/50">
      <img
        src={p.coverImage}
        alt={p.coverAlt}
        loading="lazy"
        decoding="async"
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        onError={(e) => {
          (e.target as HTMLImageElement).style.display = "none";
        }}
      />
    </div>

    <div className="p-6 md:p-8">

      {/* Title row */}
      <div className="flex items-start gap-3 mb-4">
        <span className="text-2xl shrink-0 mt-0.5">{p.icon}</span>
        <div>
          <h3 className="text-lg font-heading font-bold text-foreground leading-snug">
            {p.title}
          </h3>
          <div className="flex items-center gap-1.5 mt-1 text-xs text-muted-foreground">
            <Calendar size={11} aria-hidden="true" />
            {p.period}
          </div>
        </div>
      </div>

      {/* Problem / Solution */}
      <div className="grid md:grid-cols-2 gap-4 mb-4 text-sm">
        <div className="rounded-lg bg-secondary/40 p-3">
          <p className="text-primary font-semibold mb-1 text-xs uppercase tracking-wide">Problem</p>
          <p className="text-muted-foreground leading-relaxed">{p.problem}</p>
        </div>
        <div className="rounded-lg bg-secondary/40 p-3">
          <p className="text-primary font-semibold mb-1 text-xs uppercase tracking-wide">Solution</p>
          <p className="text-muted-foreground leading-relaxed">{p.solution}</p>
        </div>
      </div>

      {/* Role */}
      <p className="text-sm text-muted-foreground mb-4">
        <span className="text-foreground font-semibold">Role: </span>
        {p.role}
      </p>

      {/* Highlights */}
      {p.highlights && (
        <div className="flex flex-wrap gap-2 mb-4">
          {p.highlights.map((h) => (
            <span
              key={h}
              className="px-2.5 py-1 rounded-full border border-primary/20 bg-primary/5 text-primary text-xs font-medium"
            >
              {h}
            </span>
          ))}
        </div>
      )}

      {/* Tech stack */}
      <div className="flex flex-wrap gap-2 mb-5">
        {p.techStack.map((t) => (
          <span
            key={t}
            className="px-2.5 py-1 rounded-md bg-secondary text-secondary-foreground text-xs font-semibold transition-all duration-200 hover:bg-primary/20 hover:text-primary cursor-default"
          >
            {t}
          </span>
        ))}
      </div>

      {/* Outcome */}
      <div className="rounded-lg border border-primary/15 bg-primary/5 p-3 mb-5">
        <p className="text-xs text-primary font-semibold uppercase tracking-wide mb-1">
          💡 Outcome
        </p>
        <p className="text-sm text-muted-foreground leading-relaxed">{p.outcome}</p>
      </div>

      {/* Links */}
      <div className="flex flex-wrap gap-3">
        {p.liveUrl && (
          <a
            href={p.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition-all hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <ExternalLink size={13} aria-hidden="true" />
            LinkedIn Post
          </a>
        )}
        {p.githubUrl && (
          <a
            href={p.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-border text-foreground text-sm font-medium hover:border-primary/50 hover:text-primary transition-all hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <Github size={13} aria-hidden="true" />
            GitHub Repo
          </a>
        )}
      </div>
    </div>
  </div>
);

const ProjectsSection = () => {
  return (
    <section id="projects" className="section-padding">
      <div className="container mx-auto px-6 max-w-5xl">

        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-3 text-center">
          <span className="text-gradient">Projects</span>
        </h2>
        <p className="text-muted-foreground text-center mb-12">
          Hands-on work demonstrating my technical journey
        </p>

        <div className="space-y-8">
          {PROJECTS.map((p) => (
            <ProjectCard key={p.title} p={p} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;