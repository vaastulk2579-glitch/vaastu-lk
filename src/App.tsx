import React, { useState, useEffect, useCallback } from 'react';
import {
  Compass,
  ShoppingCart,
  BookOpen,
  GraduationCap,
  CalendarCheck,
  Phone,
  MapPin,
  Mail,
  ExternalLink,
  Check,
  Menu,
  X,
  Youtube,
  Facebook,
  Instagram,
  Linkedin,
  Lock,
  Sparkles,
  ArrowRight,
  Globe,
} from 'lucide-react';
import { SITE_CONFIG } from './data/siteConfig';
import {
  CATALOG_ITEMS,
  CATEGORY_LABELS,
  type ProductCategory,
  type ProductItem,
} from './data/catalog';
import { UI_TEXT, type Language } from './data/translations';
import { type CartEntry, formatLkr } from './utils/whatsapp';
import { CartDrawer } from './components/CartDrawer';
import { VaastuToolsSection } from './components/VaastuToolsSection';
import {
  ConsultationBooking,
  type SelectedBookingService,
} from './components/ConsultationBooking';
import { ProjectsGallery } from './components/ProjectsGallery';
import { ArchitecturalPractice } from './components/ArchitecturalPractice';
import { MagazinesSection } from './components/MagazinesSection';
import { AdminPanelModal } from './components/AdminPanelModal';
import { BUILTIN_MAGAZINES, type MagazineItem } from './data/magazines';
import type { ProjectItem } from './data/projects3d';
import { getUploadedMagazines, getUploadedProjects } from './utils/adminStorage';

const CATEGORY_ICON: Record<ProductCategory, React.ReactNode> = {
  books: <BookOpen className="h-4 w-4" />,
  compass: <Compass className="h-4 w-4" />,
  courses: <GraduationCap className="h-4 w-4" />,
  consultations: <CalendarCheck className="h-4 w-4" />,
};

