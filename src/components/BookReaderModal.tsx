import React, { useEffect, useRef, useState, useCallback } from 'react';
import { pdfjsLib } from '../utils/pdfWorker';
import HTMLFlipBook from 'react-pageflip';
import {
  X,
  ChevronLeft,
  ChevronRight,
  BookOpen,
  ZoomIn,
  ZoomOut,
  Download,
  Loader2,
  Maximize2,
  Minimize2,
} from 'lucide-react';
import type { Language } from '../data/translations';
import type { MagazineItem } from '../data/magazines';

interface FlipPageProps {
  pageNumber: number;
  imageUrl?: string;
}

const FlipPage = React.forwardRef<HTMLDivElement, FlipPageProps>(
  ({ pageNumber, imageUrl }, ref) => {
    return (
      <div
        ref={ref}
        className="relative flex h-full w-full items-center justify-center overflow-hidden bg-white shadow-inner select-none"
      >
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={`Page ${pageNumber}`}
            className="h-full w-full object-contain pointer-events-none"
          />
        ) : (
          <div className="flex flex-col items-center gap-2 text-stone-400">
            <Loader2 className="h-6 w-6 animate-spin" />
            <span className="text-xs font-medium">Page {pageNumber}</span>
          </div>
        )}
        <span className="pointer-events-none absolute bottom-2 right-3 rounded bg-black/40 px-1.5 py-0.5 text-[10px] font-semibold text-white">
          {pageNumber}
        </span>
      </div>
    );
  }
);
FlipPage.displayName = 'FlipPage';

interface BookReaderModalProps {
  magazine: MagazineItem | null;
  onClose: () => void;
  lang: Language;
}

