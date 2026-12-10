import { useEffect, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, Briefcase, Sparkles } from "lucide-react";
import * as Icons from "lucide-react";
import { useClickSound } from "@/hooks/useClickSound";
import { API_BASE, getMediaUrl } from "@/lib/api";
import profileImg from "@/assets/abdullah.jpg";

const scrollToSection = (href: string) => {
  const id = href.replace("#", "");
  const el = document.getElementById(id);
  if (!el) return;

  const headerOffset = 80;
  const elPosition = el.getBoundingClientRect().top + window.scrollY;
  const offsetPosition = elPosition - headerOffset;

  window.scrollTo({
    top: offsetPosition,
    behavior: "smooth",
  });
};

const phrases = [
  "Full Stack Developer",
  "React Specialist",
  "API Architect",
  "Problem Solver",
];

const Hero = () => {
  const [heroData, setHeroData] = useState<any>(null);
  const [heroLoaded, setHeroLoaded] = useState(false);
  const [dynamicPhrases, setDynamicPhrases] = useState<string[]>(phrases);
  
  const [text, setText] = useState("");
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const playClick = useClickSound();

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const el = sectionRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--spotlight-x", `${e.clientX - rect.left}px`);
    el.style.setProperty("--spotlight-y", `${e.clientY - rect.top}px`);
  };

  const handlePortraitMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = portraitRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const rotateY = (x - 0.5) * 12;
    const rotateX = (0.5 - y) * 12;
    el.style.setProperty("--rx", `${rotateX.toFixed(2)}deg`);
    el.style.setProperty("--ry", `${rotateY.toFixed(2)}deg`);
    el.style.setProperty("--glare-x", `${(x * 100).toFixed(1)}%`);
    el.style.setProperty("--glare-y", `${(y * 100).toFixed(1)}%`);
  };

  const handlePortraitLeave = () => {
    const el = portraitRef.current;
    if (!el) return;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
    el.style.setProperty("--glare-x", "50%");
    el.style.setProperty("--glare-y", "50%");
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const heroRes = await fetch(`${API_BASE}/hero/`);
        const heroResult = await heroRes.json();
        
        if (heroResult.success && heroResult.data) {
          setHeroData(heroResult.data);
          const phrasesArray = heroResult.data.typing_phrases
            .split(",")
            .map((p: string) => p.trim())
            .filter((p: string) => p.length > 0);
          if (phrasesArray.length > 0) {
            setDynamicPhrases(phrasesArray);
          }
        }
      } catch (error) {
        console.error("Failed to fetch hero data:", error);
      } finally {
        setHeroLoaded(true);
      }
    };
    fetchData();
  }, []);

  useEffect(() => {
    const current = dynamicPhrases[phraseIdx] || "";
    const speed = deleting ? 50 : 100;
    const timeout = setTimeout(() => {
      if (!deleting) {
        setText(current.slice(0, text.length + 1));
        if (text.length + 1 === current.length) {
          setTimeout(() => setDeleting(true), 1600);
        }
      } else {
        setText(current.slice(0, text.length - 1));
        if (text.length - 1 === 0) {
          setDeleting(false);
          setPhraseIdx((p) => (p + 1) % dynamicPhrases.length);
        }
      }
    }, speed);
    return () => clearTimeout(timeout);
  }, [text, deleting, phraseIdx, dynamicPhrases]);

  return (
    <section
      ref={sectionRef}
      id="home"
      onMouseMove={handleMouseMove}
      className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden gradient-hero"
    >
      {/* Subtle architectural grid & ambient spotlight */}
      <div className="absolute inset-0 hero-grid-bg pointer-events-none" />
      <div
        className="absolute inset-0 pointer-events-none transition-opacity duration-500"
        style={{
          background:
            "radial-gradient(560px circle at var(--spotlight-x, 72%) var(--spotlight-y, 45%), rgba(255,255,255,0.045), transparent 70%)",
        }}
      />
      <div className="absolute top-24 -left-24 w-80 h-80 bg-white/[0.04] rounded-full blur-[110px] pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-96 h-96 bg-white/[0.035] rounded-full blur-[120px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 md:px-12 grid md:grid-cols-2 gap-12 items-center w-full">
        <div className="space-y-6 animate-fade-in-up">
          <div className="group inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.04] backdrop-blur-md border border-white/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] text-sm font-medium text-primary/95 hover:border-white/30 hover:bg-white/[0.08] hover:shadow-[0_0_24px_rgba(255,255,255,0.1)] hover:-translate-y-0.5 transition-all duration-300 cursor-default">
            <Sparkles size={14} className="text-primary/80 transition-transform duration-500 group-hover:rotate-90 group-hover:scale-110 group-hover:text-white" />
            <span>{heroData?.badge_text || "Available for work"}</span>
          </div>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.08] tracking-tight">
            {heroData?.greeting || "Hi, I'm"}{" "}
            <span className="metallic-shimmer inline-block transition-transform duration-300 hover:scale-[1.02] cursor-default">
              {heroData?.name || "Abdullah"}
            </span>
          </h1>

          <div className="text-2xl md:text-3xl font-semibold text-foreground/85 h-10 tracking-tight">
            {text}
            <span className="inline-block w-0.5 h-7 bg-primary ml-1.5 align-middle animate-blink shadow-[0_0_8px_rgba(255,255,255,0.55)]" />
          </div>

          <p className="text-lg text-muted-foreground max-w-xl leading-relaxed">
            {heroData?.description || "I craft fast, beautiful, and scalable web applications with 1+ year of hands-on experience building modern digital products that help businesses grow."}
          </p>

          <div className="flex flex-wrap gap-4 pt-2">
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                playClick();
                scrollToSection("#contact");
              }}
              className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full gradient-primary text-primary-foreground font-semibold btn-shine shadow-[0_6px_26px_rgba(255,255,255,0.16)] hover:shadow-[0_0_34px_rgba(255,255,255,0.34)] hover:-translate-y-1 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300"
            >
              <Briefcase size={18} className="transition-transform duration-300 group-hover:-rotate-12 group-hover:scale-110" />
              <span>{heroData?.primary_btn_text || "Hire Me"}</span>
              <ArrowRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-1.5"
              />
            </a>
            <a
              href="#portfolio"
              onClick={(e) => {
                e.preventDefault();
                playClick();
                scrollToSection("#portfolio");
              }}
              className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white/[0.04] backdrop-blur-md border border-white/15 text-foreground font-semibold btn-shine hover:border-white/50 hover:bg-white/[0.09] hover:shadow-[0_0_28px_rgba(255,255,255,0.12)] hover:-translate-y-1 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300"
            >
              <span>{heroData?.secondary_btn_text || "View Portfolio"}</span>
              <ArrowUpRight
                size={17}
                className="text-muted-foreground transition-all duration-300 group-hover:text-foreground group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          </div>

          <div className="flex items-center gap-3.5 pt-4">
            {heroData?.social_links?.map((link: any, idx: number) => {
              const iconName = link.name.charAt(0).toUpperCase() + link.name.slice(1).toLowerCase();
              const Icon = (Icons as any)[iconName] || (Icons as any).Link;
              return (
                <a
                  key={idx}
                  href={link.url}
                  target="_blank"
                  rel="noreferrer"
                  className="group relative p-3.5 rounded-full bg-white/[0.04] backdrop-blur-md border border-white/12 text-muted-foreground hover:text-white hover:border-white/50 hover:bg-white/[0.1] hover:-translate-y-1.5 hover:scale-110 hover:shadow-[0_10px_28px_-4px_rgba(255,255,255,0.22)] active:scale-95 transition-all duration-300"
                  aria-label={link.name}
                >
                  <Icon size={18} className="transition-transform duration-300 group-hover:scale-110" />
                  <span className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-full bg-background/90 border border-white/15 text-[11px] font-medium text-foreground capitalize whitespace-nowrap opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200 shadow-lg">
                    {link.name}
                  </span>
                </a>
              );
            })}
          </div>
        </div>

        <div className="relative flex justify-center md:justify-end animate-scale-in">
          <div
            ref={portraitRef}
            onMouseMove={handlePortraitMove}
            onMouseLeave={handlePortraitLeave}
            className="relative group"
            style={{ perspective: "1000px" }}
          >
            {/* Soft ambient halo */}
            <div className="absolute -inset-8 bg-white/[0.07] rounded-full blur-3xl opacity-55 group-hover:opacity-95 group-hover:scale-105 transition-all duration-700 pointer-events-none" />
            {/* Counter-rotating outer orbital ring */}
            <div className="absolute -inset-5 rounded-full p-[1px] opacity-40 group-hover:opacity-90 group-hover:scale-105 transition-all duration-500 pointer-events-none">
              <div className="w-full h-full rounded-full conic-halo-reverse" />
            </div>

            {/* 3D tilt rotating metallic hairline frame */}
            <div
              className="relative rounded-full p-[1.5px] shadow-[0_24px_70px_-15px_rgba(0,0,0,0.85)] transition-transform duration-300 ease-out will-change-transform"
              style={{
                transform: "rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg))",
              }}
            >
              <div className="absolute inset-0 rounded-full conic-halo opacity-80 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              <div className="relative rounded-full p-2 bg-background">
                <div className="relative w-72 h-72 md:w-96 md:h-96 rounded-full overflow-hidden ring-1 ring-white/15 group-hover:ring-white/35 transition-all duration-500 bg-secondary/60">
                  {!heroLoaded ? (
                    <div className="w-full h-full bg-white/[0.06] animate-pulse" />
                  ) : (
                    <img
                      src={getMediaUrl(heroData?.profile_image) || profileImg}
                      alt="Abdullah - Full Stack Developer"
                      width={800}
                      height={800}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                    />
                  )}
                  {/* Specular light reflection on hover */}
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                    style={{
                      background:
                        "radial-gradient(280px circle at var(--glare-x, 50%) var(--glare-y, 50%), rgba(255,255,255,0.14), transparent 65%)",
                    }}
                  />
                </div>
              </div>
            </div>

            <div className="absolute -bottom-3 -left-3 md:-bottom-4 md:-left-4 glass-panel vip-hover-card rounded-2xl px-5 py-3 flex items-center gap-3 animate-float-gentle hover:scale-105 cursor-default">
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse-ring" />
              <span className="text-sm font-semibold tracking-tight">{heroData?.status_badge || "Open to work"}</span>
            </div>
            <div
              className="absolute -top-3 -right-3 md:-top-4 md:-right-4 glass-panel vip-hover-card rounded-2xl px-5 py-3 animate-float-gentle hover:scale-105 cursor-default"
              style={{ animationDelay: "1.2s" }}
            >
              <div className="text-2xl font-bold gradient-text leading-tight">{heroData?.stats_number || "15+"}</div>
              <div className="text-xs text-muted-foreground tracking-wide">{heroData?.stats_text || "Projects"}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
