import { useState, useEffect } from "react";
import { ExternalLink, Github } from "lucide-react";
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
    <section id="portfolio" className="section-padding gradient-soft">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-4">
            {portfolioData?.badge_text || "Recent Work"}
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            {portfolioData?.title || "Featured"} <span className="gradient-text">{portfolioData?.title_highlight || "projects"}</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            {portfolioData?.description || "A selection of products I've designed and built for clients across the globe."}
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-7">
          {projects.map((p: any) => (
            <article
              key={p.id}
              onMouseMove={handleCardSpotlight}
              className={`group spotlight-card flex flex-col bg-background rounded-3xl overflow-hidden shadow-card border border-border hover:-translate-y-2 ${cardWidthClass}`}
            >
              <div className="relative aspect-video overflow-hidden bg-secondary">
                <img
                  src={getMediaUrl(p.image) || p.image_url}
                  alt={p.title}
                  loading="lazy"
                  width={1024}
                  height={768}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent opacity-60 group-hover:opacity-30 transition-opacity duration-500 pointer-events-none" />
              </div>
              <div className="relative z-10 p-6 space-y-4 flex flex-col justify-between flex-1">
                <div>
                  <h3 className="text-xl font-bold mb-2 transition-colors duration-300 group-hover:text-white">{p.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4 line-clamp-3">{p.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {p.stack?.map((t: string) => (
                      <span
                        key={t}
                        className="px-2.5 py-1 rounded-full bg-primary/10 border border-white/[0.06] text-primary text-xs font-medium transition-all duration-200 hover:bg-primary/20 hover:border-white/25"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="flex gap-3 pt-2 mt-auto">
                  {p.live_url && (
                    <a
                      href={p.live_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full gradient-primary text-primary-foreground text-sm font-semibold btn-shine hover:shadow-[0_6px_24px_rgba(255,255,255,0.22)] hover:-translate-y-0.5 transition-all duration-300"
                    >
                      <ExternalLink size={15} /> Live Demo
                    </a>
                  )}
                  {p.github_url && (
                    <a
                      href={p.github_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-secondary border border-white/[0.08] text-secondary-foreground text-sm font-semibold hover:bg-white/[0.1] hover:border-white/30 hover:-translate-y-0.5 transition-all duration-300"
                    >
                      <Github size={15} /> Code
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
