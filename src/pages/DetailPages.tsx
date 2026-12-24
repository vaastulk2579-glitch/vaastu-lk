import React, { useEffect } from 'react';
import {
  ArrowLeft,
  Check,
  ShoppingCart,
  CalendarCheck,
  Truck,
  Building2,
  AlertTriangle,
  Compass,
  MessageCircle,
} from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { CATEGORY_LABELS, type ProductItem } from '../data/catalog';
import { PROJECT_GROUPS, type ProjectItem } from '../data/projects3d';
import type { Language } from '../data/translations';
import { formatLkr } from '../utils/whatsapp';
import { trackEvent } from '../utils/analytics';

interface ProductDetailPageProps {
  item: ProductItem;
  lang: Language;
  planSqFt: number;
  setPlanSqFt: (val: number) => void;
  justAddedId: string | null;
  onAddToCart: (item: ProductItem, qty?: number) => void;
  onBookConsultation: (item: ProductItem) => void;
  onNavigate: (path: string) => void;
}

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({
  item,
  lang,
  planSqFt,
  setPlanSqFt,
  justAddedId,
  onAddToCart,
  onBookConsultation,
  onNavigate,
}) => {
  const isSi = lang === 'si';
  const isCourse = item.category === 'courses';
  const backPath = isCourse ? '/courses' : '/shop';
  const isAdded = justAddedId === item.id;
  const features = isSi ? item.featuresSi : item.featuresEn;

  useEffect(() => {
    trackEvent('product_view', {
      item_id: item.id,
      category: item.category,
      price_lkr: item.priceLkr,
    });
  }, [item.id, item.category, item.priceLkr]);

  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <button
        type="button"
        onClick={() => onNavigate(backPath)}
        className="mb-8 inline-flex items-center gap-2 text-xs font-bold text-[#203E32] hover:text-[#142A21]"
      >
        <ArrowLeft className="h-4 w-4" />
        {isSi ? (isCourse ? 'සියලුම පාඨමාලා වෙත' : 'සියලුම පොත් හා සේවා වෙත') : isCourse ? 'Back to Courses' : 'Back to Shop'}
      </button>

      <div className="grid gap-10 rounded-3xl border border-[#203E32]/12 bg-white p-6 shadow-xs sm:p-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          {item.image ? (
            <div className="flex h-80 items-center justify-center rounded-2xl bg-[#F5F2EB] p-6 sm:h-96">
              <img
                src={item.image}
                alt={isSi ? item.titleSi : item.titleEn}
                className="h-full w-full object-contain"
              />
            </div>
          ) : (
            <div className="flex h-72 flex-col justify-between rounded-2xl bg-[#203E32] p-8 text-white">
              <span className="inline-flex w-fit rounded-full bg-white/15 px-3 py-1 text-xs font-bold">
                {CATEGORY_LABELS[item.category][lang]}
              </span>
              <div>
                <h2 className="text-2xl font-extrabold">{isSi ? item.titleSi : item.titleEn}</h2>
                <p className="mt-2 text-xs text-stone-200">{isSi ? item.subtitleSi : item.subtitleEn}</p>
              </div>
            </div>
          )}
        </div>

        <div className="flex flex-col justify-between space-y-6 lg:col-span-7">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-[#F5F2EB] px-3 py-1 text-xs font-bold text-[#203E32]">
                {CATEGORY_LABELS[item.category][lang]}
              </span>
              <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-800">
                {item.deliveryRequired
                  ? isSi
                    ? 'ලබාගත හැක (දිවයින පුරා කුරියර් / කාර්යාලයෙන්)'
                    : 'In Stock (Courier / Maharagama Office Pickup)'
                  : isSi
                    ? 'ලබාගත හැක (Digital / Online)'
                    : 'Available (Digital / Consultation)'}
              </span>
            </div>

            <h1 className="text-2xl font-extrabold text-[#142A21] sm:text-3xl">
              {isSi ? item.titleSi : item.titleEn}
            </h1>
            <p className="text-sm font-medium text-stone-500">
              {isSi ? item.subtitleSi : item.subtitleEn}
            </p>
            <p className="text-base leading-relaxed text-stone-700">
              {isSi ? item.descriptionSi : item.descriptionEn}
            </p>

            <ul className="space-y-2 pt-2 text-sm text-stone-700">
              {features.map((feat, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#203E32]" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>

            {item.deliveryRequired && (
              <div className="flex items-start gap-2.5 rounded-xl border border-[#203E32]/15 bg-[#F5F2EB] p-3.5 text-xs text-stone-700">
                <Truck className="mt-0.5 h-4 w-4 shrink-0 text-[#203E32]" />
                <span>
                  {isSi
                    ? `රු. ${SITE_CONFIG.freeDeliveryThresholdLkr.toLocaleString()} ට අඩු ඇණවුම් සඳහා කුරියර් ගාස්තුව රු. ${SITE_CONFIG.deliveryFeeLkr} කි. රු. ${SITE_CONFIG.freeDeliveryThresholdLkr.toLocaleString()} හෝ ඊට වැඩි ඇණවුම් සඳහා නොමිලේ.`
                    : `Courier delivery is LKR ${SITE_CONFIG.deliveryFeeLkr} for orders under LKR ${SITE_CONFIG.freeDeliveryThresholdLkr.toLocaleString()}, and free at LKR ${SITE_CONFIG.freeDeliveryThresholdLkr.toLocaleString()}+. Office pickup at Maharagama is free.`}
                </span>
              </div>
            )}

            {item.perSqFt && (
              <div className="rounded-xl border border-stone-200 bg-[#F5F2EB] p-4 space-y-2">
                <label htmlFor="detail-sqft" className="block text-xs font-bold text-[#142A21]">
                  {isSi ? 'නිවසේ වර්ග අඩි ප්‍රමාණය (Sq.ft):' : 'Estimated Floor Area (Sq.ft):'}
                </label>
                <div className="flex items-center gap-3">
                  <input
                    id="detail-sqft"
                    type="number"
                    min={100}
                    step={50}
                    value={planSqFt}
                    onChange={(e) => setPlanSqFt(Math.max(100, Number(e.target.value) || 100))}
                    className="w-32 rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm font-bold text-[#142A21]"
                  />
                  <span className="text-xs text-stone-600">
                    × {formatLkr(item.priceLkr, lang)} ={' '}
                    <strong className="text-[#203E32]">
                      {formatLkr(planSqFt * item.priceLkr, lang)}
                    </strong>
                  </span>
                </div>
              </div>
            )}

            {(item.noteSi || item.noteEn) && (
              <p className="rounded-xl border border-amber-300 bg-amber-50 px-3.5 py-2.5 text-xs font-semibold text-amber-900">
                * {isSi ? item.noteSi : item.noteEn}
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-stone-200 pt-6">
            <div>
              <span
                className={`text-3xl font-extrabold ${
                  item.priceLkr === 0 ? 'text-emerald-700' : 'text-[#142A21]'
                }`}
              >
                {item.perSqFt
                  ? formatLkr(planSqFt * item.priceLkr, lang)
                  : item.priceLkr === 0
                    ? isSi
                      ? 'නොමිලේ'
                      : 'FREE'
                    : formatLkr(item.priceLkr, lang)}
              </span>
              {item.originalPriceLkr && (
                <span className="ml-2.5 text-sm text-stone-400 line-through">
                  {formatLkr(item.originalPriceLkr, lang)}
                </span>
              )}
            </div>

            {item.category === 'consultations' ? (
              <button
                type="button"
                onClick={() => onBookConsultation(item)}
                className="inline-flex items-center gap-2 rounded-xl bg-[#203E32] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[#142A21]"
              >
                <CalendarCheck className="h-4 w-4" />
                {isSi ? 'උපදේශනයක් වෙන්කරන්න' : 'Book Consultation'}
              </button>
            ) : item.priceLkr === 0 ? (
              <a
                href={`https://wa.me/94777892017?text=${encodeURIComponent(
                  isSi
                    ? `ආයුබෝවන් Vaastu.lk, 2026 දෙසැම්බර් 29 රාත්‍රී 8.00 – 10.00 පැවැත්වෙන "${item.titleSi}" නොමිලේ Online පාඨමාලාව සඳහා ලියාපදිංචි වීමට කැමැත්තෙමි.`
                    : `Hello Vaastu.lk, I would like to register for the free "${item.titleEn}" on 29 Dec 2026 (8:00 PM – 10:00 PM).`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-700 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-emerald-800"
              >
                <MessageCircle className="h-4 w-4" />
                {isSi ? 'WhatsApp (077 789 2017) හරහා ලියාපදිංචි වන්න' : 'Register Free via WhatsApp (077 789 2017)'}
              </a>
            ) : (
              <button
                type="button"
                onClick={() => onAddToCart(item, 1)}
                className="inline-flex items-center gap-2 rounded-xl bg-[#203E32] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[#142A21]"
              >
                {isAdded ? <Check className="h-4 w-4" /> : <ShoppingCart className="h-4 w-4" />}
                {isAdded
                  ? isSi
                    ? 'Cart වෙත එක් කළා'
                    : 'Added to Cart'
                  : isSi
                    ? 'Cart වෙත එක් කරන්න'
                    : 'Add to Cart'}
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

interface ProjectDetailPageProps {
  project: ProjectItem;
  allProjects: ProjectItem[];
  lang: Language;
  onNavigate: (path: string) => void;
  onRequestSimilar: (project: ProjectItem) => void;
}

export const ProjectDetailPage: React.FC<ProjectDetailPageProps> = ({
  project,
  allProjects,
  lang,
  onNavigate,
  onRequestSimilar,
}) => {
  const isSi = lang === 'si';
  const groupMeta = PROJECT_GROUPS.find((g) => g.id === project.group);
  const related = allProjects.filter((p) => p.group === project.group && p.id !== project.id);

  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <button
        type="button"
        onClick={() => onNavigate('/projects')}
        className="mb-8 inline-flex items-center gap-2 text-xs font-bold text-[#203E32] hover:text-[#142A21]"
      >
        <ArrowLeft className="h-4 w-4" />
        {isSi ? 'සියලුම 3D ව්‍යාපෘති වෙත' : 'Back to 3D Portfolio'}
      </button>

      <div className="overflow-hidden rounded-3xl border border-[#203E32]/12 bg-white shadow-xs">
        <div className="bg-[#142A21] flex max-h-[70vh] items-center justify-center overflow-hidden">
          <img
            src={encodeURI(project.image)}
            alt={isSi ? project.titleSi : project.titleEn}
            className="max-h-[70vh] w-auto object-contain"
          />
        </div>
        <div className="flex flex-col justify-between gap-6 p-6 sm:flex-row sm:items-center sm:p-8">
          <div className="space-y-1.5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F5F2EB] px-3 py-1 text-xs font-bold text-[#203E32]">
              <Building2 className="h-3.5 w-3.5" />
              {groupMeta ? (isSi ? groupMeta.labelSi : groupMeta.labelEn) : project.group} •{' '}
              {isSi ? project.tagSi : project.tagEn}
            </span>
            <h1 className="text-2xl font-extrabold text-[#142A21]">
              {isSi ? project.titleSi : project.titleEn}
            </h1>
            <p className="text-sm text-stone-600">
              {isSi
                ? 'සාම්ප්‍රදායික වාස්තු සිද්ධාන්ත සහ නවීන ශ්‍රී ලාංකික ගෘහ නිර්මාණ ශිල්පය අනුව නිර්මාණය කළ 3D සැලසුම.'
                : '3D architectural design aligned with traditional Vaastu principles and contemporary Sri Lankan living.'}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onRequestSimilar(project)}
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#203E32] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[#142A21]"
          >
            <CalendarCheck className="h-4 w-4" />
            {isSi ? 'මෙවැනිම සැලසුමක් ඉල්ලන්න' : 'Request a Similar Design'}
          </button>
        </div>
      </div>

      {related.length > 0 && (
        <div className="mt-12 space-y-4">
          <h2 className="text-lg font-extrabold text-[#142A21]">
            {isSi ? 'මෙම ව්‍යාපෘතියේ අනෙකුත් ඡායාරූප' : 'More Views from This Project'}
          </h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((rel) => (
              <button
                key={rel.id}
                type="button"
                onClick={() => onNavigate(`/projects/${encodeURIComponent(rel.id)}`)}
                className="overflow-hidden rounded-2xl border border-[#203E32]/12 bg-white text-left transition hover:-translate-y-1 hover:shadow-md"
              >
                <div className="aspect-[4/3] bg-stone-200">
                  <img
                    src={encodeURI(rel.image)}
                    alt={isSi ? rel.titleSi : rel.titleEn}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="p-3.5">
                  <p className="text-xs font-bold text-[#142A21] line-clamp-1">
                    {isSi ? rel.titleSi : rel.titleEn}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
    </section>
  );
};

interface LegalPageViewProps {
  type: 'privacy' | 'terms' | 'refund' | 'delivery';
  lang: Language;
  onNavigate: (path: string) => void;
}

export const LegalPageView: React.FC<LegalPageViewProps> = ({ type, lang, onNavigate }) => {
  const isSi = lang === 'si';
  const titles = {
    privacy: { si: 'පෞද්ගලිකත්ව ප්‍රතිපත්තිය (කෙටුම්පත)', en: 'Privacy Policy (Draft)' },
    terms: { si: 'නියමයන් සහ කොන්දේසි (කෙටුම්පත)', en: 'Terms & Conditions (Draft)' },
    refund: { si: 'මුදල් ආපසු ගෙවීමේ ප්‍රතිපත්තිය (කෙටුම්පත)', en: 'Refund Policy (Draft)' },
    delivery: { si: 'බෙදාහැරීමේ ප්‍රතිපත්තිය (කෙටුම්පත)', en: 'Delivery Policy (Draft)' },
  }[type];

  return (
    <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <button
        type="button"
        onClick={() => onNavigate('/')}
        className="mb-6 inline-flex items-center gap-2 text-xs font-bold text-[#203E32] hover:text-[#142A21]"
      >
        <ArrowLeft className="h-4 w-4" />
        {isSi ? 'මුල් පිටුවට' : 'Back to Home'}
      </button>

      <div className="rounded-3xl border border-[#203E32]/12 bg-white p-6 shadow-xs sm:p-10 space-y-6">
        <h1 className="text-2xl font-extrabold text-[#142A21] sm:text-3xl">
          {isSi ? titles.si : titles.en}
        </h1>

        <div className="flex items-start gap-2.5 rounded-xl border border-amber-300 bg-amber-50 p-4 text-xs font-semibold text-amber-900">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
          <span>
            {isSi
              ? 'සටහන: මෙය ව්‍යාපාර හිමිකරුගේ අනුමැතිය සඳහා සකස් කළ කෙටුම්පතකි. [වරහන්] තුළ ඇති විස්තර ප්‍රකාශයට පත් කිරීමට පෙර තහවුරු කළ යුතුය.'
              : 'Draft Notice: This policy is a draft pending owner approval. Bracketed items [...] must be confirmed before final publication.'}
          </span>
        </div>

        {type === 'privacy' && (
          <div className="space-y-4 text-sm leading-relaxed text-stone-700">
            <p>
              {isSi
                ? `Vaastu.lk (${SITE_CONFIG.brandTaglineSi}) ඔබේ පෞද්ගලික තොරතුරු ආරක්ෂා කිරීමට කැපවී සිටී.`
                : `Vaastu.lk (${SITE_CONFIG.brandTaglineEn}) respects and protects your personal privacy.`}
            </p>
            <p>
              {isSi
                ? 'ඇණවුම් කිරීමේදී හෝ උපදේශන ඉල්ලීමේදී ඔබ ලබාදෙන නම, දුරකථන/WhatsApp අංකය, ලිපිනය සහ බැංකු රිසිට් යොමු අංකය ඔබේ ඉල්ලීම සම්පූර්ණ කිරීම සඳහා පමණක් WhatsApp හරහා යොමු කෙරේ. [දත්ත රඳවා ගැනීමේ කාලසීමාව හිමිකරු විසින් තහවුරු කළ යුතුය].'
                : 'Personal details entered in the checkout or consultation forms (name, phone/WhatsApp, delivery address, and optional bank reference) are used solely to generate your WhatsApp inquiry. [Data retention timeframe to be confirmed by owner].'}
            </p>
            <p>
              {isSi ? 'විමසීම් සඳහා: ' : 'Privacy inquiries: '}
              <strong>{SITE_CONFIG.contact.email}</strong> • {SITE_CONFIG.contact.phoneDisplay}
            </p>
          </div>
        )}

        {type === 'terms' && (
          <div className="space-y-4 text-sm leading-relaxed text-stone-700">
            <p>
              {isSi
                ? 'Vaastu.lk හරහා ඉදිරිපත් කරන පොත්, ඩිජිටල් සඟරා, Online පාඨමාලා සහ උපදේශන සේවා J. ගොඩකන්ද ආරච්චි මහතාගේ සහ Vaastu.lk හි බුද්ධිමය දේපළ වේ.'
                : 'All books, digital magazines, online courses, and consultation materials on Vaastu.lk are the intellectual property of J. Godakanda Arachchi / Vaastu.lk.'}
            </p>
            <p>
              {isSi
                ? 'සියලුම මිල ගණන් ශ්‍රී ලංකා රුපියල් (LKR) වලින් දක්වා ඇත. WhatsApp මගින් යවන පණිවිඩ ඇණවුම්/වෙන්කරවා ගැනීම් ඉල්ලීම් වන අතර ගෙවීම් හා කාලසටහන් තහවුරු කිරීමෙන් පසු ස්ථිර කෙරේ. [අමතර වගකීම් සීමාවන් හිමිකරු විසින් තහවුරු කළ යුතුය].'
                : 'All prices are in LKR. WhatsApp submissions constitute inquiries and are confirmed once payment or appointment availability is verified. [Additional service & liability terms to be confirmed by owner].'}
            </p>
          </div>
        )}

        {type === 'delivery' && (
          <div className="space-y-4 text-sm leading-relaxed text-stone-700">
            <p>
              {isSi
                ? `රු. ${SITE_CONFIG.freeDeliveryThresholdLkr.toLocaleString()} ට අඩු භෞතික ඇණවුම් සඳහා රු. ${SITE_CONFIG.deliveryFeeLkr.toLocaleString()} ක කුරියර් ගාස්තුවක් අදාළ වේ. රු. ${SITE_CONFIG.freeDeliveryThresholdLkr.toLocaleString()} හෝ ඊට වැඩි ඇණවුම් සඳහා දිවයින පුරා බෙදාහැරීම නොමිලේ. මහරගම කාර්යාලයෙන් අතින් ලබාගැනීමද (Office Pickup) නොමිලේ සිදු කළ හැක.`
                : `Physical orders under LKR ${SITE_CONFIG.freeDeliveryThresholdLkr.toLocaleString()} carry a courier fee of LKR ${SITE_CONFIG.deliveryFeeLkr.toLocaleString()}. Islandwide courier delivery is free for orders of LKR ${SITE_CONFIG.freeDeliveryThresholdLkr.toLocaleString()}+. Office pickup at Maharagama is also available at no charge.`}
            </p>
            <p className="font-semibold text-amber-900">
              {isSi
                ? '• ඇස්තමේන්තුගත බෙදාහැරීමේ කාලය: [ව්‍යාපාරික දින ගණන හිමිකරු විසින් තහවුරු කළ යුතුය].'
                : '• Estimated courier timeframe: [Delivery timeframe in business days to be confirmed by owner].'}
            </p>
          </div>
        )}

        {type === 'refund' && (
          <div className="space-y-4 text-sm leading-relaxed text-stone-700">
            <p className="font-semibold text-amber-900">
              {isSi
                ? '• මුද්‍රිත පොත් හෝ උපකරණ හානි වී ඇත්නම් හුවමාරු කිරීමේ / මුදල් ආපසු ගෙවීමේ කොන්දේසි: [හිමිකරු විසින් තහවුරු කළ යුතුය].'
                : '• Printed books / instrument return & damaged-item replacement terms: [To be confirmed by owner].'}
            </p>
            <p className="font-semibold text-amber-900">
              {isSi
                ? '• Online පාඨමාලා සහ උපදේශන සේවා අවලංගු කිරීමේ හෝ නැවත කාලසටහන්ගත කිරීමේ නියමයන්: [හිමිකරු විසින් තහවුරු කළ යුතුය].'
                : '• Online course and consultation cancellation / rescheduling terms: [To be confirmed by owner].'}
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

export const NotFoundPage: React.FC<{ lang: Language; onNavigate: (path: string) => void }> = ({
  lang,
  onNavigate,
}) => {
  const isSi = lang === 'si';
  return (
    <section className="mx-auto flex max-w-2xl flex-col items-center px-4 py-24 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#203E32] text-[#B58D55]">
        <Compass className="h-8 w-8" />
      </div>
      <h1 className="mt-6 text-3xl font-extrabold text-[#142A21]">404</h1>
      <p className="mt-2 text-base font-bold text-stone-700">
        {isSi ? 'ඔබ සොයන පිටුව හමු නොවීය' : 'Page Not Found'}
      </p>
      <p className="mt-1 text-sm text-stone-500">
        {isSi
          ? 'මෙම සබැඳිය වෙනස් වී හෝ නොපවතින එකක් විය හැකිය.'
          : 'The page you requested may have moved or does not exist.'}
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <button
          type="button"
          onClick={() => onNavigate('/')}
          className="rounded-xl bg-[#203E32] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#142A21]"
        >
          {isSi ? 'මුල් පිටුවට' : 'Go Home'}
        </button>
        <button
          type="button"
          onClick={() => onNavigate('/shop')}
          className="rounded-xl border border-[#203E32]/25 bg-white px-5 py-2.5 text-xs font-bold text-[#203E32] hover:bg-[#F5F2EB]"
        >
          {isSi ? 'පොත් සහ පාඨමාලා' : 'Browse Shop'}
        </button>
      </div>
    </section>
  );
};
