import React, { useState } from 'react';
import {
  Search,
  ShoppingCart,
  Check,
  Compass,
  GraduationCap,
  CalendarCheck,
  Phone,
  MapPin,
  Mail,
  ExternalLink,
  Clock,
  MessageCircle,
} from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import {
  CATALOG_ITEMS,
  CATEGORY_LABELS,
  type ProductItem,
} from '../data/catalog';
import { UI_TEXT, type Language } from '../data/translations';
import { formatLkr } from '../utils/whatsapp';
import {
  ConsultationBooking,
  type SelectedBookingService,
} from '../components/ConsultationBooking';
import { LazyGoogleMap } from '../components/LazyEmbeds';

interface ShopPageProps {
  mode: 'shop' | 'courses';
  lang: Language;
  justAddedId: string | null;
  onAddToCart: (item: ProductItem, qty?: number) => void;
  onNavigate: (path: string) => void;
}

export const ShopPage: React.FC<ShopPageProps> = ({
  mode,
  lang,
  justAddedId,
  onAddToCart,
  onNavigate,
}) => {
  const isSi = lang === 'si';
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'books' | 'compass'>('all');
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState<'default' | 'price-asc' | 'price-desc'>('default');

  const baseItems =
    mode === 'courses'
      ? CATALOG_ITEMS.filter((i) => i.category === 'courses')
      : CATALOG_ITEMS.filter((i) => i.category === 'books' || i.category === 'compass');

  const query = search.trim().toLowerCase();
  const items = baseItems
    .filter((item) => {
      if (mode === 'shop' && selectedCategory !== 'all' && item.category !== selectedCategory) {
        return false;
      }
      if (!query) return true;
      return [item.titleSi, item.titleEn, item.subtitleSi, item.subtitleEn, item.descriptionSi, item.descriptionEn]
        .join(' ')
        .toLowerCase()
        .includes(query);
    })
    .sort((a, b) => {
      if (sort === 'price-asc') return a.priceLkr - b.priceLkr;
      if (sort === 'price-desc') return b.priceLkr - a.priceLkr;
      return 0;
    });

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#B58D55]">
            {mode === 'courses'
              ? isSi
                ? 'Vaastu.lk අධ්‍යාපන ආයතනය'
                : 'Vaastu.lk Courses'
              : isSi
                ? 'Vaastu.lk පොත් හා උපකරණ'
                : 'Vaastu.lk Store'}
          </span>
          <h1 className="mt-2 text-3xl font-extrabold text-[#142A21]">
            {mode === 'courses'
              ? isSi
                ? 'වාස්තු විද්‍යා Online පාඨමාලා'
                : 'Practical Vaastu Online Courses'
              : isSi
                ? 'වාස්තු පොත් සහ දිශා දර්ශක මාලිමාව'
                : 'Vaastu Books & Precision Compass'}
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-stone-600">
            {mode === 'courses'
              ? isSi
                ? 'ගෙවීම් තහවුරු කළ පසු WhatsApp හරහා ප්‍රවේශය ලබාදේ. භෞතික බෙදාහැරීමේ ගාස්තු අදාළ නොවේ.'
                : 'Instant WhatsApp access after payment confirmation. No physical shipping charges apply.'
              : isSi
                ? `රු. ${SITE_CONFIG.freeDeliveryThresholdLkr.toLocaleString()} ට වැඩි ඇණවුම් සඳහා දිවයින පුරා කුරියර් නොමිලේ (ඊට අඩු ඇණවුම් සඳහා රු. ${SITE_CONFIG.deliveryFeeLkr}). මහරගම කාර්යාලයෙන් අතින් ලබාගැනීමටද හැක.`
                : `Free islandwide courier on orders LKR ${SITE_CONFIG.freeDeliveryThresholdLkr.toLocaleString()}+ (LKR ${SITE_CONFIG.deliveryFeeLkr} under threshold), or free Maharagama office pickup.`}
          </p>
        </div>

        {mode === 'shop' && (
          <div className="flex flex-wrap gap-2">
            {(['all', 'books', 'compass'] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-xl px-4 py-2 text-xs font-bold transition ${
                  selectedCategory === cat
                    ? 'bg-[#203E32] text-white'
                    : 'border border-stone-200 bg-white text-stone-700 hover:border-[#203E32]'
                }`}
              >
                {CATEGORY_LABELS[cat][lang]}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 sm:max-w-sm">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label={isSi ? 'සොයන්න' : 'Search'}
            placeholder={isSi ? 'නම හෝ විස්තරය සොයන්න...' : 'Search by title or keyword...'}
            className="w-full rounded-xl border border-stone-200 bg-white py-2.5 pl-10 pr-4 text-xs font-medium focus:border-[#203E32] focus:outline-none"
          />
        </div>
        <div className="flex items-center gap-2">
          <label htmlFor="page-sort" className="text-xs font-bold text-stone-600">
            {isSi ? 'පෙළගැස්ම:' : 'Sort:'}
          </label>
          <select
            id="page-sort"
            value={sort}
            onChange={(e) => setSort(e.target.value as 'default' | 'price-asc' | 'price-desc')}
            className="rounded-xl border border-stone-200 bg-white px-3 py-2 text-xs font-bold focus:border-[#203E32] focus:outline-none"
          >
            <option value="default">{isSi ? 'සාමාන්‍ය පිළිවෙළ' : 'Default Order'}</option>
            <option value="price-asc">{isSi ? 'මිල: අඩු සිට වැඩි' : 'Price: Low to High'}</option>
            <option value="price-desc">{isSi ? 'මිල: වැඩි සිට අඩු' : 'Price: High to Low'}</option>
          </select>
        </div>
      </div>

      {items.length === 0 ? (
        <div className="mt-10 flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#203E32]/25 bg-white px-6 py-14 text-center">
          <Search className="mb-3 h-10 w-10 text-[#203E32]/40" />
          <p className="text-base font-bold text-[#142A21]">
            {isSi ? 'ගැලපෙන අයිතම හමු නොවීය' : 'No matching items found'}
          </p>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => {
            const isAdded = justAddedId === item.id;
            const detailPath =
              item.category === 'courses'
                ? `/courses/${encodeURIComponent(item.id)}`
                : `/shop/${encodeURIComponent(item.id)}`;
            return (
              <div
                key={item.id}
                className="flex flex-col justify-between overflow-hidden rounded-2xl border border-[#203E32]/12 bg-white shadow-xs transition hover:-translate-y-1 hover:shadow-md"
              >
                <div>
                  {item.image ? (
                    <button
                      type="button"
                      onClick={() => onNavigate(detailPath)}
                      className="flex h-60 w-full items-center justify-center border-b border-stone-100 bg-[#F5F2EB] p-4"
                    >
                      <img
                        src={item.image}
                        alt={isSi ? item.titleSi : item.titleEn}
                        loading="lazy"
                        className="h-full w-full object-contain"
                      />
                    </button>
                  ) : (
                    <div className="bg-[#203E32] px-5 py-4 text-white">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-semibold">
                        <GraduationCap className="h-3.5 w-3.5" />
                        {CATEGORY_LABELS[item.category][lang]}
                      </span>
                    </div>
                  )}
                  <div className="p-5 space-y-2">
                    <h2 className="text-base font-bold text-[#142A21]">
                      <button
                        type="button"
                        onClick={() => onNavigate(detailPath)}
                        className="text-left hover:text-[#203E32] hover:underline"
                      >
                        {isSi ? item.titleSi : item.titleEn}
                      </button>
                    </h2>
                    <p className="text-xs text-stone-500">{isSi ? item.subtitleSi : item.subtitleEn}</p>
                    <p className="line-clamp-2 text-xs leading-relaxed text-stone-600">
                      {isSi ? item.descriptionSi : item.descriptionEn}
                    </p>
                  </div>
                </div>
                <div className="flex items-center justify-between border-t border-stone-100 bg-[#F5F2EB]/60 px-5 py-4">
                  <div>
                    <span
                      className={`text-lg font-extrabold ${
                        item.priceLkr === 0 ? 'text-emerald-700' : 'text-[#142A21]'
                      }`}
                    >
                      {item.priceLkr === 0
                        ? isSi
                          ? 'නොමිලේ'
                          : 'FREE'
                        : formatLkr(item.priceLkr, lang)}
                    </span>
                    {item.originalPriceLkr && (
                      <span className="ml-2 text-xs text-stone-400 line-through">
                        {formatLkr(item.originalPriceLkr, lang)}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onNavigate(detailPath)}
                      className="rounded-xl border border-stone-300 bg-white px-3 py-2 text-xs font-bold text-stone-700 hover:border-[#203E32]"
                    >
                      {isSi ? 'විස්තර' : 'Details'}
                    </button>
                    {item.priceLkr === 0 ? (
                      <a
                        href={`https://wa.me/94777892017?text=${encodeURIComponent(
                          isSi
                            ? `ආයුබෝවන් Vaastu.lk, 2026 දෙසැම්බර් 29 රාත්‍රී 8.00 – 10.00 පැවැත්වෙන "${item.titleSi}" නොමිලේ Online පාඨමාලාව සඳහා ලියාපදිංචි වීමට කැමැත්තෙමි.`
                            : `Hello Vaastu.lk, I would like to register for the free "${item.titleEn}" on 29 Dec 2026 (8:00 PM – 10:00 PM).`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-700 px-3.5 py-2 text-xs font-bold text-white hover:bg-emerald-800"
                      >
                        <MessageCircle className="h-3.5 w-3.5" />
                        {isSi ? 'ලියාපදිංචි වන්න' : 'Join Free'}
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onAddToCart(item, 1)}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-[#203E32] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#142A21]"
                      >
                        {isAdded ? <Check className="h-3.5 w-3.5" /> : <ShoppingCart className="h-3.5 w-3.5" />}
                        {isAdded ? UI_TEXT[lang].store.added : UI_TEXT[lang].store.addToCart}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
};

interface ConsultationsPageProps {
  lang: Language;
  planSqFt: number;
  setPlanSqFt: (val: number) => void;
  selectedBookingService: SelectedBookingService | null;
  onSelectConsultation: (item: ProductItem) => void;
}

export const ConsultationsPage: React.FC<ConsultationsPageProps> = ({
  lang,
  planSqFt,
  setPlanSqFt,
  selectedBookingService,
  onSelectConsultation,
}) => {
  const isSi = lang === 'si';
  const packages = CATALOG_ITEMS.filter((i) => i.category === 'consultations');

  return (
    <div>
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <span className="text-xs font-bold uppercase tracking-wider text-[#B58D55]">
          {isSi ? 'උපදේශන සේවා' : 'Vaastu Consultations'}
        </span>
        <h1 className="mt-2 text-3xl font-extrabold text-[#142A21]">
          {isSi ? 'වාස්තු විද්‍යා උපදේශන පැකේජ' : 'Consultation Packages & House Plan Drafting'}
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-stone-600">
          {isSi
            ? 'ඔබට අවශ්‍ය සේවාව තෝරා පහත පෝරමය හරහා WhatsApp උපදේශන ඉල්ලීම යොමු කරන්න.'
            : 'Select a consultation package below to prefill the booking inquiry form.'}
        </p>

        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          {packages.map((pkg) => (
            <div
              key={pkg.id}
              className="flex flex-col justify-between rounded-2xl border border-[#203E32]/12 bg-white p-6 shadow-xs"
            >
              <div className="space-y-3">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F5F2EB] px-3 py-1 text-xs font-bold text-[#203E32]">
                  <Compass className="h-3.5 w-3.5" />
                  {CATEGORY_LABELS[pkg.category][lang]}
                </span>
                <h2 className="text-lg font-extrabold text-[#142A21]">
                  {isSi ? pkg.titleSi : pkg.titleEn}
                </h2>
                <p className="text-xs leading-relaxed text-stone-600">
                  {isSi ? pkg.descriptionSi : pkg.descriptionEn}
                </p>
                <ul className="space-y-1.5 pt-2 text-xs text-stone-700">
                  {(isSi ? pkg.featuresSi : pkg.featuresEn).map((f, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#203E32]" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                {pkg.perSqFt && (
                  <div className="rounded-xl border border-stone-200 bg-[#F5F2EB] p-3">
                    <label htmlFor="consult-sqft" className="block text-xs font-bold text-[#142A21]">
                      {isSi ? 'වර්ග අඩි ප්‍රමාණය (Sq.ft):' : 'Floor Area (Sq.ft):'}
                    </label>
                    <input
                      id="consult-sqft"
                      type="number"
                      min={100}
                      step={50}
                      value={planSqFt}
                      onChange={(e) => setPlanSqFt(Math.max(100, Number(e.target.value) || 100))}
                      className="mt-1.5 w-full rounded-lg border border-stone-300 bg-white px-3 py-1.5 text-sm font-bold"
                    />
                  </div>
                )}
                {(pkg.noteSi || pkg.noteEn) && (
                  <p className="rounded-xl bg-amber-50 px-3 py-2 text-[11px] font-semibold text-amber-900">
                    * {isSi ? pkg.noteSi : pkg.noteEn}
                  </p>
                )}
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-stone-100 pt-4">
                <span className="text-xl font-extrabold text-[#142A21]">
                  {pkg.perSqFt
                    ? formatLkr(planSqFt * pkg.priceLkr, lang)
                    : formatLkr(pkg.priceLkr, lang)}
                </span>
                <button
                  type="button"
                  onClick={() => onSelectConsultation(pkg)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#203E32] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#142A21]"
                >
                  <CalendarCheck className="h-4 w-4" />
                  {isSi ? 'තෝරන්න' : 'Select'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <ConsultationBooking lang={lang} selectedBookingService={selectedBookingService} />
    </div>
  );
};

export const ContactPage: React.FC<{ lang: Language }> = ({ lang }) => {
  const isSi = lang === 'si';
  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <span className="text-xs font-bold uppercase tracking-wider text-[#B58D55]">
        {isSi ? 'සම්බන්ධ වන්න' : 'Contact Us'}
      </span>
      <h1 className="mt-2 text-3xl font-extrabold text-[#142A21]">
        {isSi ? 'මහරගම Vaastu Centre කාර්යාලය' : 'Vaastu Centre — Maharagama'}
      </h1>

      <div className="mt-8 grid gap-8 lg:grid-cols-12">
        <div className="space-y-5 rounded-3xl border border-[#203E32]/12 bg-white p-6 shadow-xs lg:col-span-5">
          <div className="flex items-start gap-3">
            <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#203E32]" />
            <div>
              <h2 className="text-sm font-bold text-[#142A21]">{isSi ? 'ලිපිනය' : 'Address'}</h2>
              <p className="mt-1 text-sm text-stone-600">
                {isSi ? SITE_CONFIG.contact.addressSi : SITE_CONFIG.contact.addressEn}
              </p>
              <a
                href={SITE_CONFIG.contact.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-flex items-center gap-1 text-xs font-bold text-[#203E32] hover:underline"
              >
                {isSi ? 'Google Maps හි බලන්න' : 'Get Directions'}
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#203E32]" />
            <div>
              <h2 className="text-sm font-bold text-[#142A21]">{isSi ? 'දුරකථන / WhatsApp' : 'Phone / WhatsApp'}</h2>
              <div className="mt-1 flex flex-col gap-1 text-sm text-stone-700">
                {[SITE_CONFIG.contact.phoneDisplay, ...SITE_CONFIG.contact.secondaryPhones].map((p) => (
                  <a key={p} href={`tel:${p}`} className="hover:text-[#203E32]">
                    {p}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#203E32]" />
            <div>
              <h2 className="text-sm font-bold text-[#142A21]">{isSi ? 'විද්‍යුත් තැපෑල' : 'Email'}</h2>
              <a href={`mailto:${SITE_CONFIG.contact.email}`} className="mt-1 block text-sm text-stone-700 hover:text-[#203E32]">
                {SITE_CONFIG.contact.email}
              </a>
            </div>
          </div>

          <div className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-xs text-amber-900">
            <Clock className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
            <div>
              <p className="font-bold">{isSi ? 'කාර්යාල වේලාවන්' : 'Office Opening Hours'}</p>
              <p className="mt-0.5">
                {isSi
                  ? '[කාර්යාල විවෘත වේලාවන් හිමිකරු විසින් තහවුරු කළ යුතුය — පැමිණීමට පෙර දුරකථන ඇමතුමක් දෙන්න]'
                  : '[Office opening hours to be confirmed by owner — please call ahead before visiting]'}
              </p>
            </div>
          </div>

          <div className="border-t border-stone-100 pt-4 text-xs text-stone-600">
            <p className="font-bold text-[#142A21]">{isSi ? 'බැංකු ගිණුම් විස්තර' : 'Bank Account Details'}</p>
            {SITE_CONFIG.bankAccounts.map((acc, i) => (
              <p key={i} className="mt-1">
                {acc.bankName} ({acc.branch}) — {acc.accountName} • {acc.accountNumber}
              </p>
            ))}
          </div>
        </div>

        <div className="lg:col-span-7">
          <LazyGoogleMap lang={lang} />
        </div>
      </div>
    </section>
  );
};
