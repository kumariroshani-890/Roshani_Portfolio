import { Github, Linkedin, Mail, Youtube, Send } from "lucide-react";
import { useState } from "react";

const SOCIALS = [
  {
    url: "https://github.com/kumariroshani-890",
    icon: Github,
    label: "GitHub",
    href: false,
    hoverClass: "hover:text-primary hover:border-primary/40 hover:bg-primary/5",
  },
  {
    url: "https://www.linkedin.com/in/roshani-kumari-0b9b9028a/",
    icon: Linkedin,
    label: "LinkedIn",
    href: false,
    hoverClass: "hover:text-primary hover:border-primary/40 hover:bg-primary/5",
  },
  {
    url: "mailto:roshni1985upl@gmail.com",
    icon: Mail,
    label: "Email",
    href: true, // mailto — use <a> directly, no window.open needed
    hoverClass: "hover:text-primary hover:border-primary/40 hover:bg-primary/5",
  },
  {
    url: "https://www.youtube.com/@DebugWithRoshani",
    icon: Youtube,
    label: "YouTube",
    href: false,
    hoverClass: "hover:text-red-400 hover:border-red-400/40 hover:bg-red-400/5",
  },
] as const;

const INPUT_CLASS =
  "w-full px-4 py-2.5 rounded-xl bg-secondary/60 border border-border/60 text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 focus:bg-secondary transition-all duration-200";

const ContactSection = () => {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Contact from ${formData.name}`);
    const body = encodeURIComponent(formData.message);
    window.location.href = `mailto:roshni1985upl@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="section-padding">
      <div className="container mx-auto px-6 max-w-4xl">

        {/* ── Heading ── */}
        <h2 className="text-3xl md:text-4xl font-heading font-extrabold text-foreground mb-3 text-center">
          Get In <span className="text-gradient">Touch</span>
        </h2>
        <p className="text-muted-foreground text-center mb-12">
          Let&apos;s connect and discuss opportunities
        </p>

        <div className="grid md:grid-cols-2 gap-6">

          {/* ── Connect panel ── */}
          <div className="rounded-2xl border border-border/60 bg-card/50 backdrop-blur-sm p-6 flex flex-col gap-6">
            <div>
              <h3 className="text-lg font-heading font-extrabold text-foreground mb-1">
                Connect With Me
              </h3>
              <p className="text-sm text-muted-foreground">
                Open to opportunities, collaborations, and conversations.
              </p>
            </div>

            {/* Social buttons — no floating animation, clean hover only */}
            <div className="flex gap-3">
              {SOCIALS.map(({ url, icon: Icon, label, href, hoverClass }) =>
                href ? (
                  <a
                    key={url}
                    href={url}
                    aria-label={label}
                    className={`p-3 rounded-full border border-border/60 text-muted-foreground transition-all duration-200 hover:scale-110 hover:-translate-y-0.5 ${hoverClass}`}
                  >
                    <Icon size={20} aria-hidden="true" />
                  </a>
                ) : (
                  <a
                    key={url}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className={`p-3 rounded-full border border-border/60 text-muted-foreground transition-all duration-200 hover:scale-110 hover:-translate-y-0.5 ${hoverClass}`}
                  >
                    <Icon size={20} aria-hidden="true" />
                  </a>
                )
              )}
            </div>

            {/* Direct email */}
            <div className="mt-auto pt-4 border-t border-border/40">
              <p className="text-xs text-muted-foreground mb-1 uppercase tracking-wide font-medium">
                Email me directly
              </p>
              <a
                href="mailto:roshni1985upl@gmail.com"
                className="text-sm text-primary hover:underline break-all"
              >
                roshni1985upl@gmail.com
              </a>
            </div>
          </div>

          {/* ── Contact form ── */}
          <div className="rounded-2xl border border-border/60 bg-card/50 backdrop-blur-sm p-6">
            <h3 className="text-lg font-heading font-extrabold text-foreground mb-4">
              Send a Message
            </h3>

            {/*
              Using div + role="form" instead of <form> per artifact guidelines.
              handleSubmit is called from the button's onClick.
            */}
            <div role="form" aria-label="Contact form" className="space-y-3">
              <div>
                <label htmlFor="contact-name" className="text-xs text-muted-foreground font-medium mb-1 block">
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  placeholder="Your name"
                  value={formData.name}
                  onChange={handleChange}
                  className={INPUT_CLASS}
                  autoComplete="name"
                />
              </div>

              <div>
                <label htmlFor="contact-email" className="text-xs text-muted-foreground font-medium mb-1 block">
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  placeholder="your@email.com"
                  value={formData.email}
                  onChange={handleChange}
                  className={INPUT_CLASS}
                  autoComplete="email"
                />
              </div>

              <div>
                <label htmlFor="contact-message" className="text-xs text-muted-foreground font-medium mb-1 block">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  placeholder="What's on your mind?"
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  className={`${INPUT_CLASS} resize-none`}
                />
              </div>

              <button
                type="button"
                onClick={handleSubmit}
                className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-primary text-primary-foreground font-bold text-sm hover:opacity-90 transition-all duration-200 hover:scale-[1.02] hover:shadow-lg hover:shadow-primary/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary mt-1"
              >
                <Send size={14} aria-hidden="true" />
                Send Message
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ContactSection;