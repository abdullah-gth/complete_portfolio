import { useState, useEffect } from "react";
import { ArrowUpRight, CheckCircle2, Sparkles } from "lucide-react";
import { useClickSound } from "@/hooks/useClickSound";
import { API_BASE } from "@/lib/api";
import { getAdaptiveCardWidth, handleCardSpotlight } from "@/lib/utils";

const scrollToContact = () => {
  const el = document.getElementById("contact");
  if (!el) return;
  const offsetPosition = el.getBoundingClientRect().top + window.scrollY - 80;
  window.scrollTo({ top: offsetPosition, behavior: "smooth" });
};

const ServicesPricing = () => {
  const playClick = useClickSound();
  const [pricingData, setPricingData] = useState<any>(null);

  useEffect(() => {
    const fetchPricing = async () => {
      try {
        const res = await fetch(`${API_BASE}/pricing-config/`);
        const result = await res.json();
        if (result.success && result.data) {
          setPricingData(result.data);
        }
      } catch (error) {
        console.error("Pricing fetch error:", error);
      }
    };
    fetchPricing();
  }, []);

  if (!pricingData) return null;

  const packages = pricingData.packages || [];
  const cardWidthClass = getAdaptiveCardWidth(packages.length, {
    maxCols: 4,
    gap: "6",
    twoColBreakpoint: "md",
  });

  return (
    <section id="services" className="section-padding relative overflow-hidden border-t border-white/10">
      {/* Subtle architectural grid & ambient glow */}
      <div className="absolute inset-0 hero-grid-bg opacity-25 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 bg-white/[0.03] blur-[130px] rounded-full pointer-events-none" />

      <div className="relative max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <div className="group inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.04] backdrop-blur-md border border-white/15 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] text-xs sm:text-sm font-medium text-foreground/90">
            <Sparkles size={14} className="text-primary/80 transition-transform duration-500 group-hover:rotate-90" />
            <span className="tracking-wide">{pricingData.badge_text || "Services & Pricing"}</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
            {pricingData.title || "Premium Web"}{" "}
            <span className="metallic-shimmer">{pricingData.title_highlight || "Packages"}</span>
          </h2>
          <p className="text-muted-foreground text-base sm:text-lg leading-relaxed">
            {pricingData.description || "Clear, transparent pricing. From simple landing pages to complex full-stack web applications."}
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-6 items-stretch">
          {packages.map((pkg: any, idx: number) => (
            <div
              key={pkg.id}
              onMouseMove={handleCardSpotlight}
              className={`spotlight-card glass-panel relative flex flex-col p-7 rounded-3xl border group transition-all duration-300 ${cardWidthClass} ${
                pkg.highlighted
                  ? "border-white/35 bg-white/[0.06] shadow-[0_24px_70px_-20px_rgba(255,255,255,0.16)] md:-translate-y-4 hover:-translate-y-6 hover:border-white/55 hover:shadow-[0_28px_80px_-18px_rgba(255,255,255,0.24)]"
                  : "border-white/10 bg-white/[0.025] shadow-[0_18px_50px_-20px_rgba(0,0,0,0.85)] hover:border-white/30 hover:-translate-y-2.5"
              }`}
            >
              {/* Top metallic hairline highlight */}
              {pkg.highlighted && (
                <>
                  <div className="absolute top-0 inset-x-8 h-px bg-gradient-to-r from-transparent via-white/70 to-transparent pointer-events-none" />
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
                    <span className="inline-flex items-center gap-1.5 bg-primary text-primary-foreground text-[10px] font-bold px-3.5 py-1 rounded-full uppercase tracking-[0.15em] shadow-[0_6px_20px_rgba(255,255,255,0.28)]">
                      <Sparkles size={11} />
                      Recommended
                    </span>
                  </div>
                </>
              )}

              <div className="relative z-10 flex items-start justify-between gap-3 mb-3">
                <h3 className="text-xl font-bold tracking-tight group-hover:text-white transition-colors duration-300">
                  {pkg.title}
                </h3>
                <span className="shrink-0 text-[11px] font-mono text-muted-foreground/70 px-2 py-0.5 rounded-md bg-white/[0.04] border border-white/10">
                  0{idx + 1}
                </span>
              </div>

              <p className="relative z-10 text-muted-foreground text-[13px] leading-relaxed min-h-[3rem]">
                {pkg.description}
              </p>

              <div className="relative z-10 my-5 py-4 border-y border-white/10">
                {pkg.price !== "Let's Talk" && (
                  <span className="block text-[11px] uppercase tracking-[0.18em] font-medium text-muted-foreground/80 mb-1">
                    Starting from
                  </span>
                )}
                <div className="text-3xl font-extrabold tracking-tight metallic-shimmer">
                  {pkg.price}
                </div>
              </div>

              <div className="flex-grow relative z-10">
                <ul className="space-y-3 mb-7">
                  {pkg.feature_list?.map((feature: string, i: number) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <div className="mt-0.5 shrink-0 bg-white/[0.06] border border-white/10 p-0.5 rounded-full group-hover:border-white/25 transition-colors duration-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-primary/90" />
                      </div>
                      <span className="text-[13px] text-foreground/85 font-medium leading-snug">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  playClick();
                  scrollToContact();
                }}
                className={`group/btn relative z-10 w-full py-3 px-5 rounded-full text-sm font-semibold inline-flex items-center justify-center gap-2 btn-shine transition-all duration-300 ${
                  pkg.highlighted
                    ? "gradient-primary text-primary-foreground shadow-[0_8px_26px_rgba(255,255,255,0.18)] hover:shadow-[0_0_34px_rgba(255,255,255,0.34)] hover:-translate-y-0.5"
                    : "bg-white/[0.05] border border-white/15 text-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary hover:shadow-[0_8px_24px_rgba(255,255,255,0.18)] hover:-translate-y-0.5"
                }`}
              >
                <span>{pkg.cta_text || "Start a Project"}</span>
                <ArrowUpRight size={16} className="transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
              </a>
            </div>
          ))}
        </div>

        {/* Bottom custom inquiry strip */}
        <div className="mt-12 text-center">
          <button
            type="button"
            onClick={() => {
              playClick();
              scrollToContact();
            }}
            className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/[0.03] border border-white/10 text-xs sm:text-sm text-muted-foreground hover:text-foreground hover:border-white/30 hover:bg-white/[0.06] transition-all duration-300"
          >
            <span>Need a custom scope or ongoing retainer?</span>
            <span className="font-semibold text-foreground inline-flex items-center gap-1">
              Let&apos;s discuss
              <ArrowUpRight size={14} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default ServicesPricing;