export const BookReaderModal: React.FC<BookReaderModalProps> = ({
  magazine,
  onClose,
  lang,
}) => {
  const isSi = lang === 'si';
  const [numPages, setNumPages] = useState(0);
  const [pageImages, setPageImages] = useState<Record<number, string>>({});
  const [pageAspect, setPageAspect] = useState(0.707); // A4 ratio default
  const [currentPage, setCurrentPage] = useState(0);
  const [zoom, setZoom] = useState(1);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );
  const [isFullscreen, setIsFullscreen] = useState(false);

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const flipBookRef = useRef<any>(null);
  const modalRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      modalRef.current?.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  };

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    if (!magazine) return;
    let cancelled = false;
    setLoading(true);
    setErrorMsg(null);
    setPageImages({});
    setNumPages(0);
    setCurrentPage(0);
    setZoom(1);

    const loadingTask = pdfjsLib.getDocument({ url: magazine.pdfUrl });

    loadingTask.promise
      .then(async (doc) => {
        if (cancelled) {
          doc.cleanup();
          return;
        }
        const total = doc.numPages;
        setNumPages(total);

        // Compute page aspect ratio from Page 1
        const firstPage = await doc.getPage(1);
        const vp1 = firstPage.getViewport({ scale: 1 });
        if (!cancelled) {
          setPageAspect(vp1.width / vp1.height);
          setLoading(false);
        }

        // Render pages sequentially so page 1..N appear quickly
        const renderWidth = 900;
        for (let pageNum = 1; pageNum <= total; pageNum++) {
          if (cancelled) break;
          const page = pageNum === 1 ? firstPage : await doc.getPage(pageNum);
          if (cancelled) break;

          const baseVp = page.getViewport({ scale: 1 });
          const scale = renderWidth / baseVp.width;
          const viewport = page.getViewport({ scale });

          const canvas = document.createElement('canvas');
          canvas.width = viewport.width;
          canvas.height = viewport.height;
          const ctx = canvas.getContext('2d');
          if (!ctx) continue;

          await page.render({ canvasContext: ctx, viewport, canvas }).promise;
          if (cancelled) break;

          const dataUrl = canvas.toDataURL('image/jpeg', 0.88);
          setPageImages((prev) => ({ ...prev, [pageNum]: dataUrl }));
        }

        doc.cleanup();
      })
      .catch((err) => {
        if (cancelled) return;
        setErrorMsg(
          isSi
            ? 'PDF ගොනුව විවෘත කිරීමට නොහැකි විය.'
            : `Unable to load PDF: ${err?.message || 'Unknown error'}`
        );
        setLoading(false);
      });

    return () => {
      cancelled = true;
      loadingTask.destroy().catch(() => {});
    };
  }, [magazine, isSi]);

  const goPrev = useCallback(() => {
    flipBookRef.current?.pageFlip()?.flipPrev();
  }, []);

  const goNext = useCallback(() => {
    flipBookRef.current?.pageFlip()?.flipNext();
  }, []);

  useEffect(() => {
    if (!magazine) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowLeft') goPrev();
      else if (e.key === 'ArrowRight') goNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [magazine, onClose, goPrev, goNext]);

  if (!magazine) return null;

  const basePageHeight = isMobile ? 480 : 580;
  const pageHeight = Math.round(basePageHeight * zoom);
  const pageWidth = Math.round(pageHeight * pageAspect);

  return (
    <div
      ref={modalRef}
      className="fixed inset-0 z-50 flex flex-col bg-[#111D18]/95 text-white backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="book-reader-title"
    >
      {/* Top Toolbar */}
      <div
        className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#1A2F26] px-4 py-3 sm:px-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#B3D2C4] text-[#1A2F26]">
            <BookOpen className="h-4 w-4" />
          </div>
          <div>
            <h3 id="book-reader-title" className="text-sm font-bold text-white sm:text-base">
              {isSi ? magazine.titleSi : magazine.titleEn}
            </h3>
            <p className="text-[11px] text-[#B3D2C4]">
              {numPages > 0
                ? isSi
                  ? `පිටු ${numPages} න් ${currentPage + 1} (පිටු මත click කර හෝ ඇද පෙරළන්න)`
                  : `Page ${currentPage + 1} of ${numPages} (Click or drag corners to flip)`
                : isSi
                  ? 'පූරණය වෙමින් පවතී...'
                  : 'Loading...'}
            </p>
          </div>
        </div>

        {/* Controls */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center rounded-lg border border-white/15 bg-white/10">
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(0.7, Number((z - 0.15).toFixed(2))))}
              className="rounded-l-lg p-1.5 hover:bg-white/15"
              aria-label="Zoom out"
            >
              <ZoomOut className="h-4 w-4" />
            </button>
            <span className="px-2 text-xs font-bold">{Math.round(zoom * 100)}%</span>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(1.6, Number((z + 0.15).toFixed(2))))}
              className="rounded-r-lg p-1.5 hover:bg-white/15"
              aria-label="Zoom in"
            >
              <ZoomIn className="h-4 w-4" />
            </button>
          </div>

          <a
            href={magazine.pdfUrl}
            download={`${magazine.id}.pdf`}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold hover:bg-white/20"
          >
            <Download className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">PDF</span>
          </a>

          <button
            type="button"
            onClick={toggleFullscreen}
            className="hidden sm:inline-flex items-center rounded-lg border border-white/15 bg-white/10 p-1.5 hover:bg-white/20"
            aria-label={isFullscreen ? 'Exit fullscreen' : 'Fullscreen'}
          >
            {isFullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg bg-white/15 p-1.5 text-white hover:bg-red-600"
            aria-label="Close reader"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Flipbook Area */}
      <div
        className="relative flex flex-1 items-center justify-center overflow-auto p-4 sm:p-6"
        onClick={(e) => e.stopPropagation()}
      >
        {loading && (
          <div className="flex flex-col items-center gap-3 text-[#B3D2C4]">
            <Loader2 className="h-8 w-8 animate-spin" />
            <span className="text-sm font-semibold">
              {isSi ? 'Flipbook එක සූදානම් වෙමින් පවතී...' : 'Preparing flipbook...'}
            </span>
          </div>
        )}

        {errorMsg && (
          <div className="rounded-2xl border border-red-500/40 bg-red-950/80 px-6 py-4 text-sm text-red-200">
            {errorMsg}
          </div>
        )}

        {!loading && !errorMsg && numPages > 0 && (
          <div className="flex items-center justify-center drop-shadow-[0_25px_55px_rgba(0,0,0,0.8)]">
            <HTMLFlipBook
              key={`${magazine.id}-${isMobile ? 'm' : 'd'}-${pageWidth}`}
              ref={flipBookRef}
              width={pageWidth}
              height={pageHeight}
              size="fixed"
              minWidth={260}
              maxWidth={800}
              minHeight={360}
              maxHeight={1000}
              showCover={true}
              mobileScrollSupport={true}
              usePortrait={isMobile}
              drawShadow={true}
              flippingTime={650}
              maxShadowOpacity={0.5}
              className="mx-auto"
              style={{}}
              startPage={currentPage}
              startZIndex={0}
              autoSize={false}
              clickEventForward={true}
              useMouseEvents={true}
              swipeDistance={30}
              showPageCorners={true}
              disableFlipByClick={false}
              onFlip={(e) => setCurrentPage(e.data)}
            >
              {Array.from({ length: numPages }, (_, idx) => {
                const pageNum = idx + 1;
                return (
                  <FlipPage
                    key={pageNum}
                    pageNumber={pageNum}
                    imageUrl={pageImages[pageNum]}
                  />
                );
              })}
            </HTMLFlipBook>
          </div>
        )}
      </div>

      {/* Bottom Page Navigation */}
      <div
        className="flex items-center justify-center gap-4 border-t border-white/10 bg-[#1A2F26] px-4 py-3"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={goPrev}
          disabled={currentPage <= 0}
          className="inline-flex items-center gap-1.5 rounded-xl bg-white/10 px-4 py-2 text-xs font-bold text-white transition hover:bg-white/20 disabled:pointer-events-none disabled:opacity-35"
        >
          <ChevronLeft className="h-4 w-4" />
          {isSi ? 'පෙර පිටුව' : 'Previous'}
        </button>

        <span className="text-xs font-bold text-[#B3D2C4]">
          {currentPage + 1} / {numPages || 1}
        </span>

        <button
          type="button"
          onClick={goNext}
          disabled={currentPage >= numPages - 1}
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#B3D2C4] px-4 py-2 text-xs font-bold text-[#1A2F26] transition hover:bg-white disabled:pointer-events-none disabled:opacity-35"
        >
          {isSi ? 'ඊළඟ පිටුව' : 'Next Page'}
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
};
