import React, { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Building2,
  CalendarCheck,
  Compass,
  ExternalLink,
  GraduationCap,
  ChevronDown,
  Youtube,
  MapPin,
  Check,
  ShoppingCart,
} from 'lucide-react';
import { SITE_CONFIG, VAASTU_TOOLS } from '../data/siteConfig';
import { CATALOG_ITEMS, type ProductItem } from '../data/catalog';
import { FAQ_ITEMS } from '../data/faq';
import type { MagazineItem } from '../data/magazines';
import type { ProjectItem } from '../data/projects3d';
import type { Language } from '../data/translations';
import { formatLkr } from '../utils/whatsapp';
import { LazyYouTubeEmbed, LazyGoogleMap } from '../components/LazyEmbeds';
import { MagazinesSection } from '../components/MagazinesSection';
import { trackEvent } from '../utils/analytics';

interface HomePageProps {
  lang: Language;
  projects: ProjectItem[];
  magazines: MagazineItem[];
  justAddedId: string | null;
  onAddToCart: (item: ProductItem, qty?: number) => void;
  onNavigate: (path: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  lang,
  projects,
  magazines,
  justAddedId,
  onAddToCart,
  onNavigate,
}) => {
  const isSi = lang === 'si';
  const [openFaq, setOpenFaq] = useState<string | null>(FAQ_ITEMS[0].id);

  const featuredProjects = projects.slice(0, 4);
  const featuredBooks = CATALOG_ITEMS.filter((i) => i.category === 'books' || i.category === 'compass').slice(0, 3);
  const featuredCourses = CATALOG_ITEMS.filter((i) => i.category === 'courses').slice(0, 2);

  return (
    <div>
      {/* 2. Hero Section */}
      <section className="vastu-grid-bg border-b border-[#203E32]/10 bg-[#F5F2EB] py-12 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:items-center lg:px-8">
          <div className="space-y-6 lg:col-span-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#203E32]/20 bg-white px-4 py-1.5 text-xs font-bold text-[#203E32]">
              <Compass className="h-3.5 w-3.5 text-[#B58D55]" />
              {isSi
                ? '1985 සිට • වාස්තු විද්‍යා උපදේශන, පර්යේෂණ හා අධ්‍යාපන ආයතනය'
                : 'Est. 1985 • Vaastu Planning Techniques & Research Institute'}
            </span>

            <h1 className="text-3xl font-extrabold leading-[1.2] tracking-tight text-[#142A21] sm:text-5xl">
              {isSi
                ? 'නිවැරදි වාස්තු විද්‍යාවෙන් සෞභාග්‍යමත් නිවසක් ගොඩනගන්න'
                : 'Build a Harmonious Home with Authentic Vaastu Shastra'}
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-stone-700">
              {isSi
                ? 'සාම්ප්‍රදායික වාස්තු ශාස්ත්‍රය නවීන ශ්‍රී ලාංකික ගෘහ නිර්මාණ ශිල්පය සමඟ මුසු කරමින් J. ගොඩකන්ද ආරච්චි මහතාගේ උපදේශන සේවා, නිවාස සැලසුම්, පොත්, පාඨමාලා සහ ඩිජිටල් මෙවලම්.'
                : 'Blending traditional Vaastu Shastra with modern Sri Lankan architecture. Direct consultations by J. Godakanda Arachchi, 3D house plans, books, online courses, and digital utilities.'}
            </p>

            <div className="flex flex-wrap gap-3 pt-1">
              <button
                type="button"
                onClick={() => onNavigate('/consultations')}
                className="levo-btn inline-flex items-center gap-2 rounded-xl bg-[#203E32] px-6 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#142A21]"
              >
                <CalendarCheck className="h-4 w-4 text-[#B58D55]" />
                {isSi ? 'උපදේශනයක් වෙන්කරන්න' : 'Book a Consultation'}
                <ArrowRight className="arrow-slide h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/shop')}
                className="inline-flex items-center gap-2 rounded-xl border border-[#203E32]/25 bg-white px-5 py-3.5 text-sm font-bold text-[#142A21] transition hover:border-[#203E32]"
              >
                <BookOpen className="h-4 w-4 text-[#203E32]" />
                {isSi ? 'පොත් සහ පාඨමාලා' : 'Books & Courses'}
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-3xl border border-[#203E32]/15 bg-white p-2.5 shadow-md">
              <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-[#142A21]">
                <img
                  src="/projects/project-01.jpg"
                  alt={
                    isSi
                      ? 'Vaastu.lk වාස්තු විද්‍යානුකූල 3D නිවාස සැලසුම'
                      : 'Vaastu.lk Architectural 3D Residence Visualization'
                  }
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#142A21]/90 via-[#142A21]/45 to-transparent p-5 text-white">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#B58D55]">
                    {isSi ? 'වර්ග අඩියකට රු. 30 සිට' : 'Custom Plans from LKR 30 / sq.ft'}
                  </p>
                  <p className="mt-0.5 text-sm font-bold">
                    {isSi
                      ? 'වාස්තු විද්‍යානුකූල 2D හා 3D නිවාස සැලසුම්'
                      : 'Vaastu-Aligned 2D & 3D Residential Architecture'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Key Services */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-wider text-[#B58D55]">
              {isSi ? 'ප්‍රධාන සේවා' : 'Core Services'}
            </span>
            <h2 className="mt-2 text-2xl font-extrabold text-[#142A21] sm:text-3xl">
              {isSi ? 'ඔබේ නිවස හා ඉඩම සඳහා සම්පූර්ණ වාස්තු විසඳුම්' : 'Complete Vaastu & Architectural Solutions'}
            </h2>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: CalendarCheck,
                titleSi: 'වාස්තු උපදේශන සේවා',
                titleEn: 'Vaastu Consultations',
                descSi: 'සැලසුම් පරීක්ෂාව, Online/Office උපදේශන හා ස්ථානීය පරීක්ෂා.',
                descEn: 'Floor plan reviews, online/office sessions, and on-site inspections.',
                path: '/consultations',
              },
              {
                icon: Building2,
                titleSi: '3D නිවාස සැලසුම්',
                titleEn: '3D House Plans',
                descSi: 'සාම්ප්‍රදායික වාස්තු සිද්ධාන්ත අනුව නවීන 3D නිවාස සැලසුම්.',
                descEn: 'Modern residential 2D & 3D designs aligned with Vaastu principles.',
                path: '/projects',
              },
              {
                icon: BookOpen,
                titleSi: 'වාස්තු පොත් හා මාලිමාව',
                titleEn: 'Books & Compass',
                descSi: 'J. ගොඩකන්ද ආරච්චි මහතාගේ ග්‍රන්ථ සහ වාස්තු දිශා දර්ශකය.',
                descEn: 'Published Vaastu books and precision direction compass with delivery.',
                path: '/shop',
              },
              {
                icon: GraduationCap,
                titleSi: 'Online පාඨමාලා',
                titleEn: 'Online Courses',
                descSi: 'මුල සිට අගට ප්‍රායෝගික වාස්තු විද්‍යාව ඉගෙන ගන්න.',
                descEn: 'Structured video lessons and PDF study notes for practical mastery.',
                path: '/courses',
              },
            ].map((srv) => {
              const Icon = srv.icon;
              return (
                <button
                  key={srv.path}
                  type="button"
                  onClick={() => onNavigate(srv.path)}
                  className="levo-btn flex flex-col justify-between rounded-2xl border border-[#203E32]/12 bg-[#F5F2EB] p-6 text-left transition hover:-translate-y-1 hover:border-[#203E32]/35"
                >
                  <div>
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#203E32] text-[#B58D55]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 text-base font-extrabold text-[#142A21]">
                      {isSi ? srv.titleSi : srv.titleEn}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-stone-600">
                      {isSi ? srv.descSi : srv.descEn}
                    </p>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-[#203E32]">
                    {isSi ? 'වැඩි විස්තර' : 'Explore'}
                    <ArrowRight className="arrow-slide h-3.5 w-3.5" />
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Founder & Institute Introduction */}
      <section className="border-y border-[#203E32]/10 bg-[#F5F2EB] py-16">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:items-center lg:px-8">
          <div className="space-y-4 lg:col-span-7">
            <span className="text-xs font-bold uppercase tracking-wider text-[#B58D55]">
              {isSi ? 'ආයතනය සහ නිර්මාතෘ' : 'Founder & Institute'}
            </span>
            <h2 className="text-2xl font-extrabold text-[#142A21] sm:text-3xl">
              {isSi ? SITE_CONFIG.consultantNameSi : SITE_CONFIG.consultantNameEn}
            </h2>
            <p className="text-sm leading-relaxed text-stone-700 sm:text-base">
              {isSi
                ? '1985 සිට ශ්‍රී ලංකාවේ වාස්තු විද්‍යා උපදේශන, පර්යේෂණ හා අධ්‍යාපන ක්ෂේත්‍රයේ ප්‍රමුඛ කාර්යභාරයක් ඉටු කරන J. ගොඩකන්ද ආරච්චි මහතා, මිථ්‍යා මතවලින් තොර ප්‍රායෝගික වාස්තු ග්‍රන්ථ රැසක කර්තෘවරයාය.'
                : 'Leading Vaastu Planning Techniques & Research Institute since 1985, J. Godakanda Arachchi is the author of multiple Sinhala Vaastu publications and provides practical, superstition-free architectural and Vaastu guidance across Sri Lanka.'}
            </p>
            <button
              type="button"
              onClick={() => onNavigate('/about')}
              className="levo-btn inline-flex items-center gap-2 rounded-xl border border-[#203E32]/25 bg-white px-5 py-2.5 text-xs font-bold text-[#203E32] hover:bg-[#203E32] hover:text-white"
            >
              {isSi ? 'අප ගැන තව දැනගන්න' : 'Read Full Profile'}
              <ArrowRight className="arrow-slide h-3.5 w-3.5" />
            </button>
          </div>
          <div className="grid grid-cols-2 gap-4 lg:col-span-5">
            {[
              { val: '1985', labelSi: 'ආරම්භක වර්ෂය', labelEn: 'Established' },
              { val: `${projects.length}+`, labelSi: '3D ව්‍යාපෘති ඡායාරූප', labelEn: '3D Project Views' },
              { val: '12+', labelSi: 'ප්‍රකාශිත පොත් හා මාලිමාව', labelEn: 'Books & Compass' },
              { val: `${magazines.length}`, labelSi: 'නොමිලේ ඩිජිටල් සඟරා', labelEn: 'Free Digital Magazines' },
            ].map((stat, idx) => (
              <div key={idx} className="rounded-2xl border border-[#203E32]/12 bg-white p-5">
                <p className="text-2xl font-extrabold text-[#203E32]">{stat.val}</p>
                <p className="mt-1 text-xs font-semibold text-stone-600">
                  {isSi ? stat.labelSi : stat.labelEn}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Featured Architectural Projects */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#B58D55]">
                {isSi ? '3D ව්‍යාපෘති' : 'Architectural Portfolio'}
              </span>
              <h2 className="mt-2 text-2xl font-extrabold text-[#142A21] sm:text-3xl">
                {isSi ? 'තෝරාගත් 3D නිවාස සැලසුම්' : 'Featured 3D House Designs'}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/projects')}
              className="levo-btn inline-flex items-center gap-1.5 text-xs font-bold text-[#203E32] hover:text-[#142A21]"
            >
              {isSi ? `සියලුම ව්‍යාපෘති (${projects.length})` : `View All Projects (${projects.length})`}
              <ArrowRight className="arrow-slide h-4 w-4" />
            </button>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredProjects.map((proj) => (
              <button
                key={proj.id}
                type="button"
                onClick={() => onNavigate(`/projects/${encodeURIComponent(proj.id)}`)}
                className="group overflow-hidden rounded-2xl border border-[#203E32]/12 bg-[#F5F2EB] text-left transition hover:-translate-y-1 hover:shadow-md"
              >
                <div className="aspect-[4/3] overflow-hidden bg-stone-200">
                  <img
                    src={encodeURI(proj.image)}
                    alt={isSi ? proj.titleSi : proj.titleEn}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="p-4">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#8C6A38]">
                    {isSi ? proj.tagSi : proj.tagEn}
                  </p>
                  <h3 className="mt-1 line-clamp-1 text-sm font-bold text-[#142A21]">
                    {isSi ? proj.titleSi : proj.titleEn}
                  </h3>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Featured Books & Courses */}
      <section className="border-t border-[#203E32]/10 bg-[#F5F2EB] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#B58D55]">
                {isSi ? 'පොත් සහ පාඨමාලා' : 'Books & Online Courses'}
              </span>
              <h2 className="mt-2 text-2xl font-extrabold text-[#142A21] sm:text-3xl">
                {isSi ? 'තෝරාගත් වාස්තු පොත් හා Online පාඨමාලා' : 'Featured Publications & Courses'}
              </h2>
            </div>
            <div className="flex gap-4">
              <button
                type="button"
                onClick={() => onNavigate('/shop')}
                className="levo-btn inline-flex items-center gap-1.5 text-xs font-bold text-[#203E32]"
              >
                {isSi ? 'සියලුම පොත්' : 'All Books'}
                <ArrowRight className="arrow-slide h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/courses')}
                className="levo-btn inline-flex items-center gap-1.5 text-xs font-bold text-[#203E32]"
              >
                {isSi ? 'සියලුම පාඨමාලා' : 'All Courses'}
                <ArrowRight className="arrow-slide h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {featuredBooks.map((item) => {
              const isAdded = justAddedId === item.id;
              return (
                <div
                  key={item.id}
                  className="flex flex-col justify-between rounded-2xl border border-[#203E32]/12 bg-white p-5 shadow-xs"
                >
                  <div>
                    {item.image && (
                      <button
                        type="button"
                        onClick={() => onNavigate(`/shop/${encodeURIComponent(item.id)}`)}
                        className="mb-4 flex h-52 w-full items-center justify-center rounded-xl bg-[#F5F2EB] p-3"
                      >
                        <img
                          src={item.image}
                          alt={isSi ? item.titleSi : item.titleEn}
                          loading="lazy"
                          className="h-full w-full object-contain"
                        />
                      </button>
                    )}
                    <h3 className="text-base font-bold text-[#142A21]">
                      <button
                        type="button"
                        onClick={() => onNavigate(`/shop/${encodeURIComponent(item.id)}`)}
                        className="text-left hover:text-[#203E32] hover:underline"
                      >
                        {isSi ? item.titleSi : item.titleEn}
                      </button>
                    </h3>
                    <p className="mt-1 line-clamp-2 text-xs text-stone-600">
                      {isSi ? item.descriptionSi : item.descriptionEn}
                    </p>
                  </div>
                  <div className="mt-4 flex items-center justify-between border-t border-stone-100 pt-3">
                    <span className="text-base font-extrabold text-[#142A21]">
                      {formatLkr(item.priceLkr, lang)}
                    </span>
                    <button
                      type="button"
                      onClick={() => onAddToCart(item, 1)}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-[#203E32] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#142A21]"
                    >
                      {isAdded ? <Check className="h-3.5 w-3.5" /> : <ShoppingCart className="h-3.5 w-3.5" />}
                      {isAdded ? (isSi ? 'එක් කළා' : 'Added') : isSi ? 'Cart වෙත' : 'Add to Cart'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {featuredCourses.map((course) => (
              <div
                key={course.id}
                className="flex flex-col justify-between rounded-2xl border border-[#203E32]/15 bg-[#142A21] p-6 text-white"
              >
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-[11px] font-bold text-[#B58D55]">
                    <GraduationCap className="h-3.5 w-3.5" />
                    {isSi ? 'Online පාඨමාලාව' : 'Online Course'}
                  </span>
                  <h3 className="mt-3 text-lg font-extrabold">
                    {isSi ? course.titleSi : course.titleEn}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-stone-300">
                    {isSi ? course.descriptionSi : course.descriptionEn}
                  </p>
                </div>
                <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
                  <span className="text-lg font-extrabold text-[#B58D55]">
                    {formatLkr(course.priceLkr, lang)}
                  </span>
                  <button
                    type="button"
                    onClick={() => onNavigate(`/courses/${encodeURIComponent(course.id)}`)}
                    className="rounded-xl bg-white px-4 py-2 text-xs font-bold text-[#142A21] hover:bg-[#F5F2EB]"
                  >
                    {isSi ? 'පාඨමාලාව බලන්න' : 'View Course'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Digital Vaastu Tools */}
      <section className="bg-[#203E32] py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#B58D55]">
                Vaastu.tools
              </span>
              <h2 className="mt-2 text-2xl font-extrabold sm:text-3xl">
                {isSi ? 'නොමිලේ Online වාස්තු මෙවලම්' : 'Online Vaastu Calculators & Compass'}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/tools')}
              className="rounded-xl bg-[#B58D55] px-4 py-2.5 text-xs font-bold text-[#142A21] hover:bg-white"
            >
              {isSi ? 'සියලුම ටූල්ස් බලන්න' : 'Open Tools Directory'}
            </button>
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {VAASTU_TOOLS.map((tool) => (
              <a
                key={tool.id}
                href={tool.url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('tool_click', { tool_id: tool.id })}
                className="flex flex-col justify-between rounded-2xl border border-white/15 bg-[#142A21]/70 p-6 transition hover:border-[#B58D55]"
              >
                <div>
                  <h3 className="text-base font-bold">{isSi ? tool.titleSi : tool.titleEn}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-stone-300">
                    {isSi ? tool.descriptionSi : tool.descriptionEn}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#B58D55]">
                  {isSi ? 'ටූල් එක විවෘත කරන්න' : 'Launch Tool'}
                  <ExternalLink className="h-3.5 w-3.5" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Free Magazines */}
      <MagazinesSection lang={lang} magazines={magazines} />

      {/* 9. YouTube Content & Office Location */}
      <section className="border-t border-[#203E32]/10 bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
            {/* Left: YouTube Channel */}
            <div className="space-y-4">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-red-50 px-3.5 py-1 text-xs font-bold text-red-700">
                <Youtube className="h-3.5 w-3.5" />
                {isSi ? 'Vaastu.lk YouTube නාලිකාව' : 'Vaastu.lk YouTube Channel'}
              </span>
              <h2 className="text-2xl font-extrabold text-[#142A21] sm:text-3xl">
                {isSi ? 'වාස්තු විද්‍යා වීඩියෝ දේශන නරඹන්න' : 'Watch Vaastu Shastra Video Insights'}
              </h2>
              <div>
                <a
                  href={SITE_CONFIG.contact.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-red-600 px-4 py-2.5 text-xs font-bold text-white shadow-xs transition hover:bg-red-700"
                >
                  <Youtube className="h-4 w-4" />
                  {isSi ? 'YouTube හි Subscribe කරන්න' : 'Subscribe on YouTube'}
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
              <LazyYouTubeEmbed
                videoId={SITE_CONFIG.contact.featuredYoutubeVideoId}
                title="Vaastu.lk YouTube Video"
                lang={lang}
              />
            </div>

            {/* Right: Office Location */}
            <div className="space-y-4">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E6EFEA] px-3.5 py-1 text-xs font-bold text-[#203E32]">
                <MapPin className="h-3.5 w-3.5" />
                {isSi ? 'අපගේ කාර්යාල පිහිටීම' : 'Our Office Location'}
              </span>
              <h2 className="text-2xl font-extrabold text-[#142A21] sm:text-3xl">
                {isSi ? 'Vaastu Centre, මහරගම' : 'Vaastu Centre, Maharagama'}
              </h2>
              <div>
                <a
                  href={SITE_CONFIG.contact.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-stone-300 bg-white px-4 py-2.5 text-xs font-bold text-[#142A21] shadow-xs transition hover:bg-stone-50"
                >
                  {isSi ? 'Google Maps හි විවෘත කරන්න' : 'Open in Google Maps'}
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
              <LazyGoogleMap lang={lang} aspectClass="aspect-video" />
            </div>
          </div>
        </div>
      </section>

      {/* Research & Innovations Highlight */}
      <section className="border-t border-[#203E32]/10 bg-[#142A21] py-14 text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
          <div className="max-w-2xl space-y-3">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#B58D55]/40 bg-[#203E32] px-3 py-1 text-[11px] font-bold text-[#B58D55]">
              {isSi ? 'VAASTU.LK | පර්යේෂණ හා නව නිර්මාණ' : 'VAASTU.LK | RESEARCH & INNOVATIONS'}
            </span>
            <h2 className="text-2xl font-extrabold sm:text-3xl">
              {isSi
                ? 'පර්යේෂණ, ග්‍රන්ථ සම්පාදන හා නව තාක්ෂණික නිර්මාණ'
                : 'Research, Upcoming Publications & Digital Software'}
            </h2>
            <p className="text-sm leading-relaxed text-stone-300">
              {isSi
                ? 'මායාමතය, විශ්වකර්ම ප්‍රකාශය හා රාජවල්ලභය ඇසුරෙන් සිදුකරන ශාස්ත්‍රීය පර්යේෂණ, සම්පාදනය වන ග්‍රන්ථ 8ක් සහ නව වාස්තු මෘදුකාංග 9ක් පිළිබඳ නවතම ප්‍රගතිය බලන්න.'
                : 'Explore our ongoing research on classical Vaastu scriptures, 8 upcoming Sinhala publications, and 9 Vaastu & astrology software tools in development.'}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/research')}
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#B58D55] px-6 py-3.5 text-sm font-bold text-[#142A21] transition hover:bg-white"
          >
            {isSi ? 'පර්යේෂණ හා නව නිර්මාණ බලන්න' : 'Explore Research & Innovations'}
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </section>

      {/* 10. FAQ */}
      <section className="border-t border-[#203E32]/10 bg-[#F5F2EB] py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-2xl font-extrabold text-[#142A21] sm:text-3xl">
            {isSi ? 'නිතර අසන ප්‍රශ්න (FAQ)' : 'Frequently Asked Questions'}
          </h2>
          <div className="mt-8 space-y-3">
            {FAQ_ITEMS.map((faq) => {
              const isOpen = openFaq === faq.id;
              return (
                <div key={faq.id} className="rounded-2xl border border-[#203E32]/12 bg-white">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : faq.id)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-bold text-[#142A21]"
                  >
                    <span>{isSi ? faq.questionSi : faq.questionEn}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#203E32] transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-stone-100 px-5 py-4 text-sm leading-relaxed text-stone-600">
                      {isSi ? faq.answerSi : faq.answerEn}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 11. Consultation Call to Action */}
      <section className="bg-[#142A21] py-14 text-white">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-6 px-4 text-center sm:flex-row sm:text-left sm:px-6 lg:px-8">
          <div>
            <h2 className="text-2xl font-extrabold">
              {isSi
                ? 'ඔබේ නිවාස සැලසුම හෝ ඉඩම පරීක්ෂා කරගැනීමට අවශ්‍යද?'
                : 'Ready to Have Your House Plan or Land Reviewed?'}
            </h2>
            <p className="mt-1 text-sm text-stone-300">
              {isSi
                ? 'Online, මහරගම කාර්යාලය හෝ ස්ථානීය පරීක්ෂාවක් සඳහා අදම ඉල්ලීමක් යොමු කරන්න.'
                : 'Submit a consultation request for online, Maharagama office, or on-site assessment.'}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/consultations')}
            className="shrink-0 rounded-xl bg-[#B58D55] px-6 py-3.5 text-sm font-bold text-[#142A21] hover:bg-white"
          >
            {isSi ? 'උපදේශනයක් වෙන්කරන්න' : 'Book Consultation'}
          </button>
        </div>
      </section>
    </div>
  );
};
