import React from 'react';
import {
  Building2,
  Ruler,
  Hammer,
  Palette,
  Compass,
  BookOpen,
  Award,
  Leaf,
  Sparkles,
  Sun,
  Quote,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react';
import type { Language } from '../data/translations';

interface ArchitecturalPracticeProps {
  lang: Language;
}

const SERVICES = [
  {
    icon: Building2,
    titleEn: 'Architectural Design',
    titleSi: 'ගෘහ නිර්මාණ සැලසුම්කරණය (Architectural Design)',
    descEn:
      'Complete design solutions from concept development through to construction documentation, embracing innovation whilst honouring contextual sensibilities and sustainable design practices.',
    descSi:
      'මූලික සංකල්පයේ සිට ඉදිකිරීම් ලේඛන දක්වාම පරිසර හිතකාමී සහ නවීන ගෘහ නිර්මාණ ශිල්පය සමඟින් සම්පූර්ණ සැලසුම් විසඳුම්.',
  },
  {
    icon: Ruler,
    titleEn: 'House Plans & Council Drawings',
    titleSi: 'නිවාස සැලසුම් සහ නගර සභා අනුමත ඇඳීම්',
    descEn:
      'Detailed technical drawings and planning submissions that navigate regulatory requirements seamlessly, ensuring your project receives timely approvals without compromise.',
    descSi:
      'නගර සභා හා ප්‍රාදේශීය සභා අනුමැතිය කිසිදු බාධාවකින් තොරව ඉක්මනින් ලබාගැනීම සඳහා නිවැරදි තාක්ෂණික සැලසුම්.',
  },
  {
    icon: Hammer,
    titleEn: 'Renovations & Adaptive Reuse',
    titleSi: 'නවීකරණ සහ ප්‍රතිසංස්කරණ සැලසුම්',
    descEn:
      'Transformative interventions that breathe new life into existing structures, balancing preservation of character with contemporary functionality and enhanced spatial experiences.',
    descSi:
      'පවතින ගොඩනැගිලිවල අනන්‍යතාවය රැකගනිමින් නවීන පහසුකම් සහ අවකාශයන් සමඟ නව ජීවයක් ලබාදීම.',
  },
  {
    icon: Palette,
    titleEn: 'Interior Concepts',
    titleSi: 'අභ්‍යන්තර අලංකරණ සැලසුම් (Interior Concepts)',
    descEn:
      'Thoughtfully curated interior design solutions that harmonise spatial planning, material selection, lighting design, and bespoke detailing to create cohesive, inspiring environments.',
    descSi:
      'අවකාශ කළමනාකරණය, ආලෝකකරණය සහ අමුද්‍රව්‍ය මනාව සංයෝජනය කරමින් සිත ඇදගන්නා අභ්‍යන්තර පරිසරයක් නිර්මාණය.',
  },
  {
    icon: Compass,
    titleEn: 'Vastu-Integrated Design',
    titleSi: 'වාස්තු විද්‍යානුකූල ඒකාබද්ධ සැලසුම්',
    descEn:
      'Specialised architectural services that thoughtfully incorporate Vastu principles, creating spaces that align with ancient wisdom whilst maintaining contemporary aesthetic and functional excellence.',
    descSi:
      'පැරණි වාස්තු සිද්ධාන්ත නවීන ගෘහ නිර්මාණ සෞන්දර්යය හා ප්‍රායෝගිකත්වය සමඟ මනාව මුසු කළ විශේෂිත සැලසුම් සේවා.',
  },
];

const RECOGNITION_ITEMS = [
  {
    en: 'Author of multiple acclaimed architecture books',
    si: 'ප්‍රකට ගෘහ නිර්මාණ හා වාස්තු විද්‍යා ග්‍රන්ථ රැසක කර්තෘ',
  },
  {
    en: 'Regular contributor to architectural journals',
    si: 'ගෘහ නිර්මාණ විද්‍යා සඟරා සඳහා නිතිපතා ලිපි සම්පාදක',
  },
  {
    en: 'Invited speaker at design conferences',
    si: 'ගෘහ නිර්මාණ සම්මන්ත්‍රණ සඳහා ආරාධිත දේශක',
  },
  {
    en: 'Mentor to emerging architects',
    si: 'නැගී එන තරුණ ගෘහ නිර්මාණ ශිල්පීන්ගේ උපදේශක',
  },
  {
    en: 'Extensive residential & commercial 3D project portfolio',
    si: 'නිවාස හා ව්‍යාපාරික 3D ව්‍යාපෘති එකතුව',
  },
];

const PHILOSOPHY_PILLARS = [
  {
    icon: Sun,
    titleEn: 'Contextual Sensitivity',
    titleSi: 'පරිසරයට හා සංස්කෘතියට ගැලපෙන බව',
    descEn:
      'Every project begins with a deep understanding of site, climate, cultural context, and client aspirations, ensuring designs that are authentically rooted in their environment.',
    descSi:
      'සෑම ව්‍යාපෘතියක්ම ඉඩමේ ස්වභාවය, දේශගුණය, සංස්කෘතික පසුබිම සහ ඔබේ අපේක්ෂාවන් ගැඹුරින් අධ්‍යයනය කරමින් ආරම්භ කෙරේ.',
  },
  {
    icon: Leaf,
    titleEn: 'Sustainable Innovation',
    titleSi: 'තිරසාර නවෝත්පාදනය',
    descEn:
      'We integrate passive design strategies, local materials, and environmentally responsible solutions that reduce ecological impact whilst enhancing occupant wellbeing.',
    descSi:
      'ස්වභාවික ආලෝකය, වාතාශ්‍රය, දේශීය අමුද්‍රව්‍ය සහ පරිසර හිතකාමී ක්‍රමවේද භාවිතයෙන් සුවපහසු ජීවන පරිසරයක් නිර්මාණය.',
  },
  {
    icon: Sparkles,
    titleEn: 'Timeless Aesthetics',
    titleSi: 'කාලානුරූපී සෞන්දර්යය',
    descEn:
      'Our designs balance contemporary clarity with enduring principles of proportion, light, and materiality, creating spaces that remain relevant and beautiful across generations.',
    descSi:
      'නවීන පැහැදිලි බව සහ සමානුපාතික සෞන්දර්යය මුසු කරමින් පරම්පරා ගණනාවක් පුරා අගය රැඳෙන නිර්මාණ බිහිකිරීම.',
  },
];

interface ArchitecturalPracticeProps {
  lang: Language;
  headingAs?: 'h1' | 'h2';
}

export const ArchitecturalPractice: React.FC<ArchitecturalPracticeProps> = ({
  lang,
  headingAs = 'h2',
}) => {
  const HeadingTag = headingAs;
  const isSi = lang === 'si';

  return (
    <section id="about" className="border-t border-[#254336]/10 bg-[#F7F9F8] py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Practice Introduction */}
        <div className="space-y-10">
          <div className="mx-auto max-w-4xl text-center space-y-5">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#E6EFEA] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#254336]">
              {isSi ? 'J. ගොඩකන්ද ආරච්චි • ගෘහ නිර්මාණ ශිල්පය' : 'About The Practice'}
            </span>
            <HeadingTag className="text-3xl font-extrabold text-[#1E2421] sm:text-4xl">
              {isSi
                ? 'සාම්ප්‍රදායික උරුමය සහ නවීන ගෘහ නිර්මාණ ශිල්පයේ සුසංයෝගය'
                : 'The Creative Practice of J. Godakanda Arachchi'}
            </HeadingTag>
            <p className="text-base leading-relaxed text-stone-600">
              {isSi
                ? 'නවීන ගෘහ නිර්මාණ මූලධර්ම සහ පොහොසත් ශ්‍රී ලාංකික සංස්කෘතික උරුමය මනාව සම්මිශ්‍රණය කරන ප්‍රවීණ ගෘහ නිර්මාණ ශිල්පී J. ගොඩකන්ද ආරච්චි මහතාගේ නිර්මාණාත්මක සේවාව වෙත සාදරයෙන් පිළිගනිමු. නිවාස, ව්‍යාපාරික සහ සංස්කෘතික ව්‍යාපෘති රැසක් සමඟින් ක්‍රියාත්මක වන අපගේ ආයතනය, ක්‍රියාකාරී පැහැදිලි බව සහ සෞන්දර්යාත්මක ගැඹුර මුසු වූ අවකාශයන් නිර්මාණය කිරීමට විශේෂිත වේ.'
                : 'Welcome to the creative practice of J. Godakanda Arachchi, a distinguished professional architect whose work embodies the perfect synthesis of contemporary design principles and rich cultural heritage. With numerous published books on architecture and a portfolio spanning residential, commercial, and cultural projects, our studio specialises in creating spaces that resonate with both functional clarity and emotional depth.'}
            </p>
          </div>

          <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-12 md:items-center">
            <div className="md:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-[#254336]/15 bg-white shadow-md">
                <img
                  src="/architect-portrait.jpg"
                  alt={
                    isSi
                      ? 'ප්‍රවීණ වාස්තු හා ගෘහ නිර්මාණ ශිල්පී J. ගොඩකන්ද ආරච්චි'
                      : 'J. Godakanda Arachchi — Principal Architect & Vaastu Consultant'
                  }
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover object-top"
                />
              </div>
            </div>
            <div className="md:col-span-7">
              <p className="text-sm leading-relaxed text-stone-600 sm:text-base">
                {isSi
                  ? 'අපගේ ප්‍රවේශය තුළ ශ්‍රී ලාංකික ගෘහ නිර්මාණ සම්ප්‍රදායන්, පාරිසරික සන්දර්භයන් සහ නවීන ජීවන අවශ්‍යතා පිළිබඳ ගැඹුරු අවබෝධයක් සමඟ සියුම් අවධානයක් මුසු වී ඇත. සෑම ව්‍යාපෘතියක්ම ඉඩම, දේශගුණය සහ සේවාදායකයාගේ අපේක්ෂාවන්ට අනන්‍ය වූ ප්‍රතිචාරයක් ලෙස නිර්මාණය කෙරේ.'
                  : 'Our approach combines meticulous attention to detail with a deep understanding of Sri Lankan architectural traditions, environmental contexts, and modern living requirements. Each project is crafted as a unique response to site, climate, client aspirations, and cultural narratives, ensuring that every design tells its own compelling story whilst maintaining the highest standards of professional excellence.'}
              </p>
            </div>
          </div>
        </div>

        {/* Comprehensive Architectural Services */}
        <div>
          <div className="mb-10 text-center">
            <span className="text-xs font-bold uppercase tracking-wider text-[#254336]">
              {isSi ? 'සම්පූර්ණ ගෘහ නිර්මාණ සේවා' : 'What We Do'}
            </span>
            <h3 className="mt-2 text-2xl font-extrabold text-[#1E2421] sm:text-3xl">
              {isSi ? 'විස්තීරණ ගෘහ නිර්මාණ සේවාවන්' : 'Comprehensive Architectural Services'}
            </h3>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service) => {
              const Icon = service.icon;
              return (
                <div
                  key={service.titleEn}
                  className="rounded-2xl border border-[#254336]/10 bg-white p-6 shadow-xs transition hover:-translate-y-0.5 hover:shadow-md"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#E6EFEA] text-[#254336]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h4 className="mt-4 text-lg font-bold text-[#1E2421]">
                    {isSi ? service.titleSi : service.titleEn}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-stone-600">
                    {isSi ? service.descSi : service.descEn}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Published Works, Quote & Recognition */}
        <div className="grid gap-8 rounded-3xl border border-[#254336]/15 bg-white p-8 shadow-sm lg:grid-cols-12 lg:p-10">
          <div className="lg:col-span-7 space-y-5">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#E6EFEA] px-3 py-1 text-xs font-bold text-[#254336]">
              <BookOpen className="h-3.5 w-3.5" />
              {isSi ? 'ප්‍රකාශන සහ විශේෂඥතාව' : 'Published Works & Expertise'}
            </span>
            <h3 className="text-2xl font-extrabold text-[#1E2421] sm:text-3xl">
              {isSi
                ? 'ගෘහ නිර්මාණ පර්යේෂණ හා ග්‍රන්ථකරණය'
                : 'Published Research, Design Philosophy & Guidance'}
            </h3>
            <p className="text-sm leading-relaxed text-stone-600">
              {isSi
                ? 'J. ගොඩකන්ද ආරච්චි මහතා ගෘහ නිර්මාණ පර්යේෂණ, සැලසුම් දර්ශනය සහ ප්‍රායෝගික මගපෙන්වීම් ඇතුළත් ග්‍රන්ථ රැසක් ප්‍රකාශයට පත් කරමින් කීර්තිමත් නාමයක් දිනා ඇත. ඔහුගේ ග්‍රන්ථ සාම්ප්‍රදායික ශ්‍රී ලාංකික සැලසුම් මූලධර්මවල සිට නවීන තිරසාර ක්‍රමවේද දක්වා විහිදෙන අතර, වෘත්තිකයන්ට සහ උනන්දුවක් දක්වන සැමට අගනා සම්පතකි.'
                : 'J. Godakanda Arachchi has established a distinguished reputation through extensive publication of architectural research, design philosophy, and practical guidance. His books explore diverse aspects of architectural practice, from traditional Sri Lankan design principles to contemporary sustainable methodologies, serving as valuable resources for both practitioners and enthusiasts.'}
            </p>
            <p className="text-sm leading-relaxed text-stone-600">
              {isSi
                ? 'මෙම ප්‍රකාශන දශක ගණනාවක වෘත්තීය අත්දැකීම්, ශාස්ත්‍රීය ගැඹුර සහ ශ්‍රී ලාංකික සන්දර්භය තුළ ගෘහ නිර්මාණ ශිල්පය ඉදිරියට ගෙන යාමේ කැපවීම පිළිබිඹු කරයි.'
                : 'These publications reflect decades of professional experience, academic rigour, and a commitment to advancing architectural discourse within the Sri Lankan context and beyond. Each volume offers insights drawn from real-world projects, cultural research, and a profound understanding of how architecture shapes human experience.'}
            </p>

            <blockquote className="rounded-2xl border-l-4 border-[#254336] bg-[#F7F9F8] p-5 text-sm italic text-[#1E2421]">
              <Quote className="mb-2 h-5 w-5 text-[#254336]/60" />
              {isSi
                ? '“ගෘහ නිර්මාණ ශිල්පය යනු හුදෙක් ගොඩනැගිලි ඉදිකිරීම පමණක් නොවේ; එය නවෝත්පාදනය සහ තිරසාරභාවය වැළඳ ගනිමින් ස්ථානය, සංස්කෘතිය සහ මිනිස් ආත්මයට ගරු කරන අර්ථවත් අත්දැකීම් නිර්මාණය කිරීමයි.”'
                : '“Architecture is not merely about constructing buildings; it is about crafting meaningful experiences that honor place, culture, and the human spirit whilst embracing innovation and sustainability.”'}
            </blockquote>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl bg-[#1A2F26] p-6 text-white sm:p-8">
            <div>
              <div className="flex items-center gap-2.5 text-[#B3D2C4]">
                <Award className="h-5 w-5" />
                <span className="text-xs font-bold uppercase tracking-wider">
                  {isSi ? 'පිළිගැනීම සහ ගෞරවය' : 'Recognition'}
                </span>
              </div>
              <h4 className="mt-2 text-xl font-extrabold">
                {isSi ? 'වෘත්තීය ජයග්‍රහණ' : 'Professional Distinction'}
              </h4>
              <ul className="mt-5 space-y-3.5 text-sm text-stone-200">
                {RECOGNITION_ITEMS.map((item) => (
                  <li key={item.en} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#B3D2C4]" />
                    <span>{isSi ? item.si : item.en}</span>
                  </li>
                ))}
              </ul>
            </div>

            <a
              href="#store"
              className="levo-btn mt-8 inline-flex items-center justify-center gap-2 rounded-xl bg-[#B3D2C4] px-5 py-3 text-xs font-bold text-[#1A2F26] transition hover:bg-white"
            >
              {isSi ? 'ප්‍රකාශිත පොත්පත් බලන්න' : 'Explore Published Books'}
              <ArrowRight className="arrow-slide h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Design Philosophy & Approach */}
        <div>
          <div className="mb-10 text-center">
            <span className="text-xs font-bold uppercase tracking-wider text-[#254336]">
              {isSi ? 'අපගේ දර්ශනය' : 'Our Core Values'}
            </span>
            <h3 className="mt-2 text-2xl font-extrabold text-[#1E2421] sm:text-3xl">
              {isSi ? 'සැලසුම් දර්ශනය සහ ප්‍රවේශය' : 'Design Philosophy & Approach'}
            </h3>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {PHILOSOPHY_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.titleEn}
                  className="rounded-2xl border border-[#254336]/10 bg-white p-7 shadow-xs text-center"
                >
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E6EFEA] text-[#254336]">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h4 className="mt-4 text-lg font-bold text-[#1E2421]">
                    {isSi ? pillar.titleSi : pillar.titleEn}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-stone-600">
                    {isSi ? pillar.descSi : pillar.descEn}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
