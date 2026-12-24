import React, { useState } from 'react';
import { Play, MapPin, ExternalLink, Youtube } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import type { Language } from '../data/translations';

interface LazyYouTubeEmbedProps {
  videoId: string;
  title: string;
  lang: Language;
}

export const LazyYouTubeEmbed: React.FC<LazyYouTubeEmbedProps> = ({ videoId, title, lang }) => {
  const [loaded, setLoaded] = useState(false);
  const isSi = lang === 'si';

  if (loaded) {
    return (
      <div className="aspect-video overflow-hidden rounded-2xl border border-[#203E32]/15 bg-black shadow-sm">
        <iframe
          className="h-full w-full"
          src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => setLoaded(true)}
      aria-label={isSi ? `${title} වීඩියෝව පූරණය කරන්න` : `Play ${title}`}
      className="group relative flex aspect-video w-full items-center justify-center overflow-hidden rounded-2xl border border-[#203E32]/15 bg-[#142A21] shadow-sm"
    >
      <img
        src={`https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`}
        alt={title}
        loading="lazy"
        className="h-full w-full object-cover opacity-80 transition duration-300 group-hover:scale-105 group-hover:opacity-95"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#142A21]/80 via-[#142A21]/25 to-transparent" />
      <div className="relative flex flex-col items-center gap-2.5 text-white">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-red-600 shadow-lg transition group-hover:scale-110">
          <Play className="ml-0.5 h-6 w-6 fill-current" />
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#142A21]/90 px-3.5 py-1 text-xs font-bold text-white">
          <Youtube className="h-3.5 w-3.5 text-red-400" />
          {isSi ? 'වීඩියෝව නරඹන්න (Click to Load)' : 'Watch Video (Click to Load)'}
        </span>
      </div>
    </button>
  );
};

interface LazyGoogleMapProps {
  lang: Language;
  aspectClass?: string;
}

export const LazyGoogleMap: React.FC<LazyGoogleMapProps> = ({
  lang,
  aspectClass = 'aspect-[4/3]',
}) => {
  const [loaded, setLoaded] = useState(false);
  const isSi = lang === 'si';

  if (loaded) {
    return (
      <div className={`${aspectClass} overflow-hidden rounded-2xl border border-[#203E32]/15 bg-[#F5F2EB] shadow-sm`}>
        <iframe
          className="h-full w-full border-0"
          src={SITE_CONFIG.contact.googleMapsEmbedUrl}
          title="Vaastu Centre Maharagama Google Location"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </div>
    );
  }

  return (
    <div className={`flex ${aspectClass} flex-col items-center justify-center gap-4 rounded-2xl border border-[#203E32]/15 bg-[#F5F2EB] p-6 text-center shadow-sm`}>
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#203E32] text-[#B58D55]">
        <MapPin className="h-6 w-6" />
      </div>
      <div className="max-w-xs space-y-1">
        <p className="text-sm font-bold text-[#142A21]">
          {isSi ? 'මහරගම Vaastu Centre සිතියම' : 'Vaastu Centre Maharagama Map'}
        </p>
        <p className="text-xs text-stone-600">
          {isSi ? SITE_CONFIG.contact.addressSi : SITE_CONFIG.contact.addressEn}
        </p>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-2.5">
        <button
          type="button"
          onClick={() => setLoaded(true)}
          className="rounded-xl bg-[#203E32] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#142A21]"
        >
          {isSi ? 'සිතියම පූරණය කරන්න' : 'Load Interactive Map'}
        </button>
        <a
          href={SITE_CONFIG.contact.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 rounded-xl border border-[#203E32]/25 bg-white px-3.5 py-2 text-xs font-bold text-[#203E32] hover:bg-stone-50"
        >
          Google Maps
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>
    </div>
  );
};
