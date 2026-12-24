import React, { useState, useEffect, useCallback, Suspense } from 'react';
import {
  ShoppingCart,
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
  Globe,
  MessageCircle,
  Lock,
} from 'lucide-react';
import { SITE_CONFIG } from './data/siteConfig';
import { CATALOG_ITEMS, type ProductItem } from './data/catalog';
import { UI_TEXT, type Language } from './data/translations';
import { type CartEntry, formatLkr, getWhatsAppUrl } from './utils/whatsapp';
import { BUILTIN_MAGAZINES, type MagazineItem } from './data/magazines';
import { PROJECTS_3D, type ProjectItem } from './data/projects3d';
import { BUILTIN_RESEARCH_ITEMS, type ResearchItem } from './data/research';
import {
  getUploadedMagazines,
  getUploadedProjects,
  getUploadedResearchItems,
} from './utils/adminStorage';
import { parseRoute, buildLocalizedPath } from './utils/router';
import { applySeo, getOrganizationJsonLd } from './utils/seo';
import { initAnalytics, trackEvent } from './utils/analytics';
import type { SelectedBookingService } from './components/ConsultationBooking';
import { HomePage } from './pages/HomePage';
import { ShopPage, ConsultationsPage, ContactPage } from './pages/CatalogPages';
import { ProductDetailPage, ProjectDetailPage, LegalPageView, NotFoundPage } from './pages/DetailPages';
import { ResearchPage } from './pages/ResearchPage';
import { ProjectsGallery } from './components/ProjectsGallery';
import { MagazinesSection } from './components/MagazinesSection';
import { VaastuToolsSection } from './components/VaastuToolsSection';
import { ArchitecturalPractice } from './components/ArchitecturalPractice';

const CartDrawer = React.lazy(() =>
  import('./components/CartDrawer').then((m) => ({ default: m.CartDrawer }))
);
const AdminPanelModal = React.lazy(() =>
  import('./components/AdminPanelModal').then((m) => ({ default: m.AdminPanelModal }))
);

