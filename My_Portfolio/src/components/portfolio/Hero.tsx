import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowRight, ArrowUpRight, Briefcase, Code2, Sparkles } from "lucide-react";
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

      <div className="relative max-w-7xl mx-auto px-6 md:px-12 grid md:grid-cols-12 gap-12 lg:gap-16 items-center w-full">
        <div className="md:col-span-7 space-y-7 animate-fade-in-up">
          <div className="group inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/[0.04] backdrop-blur-md border border-white/15 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] text-xs sm:text-sm font-medium text-foreground/90 hover:border-white/35 hover:bg-white/[0.08] hover:shadow-[0_0_28px_rgba(255,255,255,0.12)] hover:-translate-y-0.5 transition-all duration-300 cursor-default">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <Sparkles size={14} className="text-primary/80 transition-transform duration-500 group-hover:rotate-90 group-hover:scale-110 group-hover:text-white" />
            <span className="tracking-wide">{heroData?.badge_text || "Available for work"}</span>
          </div>

          <h1 className="text-5xl sm:text-6xl lg:text-[4.5rem] font-extrabold leading-[1.03] tracking-tight">
            {heroData?.greeting || "Hi, I'm"}{" "}
            <span className="metallic-shimmer inline-block transition-transform duration-300 hover:scale-[1.02] cursor-default">
              {heroData?.name || "Abdullah"}
            </span>
          </h1>

          <div className="flex items-center gap-3 text-xl sm:text-2xl md:text-3xl font-semibold text-foreground/90 h-10 tracking-tight">
            <span className="hidden sm:inline-flex items-center px-2.5 py-1 rounded-md bg-white/[0.05] border border-white/10 text-[11px] font-mono uppercase tracking-[0.2em] text-muted-foreground">
              Focus
            </span>
            <span>
              {text}
              <span className="inline-block w-0.5 h-7 bg-primary ml-1.5 align-middle animate-blink shadow-[0_0_10px_rgba(255,255,255,0.65)]" />
            </span>
          </div>

          <p className="text-base sm:text-lg text-muted-foreground max-w-xl leading-relaxed">
            {heroData?.description || "I craft fast, beautiful, and scalable web applications with 1+ year of hands-on experience building modern digital products that help businesses grow."}
          </p>

          <div className="flex flex-wrap gap-4 pt-1">
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                playClick();
                scrollToSection("#contact");
              }}
              className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full gradient-primary text-primary-foreground font-semibold btn-shine shadow-[0_8px_30px_rgba(255,255,255,0.18)] hover:shadow-[0_0_38px_rgba(255,255,255,0.36)] hover:-translate-y-1 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300"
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

          <div className="flex flex-wrap items-center gap-3 pt-3">
            {heroData?.social_links?.map((link: any, idx: number) => {
              const iconName = link.name.charAt(0).toUpperCase() + link.name.slice(1).toLowerCase();
              const Icon = (Icons as any)[iconName] || (Icons as any).Link;
              return (
                <a
                  key={idx}
                  href={link.url}
                  target="_blank"
                  rel="noreferrer"
                  onClick={playClick}
                  className="group inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-white/[0.04] backdrop-blur-md border border-white/12 text-sm text-muted-foreground hover:text-foreground hover:border-white/45 hover:bg-white/[0.09] hover:-translate-y-1 hover:shadow-[0_10px_28px_-6px_rgba(255,255,255,0.2)] active:scale-95 transition-all duration-300"
                  aria-label={link.name}
                >
                  <Icon size={16} className="transition-transform duration-300 group-hover:scale-110" />
                  <span className="capitalize font-medium">{link.name}</span>
                  <ArrowUpRight size={13} className="opacity-50 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              );
            })}
          </div>
        </div>

        <div className="md:col-span-5 relative flex justify-center md:justify-end animate-scale-in">
          <div
            ref={portraitRef}
            onMouseMove={handlePortraitMove}
            onMouseLeave={handlePortraitLeave}
            className="relative group p-4"
            style={{ perspective: "1000px" }}
          >
            {/* Architectural studio corner brackets */}
            <span className="absolute top-0 left-0 w-5 h-5 border-t border-l border-white/25 rounded-tl-md transition-all duration-500 group-hover:border-white/60 group-hover:-translate-x-1 group-hover:-translate-y-1 pointer-events-none" />
            <span className="absolute top-0 right-0 w-5 h-5 border-t border-r border-white/25 rounded-tr-md transition-all duration-500 group-hover:border-white/60 group-hover:translate-x-1 group-hover:-translate-y-1 pointer-events-none" />
            <span className="absolute bottom-0 left-0 w-5 h-5 border-b border-l border-white/25 rounded-bl-md transition-all duration-500 group-hover:border-white/60 group-hover:-translate-x-1 group-hover:translate-y-1 pointer-events-none" />
            <span className="absolute bottom-0 right-0 w-5 h-5 border-b border-r border-white/25 rounded-br-md transition-all duration-500 group-hover:border-white/60 group-hover:translate-x-1 group-hover:translate-y-1 pointer-events-none" />

            {/* Soft ambient halo */}
            <div className="absolute -inset-6 bg-white/[0.08] rounded-full blur-3xl opacity-55 group-hover:opacity-95 group-hover:scale-105 transition-all duration-700 pointer-events-none" />
            {/* Counter-rotating outer orbital ring */}
            <div className="absolute inset-0 rounded-full p-[1px] opacity-40 group-hover:opacity-90 group-hover:scale-105 transition-all duration-500 pointer-events-none">
              <div className="w-full h-full rounded-full conic-halo-reverse" />
            </div>

            {/* 3D tilt rotating metallic hairline frame */}
            <div
              className="relative rounded-full p-[1.5px] shadow-[0_28px_80px_-15px_rgba(0,0,0,0.9)] transition-transform duration-300 ease-out will-change-transform"
              style={{
                transform: "rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg))",
              }}
            >
              <div className="absolute inset-0 rounded-full conic-halo opacity-85 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              <div className="relative rounded-full p-2.5 bg-background">
                <div className="relative w-64 h-64 sm:w-72 sm:h-72 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden ring-1 ring-white/20 group-hover:ring-white/40 transition-all duration-500 bg-secondary/60">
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
                  {/* Subtle studio vignette */}
                  <div className="absolute inset-0 shadow-[inset_0_0_40px_rgba(0,0,0,0.35)] pointer-events-none" />
                  {/* Specular light reflection on hover */}
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                    style={{
                      background:
                        "radial-gradient(280px circle at var(--glare-x, 50%) var(--glare-y, 50%), rgba(255,255,255,0.16), transparent 65%)",
                    }}
                  />
                </div>
              </div>
            </div>

            <div className="absolute bottom-1 -left-2 md:bottom-2 md:-left-4 glass-panel vip-hover-card rounded-2xl px-4 py-2.5 flex items-center gap-3 border border-white/15 animate-float-gentle hover:scale-105 cursor-default">
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse-ring" />
              <span className="text-xs sm:text-sm font-semibold tracking-tight">{heroData?.status_badge || "Open to work"}</span>
            </div>
            <div
              className="absolute top-1 -right-2 md:top-2 md:-right-4 glass-panel vip-hover-card rounded-2xl px-4 py-2.5 border border-white/15 flex items-center gap-3 animate-float-gentle hover:scale-105 cursor-default"
              style={{ animationDelay: "1.2s" }}
            >
              <div className="w-9 h-9 rounded-xl bg-white/[0.06] border border-white/10 flex items-center justify-center text-foreground/90">
                <Code2 size={17} />
              </div>
              <div>
                <div className="text-xl font-bold gradient-text leading-none">{heroData?.stats_number || "15+"}</div>
                <div className="text-[11px] text-muted-foreground tracking-wide mt-0.5">{heroData?.stats_text || "Projects"}</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle scroll cue */}
      <button
        type="button"
        onClick={() => {
          playClick();
          scrollToSection("#about");
        }}
        aria-label="Scroll to about section"
        className="hidden md:flex flex-col items-center gap-1.5 absolute bottom-6 left-1/2 -translate-x-1/2 text-[11px] uppercase tracking-[0.25em] text-muted-foreground/70 hover:text-foreground transition-colors duration-300 group"
      >
        <span>Scroll</span>
        <ArrowDown size={14} className="animate-bounce opacity-75 group-hover:opacity-100" />
      </button>
    </section>
  );
};

export default Hero;
