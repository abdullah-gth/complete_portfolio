import { useState, useEffect } from "react";
import * as Icons from "lucide-react";
import { ArrowUpRight, Download, Sparkles } from "lucide-react";
import { useClickSound } from "@/hooks/useClickSound";
import { API_BASE, getMediaUrl } from "@/lib/api";
import { handleCardSpotlight } from "@/lib/utils";
import defaultProfileImg from "@/assets/abdullah.jpg";

const scrollToContact = () => {
  const el = document.getElementById("contact");
  if (!el) return;
  const offsetPosition = el.getBoundingClientRect().top + window.scrollY - 80;
  window.scrollTo({ top: offsetPosition, behavior: "smooth" });
};

const About = () => {
  const playClick = useClickSound();
  const [cvUrl, setCvUrl] = useState<string | null>(null);
  const [aboutData, setAboutData] = useState<any>(null);
  const [aboutLoaded, setAboutLoaded] = useState(false);

  useEffect(() => {
    const fetchConfig = async () => {
      try {
        const configRes = await fetch(`${API_BASE}/config/`);
        const configResult = await configRes.json();
        if (configResult.success && configResult.data?.cv_download_url) {
          setCvUrl(`${API_BASE.replace("/api", "")}${configResult.data.cv_download_url}`);
        }
      } catch (error) {
        console.error("Config fetch error:", error);
      }
    };

    const fetchAboutData = async () => {
      try {
        const res = await fetch(`${API_BASE}/about/`);
        const result = await res.json();
        if (result.success && result.data) {
          setAboutData(result.data);
        }
      } catch (error) {
        console.error("About fetch error:", error);
      } finally {
        setAboutLoaded(true);
      }
    };

    fetchConfig();
    fetchAboutData();
  }, []);

  return (
    <section id="about" className="relative overflow-hidden section-padding border-t border-white/10">
      {/* Subtle architectural grid & ambient glow */}
      <div className="absolute inset-0 hero-grid-bg opacity-25 pointer-events-none" />
      <div className="absolute top-1/3 -left-24 w-80 h-80 bg-white/[0.035] rounded-full blur-[120px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto grid md:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Left: VIP Editorial Portrait Frame */}
        <div className="md:col-span-5 relative group p-3 sm:p-4 max-w-md mx-auto w-full">
          {/* Architectural studio corner brackets */}
          <span className="absolute top-0 left-0 w-5 h-5 border-t border-l border-white/25 rounded-tl-md transition-all duration-500 group-hover:border-white/60 group-hover:-translate-x-1 group-hover:-translate-y-1 pointer-events-none" />
          <span className="absolute top-0 right-0 w-5 h-5 border-t border-r border-white/25 rounded-tr-md transition-all duration-500 group-hover:border-white/60 group-hover:translate-x-1 group-hover:-translate-y-1 pointer-events-none" />
          <span className="absolute bottom-0 left-0 w-5 h-5 border-b border-l border-white/25 rounded-bl-md transition-all duration-500 group-hover:border-white/60 group-hover:-translate-x-1 group-hover:translate-y-1 pointer-events-none" />
          <span className="absolute bottom-0 right-0 w-5 h-5 border-b border-r border-white/25 rounded-br-md transition-all duration-500 group-hover:border-white/60 group-hover:translate-x-1 group-hover:translate-y-1 pointer-events-none" />

          <div className="absolute -inset-4 bg-white/[0.06] rounded-[2rem] blur-3xl opacity-45 group-hover:opacity-80 transition-opacity duration-700 pointer-events-none" />

          <div className="relative rounded-[1.75rem] p-2 bg-white/[0.03] border border-white/12 shadow-[0_28px_80px_-20px_rgba(0,0,0,0.9)] group-hover:border-white/30 transition-all duration-500">
            <div className="relative rounded-[1.35rem] overflow-hidden aspect-[4/5] bg-secondary/60">
              {!aboutLoaded ? (
                <div className="w-full h-full bg-white/[0.06] animate-pulse" />
              ) : (
                <img
                  src={getMediaUrl(aboutData?.profile_image) || defaultProfileImg}
                  alt={aboutData?.badge_text || "About Abdullah"}
                  loading="lazy"
                  width={800}
                  height={1000}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
              )}

              {/* Subtle bottom studio vignette */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent pointer-events-none" />

              {/* Floating glass identity bar */}
              <div className="absolute bottom-3.5 inset-x-3.5 glass-panel rounded-2xl px-4 py-3 border border-white/15 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="w-2 h-2 shrink-0 rounded-full bg-emerald-400 animate-pulse" />
                  <div className="truncate">
                    <div className="text-xs font-semibold text-foreground truncate">Muhammad Abdullah</div>
                    <div className="text-[11px] text-muted-foreground truncate">Full Stack Engineer</div>
                  </div>
                </div>
                <span className="shrink-0 px-2.5 py-1 rounded-full bg-white/[0.06] border border-white/10 text-[10px] font-mono uppercase tracking-wider text-foreground/80">
                  React • Django
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Editorial Bio, VIP Stats & Actions */}
        <div className="md:col-span-7 space-y-6">
          <div className="group inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.04] backdrop-blur-md border border-white/15 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] text-xs sm:text-sm font-medium text-foreground/90">
            <Sparkles size={14} className="text-primary/80 transition-transform duration-500 group-hover:rotate-90" />
            <span className="tracking-wide">{aboutData?.badge_text || "About Me"}</span>
          </div>

          <h2 className="text-4xl sm:text-5xl font-extrabold leading-[1.08] tracking-tight">
            {aboutData?.title || "Building digital experiences that"}{" "}
            <span className="metallic-shimmer">{aboutData?.title_highlight || "drive results"}</span>
          </h2>

          <p className="text-muted-foreground text-base sm:text-lg leading-relaxed">
            {aboutData?.description_1 || "I'm Abdullah, a passionate Full Stack Developer with over a year of hands-on experience crafting modern web applications. I specialize in turning complex problems into clean, scalable code and intuitive user experiences."}
          </p>

          <p className="text-muted-foreground text-sm sm:text-base leading-relaxed border-l-2 border-white/15 pl-4">
            {aboutData?.description_2 || "From sleek landing pages to full-scale web apps with secure authentication and APIs, I help businesses around the world ship products that look great and perform even better."}
          </p>

          <div className="grid grid-cols-[repeat(auto-fit,minmax(135px,1fr))] gap-4 pt-2">
            {aboutData?.stats?.map((s: any, idx: number) => {
              const iconStr = s.icon_name || "Star";
              const iconName = iconStr.charAt(0).toUpperCase() + iconStr.slice(1);
              const Icon = (Icons as any)[iconName] || (Icons as any).Star;
              return (
                <div
                  key={idx}
                  onMouseMove={handleCardSpotlight}
                  className="group spotlight-card glass-panel rounded-2xl p-5 border border-white/10 hover:border-white/30 text-center hover:-translate-y-1.5 transition-all duration-300"
                >
                  <div className="w-10 h-10 rounded-xl bg-white/[0.05] border border-white/10 flex items-center justify-center mx-auto mb-3 group-hover:border-white/30 group-hover:bg-white/[0.09] transition-colors duration-300">
                    <Icon className="text-primary transition-transform duration-300 group-hover:scale-110" size={18} />
                  </div>
                  <div className="text-2xl font-bold gradient-text leading-tight">{s.value || ""}</div>
                  <div className="text-xs text-muted-foreground mt-1 tracking-wide">{s.label || ""}</div>
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            {cvUrl && (
              <a
                href={cvUrl}
                target="_blank"
                rel="noreferrer"
                onClick={playClick}
                className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full gradient-primary text-primary-foreground font-semibold btn-shine shadow-[0_8px_28px_rgba(255,255,255,0.16)] hover:shadow-[0_0_36px_rgba(255,255,255,0.34)] hover:-translate-y-1 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300"
              >
                <Download size={18} className="transition-transform duration-300 group-hover:translate-y-0.5" />
                <span>Download CV</span>
              </a>
            )}
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                playClick();
                scrollToContact();
              }}
              className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white/[0.04] backdrop-blur-md border border-white/15 text-foreground font-semibold btn-shine hover:border-white/45 hover:bg-white/[0.09] hover:-translate-y-1 transition-all duration-300"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight size={17} className="text-muted-foreground transition-all duration-300 group-hover:text-foreground group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
