import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { EDUCATION_GUIDES } from '../data/guides';
import { EducationGuide, GuideCategory } from '../types';
import { GuideDiagram } from './GuideDiagram';

const CATEGORIES: GuideCategory[] = [
  'Semua Panduan',
  'Upcycle Barang Bekas',
  'Kompos Rumah Tangga',
  'Belanja Curah (Bulk)',
];

interface EducationHubProps {
  onSelectGuide: (guide: EducationGuide) => void;
}

export function EducationHub({ onSelectGuide }: EducationHubProps) {
  const [activeCategory, setActiveCategory] = useState<GuideCategory>('Semua Panduan');

  const filteredGuides =
    activeCategory === 'Semua Panduan'
      ? EDUCATION_GUIDES
      : EDUCATION_GUIDES.filter((g) => g.category === activeCategory);

  return (
    <section
      id="edukasi"
      aria-labelledby="edukasi-heading"
      className="border-b border-[#D5CFC3] bg-[#F6F4EF]"
    >
      <div className="mx-auto max-w-[1360px]">
        {/* Section Header + Category Tabs */}
        <div className="border-b border-[#D5CFC3] px-4 py-10 sm:px-6 lg:flex lg:items-end lg:justify-between lg:px-10">
          <div className="max-w-2xl">
            <p className="font-mono text-xs text-[#5A5D52]">
              Pustaka Praktik · Pemanfaatan Barang Bekas
            </p>
            <h2
              id="edukasi-heading"
              className="mt-2 font-serif text-3xl font-medium tracking-[-0.03em] text-[#1A1A18] sm:text-4xl [text-wrap:balance]"
            >
              Edukasi Sustainability &amp; Panduan DIY
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#5A5D52]">
              Langkah teknis teruji untuk mengolah kembali barang bekas rumah tangga, memulai
              kompos tanpa bau, hingga beralih ke sistem belanja curah.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter kategori panduan"
            className="mt-6 flex flex-wrap gap-2 lg:mt-0"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`h-10 border px-4 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2D4F3E] ${
                    isActive
                      ? 'border-[#2D4F3E] bg-[#2D4F3E] text-[#F6F4EF]'
                      : 'border-[#D5CFC3] bg-[#ECE8DF] text-[#1A1A18] hover:border-[#1A1A18]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* 2-Column Editorial Guide Cards */}
        <div className="grid grid-cols-1 divide-y divide-[#D5CFC3] md:grid-cols-2 md:divide-x md:divide-y-0">
          {filteredGuides.map((guide, idx) => (
            <article
              key={guide.id}
              className={`group flex flex-col justify-between bg-[#F6F4EF] transition-colors duration-150 hover:bg-[#ECE8DF]/70 ${
                idx >= 2 ? 'md:border-t md:border-[#D5CFC3]' : ''
              }`}
            >
              <button
                type="button"
                onClick={() => onSelectGuide(guide)}
                className="flex h-full w-full flex-col justify-between p-5 text-left sm:p-8 lg:p-10 cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#2D4F3E]"
              >
                <div>
                  {/* Quiet Unboxed Metadata Line */}
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-[#5A5D52]">
                    <span>
                      {guide.code} · {guide.category}
                    </span>
                    <span>
                      {guide.duration} · {guide.difficulty}
                    </span>
                  </div>

                  {/* Technical Schematic Plate */}
                  <div className="mt-5 h-40 w-full border border-[#D5CFC3] bg-[#ECE8DF]/80 p-2 sm:h-44">
                    <GuideDiagram type={guide.diagram} />
                  </div>

                  {/* Title & Deck */}
                  <h3 className="mt-6 font-serif text-2xl leading-snug font-medium tracking-[-0.02em] text-[#1A1A18] transition-colors group-hover:text-[#2D4F3E]">
                    {guide.title}
                  </h3>

                  <p className="mt-3 text-sm leading-[1.68] text-[#5A5D52]">
                    {guide.summary}
                  </p>
                </div>

                {/* Footer Specification Row */}
                <div className="mt-7 flex items-center justify-between gap-4 border-t border-[#D5CFC3] pt-4">
                  <div className="font-mono text-[11px] text-[#5A5D52]">
                    <span className="text-[#B85D3B]">Dampak:</span> {guide.wasteDiverted}
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1A1A18] transition-transform duration-150 group-hover:translate-x-0.5 whitespace-nowrap shrink-0">
                    Baca Panduan
                    <ArrowUpRight className="h-3.5 w-3.5 stroke-[1.75]" aria-hidden="true" />
                  </span>
                </div>
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
