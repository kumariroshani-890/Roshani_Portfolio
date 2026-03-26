import { Code2, Globe, Database, Users } from "lucide-react";

const SKILL_CATEGORIES = [
  {
    title: "Programming Languages",
    icon: Code2,
    skills: ["Java", "Python", "C", "C++", "JavaScript"],
  },
  {
    title: "Web Development",
    icon: Globe,
    skills: ["HTML", "CSS", "NodeJS"],
  },
  {
    title: "Database & Tools",
    icon: Database,
    skills: ["MySQL", "Git", "Jupyter Notebook", "Google Colab", "VS Code"],
  },
  {
    title: "Soft Skills",
    icon: Users,
    skills: ["Problem-Solving", "Adaptability", "Teamwork"],
  },
];

const SkillsSection = () => {
  return (
    <section id="skills" className="section-padding">
      <div className="container mx-auto px-6 max-w-4xl">

        {/* ── Heading ── */}
        <h2 className="text-3xl md:text-4xl font-heading font-extrabold text-foreground mb-3 text-center">
          <span className="text-gradient">Skills</span>
        </h2>
        <p className="text-muted-foreground text-center mb-12">
          Technologies and tools I work with
        </p>

        {/* ── Grid ── */}
        <div className="grid md:grid-cols-2 gap-6">
          {SKILL_CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            return (
              <div
                key={cat.title}
                className="group rounded-2xl border border-border/60 bg-card/50 backdrop-blur-sm p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-[0_8px_30px_hsl(185_80%_50%/0.08)]"
              >
                {/* Card header */}
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary/20">
                    <Icon size={18} aria-hidden="true" />
                  </div>
                  <h3 className="text-base font-heading font-extrabold text-foreground">
                    {cat.title}
                  </h3>
                </div>

                {/* Skill pills */}
                <div className="flex flex-wrap gap-2">
                  {cat.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1.5 rounded-md bg-secondary text-secondary-foreground text-sm font-semibold transition-all duration-200 hover:scale-105 hover:bg-primary/20 hover:text-primary cursor-default"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;