import React, { useState, useEffect, useRef } from 'react';
import { pdfjsLib } from '../utils/pdfWorker';
import { BookOpen, Sparkles, Eye } from 'lucide-react';
import type { Language } from '../data/translations';
import type { MagazineItem } from '../data/magazines';
import { BookReaderModal } from './BookReaderModal';

interface MagazineCoverThumbProps {
  pdfUrl: string;
  alt: string;
}

const MagazineCoverThumb: React.FC<MagazineCoverThumbProps> = ({ pdfUrl, alt }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setLoaded(false);

    const loadingTask = pdfjsLib.getDocument({ url: pdfUrl });
    loadingTask.promise
      .then(async (doc) => {
        if (cancelled) {
          doc.cleanup();
          return;
        }
        const page = await doc.getPage(1);
        if (cancelled || !canvasRef.current) return;

        const targetWidth = 380;
        const baseViewport = page.getViewport({ scale: 1 });
        const scale = targetWidth / baseViewport.width;
        const viewport = page.getViewport({ scale });

        const canvas = canvasRef.current;
        canvas.width = viewport.width;
        canvas.height = viewport.height;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        await page.render({ canvasContext: ctx, viewport, canvas }).promise;
        if (!cancelled) setLoaded(true);
        doc.cleanup();
      })
      .catch(() => {
        // Fallback gradient stays visible if cover fails
      });

    return () => {
      cancelled = true;
      loadingTask.destroy().catch(() => {});
    };
  }, [pdfUrl]);

  return (
    <div className="relative h-full w-full bg-gradient-to-br from-[#1A2F26] via-[#254336] to-[#111D18]">
      {!loaded && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-[#B3D2C4]/70">
          <BookOpen className="h-8 w-8 animate-pulse" />
          <span className="text-[11px] font-semibold">Loading cover...</span>
        </div>
      )}
      <canvas
        ref={canvasRef}
        aria-label={alt}
        className={`h-full w-full object-cover transition duration-500 group-hover:scale-105 ${
          loaded ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  );
};

interface MagazinesSectionProps {
  lang: Language;
  magazines: MagazineItem[];
}

export const MagazinesSection: React.FC<MagazinesSectionProps> = ({ lang, magazines }) => {
  const isSi = lang === 'si';
  const [activeMagazine, setActiveMagazine] = useState<MagazineItem | null>(null);

  return (
    <section id="magazines" className="border-t border-[#254336]/10 bg-[#F7F9F8] py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-[#E6EFEA] px-3.5 py-1 text-xs font-bold text-[#254336]">
              <BookOpen className="h-3.5 w-3.5" />
              {isSi ? 'Vaastu.lk ඩිජිටල් සඟරා' : 'Vaastu.lk Digital Magazines'}
            </span>
            <h2 className="mt-3 text-3xl font-extrabold text-[#1E2421] sm:text-4xl">
              {isSi
                ? 'වාස්තු විද්‍යා සඟරා පොතක් මෙන් කියවන්න'
                : 'Read Our Vaastu Magazines Like a Flipbook'}
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-stone-600">
              {isSi
                ? 'අපගේ සඟරා කලාප පහතින් තෝරා, පිටු පෙරළමින් (Flipbook View) නොමිලේ කියවන්න.'
                : 'Select any magazine issue below to open our interactive 3D page-turning flipbook reader.'}
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-xl bg-white px-4 py-2 text-xs font-bold text-[#254336] shadow-xs ring-1 ring-[#254336]/10">
            <Sparkles className="h-3.5 w-3.5" />
            {isSi ? `මුළු කලාප: ${magazines.length}` : `Total Issues: ${magazines.length}`}
          </span>
        </div>

        {/* Magazine Shelf Grid */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {magazines.map((mag) => (
            <button
              key={mag.id}
              type="button"
              onClick={() => setActiveMagazine(mag)}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[#254336]/15 bg-white text-left shadow-xs transition duration-300 hover:-translate-y-1.5 hover:shadow-lg"
            >
              {/* Actual PDF Front Cover */}
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-stone-100">
                <MagazineCoverThumb
                  pdfUrl={mag.pdfUrl}
                  alt={isSi ? mag.titleSi : mag.titleEn}
                />
                {/* Spine shadow */}
                <div className="pointer-events-none absolute inset-y-0 left-0 w-2.5 bg-gradient-to-r from-black/30 to-transparent" />
                <div className="absolute top-3 left-3 flex items-center gap-1.5">
                  <span className="rounded-full bg-[#1A2F26]/90 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#B3D2C4] shadow-sm backdrop-blur-xs">
                    {isSi ? `කලාපය ${mag.issueNumber}` : `Issue ${mag.issueNumber}`}
                  </span>
                  {mag.isCustom && (
                    <span className="rounded-full bg-amber-400 px-2 py-0.5 text-[10px] font-bold text-stone-950">
                      New
                    </span>
                  )}
                </div>
              </div>

              <div className="flex flex-1 flex-col justify-between p-4">
                <div>
                  <h3 className="text-sm font-extrabold text-[#1E2421] line-clamp-1">
                    {isSi ? mag.titleSi : mag.titleEn}
                  </h3>
                  <p className="mt-1 text-[11px] text-stone-500 line-clamp-1">
                    {isSi ? mag.subtitleSi : mag.subtitleEn}
                  </p>
                </div>
                <div className="mt-3 flex items-center justify-between border-t border-stone-100 pt-2.5 text-xs font-bold text-[#254336]">
                  <span>{isSi ? 'පොත කියවන්න' : 'Read Flipbook'}</span>
                  <Eye className="h-4 w-4 transition-transform group-hover:scale-110" />
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      <BookReaderModal
        magazine={activeMagazine}
        onClose={() => setActiveMagazine(null)}
        lang={lang}
      />
    </section>
  );
};
