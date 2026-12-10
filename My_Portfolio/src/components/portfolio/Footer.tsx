import { useEffect, useState } from "react";
import * as Icons from "lucide-react";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { useClickSound } from "@/hooks/useClickSound";
import { API_BASE } from "@/lib/api";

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

const Footer = () => {
  const playClick = useClickSound();
  const [footerData, setFooterData] = useState<any>(null);
  const [quickLinks, setQuickLinks] = useState<any[]>([]);

  useEffect(() => {
    fetch(`${API_BASE}/footer/`)
      .then((res) => res.json())
      .then((result) => {
        if (result.success && result.data) {
          setFooterData(result.data);
        }
      })
      .catch((err) => console.error("Failed to fetch footer data:", err));

    fetch(`${API_BASE}/navbar/`)
      .then((res) => res.json())
      .then((result) => {
        if (result.success && result.data) {
          setQuickLinks(result.data.links || []);
        }
      })
      .catch((err) => console.error("Failed to fetch quick links:", err));
  }, []);

  return (
    <footer className="relative overflow-hidden bg-[#060607] text-foreground border-t border-white/10 pt-16 pb-10 px-6 md:px-12">
      {/* Subtle architectural grid & ambient top glow */}
      <div className="absolute inset-0 hero-grid-bg opacity-35 pointer-events-none" />
      <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[540px] h-[220px] bg-white/[0.045] rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent pointer-events-none" />

      <div className="relative max-w-7xl mx-auto">
        {/* VIP CTA Banner */}
        <div className="glass-panel rounded-3xl p-7 md:p-10 mb-14 border border-white/10 shadow-[0_20px_60px_-20px_rgba(0,0,0,0.85)] flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-3 max-w-xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.05] border border-white/10 text-xs font-medium text-foreground/90">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Available for new projects</span>
            </div>
            <h3 className="text-2xl md:text-3xl font-bold tracking-tight">
              Have an idea in mind?{" "}
              <span className="metallic-shimmer">Let&apos;s build it together.</span>
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              From high-converting interfaces to scalable full-stack platforms, let&apos;s turn your vision into reality.
            </p>
          </div>

          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              playClick();
              scrollToSection("#contact");
            }}
            className="group shrink-0 inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full gradient-primary text-primary-foreground font-semibold btn-shine shadow-[0_6px_26px_rgba(255,255,255,0.14)] hover:shadow-[0_0_34px_rgba(255,255,255,0.3)] hover:-translate-y-1 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300"
          >
            <Sparkles size={16} className="transition-transform duration-300 group-hover:rotate-12" />
            <span>Start a Project</span>
            <ArrowUpRight size={18} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        {/* Main Footer Grid */}
        <div className="grid md:grid-cols-12 gap-10 pb-12">
          <div className="md:col-span-5 space-y-4">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                playClick();
                scrollToSection("#home");
              }}
              className="group inline-flex items-center gap-2 text-2xl font-bold font-[Poppins] transition-transform duration-300 hover:-translate-y-0.5"
            >
              <span className="metallic-shimmer">{footerData?.name || "Abdullah"}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-white/70 transition-all duration-300 group-hover:bg-white group-hover:scale-150 group-hover:shadow-[0_0_10px_rgba(255,255,255,0.9)]" />
            </a>
            <p className="text-muted-foreground leading-relaxed text-sm max-w-sm">
              {footerData?.description || "Full Stack Developer crafting modern, scalable web experiences for clients worldwide."}
            </p>
          </div>

          <div className="md:col-span-3">
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-foreground/70 mb-5">
              Quick Links
            </h4>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-3 text-sm text-muted-foreground">
              {quickLinks.map((l: any, idx: number) => (
                <li key={idx}>
                  <a
                    href={l.href}
                    onClick={(e) => {
                      e.preventDefault();
                      playClick();
                      scrollToSection(l.href);
                    }}
                    className="group inline-flex items-center gap-1 hover:text-foreground transition-colors duration-200"
                  >
                    <span className="link-underline">{l.label}</span>
                    <ArrowUpRight
                      size={13}
                      className="opacity-0 -translate-x-1 transition-all duration-200 group-hover:opacity-80 group-hover:translate-x-0"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-foreground/70 mb-5">
              Connect
            </h4>
            <div className="flex flex-wrap gap-3">
              {footerData?.social_links?.map((link: any, idx: number) => {
                const iconName = link.name.charAt(0).toUpperCase() + link.name.slice(1).toLowerCase();
                const Icon = (Icons as any)[iconName] || (Icons as any).Link;
                return (
                  <a
                    key={idx}
                    href={link.url}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={link.name}
                    onClick={playClick}
                    className="group inline-flex items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-white/[0.04] border border-white/10 text-sm text-muted-foreground hover:text-foreground hover:border-white/35 hover:bg-white/[0.08] hover:-translate-y-1 hover:shadow-[0_10px_28px_-8px_rgba(255,255,255,0.2)] transition-all duration-300"
                  >
                    <Icon size={16} className="transition-transform duration-300 group-hover:scale-110" />
                    <span className="capitalize font-medium">{link.name}</span>
                    <ArrowUpRight size={14} className="opacity-50 transition-transform duration-300 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-7 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <p>{footerData?.copyright_text || `© ${new Date().getFullYear()} Abdullah. All rights reserved.`}</p>
          <p className="text-muted-foreground/70 tracking-wide">
            Crafted with precision &amp; clean code
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
