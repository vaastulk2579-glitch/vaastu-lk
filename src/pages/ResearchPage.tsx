import React, { useState } from 'react';
import {
  BookOpen,
  Cpu,
  FlaskConical,
  Users,
  Calendar,
  FileText,
  MessageCircle,
  Sparkles,
} from 'lucide-react';
import type { Language } from '../data/translations';
import {
  RESEARCH_STATUS_LABELS,
  type ResearchCategory,
  type ResearchItem,
} from '../data/research';
import { getWhatsAppUrl } from '../utils/whatsapp';
import { trackEvent } from '../utils/analytics';

interface ResearchPageProps {
  lang: Language;
  items: ResearchItem[];
  headingAs?: 'h1' | 'h2';
}

export const ResearchPage: React.FC<ResearchPageProps> = ({
  lang,
  items,
  headingAs = 'h1',
}) => {
  const isSi = lang === 'si';
  const HeadingTag = headingAs;
  const [activeCategory, setActiveCategory] = useState<ResearchCategory | 'all'>('all');

  // Collaboration / feedback form state
  const [collabName, setCollabName] = useState('');
  const [collabContact, setCollabContact] = useState('');
  const [collabTopic, setCollabTopic] = useState('');
  const [collabMessage, setCollabMessage] = useState('');

  const counts = {
    all: items.length,
    research: items.filter((i) => i.category === 'research').length,
    book: items.filter((i) => i.category === 'book').length,
    software: items.filter((i) => i.category === 'software').length,
  };

  const filteredItems =
    activeCategory === 'all' ? items : items.filter((i) => i.category === activeCategory);

  const handleFeedbackClick = (item: ResearchItem) => {
    setCollabTopic(isSi ? item.titleSi : item.titleEn);
    document.getElementById('research-collaboration')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleCollabSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!collabName.trim() || !collabMessage.trim()) return;
    const lines = [
      isSi
        ? '*Vaastu.lk පර්යේෂණ සහයෝගීතා / යෝජනා (Research Collaboration)*'
        : '*Vaastu.lk Research Collaboration / Suggestion*',
      '--------------------------------',
      `• ${isSi ? 'නම' : 'Name'}: ${collabName.trim()}`,
      collabContact ? `• ${isSi ? 'සම්බන්ධතාව' : 'Contact'}: ${collabContact.trim()}` : '',
      collabTopic ? `• ${isSi ? 'විෂය / කාර්යය' : 'Topic / Item'}: ${collabTopic.trim()}` : '',
      `• ${isSi ? 'අදහස / මූලාශ්‍රය' : 'Message / Sources'}: ${collabMessage.trim()}`,
    ].filter(Boolean);

    trackEvent('whatsapp_click', { source: 'research_collaboration' });
    window.open(getWhatsAppUrl(lines.join('\n')), '_blank', 'noopener,noreferrer');
  };

  const categoryCards = [
    {
      id: 'research' as const,
      icon: FlaskConical,
      num: '01',
      titleSi: 'ශාස්ත්‍රීය පර්යේෂණ',
      titleEn: 'Research & Studies',
      subSi: 'පුරාතන මූලාශ්‍ර හා නව ගවේෂණ',
      subEn: 'Classical scriptures & comparative studies',
      count: counts.research,
    },
    {
      id: 'book' as const,
      icon: BookOpen,
      num: '02',
      titleSi: 'සම්පාදනය වෙමින් පවතින ග්‍රන්ථ',
      titleEn: 'Upcoming Publications',
      subSi: 'සම්පාදනය වෙමින් පවතින ශාස්ත්‍රීය ග්‍රන්ථ',
      subEn: 'Shastric commentaries & books in progress',
      count: counts.book,
    },
    {
      id: 'software' as const,
      icon: Cpu,
      num: '03',
      titleSi: 'මෘදුකාංග හා නව තාක්ෂණය',
      titleEn: 'Software & Digital Tools',
      subSi: 'සංවර්ධනය වෙමින් පවතින ඩිජිටල් මෙවලම්',
      subEn: 'Vaastu & astrology software in development',
      count: counts.software,
    },
  ];

  return (
    <div className="bg-[#F5F2EB]">
      {/* Hero / Intro */}
      <section className="border-b border-[#203E32]/12 bg-[#142A21] py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl space-y-5">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#B58D55]/40 bg-[#203E32] px-3.5 py-1 text-xs font-bold text-[#B58D55]">
              <Sparkles className="h-3.5 w-3.5" />
              {isSi
                ? 'VAASTU.LK | පර්යේෂණ හා නව නිර්මාණ'
                : 'VAASTU.LK | RESEARCH & INNOVATIONS'}
            </span>
            <HeadingTag className="text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">
              {isSi
                ? 'පර්යේෂණ, ග්‍රන්ථ සම්පාදන හා නව තාක්ෂණික නිර්මාණ'
                : 'Research, Publications & Digital Innovations'}
            </HeadingTag>
            <p className="text-base font-bold text-[#B58D55] sm:text-lg">
              {isSi
                ? 'පාරම්පරික ශාස්ත්‍රීය දැනුම නූතන තාක්ෂණය සමඟ ඒකාබද්ධ කිරීම'
                : 'Integrating Traditional Shastric Knowledge with Modern Technology'}
            </p>
            <p className="text-sm leading-relaxed text-stone-300 sm:text-base">
              {isSi
                ? 'වාස්තු විද්‍යාව, ගෘහ නිර්මාණ ශිල්පය, ජ්‍යෝතිෂ ශාස්ත්‍රය සහ පාරම්පරික ශාස්ත්‍රීය දැනුම පිළිබඳව අඛණ්ඩව පර්යේෂණ සිදුකරමින්, එම දැනුම වර්තමාන හා අනාගත පරපුර වෙත ලබාදීම අපගේ මූලික අරමුණකි. පැරණි සංස්කෘත මූලාශ්‍ර, ශාස්ත්‍රීය ග්‍රන්ථ, ශ්‍රී ලාංකේය ගෘහ නිර්මාණ සම්ප්‍රදායන් හා ප්‍රායෝගික අත්දැකීම් පදනම් කරගනිමින් මේ දිනවල සිදුකරන පර්යේෂණ, ග්‍රන්ථ සම්පාදන සහ පරිගණක මෘදුකාංග නිර්මාණ පිළිබඳව ඔබ දැනුවත් කිරීමට මෙම අංශය වෙන් කර ඇත.'
                : 'Our core mission is to conduct ongoing research into Vaastu Shastra, architecture, astrology, and traditional wisdom—preserving and sharing it with present and future generations. This hub presents our active research studies, upcoming Sinhala publications, and software tools built on classical Sanskrit treatises and Sri Lankan architectural heritage.'}
            </p>
            <div className="pt-2 text-xs text-stone-400">
              <strong className="text-white">
                {isSi ? 'ජේ. ගොඩකන්ද ආරච්චි' : 'J. Godakanda Arachchi'}
              </strong>{' '}
              —{' '}
              {isSi
                ? 'ගෘහ නිර්මාණ ශිල්පී, වාස්තු ශාස්ත්‍රීය ගවේෂක හා ග්‍රන්ථ කර්තෘ'
                : 'Architect, Vaastu Researcher & Author'}
            </div>
          </div>
        </div>
      </section>

      {/* 4 Pillars Quick Overview & Filter */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-10">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {categoryCards.map((c) => {
            const Icon = c.icon;
            const active = activeCategory === c.id;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => setActiveCategory(active ? 'all' : c.id)}
                className={`rounded-2xl border p-5 text-left transition ${
                  active
                    ? 'border-[#203E32] bg-[#203E32] text-white shadow-md'
                    : 'border-[#203E32]/12 bg-white text-[#142A21] hover:border-[#203E32]/40'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`flex h-10 w-10 items-center justify-center rounded-xl ${
                      active ? 'bg-white/15 text-[#B58D55]' : 'bg-[#E6EFEA] text-[#203E32]'
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <span
                    className={`text-xs font-extrabold ${
                      active ? 'text-[#B58D55]' : 'text-stone-400'
                    }`}
                  >
                    {c.num} • ({c.count})
                  </span>
                </div>
                <h2 className="mt-4 text-sm font-extrabold">
                  {isSi ? c.titleSi : c.titleEn}
                </h2>
                <p
                  className={`mt-1 text-xs ${
                    active ? 'text-stone-300' : 'text-stone-500'
                  }`}
                >
                  {isSi ? c.subSi : c.subEn}
                </p>
              </button>
            );
          })}

          <a
            href="#research-collaboration"
            className="rounded-2xl border border-[#B58D55]/35 bg-[#FDFBF7] p-5 text-left transition hover:border-[#B58D55]"
          >
            <div className="flex items-center justify-between">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#B58D55]/20 text-[#8C6A38]">
                <Users className="h-5 w-5" />
              </span>
              <span className="text-xs font-extrabold text-[#8C6A38]">04</span>
            </div>
            <h2 className="mt-4 text-sm font-extrabold text-[#142A21]">
              {isSi ? 'ගවේෂකයන්ගේ එකමුතුව' : 'Research Collaboration'}
            </h2>
            <p className="mt-1 text-xs text-stone-600">
              {isSi
                ? 'අදහස්, මූලාශ්‍ර හා යෝජනා හුවමාරුව'
                : 'Share sources, ideas & scholarly feedback'}
            </p>
          </a>
        </div>

        {/* Filter Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#203E32]/12 pb-4">
          <div className="flex flex-wrap gap-2">
            {(
              [
                { id: 'all', si: `සියල්ල (${counts.all})`, en: `All (${counts.all})` },
                {
                  id: 'research',
                  si: `ශාස්ත්‍රීය පර්යේෂණ (${counts.research})`,
                  en: `Research (${counts.research})`,
                },
                {
                  id: 'book',
                  si: `ග්‍රන්ථ සම්පාදන (${counts.book})`,
                  en: `Books (${counts.book})`,
                },
                {
                  id: 'software',
                  si: `මෘදුකාංග හා මෙවලම් (${counts.software})`,
                  en: `Software (${counts.software})`,
                },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveCategory(tab.id)}
                className={`rounded-xl px-4 py-2 text-xs font-bold transition ${
                  activeCategory === tab.id
                    ? 'bg-[#203E32] text-white'
                    : 'border border-stone-300 bg-white text-stone-700 hover:border-[#203E32]'
                }`}
              >
                {isSi ? tab.si : tab.en}
              </button>
            ))}
          </div>
          <p className="text-[11px] text-stone-500">
            {isSi
              ? '* ප්‍රගති ප්‍රතිශත Admin Panel හරහා ඕනෑම අවස්ථාවක යාවත්කාලීන කළ හැක.'
              : '* Progress & status indicators can be updated anytime from the Admin Panel.'}
          </p>
        </div>

        {/* Research Items Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item) => {
            const statusInfo = RESEARCH_STATUS_LABELS[item.status];
            return (
              <article
                key={item.id}
                className="flex flex-col justify-between overflow-hidden rounded-2xl border border-[#203E32]/12 bg-white shadow-xs transition hover:-translate-y-0.5 hover:shadow-md"
              >
                {item.imageUrl && (
                  <div className="aspect-[16/9] overflow-hidden bg-stone-100">
                    <img
                      src={item.imageUrl}
                      alt={isSi ? item.titleSi : item.titleEn}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                )}
                <div className="flex flex-1 flex-col justify-between p-6 space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`inline-flex rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${statusInfo.badgeClass}`}
                      >
                        {isSi ? statusInfo.si : statusInfo.en}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[11px] text-stone-400">
                        <Calendar className="h-3 w-3" />
                        {item.updatedAt}
                      </span>
                    </div>

                    <h3 className="text-base font-extrabold leading-snug text-[#142A21]">
                      {isSi ? item.titleSi : item.titleEn}
                    </h3>

                    <p className="text-xs leading-relaxed text-stone-600">
                      {isSi ? item.descriptionSi : item.descriptionEn}
                    </p>

                    {(item.sourcesSi || item.sourcesEn) && (
                      <div className="rounded-xl bg-[#F5F2EB] px-3 py-2 text-[11px] text-stone-700">
                        <span className="inline-flex items-center gap-1 font-bold text-[#203E32]">
                          <FileText className="h-3 w-3" />
                          {isSi ? 'මූලාශ්‍ර: ' : 'Sources: '}
                        </span>
                        {isSi ? item.sourcesSi : item.sourcesEn}
                      </div>
                    )}
                  </div>

                  <div className="space-y-3 border-t border-stone-100 pt-4">
                    <div>
                      <div className="mb-1 flex items-center justify-between text-[11px] font-bold text-stone-600">
                        <span>{isSi ? 'වර්තමාන ප්‍රගතිය' : 'Current Progress'}</span>
                        <span className="text-[#203E32]">{item.progress}%</span>
                      </div>
                      <div className="h-2 w-full overflow-hidden rounded-full bg-stone-200">
                        <div
                          className="h-full rounded-full bg-[#203E32] transition-all"
                          style={{ width: `${Math.min(100, Math.max(0, item.progress))}%` }}
                        />
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleFeedbackClick(item)}
                      className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-[#203E32]/20 bg-[#F5F2EB] px-3 py-2 text-xs font-bold text-[#203E32] transition hover:bg-[#E6EFEA]"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      {isSi ? 'අදහස් / මූලාශ්‍ර එක් කරන්න' : 'Share Feedback / Sources'}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 04. Collaboration Invitation & Form */}
      <section
        id="research-collaboration"
        className="border-t border-[#203E32]/12 bg-white py-16"
      >
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6 space-y-4">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E6EFEA] px-3 py-1 text-xs font-bold text-[#203E32]">
                <Users className="h-3.5 w-3.5" />
                {isSi ? '04. විද්‍යාර්ථීන් හා ගවේෂකයන් වෙත ආරාධනය' : '04. Call for Collaboration'}
              </span>
              <h2 className="text-2xl font-extrabold text-[#142A21] sm:text-3xl">
                {isSi
                  ? 'ශාස්ත්‍රීය පර්යේෂණ හා දැනුම හුවමාරුවට එක්වන්න'
                  : 'Collaborate with Our Research Initiative'}
              </h2>
              <p className="text-sm leading-relaxed text-stone-600">
                {isSi
                  ? 'වාස්තු ශාස්ත්‍රය, ගෘහ නිර්මාණ විද්‍යාව සහ ඒ ආශ්‍රිත විෂයයන් පිළිබඳ උනන්දුවක් දක්වන ඔබට මෙම පර්යේෂණ කටයුතු සමඟ එක්වීමට ආරාධනා කරමු. ඔබ සතු ශාස්ත්‍රීය මූලාශ්‍ර, පැරණි ග්‍රන්ථ, පර්යේෂණාත්මක අදහස්, ප්‍රායෝගික අත්දැකීම්, විවේචන සහ යෝජනා අප වෙත ඉදිරිපත් කළ හැකිය.'
                  : 'We warmly invite students, researchers, and practitioners of Vaastu Shastra and architecture to share classical manuscripts, references, field observations, constructive critiques, and suggestions.'}
              </p>
              <blockquote className="rounded-2xl border-l-4 border-[#B58D55] bg-[#F5F2EB] p-4 text-sm font-bold text-[#142A21]">
                {isSi
                  ? '“පැරණි ශාස්ත්‍රීය දැනුම සුරකිමු. නූතන තාක්ෂණයෙන් එය පෝෂණය කරමු. අනාගත පරපුරට දායාද කරමු.”'
                  : '“Preserve ancient shastric wisdom. Enrich it with modern technology. Pass it on to future generations.”'}
              </blockquote>
            </div>

            <form
              onSubmit={handleCollabSubmit}
              className="lg:col-span-6 rounded-3xl border border-[#203E32]/15 bg-[#F5F2EB] p-6 space-y-4"
            >
              <h3 className="text-base font-extrabold text-[#142A21]">
                {isSi ? 'ඔබගේ අදහස් / මූලාශ්‍ර යොමු කරන්න' : 'Submit Ideas, Sources or Feedback'}
              </h3>
              <div>
                <label htmlFor="collab-name" className="mb-1 block text-xs font-bold text-stone-700">
                  {isSi ? 'ඔබේ නම *' : 'Your Name *'}
                </label>
                <input
                  id="collab-name"
                  type="text"
                  required
                  value={collabName}
                  onChange={(e) => setCollabName(e.target.value)}
                  className="w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2 text-sm"
                />
              </div>
              <div>
                <label htmlFor="collab-contact" className="mb-1 block text-xs font-bold text-stone-700">
                  {isSi ? 'දුරකථන / WhatsApp හෝ Email' : 'Phone / WhatsApp or Email'}
                </label>
                <input
                  id="collab-contact"
                  type="text"
                  value={collabContact}
                  onChange={(e) => setCollabContact(e.target.value)}
                  className="w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2 text-sm"
                />
              </div>
              <div>
                <label htmlFor="collab-topic" className="mb-1 block text-xs font-bold text-stone-700">
                  {isSi ? 'අදාළ පර්යේෂණය / ග්‍රන්ථය / මෘදුකාංගය' : 'Related Research / Book / Tool'}
                </label>
                <input
                  id="collab-topic"
                  type="text"
                  value={collabTopic}
                  onChange={(e) => setCollabTopic(e.target.value)}
                  className="w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2 text-sm"
                />
              </div>
              <div>
                <label htmlFor="collab-msg" className="mb-1 block text-xs font-bold text-stone-700">
                  {isSi ? 'අදහස්, මූලාශ්‍ර හෝ යෝජනා *' : 'Your Notes, Sources or Suggestions *'}
                </label>
                <textarea
                  id="collab-msg"
                  rows={3}
                  required
                  value={collabMessage}
                  onChange={(e) => setCollabMessage(e.target.value)}
                  className="w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2 text-sm"
                />
              </div>
              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#203E32] px-5 py-3 text-sm font-bold text-white hover:bg-[#142A21]"
              >
                <MessageCircle className="h-4 w-4" />
                {isSi ? 'WhatsApp හරහා යොමු කරන්න' : 'Send via WhatsApp'}
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};
