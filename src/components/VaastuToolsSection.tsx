import React, { useState, useEffect } from 'react';
import { Compass, Calculator, Home, ExternalLink, Maximize2, X } from 'lucide-react';
import { SITE_CONFIG, VAASTU_TOOLS } from '../data/siteConfig';
import { UI_TEXT, type Language } from '../data/translations';
import { trackEvent } from '../utils/analytics';

const TOOL_ICONS: Record<string, React.ReactNode> = {
  'griha-pinda': <Calculator className="h-6 w-6 text-[#B3D2C4]" />,
  'vaastu-compass': <Compass className="h-6 w-6 text-[#B3D2C4]" />,
  'house-planner': <Home className="h-6 w-6 text-[#B3D2C4]" />,
};

interface VaastuToolsSectionProps {
  lang: Language;
  headingAs?: 'h1' | 'h2';
}

export const VaastuToolsSection: React.FC<VaastuToolsSectionProps> = ({
  lang,
  headingAs = 'h2',
}) => {
  const HeadingTag = headingAs;
  const [showEmbed, setShowEmbed] = useState(false);
  const t = UI_TEXT[lang].tools;

  useEffect(() => {
    if (!showEmbed) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setShowEmbed(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [showEmbed]);

  return (
    <section id="vaastu-tools" className="relative overflow-hidden bg-[#1A2F26] py-20 text-stone-100">
      <div className="vastu-grid-bg pointer-events-none absolute inset-0 opacity-30" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#B3D2C4]/30 bg-[#254336] px-3.5 py-1 text-xs font-semibold text-[#B3D2C4]">
              <Compass className="h-3.5 w-3.5" />
              {t.badge}
            </span>
            <HeadingTag className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              {t.title}
            </HeadingTag>
            <p className="mt-3 text-base text-stone-300">{t.subtitle}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => setShowEmbed(true)}
              className="inline-flex items-center gap-2 rounded-xl border border-[#B3D2C4]/40 bg-[#254336]/70 px-4 py-2.5 text-sm font-semibold text-[#B3D2C4] transition hover:bg-[#254336]"
            >
              <Maximize2 className="h-4 w-4" />
              {t.openPreview}
            </button>
            <a
              href={SITE_CONFIG.toolsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="levo-btn inline-flex items-center gap-2 rounded-xl bg-[#B3D2C4] px-5 py-2.5 text-sm font-bold text-[#1A2F26] shadow-lg transition hover:bg-white"
            >
              {t.visitSite}
              <ExternalLink className="arrow-slide h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Tool Cards */}
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {VAASTU_TOOLS.map((tool) => (
            <a
              key={tool.id}
              href={tool.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('tool_click', { tool_id: tool.id })}
              className="group flex flex-col justify-between rounded-2xl border border-[#B3D2C4]/15 bg-[#254336]/60 p-6 transition duration-300 hover:-translate-y-1 hover:border-[#B3D2C4]/50 hover:bg-[#254336]"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#1A2F26]">
                    {TOOL_ICONS[tool.id]}
                  </div>
                  <span className="rounded-full bg-[#1A2F26] px-2.5 py-1 text-[11px] font-semibold text-[#B3D2C4]">
                    {lang === 'si' ? tool.badgeSi : tool.badgeEn}
                  </span>
                </div>
                <h3 className="mt-5 text-xl font-bold text-white group-hover:text-[#B3D2C4]">
                  {lang === 'si' ? tool.titleSi : tool.titleEn}
                </h3>
                <p className="text-xs font-medium text-stone-300/80">
                  {lang === 'si' ? tool.titleEn : tool.titleSi}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-stone-200/90">
                  {lang === 'si' ? tool.descriptionSi : tool.descriptionEn}
                </p>
              </div>
              <div className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#B3D2C4]">
                {t.openTool}
                <ExternalLink className="h-4 w-4 transition group-hover:translate-x-1" />
              </div>
            </a>
          ))}
        </div>
      </div>

      {/* Interactive Live Embed Modal */}
      {showEmbed && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
          onClick={() => setShowEmbed(false)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="tools-modal-title"
        >
          <div
            className="flex h-[85vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-stone-700 bg-stone-900 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-stone-800 px-5 py-3">
              <div className="flex items-center gap-3">
                <Compass className="h-5 w-5 text-amber-400" />
                <span id="tools-modal-title" className="text-sm font-bold text-white">{t.modalTitle}</span>
              </div>
              <div className="flex items-center gap-3">
                <a
                  href={SITE_CONFIG.toolsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-amber-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-amber-500"
                >
                  {t.openNewTab}
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
                <button
                  type="button"
                  onClick={() => setShowEmbed(false)}
                  className="rounded-lg p-1.5 text-stone-400 hover:bg-stone-800 hover:text-white"
                  aria-label="Close tools modal"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>
            <iframe
              src={SITE_CONFIG.toolsUrl}
              title="Vaastu Tools"
              className="h-full w-full flex-1 bg-white"
              loading="lazy"
            />
          </div>
        </div>
      )}
    </section>
  );
};
