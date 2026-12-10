import { useState, useEffect } from "react";
import * as Icons from "lucide-react";
import { Sparkles } from "lucide-react";
import { API_BASE } from "@/lib/api";
import { getAdaptiveCardWidth, handleCardSpotlight } from "@/lib/utils";

const Skills = () => {
  const [skillsData, setSkillsData] = useState<any>(null);

  useEffect(() => {
    const fetchSkills = async () => {
      try {
        const res = await fetch(`${API_BASE}/skills-config/`);
        const result = await res.json();
        if (result.success && result.data) {
          setSkillsData(result.data);
        }
      } catch (error) {
        console.error("Skills fetch error:", error);
      }
    };
    fetchSkills();
  }, []);

  const categories = skillsData?.categories || [];
  const cardWidthClass = getAdaptiveCardWidth(categories.length, {
    maxCols: 4,
    gap: "6",
    twoColBreakpoint: "sm",
  });

  return (
    <section id="skills" className="section-padding relative overflow-hidden border-t border-white/10 gradient-soft">
      {/* Subtle architectural grid & ambient glow */}
      <div className="absolute inset-0 hero-grid-bg opacity-25 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2/3 h-2/3 bg-white/[0.025] blur-[130px] rounded-full pointer-events-none" />

      <div className="relative max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <div className="group inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.04] backdrop-blur-md border border-white/15 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] text-xs sm:text-sm font-medium text-foreground/90">
            <Sparkles size={14} className="text-primary/80 transition-transform duration-500 group-hover:rotate-90" />
            <span className="tracking-wide">{skillsData?.badge_text || "My Skills"}</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
            {skillsData?.title || "Tools I use to"}{" "}
            <span className="metallic-shimmer">{skillsData?.title_highlight || "build the web"}</span>
          </h2>
          <p className="text-muted-foreground text-base sm:text-lg leading-relaxed">
            {skillsData?.description || "A modern stack tuned for performance, scale, and beautiful user experiences."}
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-6 items-stretch">
          {categories.map((g: any, idx: number) => {
            const iconStr = g.icon_name || "Star";
            const iconName = iconStr.charAt(0).toUpperCase() + iconStr.slice(1);
            const Icon = (Icons as any)[iconName] || (Icons as any).Star;

            return (
              <div
                key={g.title}
                onMouseMove={handleCardSpotlight}
                className={`group spotlight-card glass-panel relative flex flex-col rounded-3xl p-7 border border-white/10 bg-white/[0.025] shadow-[0_18px_50px_-20px_rgba(0,0,0,0.85)] hover:border-white/30 hover:-translate-y-2.5 transition-all duration-300 ${cardWidthClass}`}
              >
                <div className="relative z-10 flex items-start justify-between gap-3 mb-5">
                  <div className="w-14 h-14 rounded-2xl gradient-primary flex items-center justify-center text-primary-foreground shadow-[0_8px_24px_rgba(255,255,255,0.14)] transition-all duration-300 group-hover:scale-110 group-hover:-rotate-3 group-hover:shadow-[0_0_28px_rgba(255,255,255,0.28)]">
                    <Icon size={24} />
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-[11px] font-mono text-muted-foreground/75 px-2 py-0.5 rounded-md bg-white/[0.04] border border-white/10">
                      0{idx + 1}
                    </span>
                  </div>
                </div>

                <div className="relative z-10 flex items-baseline justify-between gap-2 mb-4">
                  <h3 className="text-xl font-bold tracking-tight transition-colors duration-300 group-hover:text-white">
                    {g.title}
                  </h3>
                  <span className="text-[11px] text-muted-foreground/80 font-mono">
                    {g.skills?.length || 0} tools
                  </span>
                </div>

                <div className="relative z-10 pt-4 border-t border-white/10 flex flex-wrap gap-2">
                  {g.skills?.map((s: string) => (
                    <span
                      key={s}
                      className="group/pill inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-foreground/85 text-xs font-medium transition-all duration-200 hover:bg-white/[0.11] hover:text-white hover:border-white/30 hover:-translate-y-0.5 cursor-default"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-white/35 transition-colors duration-200 group-hover/pill:bg-emerald-400" />
                      <span>{s}</span>
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;
