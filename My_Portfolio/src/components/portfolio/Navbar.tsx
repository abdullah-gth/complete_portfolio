import { useEffect, useState } from "react";
import { useClickSound } from "@/hooks/useClickSound";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { API_BASE } from "@/lib/api";

const easeInOutCubic = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

const scrollToSection = (href: string) => {
  const id = href.replace("#", "");
  const el = document.getElementById(id);
  if (!el) return;

  const headerOffset = 80;
  const start = window.scrollY;
  const target = el.getBoundingClientRect().top + window.scrollY - headerOffset;
  const distance = target - start;
  const duration = Math.min(Math.max(Math.abs(distance) * 0.6, 600), 1200);
  let startTime: number | null = null;

  const step = (timestamp: number) => {
    if (!startTime) startTime = timestamp;
    const elapsed = timestamp - startTime;
    const progress = Math.min(elapsed / duration, 1);
    window.scrollTo(0, start + distance * easeInOutCubic(progress));
    if (progress < 1) requestAnimationFrame(step);
  };

  requestAnimationFrame(step);
};

const Navbar = () => {
  const [config, setConfig] = useState<any>(null);
  const [links, setLinks] = useState([
    { href: "#home", label: "Home" },
    { href: "#about", label: "About" },
    { href: "#skills", label: "Skills" }, 
    { href: "#portfolio", label: "Portfolio" },
    { href: "#contact", label: "Contact" },
  ]);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeHref, setActiveHref] = useState("#home");
  const [open, setOpen] = useState(false);
  const playClick = useClickSound();

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 20);

      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(100, Math.max(0, (y / docHeight) * 100)) : 0);

      const probeY = y + 140;
      let current = links[0]?.href || "#home";
      for (const link of links) {
        const id = link.href.replace("#", "");
        const el = document.getElementById(id);
        if (el && el.offsetTop <= probeY) {
          current = link.href;
        }
      }
      setActiveHref(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [links]);

  useEffect(() => {
    const fetchLinks = async () => {
      try {
        const response = await fetch(`${API_BASE}/navbar/`);
        const result = await response.json();
        if (result.success && result.data) {
          setConfig(result.data);
          if (result.data.links && result.data.links.length > 0) {
            setLinks(result.data.links);
          }
        }
      } catch (error) {
        console.error("Failed to fetch navbar links:", error);
      }
    };
    fetchLinks();
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    playClick();
    setOpen(false);
    scrollToSection(href);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-background/75 backdrop-blur-2xl border-b border-white/[0.1] shadow-[0_12px_40px_-14px_rgba(0,0,0,0.85)]"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 md:px-12 h-16 md:h-20 flex items-center justify-between">
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, "#home")}
          className="group inline-flex items-center gap-2 text-xl md:text-2xl font-bold font-[Poppins] tracking-tight transition-transform duration-300 hover:-translate-y-0.5"
        >
          <span className="gradient-text transition-all duration-300 group-hover:tracking-normal group-hover:brightness-125">
            {config?.logo_text || "Abdullah"}
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-white/70 transition-all duration-300 group-hover:bg-white group-hover:scale-150 group-hover:shadow-[0_0_10px_rgba(255,255,255,0.9)]" />
        </a>

        <ul className="hidden md:flex items-center gap-1 px-2 py-1.5 rounded-full bg-white/[0.035] border border-white/[0.09] backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_8px_24px_-12px_rgba(0,0,0,0.6)]">
          {links.map((l) => {
            const isActive = activeHref === l.href;
            return (
              <li key={l.href}>
                <a
                  href={l.href}
                  data-active={isActive}
                  onClick={(e) => handleNavClick(e, l.href)}
                  className={`nav-pill-item px-4 py-1.5 rounded-full text-sm font-medium inline-block ${
                    isActive
                      ? "bg-white/[0.12] text-foreground shadow-[inset_0_1px_0_rgba(255,255,255,0.16)]"
                      : "text-muted-foreground hover:text-foreground hover:bg-white/[0.07] hover:-translate-y-0.5"
                  }`}
                >
                  {l.label}
                </a>
              </li>
            );
          })}
        </ul>

        <a
          href={config?.button_link || "#contact"}
          onClick={(e) => {
            if ((config?.button_link || "#contact").startsWith("#")) {
              handleNavClick(e, config?.button_link || "#contact");
            }
          }}
          className="group hidden md:inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full gradient-primary text-primary-foreground text-sm font-semibold btn-shine shadow-[0_4px_20px_rgba(255,255,255,0.14)] hover:shadow-[0_8px_30px_rgba(255,255,255,0.28)] hover:-translate-y-0.5 hover:scale-[1.03] active:scale-[0.98] transition-all duration-300"
        >
          <span>{config?.button_text || "Hire Me"}</span>
          <ArrowUpRight
            size={15}
            className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </a>

        <button
          onClick={() => {
            playClick();
            setOpen(!open);
          }}
          className="md:hidden p-2 rounded-xl bg-white/[0.04] border border-white/[0.08] hover:bg-white/[0.1] hover:border-white/25 transition-smooth"
          aria-label="Toggle menu"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {/* Subtle scroll progress hairline */}
      <div className="absolute bottom-0 inset-x-0 h-[1px] bg-transparent pointer-events-none">
        <div
          className="h-full bg-gradient-to-r from-white/10 via-white/50 to-white/80 transition-[width] duration-150 ease-out"
          style={{ width: `${scrollProgress}%`, opacity: scrolled ? 1 : 0 }}
        />
      </div>

      {open && (
        <div className="md:hidden bg-background/90 backdrop-blur-2xl border-t border-white/[0.08] animate-fade-in">
          <ul className="flex flex-col p-6 gap-2">
            {links.map((l) => {
              const isActive = activeHref === l.href;
              return (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={(e) => handleNavClick(e, l.href)}
                    className={`block px-4 py-2.5 rounded-xl text-base font-medium transition-smooth ${
                      isActive
                        ? "bg-white/[0.08] text-foreground"
                        : "text-muted-foreground hover:text-foreground hover:bg-white/[0.04]"
                    }`}
                  >
                    {l.label}
                  </a>
                </li>
              );
            })}
            <a
              href={config?.button_link || "#contact"}
              onClick={(e) => {
                if ((config?.button_link || "#contact").startsWith("#")) {
                  handleNavClick(e, config?.button_link || "#contact");
                }
              }}
              className="mt-3 inline-flex items-center justify-center px-5 py-3 rounded-full gradient-primary text-primary-foreground font-semibold btn-shine"
            >
              {config?.button_text || "Hire Me"}
            </a>
          </ul>
        </div>
      )}
    </header>
  );
};

export default Navbar;