export function App() {
  const [lang, setLang] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem('vaastu_lang');
      return saved === 'en' ? 'en' : 'si';
    } catch {
      return 'si';
    }
  });
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory | 'all'>('all');
  const [cart, setCart] = useState<CartEntry[]>(() => {
    try {
      const saved = localStorage.getItem('vaastu_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [justAddedId, setJustAddedId] = useState<string | null>(null);
  const [planSqFt, setPlanSqFt] = useState<number>(1500);
  const [selectedBookingService, setSelectedBookingService] =
    useState<SelectedBookingService | null>(null);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [customMagazines, setCustomMagazines] = useState<MagazineItem[]>([]);
  const [customProjects, setCustomProjects] = useState<ProjectItem[]>([]);

  const refreshAdminData = useCallback(async () => {
    const [mags, projs] = await Promise.all([
      getUploadedMagazines(),
      getUploadedProjects(),
    ]);
    setCustomMagazines(mags);
    setCustomProjects(projs);
  }, []);

  useEffect(() => {
    refreshAdminData();
    if (window.location.hash === '#admin') {
      setIsAdminOpen(true);
    }
  }, [refreshAdminData]);

  const handleBookConsultation = (item: ProductItem) => {
    const isSi = lang === 'si';
    const serviceName = isSi ? item.titleSi : item.titleEn;
    const prefillNotes = item.perSqFt
      ? isSi
        ? `වර්ග අඩි ${planSqFt.toLocaleString()} සඳහා (${formatLkr(planSqFt * item.priceLkr, lang)} + අමතර Site Visit ගාස්තුව)`
        : `Floor area: ${planSqFt.toLocaleString()} sq.ft (${formatLkr(planSqFt * item.priceLkr, lang)} + additional site visit charge)`
      : isSi
        ? `${formatLkr(item.priceLkr, lang)} (+ අමතර Site Visit ගාස්තුව)`
        : `${formatLkr(item.priceLkr, lang)} (+ additional site visit charge)`;

    setSelectedBookingService({
      serviceName,
      prefillNotes,
      nonce: Date.now(),
    });
    document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    try {
      localStorage.setItem('vaastu_lang', lang);
      document.documentElement.lang = lang;
    } catch {
      // Ignore storage errors
    }
  }, [lang]);

  useEffect(() => {
    try {
      localStorage.setItem('vaastu_cart', JSON.stringify(cart));
    } catch {
      // Ignore storage quota issues
    }
  }, [cart]);

  const t = UI_TEXT[lang];

  const addToCart = (item: ProductItem, qty: number = 1) => {
    setCart((prev) => {
      const existing = prev.find((e) => e.item.id === item.id);
      if (existing) {
        return prev.map((e) =>
          e.item.id === item.id ? { ...e, quantity: e.quantity + qty } : e
        );
      }
      return [...prev, { item, quantity: qty }];
    });
    setJustAddedId(item.id);
    setTimeout(() => setJustAddedId(null), 1500);
  };

  const updateQty = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((e) => (e.item.id === id ? { ...e, quantity: e.quantity + delta } : e))
        .filter((e) => e.quantity > 0)
    );
  };

  const removeFromCart = (id: string) => {
    setCart((prev) => prev.filter((e) => e.item.id !== id));
  };

  const totalItems = cart.reduce((sum, e) => sum + e.quantity, 0);

  const filteredItems =
    selectedCategory === 'all'
      ? CATALOG_ITEMS
      : CATALOG_ITEMS.filter((item) => item.category === selectedCategory);

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F9F8] text-[#1E2421]">
      {/* Top Bar */}
      <div className="bg-[#1A2F26] px-4 py-2 text-xs text-stone-300">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-4">
            <a href={`tel:${SITE_CONFIG.contact.phoneDisplay}`} className="flex items-center gap-1.5 hover:text-[#B3D2C4]">
              <Phone className="h-3.5 w-3.5 text-[#B3D2C4]" />
              {SITE_CONFIG.contact.phoneDisplay}
            </a>
            <span className="hidden sm:inline text-white/20">|</span>
            <span className="hidden sm:flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-[#B3D2C4]" />
              {t.topBarLocation}
            </span>
          </div>
          <a
            href={SITE_CONFIG.toolsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-semibold text-[#B3D2C4] hover:text-white"
          >
            <Compass className="h-3.5 w-3.5" />
            {t.topBarToolsCta}
            <ExternalLink className="h-3 w-3" />
          </a>
        </div>
      </div>

      {/* Main Header */}
      <header className="sticky top-0 z-40 border-b border-[#254336]/10 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
          <a href="#" className="flex items-center gap-2.5">
            <img
              src="/logo.png"
              alt="Vaastu.lk Official Logo"
              className="h-11 w-11 rounded-full bg-white object-contain p-0.5 shadow-sm ring-1 ring-[#254336]/15"
            />
            <div>
              <span className="block text-lg font-extrabold tracking-tight text-[#1E2421] leading-none">
                VAASTU<span className="text-[#254336]">.LK</span>
              </span>
              <span className="block text-[11px] font-medium text-stone-500">
                {lang === 'si' ? 'J. ගොඩකන්ද ආරච්චි • 1985 සිට' : 'J. Godakanda Arachchi • Est. 1985'}
              </span>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden items-center gap-6 text-sm font-semibold text-stone-700 lg:flex">
            <a href="#projects" className="hover:text-[#254336] transition">{t.nav.projects}</a>
            <a href="#magazines" className="hover:text-[#254336] transition">
              {lang === 'si' ? 'සඟරා' : 'Magazines'}
            </a>
            <a href="#store" className="hover:text-[#254336] transition">{t.nav.store}</a>
            <a href="#vaastu-tools" className="hover:text-[#254336] transition">{t.nav.tools}</a>
            <a href="#booking" className="hover:text-[#254336] transition">{t.nav.booking}</a>
            <a href="#about" className="hover:text-[#254336] transition">{t.nav.about}</a>
            <a href="#contact" className="hover:text-[#254336] transition">{t.nav.contact}</a>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2.5">
            {/* Bilingual Language Toggle */}
            <div
              className="inline-flex items-center rounded-xl border border-stone-200 bg-[#F7F9F8] p-0.5 text-xs font-bold shadow-xs"
              role="group"
              aria-label="Language switch"
            >
              <Globe className="ml-2 mr-1 hidden h-3.5 w-3.5 text-[#254336] sm:inline" />
              <button
                type="button"
                onClick={() => setLang('si')}
                className={`rounded-lg px-2.5 py-1.5 transition ${
                  lang === 'si' ? 'bg-[#254336] text-white' : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                සිංහල
              </button>
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`rounded-lg px-2.5 py-1.5 transition ${
                  lang === 'en' ? 'bg-[#254336] text-white' : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                EN
              </button>
            </div>

            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              className="relative inline-flex items-center gap-2 rounded-xl bg-[#254336] px-3.5 py-2 text-sm font-bold text-white shadow-sm transition hover:bg-[#1A2F26]"
            >
              <ShoppingCart className="h-4 w-4 text-[#B3D2C4]" />
              <span className="hidden sm:inline">Cart</span>
              {totalItems > 0 && (
                <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-[#B3D2C4] px-1.5 text-xs font-bold text-[#1A2F26]">
                  {totalItems}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="rounded-lg p-2 text-stone-700 hover:bg-stone-200/60 lg:hidden"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        {mobileMenuOpen && (
          <div className="border-t border-amber-900/10 bg-white px-4 py-4 space-y-3 text-sm font-semibold lg:hidden">
            <a href="#projects" onClick={() => setMobileMenuOpen(false)} className="block py-1.5">
              {t.nav.projects}
            </a>
            <a href="#magazines" onClick={() => setMobileMenuOpen(false)} className="block py-1.5">
              {lang === 'si' ? 'සඟරා' : 'Magazines'}
            </a>
            <a href="#store" onClick={() => setMobileMenuOpen(false)} className="block py-1.5">
              {t.nav.store}
            </a>
            <a href="#vaastu-tools" onClick={() => setMobileMenuOpen(false)} className="block py-1.5">
              {t.nav.tools}
            </a>
            <a href="#booking" onClick={() => setMobileMenuOpen(false)} className="block py-1.5">
              {t.nav.booking}
            </a>
            <a href="#about" onClick={() => setMobileMenuOpen(false)} className="block py-1.5">
              {t.nav.about}
            </a>
            <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="block py-1.5">
              {t.nav.contact}
            </a>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden vastu-grid-bg border-b border-[#254336]/10 bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#254336]/20 bg-[#E6EFEA] px-4 py-1.5 text-xs font-bold text-[#254336]">
                <Sparkles className="h-3.5 w-3.5 text-[#254336]" />
                {lang === 'si' ? SITE_CONFIG.brandTaglineSi : SITE_CONFIG.brandTaglineEn}
              </div>

              <h1 className="text-4xl font-extrabold tracking-tight text-[#1E2421] sm:text-5xl lg:text-[3.25rem] lg:leading-[1.15]">
                {t.hero.titleStart}{' '}
                <span className="text-[#254336]">{t.hero.titleHighlight}</span>{' '}
                {t.hero.titleEnd}
              </h1>

              <p className="max-w-2xl text-base leading-relaxed text-stone-600 sm:text-lg">
                {t.hero.subtitle}
              </p>

              <div className="flex flex-wrap gap-3.5 pt-2">
                <a
                  href="#store"
                  className="levo-btn inline-flex items-center gap-2 rounded-xl bg-[#254336] px-6 py-3.5 text-sm font-bold text-white shadow-md transition hover:bg-[#1A2F26]"
                >
                  {t.hero.ctaStore}
                  <ArrowRight className="arrow-slide h-4 w-4" />
                </a>
                <a
                  href="#booking"
                  className="inline-flex items-center gap-2 rounded-xl border border-stone-300 bg-white px-6 py-3.5 text-sm font-bold text-[#1E2421] shadow-xs transition hover:border-[#254336] hover:text-[#254336]"
                >
                  {t.hero.ctaBooking}
                </a>
                <a
                  href={SITE_CONFIG.toolsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#254336]/25 bg-[#E6EFEA] px-5 py-3.5 text-sm font-bold text-[#254336] transition hover:bg-[#D5E6DD]"
                >
                  <Compass className="h-4 w-4 text-[#254336]" />
                  Vaastu.tools/si
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            {/* Hero Feature Card */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl border border-[#254336]/15 bg-[#F7F9F8] p-6 shadow-xl sm:p-8 space-y-5">
                <div className="flex items-center justify-between border-b border-stone-200 pb-4">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#254336]">
                      {t.hero.ecoLabel}
                    </p>
                    <h2 className="text-xl font-extrabold text-[#1E2421]">{t.hero.ecoTitle}</h2>
                  </div>
                  <Compass className="h-8 w-8 text-[#254336]" />
                </div>

                <div className="space-y-3.5">
                  <a
                    href="#store"
                    onClick={() => setSelectedCategory('books')}
                    className="levo-btn flex items-center justify-between rounded-2xl bg-white p-4 shadow-xs transition hover:bg-[#E6EFEA]"
                  >
                    <div className="flex items-center gap-3.5">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#254336] text-white">
                        <BookOpen className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-[#1E2421]">{t.hero.ecoBooksTitle}</p>
                        <p className="text-xs text-stone-500">{t.hero.ecoBooksSub}</p>
                      </div>
                    </div>
                    <ArrowRight className="arrow-slide h-4 w-4 text-[#254336]" />
                  </a>

                  <a
                    href="#store"
                    onClick={() => setSelectedCategory('courses')}
                    className="levo-btn flex items-center justify-between rounded-2xl bg-white p-4 shadow-xs transition hover:bg-[#E6EFEA]"
                  >
                    <div className="flex items-center gap-3.5">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#313131] text-white">
                        <GraduationCap className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-[#1E2421]">{t.hero.ecoCoursesTitle}</p>
                        <p className="text-xs text-stone-500">{t.hero.ecoCoursesSub}</p>
                      </div>
                    </div>
                    <ArrowRight className="arrow-slide h-4 w-4 text-[#254336]" />
                  </a>

                  <a
                    href={SITE_CONFIG.toolsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="levo-btn flex items-center justify-between rounded-2xl bg-[#254336] p-4 text-white shadow-xs transition hover:bg-[#1A2F26]"
                  >
                    <div className="flex items-center gap-3.5">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#B3D2C4] text-[#1A2F26]">
                        <Compass className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-white">{t.hero.ecoToolsTitle}</p>
                        <p className="text-xs text-[#B3D2C4]">{t.hero.ecoToolsSub}</p>
                      </div>
                    </div>
                    <ExternalLink className="arrow-slide h-4 w-4 text-[#B3D2C4]" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3D Architectural Projects Gallery (Featured First) */}
      <ProjectsGallery lang={lang} customProjects={customProjects} />

      {/* Digital Magazines Book Reader */}
      <MagazinesSection
        lang={lang}
        magazines={[...customMagazines, ...BUILTIN_MAGAZINES]}
      />

      {/* Store Section */}
      <section id="store" className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#254336]">
                {t.store.eyebrow}
              </span>
              <h2 className="mt-2 text-3xl font-extrabold text-[#1E2421] sm:text-4xl">
                {t.store.title}
              </h2>
              <p className="mt-2 text-sm text-stone-600">{t.store.subtitle}</p>
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap gap-2">
              {(['all', 'books', 'compass', 'courses', 'consultations'] as const).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`rounded-xl px-4 py-2 text-xs font-bold transition ${
                    selectedCategory === cat
                      ? 'bg-[#254336] text-white shadow-sm'
                      : 'bg-white text-stone-700 border border-stone-200 hover:border-[#254336]'
                  }`}
                >
                  {CATEGORY_LABELS[cat][lang]}
                </button>
              ))}
            </div>
          </div>

          {/* Product Grid */}
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredItems.map((item) => {
              const isAdded = justAddedId === item.id;
              const badge = lang === 'si' ? item.badgeSi : item.badgeEn;
              const features = lang === 'si' ? item.featuresSi : item.featuresEn;

              return (
                <div
                  key={item.id}
                  className="flex flex-col justify-between overflow-hidden rounded-2xl border border-amber-900/10 bg-white shadow-xs transition hover:-translate-y-1 hover:shadow-md"
                >
                  <div>
                    {/* Product Image or Gradient Banner */}
                    {item.image ? (
                      <div className="relative bg-stone-100 p-4 border-b border-amber-900/10">
                        <div className="flex items-center justify-between gap-2 mb-3">
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-2.5 py-0.5 text-[11px] font-semibold text-stone-700 shadow-xs">
                            {CATEGORY_ICON[item.category]}
                            {CATEGORY_LABELS[item.category][lang]}
                          </span>
                          {badge && (
                            <span className="rounded-full bg-amber-400 px-2.5 py-0.5 text-[11px] font-bold text-stone-950">
                              {badge}
                            </span>
                          )}
                        </div>
                        <div className="flex h-64 items-center justify-center overflow-hidden rounded-xl bg-white p-2 shadow-inner">
                          <img
                            src={item.image}
                            alt={lang === 'si' ? item.titleSi : item.titleEn}
                            className="h-full w-full object-contain transition duration-300 hover:scale-105"
                            loading="lazy"
                          />
                        </div>
                        <h3 className="mt-4 text-lg font-bold leading-snug text-stone-900">
                          {lang === 'si' ? item.titleSi : item.titleEn}
                        </h3>
                        <p className="mt-0.5 text-xs text-stone-500">
                          {lang === 'si' ? item.subtitleSi : item.subtitleEn}
                        </p>
                      </div>
                    ) : (
                      <div className={`bg-gradient-to-r ${item.accentColor} px-5 py-4 text-white`}>
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-semibold">
                            {CATEGORY_ICON[item.category]}
                            {CATEGORY_LABELS[item.category][lang]}
                          </span>
                          {badge && (
                            <span className="rounded-full bg-amber-400 px-2.5 py-0.5 text-[11px] font-bold text-stone-950">
                              {badge}
                            </span>
                          )}
                        </div>
                        <h3 className="mt-3 text-lg font-bold leading-snug">
                          {lang === 'si' ? item.titleSi : item.titleEn}
                        </h3>
                        <p className="mt-0.5 text-xs text-white/80">
                          {lang === 'si' ? item.subtitleSi : item.subtitleEn}
                        </p>
                      </div>
                    )}

                    <div className="p-5 space-y-4">
                      <p className="text-sm leading-relaxed text-stone-600">
                        {lang === 'si' ? item.descriptionSi : item.descriptionEn}
                      </p>
                      <ul className="space-y-1.5 text-xs text-stone-700">
                        {features.map((feat, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-700" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Price & Add to Cart */}
                  <div className="border-t border-stone-100 bg-stone-50/70 px-5 py-4 space-y-3">
                    {item.perSqFt && (
                      <div className="rounded-xl border border-amber-900/15 bg-white p-3 space-y-1.5">
                        <div className="flex items-center justify-between text-xs font-semibold text-stone-700">
                          <label htmlFor={`sqft-${item.id}`}>
                            {lang === 'si' ? 'වර්ග අඩි ප්‍රමාණය (Sq.ft):' : 'Floor Area (Sq.ft):'}
                          </label>
                          <input
                            id={`sqft-${item.id}`}
                            type="number"
                            min={100}
                            step={50}
                            value={planSqFt}
                            onChange={(e) => setPlanSqFt(Math.max(100, Number(e.target.value) || 100))}
                            className="w-24 rounded-lg border border-stone-300 px-2 py-1 text-right text-xs font-bold text-stone-900 focus:border-amber-700 focus:outline-none"
                          />
                        </div>
                        <div className="flex items-center justify-between text-xs text-stone-500">
                          <span>
                            {planSqFt.toLocaleString()} × {formatLkr(item.priceLkr, lang)}
                          </span>
                          <span className="font-bold text-amber-800">
                            {formatLkr(planSqFt * item.priceLkr, lang)}
                          </span>
                        </div>
                      </div>
                    )}
                    {(item.noteSi || item.noteEn) && (
                      <div className="rounded-xl border border-amber-300/70 bg-amber-50 px-3 py-2 text-[11px] font-semibold text-amber-900">
                        * {lang === 'si' ? item.noteSi : item.noteEn}
                      </div>
                    )}
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-xl font-extrabold text-stone-900">
                          {item.perSqFt
                            ? formatLkr(planSqFt * item.priceLkr, lang)
                            : formatLkr(item.priceLkr, lang)}
                        </span>
                        {item.perSqFt && (
                          <span className="ml-1.5 text-xs font-medium text-stone-500">
                            ({formatLkr(item.priceLkr, lang)} / sq.ft)
                          </span>
                        )}
                        {item.originalPriceLkr && (
                          <span className="ml-2 text-xs text-stone-400 line-through">
                            {formatLkr(item.originalPriceLkr, lang)}
                          </span>
                        )}
                      </div>
                      {item.category === 'consultations' ? (
                        <button
                          type="button"
                          onClick={() => handleBookConsultation(item)}
                          className="inline-flex items-center gap-1.5 rounded-xl bg-[#254336] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#1A2F26]"
                        >
                          <CalendarCheck className="h-4 w-4" />
                          {lang === 'si' ? 'වේලාවක් වෙන්කරන්න' : 'Book Appointment'}
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => addToCart(item, item.perSqFt ? planSqFt : 1)}
                          className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-bold text-white transition ${
                            isAdded ? 'bg-[#1A2F26]' : 'bg-[#254336] hover:bg-[#1A2F26]'
                          }`}
                        >
                          {isAdded ? (
                            <>
                              <Check className="h-4 w-4" />
                              {t.store.added}
                            </>
                          ) : (
                            <>
                              <ShoppingCart className="h-4 w-4" />
                              {t.store.addToCart}
                            </>
                          )}
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Vaastu Tools Integration */}
      <VaastuToolsSection lang={lang} />

      {/* Consultation Booking Section */}
      <ConsultationBooking
        lang={lang}
        selectedBookingService={selectedBookingService}
      />

      {/* About / Architectural Practice, Services & Philosophy */}
      <ArchitecturalPractice lang={lang} />

      {/* YouTube Channel Video & Google Location */}
      <section className="border-t border-[#254336]/10 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            {/* YouTube Video Player */}
            <div className="lg:col-span-7 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="inline-flex items-center gap-2 rounded-full bg-red-50 px-3 py-1 text-xs font-bold text-red-700">
                    <Youtube className="h-3.5 w-3.5" />
                    {lang === 'si' ? 'Vaastu.lk YouTube නාලිකාව' : 'Vaastu.lk YouTube Channel'}
                  </span>
                  <h2 className="mt-2 text-2xl font-extrabold text-[#1E2421] sm:text-3xl">
                    {lang === 'si'
                      ? 'වාස්තු විද්‍යා වීඩියෝ දේශන නරඹන්න'
                      : 'Watch Vaastu Shastra Video Insights'}
                  </h2>
                </div>
                <a
                  href={SITE_CONFIG.contact.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-red-600 px-4 py-2 text-xs font-bold text-white shadow-xs transition hover:bg-red-700"
                >
                  <Youtube className="h-4 w-4" />
                  {lang === 'si' ? 'YouTube Subscribe කරන්න' : 'Subscribe on YouTube'}
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>

              <div className="overflow-hidden rounded-2xl border border-[#254336]/15 bg-stone-900 shadow-lg aspect-video">
                <iframe
                  className="h-full w-full"
                  src={`https://www.youtube.com/embed/${SITE_CONFIG.contact.featuredYoutubeVideoId}?rel=0`}
                  title="Vaastu.lk YouTube Video"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>
            </div>

            {/* Google Maps Location */}
            <div className="lg:col-span-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="inline-flex items-center gap-2 rounded-full bg-[#E6EFEA] px-3 py-1 text-xs font-bold text-[#254336]">
                    <MapPin className="h-3.5 w-3.5" />
                    {lang === 'si' ? 'අපගේ කාර්යාල පිහිටීම' : 'Our Office Location'}
                  </span>
                  <h2 className="mt-2 text-2xl font-extrabold text-[#1E2421] sm:text-3xl">
                    {lang === 'si' ? 'මහරගම Vaastu Centre' : 'Vaastu Centre, Maharagama'}
                  </h2>
                </div>
                <a
                  href={SITE_CONFIG.contact.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#254336]/25 bg-[#F7F9F8] px-3.5 py-2 text-xs font-bold text-[#254336] transition hover:bg-[#E6EFEA]"
                >
                  {lang === 'si' ? 'Google Maps හි බලන්න' : 'Open in Google Maps'}
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>

              <div className="overflow-hidden rounded-2xl border border-[#254336]/15 bg-[#F7F9F8] shadow-lg aspect-[4/3]">
                <iframe
                  className="h-full w-full border-0"
                  src={SITE_CONFIG.contact.googleMapsEmbedUrl}
                  title="Vaastu Centre Maharagama Google Location"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact & Footer */}
      <footer id="contact" className="mt-auto bg-[#162720] text-stone-300">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-3">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <img
                  src="/logo.png"
                  alt="Vaastu.lk Official Logo"
                  className="h-12 w-12 rounded-full bg-white object-contain p-0.5"
                />
                <span className="text-xl font-extrabold text-white">VAASTU.LK</span>
              </div>
              <p className="text-sm leading-relaxed text-stone-400">
                {lang === 'si' ? SITE_CONFIG.brandTaglineSi : SITE_CONFIG.brandTaglineEn}.{' '}
                {t.footer.descSuffix}
              </p>
              <div className="flex gap-3 pt-1">
                <a
                  href={SITE_CONFIG.contact.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg bg-stone-800 p-2 text-stone-300 hover:bg-red-600 hover:text-white"
                  aria-label="YouTube"
                >
                  <Youtube className="h-4 w-4" />
                </a>
                <a
                  href={SITE_CONFIG.contact.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg bg-stone-800 p-2 text-stone-300 hover:bg-blue-600 hover:text-white"
                  aria-label="Facebook"
                >
                  <Facebook className="h-4 w-4" />
                </a>
                <a
                  href={SITE_CONFIG.contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg bg-stone-800 p-2 text-stone-300 hover:bg-pink-600 hover:text-white"
                  aria-label="Instagram"
                >
                  <Instagram className="h-4 w-4" />
                </a>
                <a
                  href={SITE_CONFIG.contact.tiktokUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg bg-stone-800 p-2 text-stone-300 hover:bg-stone-700 hover:text-white"
                  aria-label="TikTok"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="h-4 w-4"
                    aria-hidden="true"
                  >
                    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 0 0 3.15 15a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.87a8.16 8.16 0 0 0 4.76 1.52v-3.4a4.85 4.85 0 0 1-1-.3Z" />
                  </svg>
                </a>
                <a
                  href={SITE_CONFIG.contact.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg bg-stone-800 p-2 text-stone-300 hover:bg-sky-700 hover:text-white"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
              </div>
            </div>

            <div className="space-y-3 text-sm">
              <h3 className="font-bold text-white">{t.footer.contactTitle}</h3>
              <p className="flex items-start gap-2.5 text-stone-400">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
                <a
                  href={SITE_CONFIG.contact.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition"
                >
                  {lang === 'si' ? SITE_CONFIG.contact.addressSi : SITE_CONFIG.contact.addressEn}
                  <span className="ml-1.5 inline-flex items-center gap-1 text-xs font-semibold text-amber-400">
                    ({lang === 'si' ? 'Google Maps' : 'Google Maps'})
                    <ExternalLink className="h-3 w-3" />
                  </span>
                </a>
              </p>
              <div className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
                <div className="flex flex-wrap gap-x-3 gap-y-1">
                  {[SITE_CONFIG.contact.phoneDisplay, ...SITE_CONFIG.contact.secondaryPhones].map(
                    (phone) => (
                      <a key={phone} href={`tel:${phone}`} className="hover:text-white">
                        {phone}
                      </a>
                    )
                  )}
                </div>
              </div>
              <p className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-amber-500" />
                <a href={`mailto:${SITE_CONFIG.contact.email}`} className="hover:text-white">
                  {SITE_CONFIG.contact.email}
                </a>
              </p>
            </div>

            <div className="space-y-3 text-sm">
              <h3 className="font-bold text-white">{t.footer.quickLinksTitle}</h3>
              <ul className="space-y-2 text-stone-400">
                <li>
                  <a href="#magazines" className="hover:text-amber-400">
                    {lang === 'si' ? 'සඟරා (Magazines)' : 'Magazines'}
                  </a>
                </li>
                <li>
                  <a href="#store" className="hover:text-amber-400">{t.nav.store}</a>
                </li>
                <li>
                  <a href="#booking" className="hover:text-amber-400">{t.nav.booking}</a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setIsAdminOpen(true)}
                    className="inline-flex items-center gap-1.5 text-stone-400 hover:text-amber-400"
                  >
                    <Lock className="h-3.5 w-3.5" />
                    {lang === 'si' ? 'Admin Panel' : 'Admin Panel'}
                  </button>
                </li>
                <li>
                  <a
                    href={SITE_CONFIG.toolsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-amber-400"
                  >
                    {t.footer.linkTools}
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 border-t border-stone-800 pt-6 text-center text-xs text-stone-500">
            © {new Date().getFullYear()} {t.footer.copyright}
          </div>
        </div>
      </footer>

      {/* Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onUpdateQty={updateQty}
        onRemove={removeFromCart}
        onClearCart={() => setCart([])}
        lang={lang}
      />

      {/* Admin Panel Modal */}
      <AdminPanelModal
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
        lang={lang}
        customMagazines={customMagazines}
        customProjects={customProjects}
        onRefreshData={refreshAdminData}
      />
    </div>
  );
}

export default App;
