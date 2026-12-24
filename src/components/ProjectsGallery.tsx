import React, { useState, useEffect, useCallback } from 'react';
import {
  Building2,
  Maximize2,
  X,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
} from 'lucide-react';
import type { Language } from '../data/translations';
import {
  PROJECTS_3D,
  PROJECT_GROUPS,
  type ProjectGroupId,
  type ProjectItem,
} from '../data/projects3d';

const INITIAL_ALL_LIMIT = 12;

interface ProjectsGalleryProps {
  lang: Language;
  customProjects?: ProjectItem[];
  onSelectProject?: (project: ProjectItem) => void;
  headingAs?: 'h1' | 'h2';
}

export const ProjectsGallery: React.FC<ProjectsGalleryProps> = ({
  lang,
  customProjects = [],
  onSelectProject,
  headingAs = 'h2',
}) => {
  const HeadingTag = headingAs;
  const [selectedGroup, setSelectedGroup] = useState<ProjectGroupId | 'all'>('all');
  const [showAll, setShowAll] = useState(false);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const isSi = lang === 'si';

  const allProjects = [...customProjects, ...PROJECTS_3D];

  const filteredProjects =
    selectedGroup === 'all'
      ? allProjects
      : allProjects.filter((p) => p.group === selectedGroup);

  const visibleProjects =
    selectedGroup === 'all' && !showAll
      ? filteredProjects.slice(0, INITIAL_ALL_LIMIT)
      : filteredProjects;

  const activeProject: ProjectItem | null =
    activeIndex !== null ? filteredProjects[activeIndex] ?? null : null;

  const goPrev = useCallback(() => {
    setActiveIndex((idx) => {
      if (idx === null) return null;
      return (idx - 1 + filteredProjects.length) % filteredProjects.length;
    });
  }, [filteredProjects.length]);

  const goNext = useCallback(() => {
    setActiveIndex((idx) => {
      if (idx === null) return null;
      return (idx + 1) % filteredProjects.length;
    });
  }, [filteredProjects.length]);

  useEffect(() => {
    if (activeIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIndex(null);
      else if (e.key === 'ArrowLeft') goPrev();
      else if (e.key === 'ArrowRight') goNext();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeIndex, goPrev, goNext]);

  const handleGroupChange = (group: ProjectGroupId | 'all') => {
    setSelectedGroup(group);
    setActiveIndex(null);
    if (group !== 'all') setShowAll(false);
  };

  return (
    <section id="projects" className="border-b border-[#254336]/10 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-[#E6EFEA] px-3.5 py-1 text-xs font-bold text-[#254336]">
              <Building2 className="h-3.5 w-3.5" />
              {isSi
                ? `අපගේ 3D ව්‍යාපෘති (${allProjects.length})`
                : `3D Architectural Portfolio (${allProjects.length})`}
            </span>
            <HeadingTag className="mt-3 text-3xl font-extrabold text-[#1E2421] sm:text-4xl">
              {isSi
                ? 'වාස්තු විද්‍යානුකූලව නිර්මාණය කළ 3D නිවාස සැලසුම්'
                : 'Completed Vaastu 3D House Designs'}
            </HeadingTag>
            <p className="mt-2 max-w-2xl text-sm text-stone-600">
              {isSi
                ? 'වර්ග අඩියකට රු. 30 බැගින් 100% වාස්තු විද්‍යානුකූලව ඔබේ සිහින නිවසේ 2D හා 3D සැලසුම් නිර්මාණය කරගන්න.'
                : 'Explore our 3D residential layouts crafted with 100% Vaastu Shastra compliance, starting at LKR 30 per sq.ft.'}
            </p>
          </div>
        </div>

        {/* Project Filter Tabs */}
        <div className="mt-8 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => handleGroupChange('all')}
            className={`rounded-xl px-3.5 py-2 text-xs font-bold transition ${
              selectedGroup === 'all'
                ? 'bg-[#254336] text-white shadow-xs'
                : 'border border-stone-200 bg-[#F7F9F8] text-stone-700 hover:border-[#254336]/40 hover:text-[#254336]'
            }`}
          >
            {isSi ? `සියල්ල (${allProjects.length})` : `All (${allProjects.length})`}
          </button>
          {PROJECT_GROUPS.map((group) => {
            const count = allProjects.filter((p) => p.group === group.id).length;
            const active = selectedGroup === group.id;
            return (
              <button
                key={group.id}
                type="button"
                onClick={() => handleGroupChange(group.id)}
                className={`rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                  active
                    ? 'bg-[#254336] text-white shadow-xs'
                    : 'border border-stone-200 bg-[#F7F9F8] text-stone-700 hover:border-[#254336]/40 hover:text-[#254336]'
                }`}
              >
                {isSi ? group.labelSi : group.labelEn} ({count})
              </button>
            );
          })}
        </div>

        {/* Grid or Empty State */}
        {visibleProjects.length === 0 ? (
          <div className="mt-8 flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#254336]/25 bg-[#F7F9F8] px-6 py-14 text-center">
            <Building2 className="mb-3 h-10 w-10 text-[#254336]/40" />
            <p className="text-base font-bold text-[#1E2421]">
              {isSi ? 'මෙම කාණ්ඩයේ 3D පින්තූර නොමැත' : 'No 3D Project Photos Found'}
            </p>
            <p className="mt-1 text-sm text-stone-500">
              {isSi
                ? 'කරුණාකර වෙනත් ව්‍යාපෘති කාණ්ඩයක් තෝරන්න.'
                : 'Please select another project category above.'}
            </p>
          </div>
        ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {visibleProjects.map((project, index) => (
              <button
              key={project.id}
              type="button"
              onClick={() => (onSelectProject ? onSelectProject(project) : setActiveIndex(index))}
              className="group overflow-hidden rounded-2xl border border-[#203E32]/10 bg-[#F5F2EB] text-left shadow-xs transition duration-300 hover:-translate-y-1 hover:shadow-md"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-stone-200">
                <img
                  src={encodeURI(project.image)}
                  alt={isSi ? project.titleSi : project.titleEn}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 flex items-end justify-end bg-gradient-to-t from-[#1A2F26]/70 via-transparent to-transparent p-3 opacity-0 transition group-hover:opacity-100">
                  <span className="inline-flex items-center gap-1 rounded-lg bg-white/90 px-2.5 py-1 text-[11px] font-bold text-[#1E2421]">
                    <Maximize2 className="h-3 w-3" />
                    {isSi ? 'විශාල කරන්න' : 'Zoom'}
                  </span>
                </div>
              </div>
              <div className="p-4">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#254336]">
                  {isSi ? project.tagSi : project.tagEn}
                </span>
                <h3 className="mt-1 line-clamp-1 text-sm font-bold text-[#1E2421]">
                  {isSi ? project.titleSi : project.titleEn}
                </h3>
              </div>
            </button>
          ))}
        </div>
        )}

        {/* Show All / Collapse Button */}
        {selectedGroup === 'all' && filteredProjects.length > INITIAL_ALL_LIMIT && (
          <div className="mt-10 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="inline-flex items-center gap-2 rounded-xl border border-[#254336]/25 bg-[#E6EFEA] px-6 py-3 text-sm font-bold text-[#254336] shadow-xs transition hover:bg-[#D5E6DD]"
            >
              {showAll
                ? isSi
                  ? 'අඩුවෙන් පෙන්වන්න'
                  : 'Show Fewer Photos'
                : isSi
                  ? `සියලුම 3D පින්තූර ${filteredProjects.length}ම බලන්න (+${filteredProjects.length - INITIAL_ALL_LIMIT})`
                  : `Show All ${filteredProjects.length} 3D Photos (+${filteredProjects.length - INITIAL_ALL_LIMIT})`}
              <ChevronDown
                className={`h-4 w-4 transition-transform ${showAll ? 'rotate-180' : ''}`}
              />
            </button>
          </div>
        )}
      </div>

      {/* Lightbox Modal */}
      {activeProject && activeIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-xs"
          onClick={() => setActiveIndex(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-3xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-stone-100 px-5 py-3.5">
              <div>
                <h3 id="lightbox-title" className="text-base font-bold text-[#1E2421]">
                  {isSi ? activeProject.titleSi : activeProject.titleEn}
                </h3>
                <p className="text-xs text-[#254336]">
                  {isSi ? activeProject.tagSi : activeProject.tagEn} • {activeIndex + 1} /{' '}
                  {filteredProjects.length}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                className="rounded-lg p-1.5 text-stone-500 hover:bg-stone-100 hover:text-stone-900"
                aria-label="Close preview"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="relative flex max-h-[70vh] items-center justify-center overflow-hidden bg-stone-900">
              <img
                src={encodeURI(activeProject.image)}
                alt={isSi ? activeProject.titleSi : activeProject.titleEn}
                className="max-h-[70vh] w-auto object-contain"
              />
              {filteredProjects.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={goPrev}
                    className="absolute left-3 rounded-full bg-black/60 p-2.5 text-white transition hover:bg-black/85"
                    aria-label="Previous photo"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    className="absolute right-3 rounded-full bg-black/60 p-2.5 text-white transition hover:bg-black/85"
                    aria-label="Next photo"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 bg-[#F7F9F8] px-5 py-3.5">
              <span className="text-xs font-medium text-stone-600">
                {isSi
                  ? 'ඔබේ ඉඩමටත් මෙවැනිම 3D වාස්තු සැලසුමක් අවශ්‍යද?'
                  : 'Want a custom Vaastu-compliant 3D design like this?'}
              </span>
              <a
                href="#booking"
                onClick={() => setActiveIndex(null)}
                className="levo-btn inline-flex items-center gap-1.5 rounded-xl bg-[#254336] px-4 py-2 text-xs font-bold text-white hover:bg-[#1A2F26]"
              >
                {isSi ? 'සැලසුමක් ඇඳීමට විමසන්න' : 'Inquire Now'}
                <ArrowRight className="arrow-slide h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