export function App() {
  const [pathname, setPathname] = useState<string>(() => window.location.pathname || '/');
  const parsed = parseRoute(pathname);

  const [lang, setLang] = useState<Language>(() => {
    if (parsed.langPrefix) return parsed.langPrefix;
    try {
      const saved = localStorage.getItem('vaastu_lang');
      return saved === 'si' ? 'si' : 'en';
    } catch {
      return 'en';
    }
  });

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
  const [cartToast, setCartToast] = useState<string | null>(null);
  const [planSqFt, setPlanSqFt] = useState<number>(1500);
  const [selectedBookingService, setSelectedBookingService] =
    useState<SelectedBookingService | null>(null);
  const [isAdminOpen, setIsAdminOpen] = useState(
    () => window.location.hash === '#admin' || parsed.page.name === 'admin'
  );
  const [customMagazines, setCustomMagazines] = useState<MagazineItem[]>([]);
  const [customProjects, setCustomProjects] = useState<ProjectItem[]>([]);
  const [customResearch, setCustomResearch] = useState<ResearchItem[]>([]);

  const allProjects = [...customProjects, ...PROJECTS_3D];
  const allMagazines = [...customMagazines, ...BUILTIN_MAGAZINES];
  const allResearch = [...customResearch, ...BUILTIN_RESEARCH_ITEMS];

  const refreshAdminData = useCallback(async () => {
    const [mags, projs, resItems] = await Promise.all([
      getUploadedMagazines(),
      getUploadedProjects(),
      getUploadedResearchItems(),
    ]);
    setCustomMagazines(mags);
    setCustomProjects(projs);
    setCustomResearch(resItems);
  }, []);

  useEffect(() => {
    initAnalytics();
    refreshAdminData();
    if (parseRoute(window.location.pathname || '/').page.name === 'admin' || window.location.hash === '#admin') {
      setIsAdminOpen(true);
    }
  }, [refreshAdminData]);

  useEffect(() => {
    const onPopState = () => {
      const nextPath = window.location.pathname || '/';
      setPathname(nextPath);
      const nextParsed = parseRoute(nextPath);
      if (nextParsed.langPrefix) setLang(nextParsed.langPrefix);
      if (nextParsed.page.name === 'admin' || window.location.hash === '#admin') {
        setIsAdminOpen(true);
      }
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback(
    (cleanPath: string, targetLang: Language = lang) => {
      const nextUrl = buildLocalizedPath(cleanPath, targetLang);
      if (window.location.pathname !== nextUrl) {
        window.history.pushState({}, '', nextUrl);
      }
      setPathname(nextUrl);
      setMobileMenuOpen(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [lang]
  );

  const handleLanguageChange = (nextLang: Language) => {
    setLang(nextLang);
    try {
      localStorage.setItem('vaastu_lang', nextLang);
    } catch {
      // Ignore storage errors
    }
    const nextUrl = buildLocalizedPath(parsed.cleanPath, nextLang);
    window.history.replaceState({}, '', nextUrl);
    setPathname(nextUrl);
  };

  useEffect(() => {
    try {
      localStorage.setItem('vaastu_lang', lang);
    } catch {
      // Ignore storage errors
    }

    const isSi = lang === 'si';
    const page = parsed.page;
    let title = isSi
      ? 'Vaastu.lk | වාස්තු විද්‍යා උපදේශන, නිවාස සැලසුම්, පොත් සහ පාඨමාලා'
      : 'Vaastu.lk | Authentic Vaastu Shastra Consultations, House Plans, Books & Courses';
    let description = isSi
      ? '1985 සිට J. ගොඩකන්ද ආරච්චි මහතාගේ වාස්තු විද්‍යා උපදේශන සේවා, 3D නිවාස සැලසුම්, වාස්තු පොත්, Online පාඨමාලා සහ ඩිජිටල් මෙවලම්.'
      : 'Vaastu Planning Techniques & Research Institute since 1985. Consultations by J. Godakanda Arachchi, 3D house designs, Vaastu books, and online courses.';

    if (page.name === 'consultations') {
      title = isSi ? 'වාස්තු උපදේශන සේවා | Vaastu.lk' : 'Vaastu Consultations | Vaastu.lk';
    } else if (page.name === 'projects') {
      title = isSi ? '3D නිවාස සැලසුම් | Vaastu.lk' : '3D Architectural Portfolio | Vaastu.lk';
    } else if (page.name === 'shop') {
      title = isSi ? 'වාස්තු පොත් සහ මාලිමාව | Vaastu.lk' : 'Vaastu Books & Compass Shop | Vaastu.lk';
    } else if (page.name === 'courses') {
      title = isSi ? 'Online වාස්තු පාඨමාලා | Vaastu.lk' : 'Online Vaastu Courses | Vaastu.lk';
    } else if (page.name === 'magazines') {
      title = isSi ? 'නොමිලේ ඩිජිටල් සඟරා | Vaastu.lk' : 'Free Digital Magazines | Vaastu.lk';
    } else if (page.name === 'tools') {
      title = isSi ? 'වාස්තු ඩිජිටල් ටූල්ස් | Vaastu.lk' : 'Digital Vaastu Tools | Vaastu.lk';
    } else if (page.name === 'research') {
      title = isSi
        ? 'පර්යේෂණ හා නව නිර්මාණ | Vaastu.lk'
        : 'Research & Innovations | Vaastu.lk';
      description = isSi
        ? 'වාස්තු විද්‍යා පර්යේෂණ, සම්පාදනය වන ග්‍රන්ථ, මෘදුකාංග හා ඩිජිටල් මෙවලම්.'
        : 'Shastric Vaastu research, upcoming Sinhala publications, and digital tools by J. Godakanda Arachchi.';
    } else if (page.name === 'about') {
      title = isSi ? 'අප ගැන | J. ගොඩකන්ද ආරච්චි | Vaastu.lk' : 'About J. Godakanda Arachchi | Vaastu.lk';
    } else if (page.name === 'contact') {
      title = isSi ? 'සම්බන්ධ වන්න | මහරගම Vaastu Centre | Vaastu.lk' : 'Contact Maharagama Vaastu Centre | Vaastu.lk';
    } else if (page.name === 'project-detail') {
      const proj = [...customProjects, ...PROJECTS_3D].find((p) => p.id === page.slug);
      title = proj
        ? `${isSi ? proj.titleSi : proj.titleEn} | Vaastu.lk`
        : isSi ? '3D නිවාස සැලසුම් | Vaastu.lk' : '3D Architectural Portfolio | Vaastu.lk';
    } else if (page.name === 'shop-detail' || page.name === 'course-detail') {
      const item = CATALOG_ITEMS.find((i) => i.id === page.slug);
      title = item
        ? `${isSi ? item.titleSi : item.titleEn} | Vaastu.lk`
        : isSi ? 'වාස්තු පොත් සහ පාඨමාලා | Vaastu.lk' : 'Vaastu Shop & Courses | Vaastu.lk';
    } else if (page.name === 'privacy-policy') {
      title = isSi ? 'පෞද්ගලිකත්ව ප්‍රතිපත්තිය | Vaastu.lk' : 'Privacy Policy | Vaastu.lk';
    } else if (page.name === 'terms-and-conditions') {
      title = isSi ? 'නියමයන් සහ කොන්දේසි | Vaastu.lk' : 'Terms & Conditions | Vaastu.lk';
    } else if (page.name === 'refund-policy') {
      title = isSi ? 'මුදල් ආපසු ගෙවීමේ ප්‍රතිපත්තිය | Vaastu.lk' : 'Refund Policy | Vaastu.lk';
    } else if (page.name === 'delivery-policy') {
      title = isSi ? 'බෙදාහැරීමේ ප්‍රතිපත්තිය | Vaastu.lk' : 'Delivery Policy | Vaastu.lk';
    } else if (page.name === 'admin') {
      title = 'Admin Console | Vaastu.lk';
    } else if (page.name === 'not-found') {
      title = isSi ? 'පිටුව හමු නොවීය (404) | Vaastu.lk' : 'Page Not Found (404) | Vaastu.lk';
    }

    applySeo({
      title,
      description,
      cleanPath: parsed.cleanPath,
      lang,
      jsonLd: [getOrganizationJsonLd()],
    });
    trackEvent('page_view', { page_path: parsed.cleanPath, language: lang });
  }, [lang, parsed.cleanPath, parsed.page]);

  useEffect(() => {
    try {
      localStorage.setItem('vaastu_cart', JSON.stringify(cart));
    } catch {
      // Ignore storage errors
    }
  }, [cart]);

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
    trackEvent('add_to_cart', { item_id: item.id, value: item.priceLkr * qty, currency: 'LKR' });
    setJustAddedId(item.id);
    setCartToast(lang === 'si' ? item.titleSi : item.titleEn);
    setTimeout(() => setJustAddedId(null), 1500);
    setTimeout(() => setCartToast(null), 3500);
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

    setSelectedBookingService({ serviceName, prefillNotes, nonce: Date.now() });
    navigate('/consultations');
  };

  const handleRequestSimilarDesign = (project: ProjectItem) => {
    const isSi = lang === 'si';
    setSelectedBookingService({
      serviceName: isSi
        ? 'වාස්තු විද්‍යානුකූලව නිවාස සැලසුම් ඇඳීම'
        : 'Vaastu-Compliant House Plan Drawing',
      prefillNotes: isSi
        ? `යොමු 3D සැලසුම: ${project.titleSi}`
        : `Reference 3D Design: ${project.titleEn}`,
      nonce: Date.now(),
    });
    navigate('/consultations');
  };

  const t = UI_TEXT[lang];
  const isSi = lang === 'si';
  const totalItems = cart.reduce((sum, e) => sum + e.quantity, 0);

  const navLinks = [
    { path: '/consultations', label: isSi ? 'උපදේශන' : 'Consultations' },
    { path: '/projects', label: isSi ? '3D ව්‍යාපෘති' : 'Projects' },
    { path: '/shop', label: isSi ? 'පොත්' : 'Shop' },
    { path: '/courses', label: isSi ? 'පාඨමාලා' : 'Courses' },
    { path: '/magazines', label: isSi ? 'සඟරා' : 'Magazines' },
    { path: '/research', label: isSi ? 'පර්යේෂණ හා නව නිර්මාණ' : 'Research & Innovations' },
    { path: '/about', label: isSi ? 'අප ගැන' : 'About' },
    { path: '/contact', label: isSi ? 'සම්බන්ධ වන්න' : 'Contact' },
  ];

  const renderPage = () => {
    const page = parsed.page;
    switch (page.name) {
      case 'home':
      case 'admin':
        return (
          <HomePage
            lang={lang}
            projects={allProjects}
            magazines={allMagazines}
            justAddedId={justAddedId}
            onAddToCart={addToCart}
            onNavigate={navigate}
          />
        );
      case 'consultations':
        return (
          <ConsultationsPage
            lang={lang}
            planSqFt={planSqFt}
            setPlanSqFt={setPlanSqFt}
            selectedBookingService={selectedBookingService}
            onSelectConsultation={handleBookConsultation}
          />
        );
      case 'projects':
        return (
          <ProjectsGallery
            lang={lang}
            customProjects={customProjects}
            headingAs="h1"
            onSelectProject={(proj) => navigate(`/projects/${encodeURIComponent(proj.id)}`)}
          />
        );
      case 'project-detail': {
        const proj = allProjects.find((p) => p.id === page.slug);
        return proj ? (
          <ProjectDetailPage
            project={proj}
            allProjects={allProjects}
            lang={lang}
            onNavigate={navigate}
            onRequestSimilar={handleRequestSimilarDesign}
          />
        ) : (
          <NotFoundPage lang={lang} onNavigate={navigate} />
        );
      }
      case 'shop':
        return (
          <ShopPage
            mode="shop"
            lang={lang}
            justAddedId={justAddedId}
            onAddToCart={addToCart}
            onNavigate={navigate}
          />
        );
      case 'courses':
        return (
          <ShopPage
            mode="courses"
            lang={lang}
            justAddedId={justAddedId}
            onAddToCart={addToCart}
            onNavigate={navigate}
          />
        );
      case 'shop-detail':
      case 'course-detail': {
        const item = CATALOG_ITEMS.find((i) => i.id === page.slug);
        return item ? (
          <ProductDetailPage
            item={item}
            lang={lang}
            planSqFt={planSqFt}
            setPlanSqFt={setPlanSqFt}
            justAddedId={justAddedId}
            onAddToCart={addToCart}
            onBookConsultation={handleBookConsultation}
            onNavigate={navigate}
          />
        ) : (
          <NotFoundPage lang={lang} onNavigate={navigate} />
        );
      }
      case 'magazines':
        return <MagazinesSection lang={lang} magazines={allMagazines} headingAs="h1" />;
      case 'tools':
        return <VaastuToolsSection lang={lang} headingAs="h1" />;
      case 'research':
        return <ResearchPage lang={lang} items={allResearch} headingAs="h1" />;
      case 'about':
        return <ArchitecturalPractice lang={lang} headingAs="h1" />;
      case 'contact':
        return <ContactPage lang={lang} />;
      case 'privacy-policy':
        return <LegalPageView type="privacy" lang={lang} onNavigate={navigate} />;
      case 'terms-and-conditions':
        return <LegalPageView type="terms" lang={lang} onNavigate={navigate} />;
      case 'refund-policy':
        return <LegalPageView type="refund" lang={lang} onNavigate={navigate} />;
      case 'delivery-policy':
        return <LegalPageView type="delivery" lang={lang} onNavigate={navigate} />;
      default:
        return <NotFoundPage lang={lang} onNavigate={navigate} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F2EB] text-[#142A21]">
      {/* Top Bar */}
      <div className="bg-[#142A21] px-4 py-2 text-xs text-stone-300">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-4">
            <a
              href={`tel:${SITE_CONFIG.contact.phoneDisplay}`}
              className="flex items-center gap-1.5 hover:text-[#B58D55]"
            >
              <Phone className="h-3.5 w-3.5 text-[#B58D55]" />
              {SITE_CONFIG.contact.phoneDisplay}
            </a>
            <span className="hidden sm:inline text-white/20">|</span>
            <span className="hidden sm:flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-[#B58D55]" />
              {t.topBarLocation}
            </span>
          </div>
          <a
            href={SITE_CONFIG.toolsUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent('tool_click', { tool_id: 'topbar_tools' })}
            className="inline-flex items-center gap-1 font-semibold text-[#B58D55] hover:text-white"
          >
            {t.topBarToolsCta}
            <ExternalLink className="h-3 w-3" />
          </a>
        </div>
      </div>

      {/* Main Header */}
      <header className="sticky top-0 z-40 border-b border-[#203E32]/12 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="flex shrink-0 items-center gap-2.5 text-left"
          >
            <img
              src="/logo.png"
              alt="Vaastu.lk Official Logo"
              className="h-10 w-10 rounded-full bg-white object-contain p-0.5 shadow-xs ring-1 ring-[#203E32]/15"
            />
            <div>
              <span className="block text-base font-extrabold tracking-tight text-[#142A21] leading-none sm:text-lg">
                VAASTU<span className="text-[#203E32]">.LK</span>
              </span>
              <span className="hidden sm:block text-[11px] font-medium text-stone-500">
                {isSi ? 'J. ගොඩකන්ද ආරච්චි • 1985 සිට' : 'J. Godakanda Arachchi • Est. 1985'}
              </span>
            </div>
          </button>

          {/* Desktop Nav */}
          <nav aria-label="Main navigation" className="hidden items-center gap-5 text-sm font-semibold text-stone-700 lg:flex">
            {navLinks.map((link) => {
              const active = parsed.cleanPath === link.path;
              return (
                <button
                  key={link.path}
                  type="button"
                  onClick={() => navigate(link.path)}
                  className={`whitespace-nowrap transition ${
                    active ? 'font-bold text-[#203E32] underline decoration-[#B58D55] decoration-2 underline-offset-4' : 'hover:text-[#203E32]'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>

          {/* Actions */}
          <div className="flex shrink-0 items-center gap-2">
            <div
              className="inline-flex items-center rounded-xl border border-stone-200 bg-[#F5F2EB] p-0.5 text-xs font-bold"
              role="group"
              aria-label="Language switch"
            >
              <Globe className="ml-2 mr-1 hidden h-3.5 w-3.5 text-[#203E32] sm:inline" />
              <button
                type="button"
                onClick={() => handleLanguageChange('si')}
                className={`rounded-lg px-2.5 py-1.5 transition ${
                  lang === 'si' ? 'bg-[#203E32] text-white' : 'text-stone-600 hover:text-[#142A21]'
                }`}
              >
                සිංහල
              </button>
              <button
                type="button"
                onClick={() => handleLanguageChange('en')}
                className={`rounded-lg px-2.5 py-1.5 transition ${
                  lang === 'en' ? 'bg-[#203E32] text-white' : 'text-stone-600 hover:text-[#142A21]'
                }`}
              >
                EN
              </button>
            </div>

            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              aria-label={isSi ? 'සාප්පු කරත්තය විවෘත කරන්න' : 'Open shopping cart'}
              className="relative inline-flex items-center gap-2 rounded-xl bg-[#203E32] px-3 py-2 text-sm font-bold text-white transition hover:bg-[#142A21]"
            >
              <ShoppingCart className="h-4 w-4 text-[#B58D55]" />
              <span className="hidden sm:inline">Cart</span>
              {totalItems > 0 && (
                <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-[#B58D55] px-1.5 text-xs font-bold text-[#142A21]">
                  {totalItems}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="rounded-lg p-2 text-stone-700 hover:bg-stone-100 lg:hidden"
              aria-label={isSi ? 'මෙනුව විවෘත/වසන්න' : 'Toggle menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        {mobileMenuOpen && (
          <nav aria-label="Mobile navigation" className="border-t border-[#203E32]/10 bg-white px-4 py-4 space-y-2 text-sm font-semibold lg:hidden">
            {navLinks.map((link) => (
              <button
                key={link.path}
                type="button"
                onClick={() => navigate(link.path)}
                className="block w-full rounded-lg px-3 py-2 text-left text-stone-700 hover:bg-[#F5F2EB] hover:text-[#203E32]"
              >
                {link.label}
              </button>
            ))}
          </nav>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">{renderPage()}</main>

      {/* Footer (No Public Admin Button) */}
      <footer id="contact" className="mt-auto bg-[#142A21] text-stone-300">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-3">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <img
                  src="/logo.png"
                  alt="Vaastu.lk Official Logo"
                  className="h-11 w-11 rounded-full bg-white object-contain p-0.5"
                />
                <span className="text-xl font-extrabold text-white">VAASTU.LK</span>
              </div>
              <p className="text-sm leading-relaxed text-stone-400">
                {isSi ? SITE_CONFIG.brandTaglineSi : SITE_CONFIG.brandTaglineEn}.{' '}
                {t.footer.descSuffix}
              </p>
              <div className="flex gap-2.5 pt-1">
                <a href={SITE_CONFIG.contact.youtubeUrl} target="_blank" rel="noopener noreferrer" aria-label="YouTube" className="rounded-lg bg-white/10 p-2 text-stone-300 hover:bg-red-600 hover:text-white"><Youtube className="h-4 w-4" /></a>
                <a href={SITE_CONFIG.contact.facebookUrl} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="rounded-lg bg-white/10 p-2 text-stone-300 hover:bg-blue-600 hover:text-white"><Facebook className="h-4 w-4" /></a>
                <a href={SITE_CONFIG.contact.instagramUrl} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="rounded-lg bg-white/10 p-2 text-stone-300 hover:bg-pink-600 hover:text-white"><Instagram className="h-4 w-4" /></a>
                <a href={SITE_CONFIG.contact.tiktokUrl} target="_blank" rel="noopener noreferrer" aria-label="TikTok" className="rounded-lg bg-white/10 p-2 text-stone-300 hover:bg-stone-700 hover:text-white">
                  <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 0 0 3.15 15a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.87a8.16 8.16 0 0 0 4.76 1.52v-3.4a4.85 4.85 0 0 1-1-.3Z" /></svg>
                </a>
                <a href={SITE_CONFIG.contact.linkedinUrl} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="rounded-lg bg-white/10 p-2 text-stone-300 hover:bg-sky-700 hover:text-white"><Linkedin className="h-4 w-4" /></a>
              </div>
            </div>

            <div className="space-y-3 text-sm">
              <h3 className="font-bold text-white">{t.footer.contactTitle}</h3>
              <p className="flex items-start gap-2.5 text-stone-400">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#B58D55]" />
                <a href={SITE_CONFIG.contact.googleMapsUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                  {isSi ? SITE_CONFIG.contact.addressSi : SITE_CONFIG.contact.addressEn}
                </a>
              </p>
              <div className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#B58D55]" />
                <div className="flex flex-wrap gap-x-3 gap-y-1">
                  {[SITE_CONFIG.contact.phoneDisplay, ...SITE_CONFIG.contact.secondaryPhones].map((phone) => (
                    <a key={phone} href={`tel:${phone}`} className="hover:text-white">{phone}</a>
                  ))}
                </div>
              </div>
              <p className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-[#B58D55]" />
                <a href={`mailto:${SITE_CONFIG.contact.email}`} className="hover:text-white">{SITE_CONFIG.contact.email}</a>
              </p>
            </div>

            <div className="grid grid-cols-2 gap-6 text-sm">
              <div>
                <h3 className="mb-3 font-bold text-white">{t.footer.quickLinksTitle}</h3>
                <ul className="space-y-2 text-xs text-stone-400">
                  <li><button type="button" onClick={() => navigate('/consultations')} className="hover:text-[#B58D55]">{isSi ? 'උපදේශන' : 'Consultations'}</button></li>
                  <li><button type="button" onClick={() => navigate('/projects')} className="hover:text-[#B58D55]">{isSi ? '3D ව්‍යාපෘති' : '3D Projects'}</button></li>
                  <li><button type="button" onClick={() => navigate('/shop')} className="hover:text-[#B58D55]">{isSi ? 'පොත් හා මාලිමාව' : 'Books & Compass'}</button></li>
                  <li><button type="button" onClick={() => navigate('/courses')} className="hover:text-[#B58D55]">{isSi ? 'Online පාඨමාලා' : 'Online Courses'}</button></li>
                  <li><button type="button" onClick={() => navigate('/magazines')} className="hover:text-[#B58D55]">{isSi ? 'සඟරා' : 'Magazines'}</button></li>
                  <li><button type="button" onClick={() => navigate('/tools')} className="hover:text-[#B58D55]">{isSi ? 'වාස්තු ටූල්ස්' : 'Vaastu Tools'}</button></li>
                  <li><button type="button" onClick={() => navigate('/research')} className="hover:text-[#B58D55]">{isSi ? 'පර්යේෂණ හා නව නිර්මාණ' : 'Research & Innovations'}</button></li>
                </ul>
              </div>
              <div>
                <h3 className="mb-3 font-bold text-white">{isSi ? 'ප්‍රතිපත්ති (කෙටුම්පත්)' : 'Policies (Draft)'}</h3>
                <ul className="space-y-2 text-xs text-stone-400">
                  <li><button type="button" onClick={() => navigate('/privacy-policy')} className="hover:text-[#B58D55]">{isSi ? 'පෞද්ගලිකත්ව ප්‍රතිපත්තිය' : 'Privacy Policy'}</button></li>
                  <li><button type="button" onClick={() => navigate('/terms-and-conditions')} className="hover:text-[#B58D55]">{isSi ? 'නියමයන් සහ කොන්දේසි' : 'Terms & Conditions'}</button></li>
                  <li><button type="button" onClick={() => navigate('/delivery-policy')} className="hover:text-[#B58D55]">{isSi ? 'බෙදාහැරීමේ ප්‍රතිපත්තිය' : 'Delivery Policy'}</button></li>
                  <li><button type="button" onClick={() => navigate('/refund-policy')} className="hover:text-[#B58D55]">{isSi ? 'මුදල් ආපසු ගෙවීම' : 'Refund Policy'}</button></li>
                  <li className="pt-1">
                    <button
                      type="button"
                      onClick={() => setIsAdminOpen(true)}
                      className="inline-flex items-center gap-1.5 text-stone-400 hover:text-[#B58D55]"
                    >
                      <Lock className="h-3.5 w-3.5" />
                      Admin Panel
                    </button>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-10 border-t border-white/10 pt-6 text-center text-xs text-stone-500">
            © {new Date().getFullYear()} {t.footer.copyright}
          </div>
        </div>
      </footer>

      {/* Non-obstructive WhatsApp Floating Shortcut */}
      <a
        href={getWhatsAppUrl(
          isSi ? 'ආයුබෝවන් Vaastu.lk, මට වාස්තු සේවාවක් පිළිබඳ විමසීමට අවශ්‍යයි.' : 'Hello Vaastu.lk, I would like to inquire about a Vaastu service.'
        )}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackEvent('whatsapp_click', { source: 'floating_shortcut' })}
        aria-label={isSi ? 'WhatsApp හරහා සම්බන්ධ වන්න' : 'Chat on WhatsApp'}
        className="fixed bottom-5 left-5 z-30 inline-flex items-center gap-2 rounded-full bg-[#203E32] px-4 py-3 text-xs font-bold text-white shadow-lg ring-1 ring-white/20 transition hover:bg-[#142A21]"
      >
        <MessageCircle className="h-4 w-4 text-[#B58D55]" />
        <span className="hidden sm:inline">WhatsApp</span>
      </a>

      {/* Added-to-Cart Toast */}
      {cartToast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-40 flex items-center gap-3 rounded-2xl border border-[#B58D55]/40 bg-[#142A21] px-4 py-3 text-xs font-bold text-white shadow-xl"
        >
          <Check className="h-4 w-4 shrink-0 text-[#B58D55]" />
          <span className="max-w-[180px] truncate">
            {isSi ? `${cartToast} — Cart වෙත` : `Added: ${cartToast}`}
          </span>
          <button
            type="button"
            onClick={() => {
              setCartToast(null);
              setIsCartOpen(true);
            }}
            className="rounded-lg bg-[#B58D55] px-2.5 py-1 text-[11px] font-extrabold text-[#142A21] hover:bg-white"
          >
            {isSi ? 'Cart බලන්න' : 'View Cart'}
          </button>
        </div>
      )}

      {/* Lazy-Loaded Cart Drawer */}
      {isCartOpen && (
        <Suspense fallback={null}>
          <CartDrawer
            isOpen={isCartOpen}
            onClose={() => setIsCartOpen(false)}
            cart={cart}
            onUpdateQty={updateQty}
            onRemove={removeFromCart}
            onClearCart={() => setCart([])}
            lang={lang}
          />
        </Suspense>
      )}

      {/* Lazy-Loaded Admin Panel Modal */}
      {isAdminOpen && (
        <Suspense fallback={null}>
          <AdminPanelModal
            isOpen={isAdminOpen}
            onClose={() => setIsAdminOpen(false)}
            lang={lang}
            customMagazines={customMagazines}
            customProjects={customProjects}
            customResearch={customResearch}
            onRefreshData={refreshAdminData}
          />
        </Suspense>
      )}
    </div>
  );
}

export default App;
