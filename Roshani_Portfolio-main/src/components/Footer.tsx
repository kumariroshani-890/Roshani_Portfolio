import { Heart, Github, Linkedin, Youtube } from "lucide-react";

const SOCIAL_LINKS = [
  { url: "https://github.com/kumariroshani-890", icon: Github, label: "GitHub" },
  { url: "https://www.linkedin.com/in/roshani-kumari-0b9b9028a/", icon: Linkedin, label: "LinkedIn" },
  { url: "https://www.youtube.com/@DebugWithRoshani", icon: Youtube, label: "YouTube" },
];

const NAV_LINKS = ["About", "Skills", "Projects", "Journey", "Contact"];

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border/60 bg-card/30 backdrop-blur-sm">
      <div className="container mx-auto px-6 py-10">

        {/* Top row */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-8">

          {/* Branding */}
          <div>
            <p className="font-heading font-bold text-lg text-primary">RK</p>
            <p className="text-xs text-muted-foreground mt-0.5">Aspiring Data Scientist</p>
          </div>

          {/* Nav links */}
          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase()}`}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors duration-200"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Socials */}
          <div className="flex items-center gap-3">
            {SOCIAL_LINKS.map(({ url, icon: Icon, label }) => (
              <a
                key={url}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="p-2 rounded-full border border-border/60 text-muted-foreground hover:text-primary hover:border-primary/40 transition-all duration-200 hover:scale-110"
              >
                <Icon size={15} aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-border/40 pt-6">
          <p className="text-xs text-muted-foreground flex flex-wrap items-center justify-center gap-1 text-center">
            © {year} Roshani Kumari. All rights reserved.
            <span className="text-border/80">•</span>
            Built with{" "}
            <Heart size={11} className="text-primary fill-primary" aria-label="love" />{" "}
            and cloud dreams
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;