import { useEffect, useState } from 'react';
import { AlertCircle, Check, X } from 'lucide-react';
import { EducationGuide } from '../types';
import { GuideDiagram } from './GuideDiagram';

interface GuideReaderModalProps {
  guide: EducationGuide | null;
  onClose: () => void;
}

export function GuideReaderModal({ guide, onClose }: GuideReaderModalProps) {
  const [checkedMaterials, setCheckedMaterials] = useState<Record<number, boolean>>({});

  useEffect(() => {
    setCheckedMaterials({});
  }, [guide?.id]);

  useEffect(() => {
    if (!guide) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [guide, onClose]);

  if (!guide) return null;

  const toggleMaterial = (index: number) => {
    setCheckedMaterials((prev) => ({ ...prev, [index]: !prev[index] }));
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="guide-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1A1A18]/55 p-3 sm:p-6"
      onClick={onClose}
    >
      <div
        className="flex max-h-[90vh] w-full max-w-3xl flex-col border border-[#1A1A18] bg-[#F6F4EF]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Bar */}
        <div className="flex items-center justify-between gap-4 border-b border-[#D5CFC3] bg-[#ECE8DF] px-5 py-4 sm:px-7">
          <div className="font-mono text-xs text-[#5A5D52]">
            {guide.code} · {guide.category}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup panduan"
            className="inline-flex h-9 w-9 items-center justify-center border border-[#D5CFC3] bg-[#F6F4EF] text-[#1A1A18] transition-colors hover:border-[#1A1A18] cursor-pointer"
          >
            <X className="h-4 w-4 stroke-[1.5]" />
          </button>
        </div>

        {/* Scrollable Editorial Body */}
        <div className="overflow-y-auto px-5 py-6 sm:px-8 sm:py-8">
          <h2
            id="guide-modal-title"
            className="font-serif text-2xl leading-tight font-medium tracking-[-0.02em] text-[#1A1A18] sm:text-3xl [text-wrap:balance]"
          >
            {guide.title}
          </h2>

          <p className="mt-4 max-w-[65ch] text-[15px] leading-[1.75] text-[#5A5D52]">
            {guide.intro}
          </p>

          {/* Specification Strip */}
          <dl className="mt-6 grid grid-cols-2 divide-y divide-[#D5CFC3] border border-[#D5CFC3] bg-[#ECE8DF]/70 sm:grid-cols-4 sm:divide-x sm:divide-y-0">
            <div className="p-3.5">
              <dt className="font-mono text-[10px] text-[#5A5D52]">Waktu</dt>
              <dd className="mt-1 text-xs font-semibold text-[#1A1A18]">{guide.duration}</dd>
            </div>
            <div className="p-3.5">
              <dt className="font-mono text-[10px] text-[#5A5D52]">Tingkat</dt>
              <dd className="mt-1 text-xs font-semibold text-[#1A1A18]">{guide.difficulty}</dd>
            </div>
            <div className="p-3.5">
              <dt className="font-mono text-[10px] text-[#5A5D52]">Limbah Dialihkan</dt>
              <dd className="mt-1 text-xs font-semibold text-[#2D4F3E]">{guide.wasteDiverted}</dd>
            </div>
            <div className="p-3.5">
              <dt className="font-mono text-[10px] text-[#5A5D52]">Estimasi Biaya</dt>
              <dd className="mt-1 font-mono text-xs font-medium text-[#1A1A18]">
                {guide.estimatedCost}
              </dd>
            </div>
          </dl>

          {/* Schematic Plate */}
          <div className="mt-6 h-44 w-full border border-[#D5CFC3] bg-[#ECE8DF]/50 p-3">
            <GuideDiagram type={guide.diagram} />
          </div>

          {/* Interactive Materials & Tools Grid */}
          <div className="mt-8 grid grid-cols-1 gap-6 border-t border-[#D5CFC3] pt-7 md:grid-cols-2">
            <div>
              <h3 className="font-serif text-lg font-medium text-[#1A1A18]">
                Bahan yang Dibutuhkan
              </h3>
              <p className="mt-1 font-mono text-[11px] text-[#5A5D52]">
                Centang bahan yang sudah tersedia di rumah
              </p>
              <ul className="mt-4 space-y-2.5">
                {guide.materials.map((item, idx) => {
                  const checked = !!checkedMaterials[idx];
                  return (
                    <li key={idx}>
                      <button
                        type="button"
                        onClick={() => toggleMaterial(idx)}
                        className="flex w-full items-start gap-3 text-left text-sm leading-relaxed text-[#1A1A18] cursor-pointer"
                      >
                        <span
                          className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center border transition-colors ${
                            checked
                              ? 'border-[#2D4F3E] bg-[#2D4F3E] text-[#F6F4EF]'
                              : 'border-[#5A5D52] bg-[#F6F4EF]'
                          }`}
                        >
                          {checked && <Check className="h-3 w-3 stroke-[2]" />}
                        </span>
                        <span className={checked ? 'text-[#5A5D52] line-through' : ''}>
                          {item}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div>
              <h3 className="font-serif text-lg font-medium text-[#1A1A18]">
                Peralatan Kerja
              </h3>
              <p className="mt-1 font-mono text-[11px] text-[#5A5D52]">
                Gunakan perkakas rumahan standar
              </p>
              <ul className="mt-4 space-y-2.5">
                {guide.tools.map((tool, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-[#5A5D52]"
                  >
                    <span className="font-mono text-xs text-[#B85D3B]">
                      {String(idx + 1).padStart(2, '0')}.
                    </span>
                    <span className="text-[#1A1A18]">{tool}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Step-by-Step Instructions */}
          <div className="mt-9 border-t border-[#D5CFC3] pt-7">
            <h3 className="font-serif text-xl font-medium text-[#1A1A18]">
              Langkah Pengerjaan
            </h3>
            <ol className="mt-5 divide-y divide-[#D5CFC3] border-y border-[#D5CFC3]">
              {guide.steps.map((step, index) => (
                <li key={index} className="py-5">
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-xs font-medium text-[#B85D3B]">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <h4 className="font-sans text-base font-semibold text-[#1A1A18]">
                      {step.title}
                    </h4>
                  </div>
                  <p className="mt-2 pl-7 text-sm leading-[1.7] text-[#5A5D52]">
                    {step.detail}
                  </p>
                  {step.tip && (
                    <p className="mt-2.5 ml-7 border border-[#D5CFC3] bg-[#ECE8DF]/70 px-3.5 py-2.5 text-xs leading-relaxed text-[#1A1A18]">
                      <span className="font-mono font-semibold text-[#2D4F3E]">Catatan: </span>
                      {step.tip}
                    </p>
                  )}
                </li>
              ))}
            </ol>
          </div>

          {/* Pitfall Note */}
          <div className="mt-6 flex items-start gap-3 border border-[#D5CFC3] bg-[#ECE8DF] p-4">
            <AlertCircle
              className="mt-0.5 h-4 w-4 shrink-0 stroke-[1.5] text-[#B85D3B]"
              aria-hidden="true"
            />
            <div className="text-xs leading-relaxed text-[#1A1A18]">
              <span className="font-mono font-semibold text-[#B85D3B]">Hal yang Perlu Dihindari: </span>
              {guide.pitfallNote}
            </div>
          </div>
        </div>

        {/* Footer Action Bar */}
        <div className="flex items-center justify-between border-t border-[#D5CFC3] bg-[#ECE8DF] px-5 py-3.5 sm:px-7">
          <span className="font-mono text-[11px] text-[#5A5D52]">
            Arsip Panduan Lingkar Bumi
          </span>
          <button
            type="button"
            onClick={onClose}
            className="border border-[#1A1A18] bg-[#1A1A18] px-5 py-2 text-xs font-medium text-[#F6F4EF] transition-colors hover:bg-[#2D4F3E] hover:border-[#2D4F3E] cursor-pointer"
          >
            Selesai Membaca
          </button>
        </div>
      </div>
    </div>
  );
}
