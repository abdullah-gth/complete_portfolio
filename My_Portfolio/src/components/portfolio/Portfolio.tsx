import { useState, useEffect } from "react";
import { ArrowUpRight, Github, Sparkles } from "lucide-react";
import { useClickSound } from "@/hooks/useClickSound";
import { API_BASE, getMediaUrl } from "@/lib/api";
import { getAdaptiveCardWidth, handleCardSpotlight } from "@/lib/utils";

const Portfolio = () => {
  const playClick = useClickSound();
  const [portfolioData, setPortfolioData] = useState<any>(null);

  useEffect(() => {
    const fetchPortfolio = async () => {
      try {
        const res = await fetch(`${API_BASE}/projects-config/`);
        const result = await res.json();
        if (result.success && result.data) {
          setPortfolioData(result.data);
        }
      } catch (error) {
        console.error("Portfolio fetch error:", error);
      }
    };
    fetchPortfolio();
  }, []);

  const projects = portfolioData?.projects || [];
  const cardWidthClass = getAdaptiveCardWidth(projects.length, {
    maxCols: 3,
    gap: "7",
    twoColBreakpoint: "md",
  });

  return (
    <section id="portfolio" className="section-padding relative overflow-hidden border-t border-white/10 gradient-soft">
      {/* Subtle architectural grid & ambient glow */}
      <div className="absolute inset-0 hero-grid-bg opacity-25 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-2/3 bg-white/[0.025] blur-[130px] rounded-full pointer-events-none" />

      <div className="relative max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <div className="group inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.04] backdrop-blur-md border border-white/15 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] text-xs sm:text-sm font-medium text-foreground/90">
            <Sparkles size={14} className="text-primary/80 transition-transform duration-500 group-hover:rotate-90" />
            <span className="tracking-wide">{portfolioData?.badge_text || "Recent Work"}</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
            {portfolioData?.title || "Featured"}{" "}
            <span className="metallic-shimmer">{portfolioData?.title_highlight || "projects"}</span>
          </h2>
          <p className="text-muted-foreground text-base sm:text-lg leading-relaxed">
            {portfolioData?.description || "A selection of products I've designed and built for clients across the globe."}
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-7 items-stretch">
          {projects.map((p: any, idx: number) => (
            <article
              key={p.id}
              onMouseMove={handleCardSpotlight}
              className={`group spotlight-card glass-panel flex flex-col rounded-3xl overflow-hidden border border-white/10 bg-white/[0.025] shadow-[0_20px_60px_-20px_rgba(0,0,0,0.85)] hover:border-white/30 hover:-translate-y-2.5 transition-all duration-300 ${cardWidthClass}`}
            >
              <div className="relative aspect-video overflow-hidden bg-secondary/60 border-b border-white/10">
                <img
                  src={getMediaUrl(p.image) || p.image_url}
                  alt={p.title}
                  loading="lazy"
                  width={1024}
                  height={768}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-70 group-hover:opacity-45 transition-opacity duration-500 pointer-events-none" />

                {/* Floating project index */}
                <span className="absolute top-3.5 left-3.5 px-2.5 py-1 rounded-lg glass-panel border border-white/15 text-[11px] font-mono text-foreground/90">
                  0{idx + 1}
                </span>

                {/* Quick external link icon on hover */}
                {p.live_url && (
                  <a
                    href={p.live_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={playClick}
                    aria-label={`Open ${p.title}`}
                    className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full glass-panel border border-white/20 flex items-center justify-center text-foreground opacity-0 -translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 hover:bg-primary hover:text-primary-foreground transition-all duration-300"
                  >
                    <ArrowUpRight size={16} />
                  </a>
                )}
              </div>

              <div className="relative z-10 p-6 sm:p-7 space-y-5 flex flex-col justify-between flex-1">
                <div className="space-y-3">
                  <h3 className="text-xl font-bold tracking-tight transition-colors duration-300 group-hover:text-white">
                    {p.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed line-clamp-3">
                    {p.description}
                  </p>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {p.stack?.map((t: string) => (
                      <span
                        key={t}
                        className="px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/10 text-foreground/85 text-[11px] font-medium transition-all duration-200 hover:bg-white/[0.11] hover:border-white/25 hover:text-white cursor-default"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex gap-3 pt-4 mt-auto border-t border-white/10">
                  {p.live_url && (
                    <a
                      href={p.live_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={playClick}
                      className="group/btn flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full gradient-primary text-primary-foreground text-sm font-semibold btn-shine shadow-[0_6px_22px_rgba(255,255,255,0.14)] hover:shadow-[0_8px_28px_rgba(255,255,255,0.28)] hover:-translate-y-0.5 transition-all duration-300"
                    >
                      <span>Live Demo</span>
                      <ArrowUpRight size={15} className="transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                    </a>
                  )}
                  {p.github_url && (
                    <a
                      href={p.github_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={playClick}
                      className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-white/[0.05] border border-white/15 text-foreground text-sm font-semibold hover:bg-white/[0.12] hover:border-white/35 hover:-translate-y-0.5 transition-all duration-300"
                    >
                      <Github size={15} />
                      <span>Code</span>
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
