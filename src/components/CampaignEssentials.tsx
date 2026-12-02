import { useState } from 'react';
import { Check, Package, RotateCcw } from 'lucide-react';
import { CAMPAIGN_ESSENTIALS } from '../data/essentials';
import { EssentialCategory } from '../types';
import { formatWeightFromGrams } from '../utils/format';

const ESSENTIAL_FILTERS: EssentialCategory[] = [
  'Semua Perlengkapan',
  'Hasil Upcycle',
  'Kebutuhan Harian',
  'Kit Kompos',
];

interface CampaignEssentialsProps {
  ownedIds: string[];
  onToggleOwned: (id: string) => void;
  onResetOwned: () => void;
}

export function CampaignEssentials({
  ownedIds,
  onToggleOwned,
  onResetOwned,
}: CampaignEssentialsProps) {
  const [selectedFilter, setSelectedFilter] =
    useState<EssentialCategory>('Semua Perlengkapan');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const filteredItems =
    selectedFilter === 'Semua Perlengkapan'
      ? CAMPAIGN_ESSENTIALS
      : CAMPAIGN_ESSENTIALS.filter((item) => item.category === selectedFilter);

  const ownedCount = ownedIds.length;
  const totalCount = CAMPAIGN_ESSENTIALS.length;
  const readinessPercent = Math.round((ownedCount / totalCount) * 100);

  const totalSavedGrams = CAMPAIGN_ESSENTIALS.filter((item) =>
    ownedIds.includes(item.id)
  ).reduce((sum, item) => sum + item.plasticSavedGrams, 0);

  return (
    <section
      id="perlengkapan"
      aria-labelledby="perlengkapan-heading"
      className="border-b border-[#D5CFC3] bg-[#F6F4EF]"
    >
      <div className="mx-auto max-w-[1360px]">
        {/* Header & Category Filter Bar */}
        <div className="border-b border-[#D5CFC3] px-4 py-10 sm:px-6 lg:flex lg:items-end lg:justify-between lg:px-10">
          <div className="max-w-2xl">
            <p className="font-mono text-xs text-[#5A5D52]">
              Daftar Wajib Kampanye · Kit Dasar Minim Sampah
            </p>
            <h2
              id="perlengkapan-heading"
              className="mt-2 font-serif text-3xl font-medium tracking-[-0.03em] text-[#1A1A18] sm:text-4xl [text-wrap:balance]"
            >
              Perlengkapan Wajib Kampanye Lingkar Bumi
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#5A5D52]">
              Bukan soal membeli barang baru secara konsumtif—gunakan yang sudah Anda miliki di
              rumah, buat sendiri dari barang bekas, atau lengkapi bertahap dari perajin lokal.
              Tandai perlengkapan yang sudah siap Anda pakai setiap hari.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter kategori perlengkapan wajib"
            className="mt-6 flex flex-wrap gap-2 lg:mt-0"
          >
            {ESSENTIAL_FILTERS.map((filter) => {
              const isActive = selectedFilter === filter;
              return (
                <button
                  key={filter}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setSelectedFilter(filter)}
                  className={`h-10 border px-4 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2D4F3E] ${
                    isActive
                      ? 'border-[#1A1A18] bg-[#1A1A18] text-[#F6F4EF]'
                      : 'border-[#D5CFC3] bg-[#ECE8DF] text-[#1A1A18] hover:border-[#1A1A18]'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Campaign Readiness Summary Strip */}
        <div className="grid grid-cols-1 divide-y divide-[#D5CFC3] border-b border-[#D5CFC3] bg-[#ECE8DF]/75 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          <div className="px-4 py-4 sm:px-6 lg:px-10">
            <p className="font-mono text-[11px] text-[#5A5D52]">
              Kesiapan Kit Kampanye Anda
            </p>
            <div className="mt-1.5 flex items-baseline gap-2">
              <span className="font-mono text-2xl font-semibold tabular-nums text-[#2D4F3E]">
                {ownedCount}/{totalCount}
              </span>
              <span className="font-mono text-xs tabular-nums text-[#5A5D52]">
                ({readinessPercent}% perlengkapan siap)
              </span>
            </div>
          </div>

          <div className="px-4 py-4 sm:px-6 lg:px-10">
            <p className="font-mono text-[11px] text-[#5A5D52]">
              Potensi Limbah Dicegah dari Kit Anda
            </p>
            <p className="mt-1.5 font-mono text-2xl font-semibold tabular-nums text-[#1A1A18]">
              {totalSavedGrams > 0 ? formatWeightFromGrams(totalSavedGrams) : '0 g'}
            </p>
          </div>

          <div className="flex items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-10">
            <p className="text-xs leading-relaxed text-[#5A5D52]">
              {ownedCount === totalCount
                ? 'Seluruh kit dasar terpenuhi. Anda siap menjalani kampanye minim sampah penuh.'
                : 'Centang daftar di bawah untuk memetakan perlengkapan yang sudah tersedia di rumah.'}
            </p>
            {ownedCount > 0 && (
              <button
                type="button"
                onClick={onResetOwned}
                aria-label="Atur ulang daftar centang perlengkapan"
                title="Atur ulang centang"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center border border-[#D5CFC3] bg-[#F6F4EF] text-[#5A5D52] transition-colors hover:border-[#1A1A18] hover:text-[#1A1A18] cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5 stroke-[1.5]" />
              </button>
            )}
          </div>
        </div>

        {/* 3-Column Swiss Grid Checklist of Essential Campaign Items */}
        <div className="grid grid-cols-1 gap-px bg-[#D5CFC3] sm:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item) => {
            const isOwned = ownedIds.includes(item.id);
            const imgFailed = !!failedImages[item.id];

            return (
              <article
                key={item.id}
                className={`group flex flex-col justify-between p-5 transition-colors duration-150 sm:p-7 ${
                  isOwned ? 'bg-[#ECE8DF]/65' : 'bg-[#F6F4EF] hover:bg-[#ECE8DF]/40'
                }`}
              >
                <div>
                  {/* Quiet Metadata Header */}
                  <div className="mb-3.5 flex items-center justify-between gap-2 font-mono text-[11px] text-[#5A5D52]">
                    <span>
                      {item.code} · {item.category}
                    </span>
                    <span className={isOwned ? 'font-semibold text-[#2D4F3E]' : 'text-[#B85D3B]'}>
                      {isOwned ? 'Sudah Dimiliki' : 'Wajib Dimiliki'}
                    </span>
                  </div>

                  {/* 4:3 Studio Editorial Photo */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden border border-[#D5CFC3] bg-[#ECE8DF]">
                    {!imgFailed ? (
                      <img
                        src={item.image}
                        alt={`${item.name} — ${item.originMaterial}`}
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [item.id]: true }))
                        }
                        className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-[#ECE8DF] p-6 text-center text-[#5A5D52]">
                        <Package className="h-7 w-7 stroke-[1.25] text-[#2D4F3E]" />
                        <span className="font-mono text-xs">{item.code}</span>
                        <span className="text-xs font-medium text-[#1A1A18]">{item.name}</span>
                      </div>
                    )}
                  </div>

                  {/* Title & Material Notes */}
                  <div className="mt-5">
                    <h3 className="font-serif text-xl leading-snug font-medium tracking-[-0.02em] text-[#1A1A18]">
                      {item.name}
                    </h3>
                    <p className="mt-1 text-xs text-[#5A5D52]">{item.subtitle}</p>

                    <p className="mt-3 border-t border-[#D5CFC3] pt-3 text-xs leading-relaxed text-[#1A1A18]">
                      {item.originMaterial}
                    </p>

                    <p className="mt-2 text-xs leading-[1.65] text-[#5A5D52]">
                      {item.whyEssential}
                    </p>
                  </div>
                </div>

                {/* Replacement Impact, Care Tip & Interactive Ownership Toggle */}
                <div className="mt-6">
                  <div className="space-y-1 border-y border-[#D5CFC3] py-2.5 font-mono text-[11px]">
                    <p className="text-[#2D4F3E]">{item.replaces}</p>
                    <p className="text-[#5A5D52]">{item.impactLabel}</p>
                  </div>

                  <p className="mt-3 text-[11px] leading-relaxed text-[#5A5D52]">
                    <span className="font-mono font-semibold text-[#1A1A18]">Tips pakai: </span>
                    {item.careTip}
                  </p>

                  <button
                    type="button"
                    onClick={() => onToggleOwned(item.id)}
                    aria-pressed={isOwned}
                    className={`mt-4 inline-flex h-11 w-full items-center justify-center gap-2 border px-4 text-xs font-medium transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2D4F3E] ${
                      isOwned
                        ? 'border-[#2D4F3E] bg-[#2D4F3E] text-[#F6F4EF] hover:bg-[#1A1A18] hover:border-[#1A1A18]'
                        : 'border-[#1A1A18] bg-transparent text-[#1A1A18] hover:bg-[#1A1A18] hover:text-[#F6F4EF]'
                    }`}
                  >
                    <Check
                      className={`h-3.5 w-3.5 stroke-[2] ${isOwned ? 'opacity-100' : 'opacity-45'}`}
                      aria-hidden="true"
                    />
                    <span>
                      {isOwned ? 'Sudah Saya Miliki' : 'Tandai Sudah Dimiliki'}
                    </span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
