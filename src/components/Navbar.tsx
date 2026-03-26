import { useState, useEffect, useCallback } from "react";
import { Menu, X } from "lucide-react";

const NAV_LINKS = ["About", "Skills", "Projects", "Journey", "Contact"] as const;

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  // rAF-throttled scroll listener
  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        setIsScrolled(window.scrollY > 80);
        ticking = false;
      });
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // IntersectionObserver active-section tracker
  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    NAV_LINKS.forEach((link) => {
      const el = document.getElementById(link.toLowerCase());
      if (!el) return;
      const observer = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActiveSection(link.toLowerCase()); },
        { rootMargin: "-40% 0px -55% 0px", threshold: 0 },
      );
      observer.observe(el);
      observers.push(observer);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  // Escape key closes mobile menu
  useEffect(() => {
    if (!isMobileOpen) return;
    const handleKey = (e: KeyboardEvent) => { if (e.key === "Escape") setIsMobileOpen(false); };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isMobileOpen]);

  // Body scroll lock when mobile menu open
  useEffect(() => {
    document.body.style.overflow = isMobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isMobileOpen]);

  const closeMobile = useCallback(() => setIsMobileOpen(false), []);

  return (
    <>
      {/*
        Outer wrapper: always fixed, full-width, handles the top padding so
        the pill can visually "float" with space above it when scrolled.
        Pointer-events none on wrapper so the empty space around the pill
        isn't accidentally blocking clicks.
      */}
      <div
        className={`fixed top-0 left-0 right-0 z-50 pointer-events-none transition-all duration-500 ${
          isScrolled ? "pt-4 px-4 md:px-8" : "pt-0 px-0"
        }`}
      >
        <nav
          role="navigation"
          aria-label="Main navigation"
          // pointer-events-auto restores clicks on the nav itself
          className={`pointer-events-auto transition-all duration-500 ease-in-out ${
            isScrolled
              ? // ── Scrolled: floating pill centered on screen ──
                "mx-auto max-w-xl rounded-2xl border border-border/70 bg-background/80 backdrop-blur-xl shadow-[0_4px_30px_hsl(185_80%_50%/0.08)] px-5 py-3"
              : // ── Top: full-width bar ──
                "w-full border-b-0 bg-transparent px-0 py-0"
          }`}
        >
          <div
            className={`flex items-center justify-between transition-all duration-500 ${
              isScrolled ? "" : "container mx-auto px-6 py-4"
            }`}
          >
            {/* Logo */}
            <a
              href="#"
              aria-label="Roshani Kumari — back to top"
              className={`font-heading font-bold text-primary hover:opacity-75 transition-all duration-300 ${
                isScrolled ? "text-base" : "text-xl"
              }`}
            >
              RK
            </a>

            {/* Desktop links */}
            <div className="hidden md:flex items-center gap-6" role="list">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.toLowerCase();
                return (
                  <a
                    key={link}
                    href={`#${link.toLowerCase()}`}
                    role="listitem"
                    className={`relative text-sm transition-all duration-200
                      after:absolute after:bottom-[-3px] after:left-0 after:h-[2px]
                      after:rounded-full after:bg-primary after:transition-all after:duration-300
                      ${isActive
                        ? "text-primary after:w-full"
                        : "text-muted-foreground hover:text-primary after:w-0 hover:after:w-full"
                      }`}
                  >
                    {link}
                  </a>
                );
              })}
            </div>

            {/* Mobile toggle */}
            <button
              className="md:hidden p-2 rounded-lg text-foreground hover:bg-secondary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              onClick={() => setIsMobileOpen((prev) => !prev)}
              aria-expanded={isMobileOpen}
              aria-controls="mobile-menu"
              aria-label={isMobileOpen ? "Close menu" : "Open menu"}
            >
              {isMobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile dropdown — outside the pill so it drops below it cleanly */}
      <div
        id="mobile-menu"
        className={`fixed z-40 left-0 right-0 md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          isScrolled ? "top-[4.5rem]" : "top-[56px]"
        } ${isMobileOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0 pointer-events-none"}`}
        aria-hidden={!isMobileOpen}
      >
        <div
          className={`mx-4 md:mx-8 rounded-2xl border border-border/70 bg-card/95 backdrop-blur-xl shadow-lg px-4 pb-4 pt-3 flex flex-col gap-1 ${
            isScrolled ? "" : "rounded-t-none border-t-0"
          }`}
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.toLowerCase();
            return (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                onClick={closeMobile}
                className={`py-2.5 px-3 rounded-xl text-sm font-medium transition-colors duration-200 ${
                  isActive
                    ? "text-primary bg-primary/10"
                    : "text-muted-foreground hover:text-primary hover:bg-secondary"
                }`}
              >
                {link}
              </a>
            );
          })}
        </div>
      </div>
    </>
  );
};

export default Navbar;