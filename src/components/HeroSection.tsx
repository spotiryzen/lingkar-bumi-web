import { useState } from 'react';
import { ArrowDownRight, ArrowRight, RotateCcw } from 'lucide-react';
import { formatIDR } from '../utils/format';

type Period = 'bulan' | 'tahun';

const PRESETS = {
  pemula: { bottlesPerWeek: 4, bagsPerWeek: 6, organicKgPerDay: 0.3 },
  keluarga: { bottlesPerWeek: 10, bagsPerWeek: 14, organicKgPerDay: 0.8 },
  aktif: { bottlesPerWeek: 18, bagsPerWeek: 22, organicKgPerDay: 1.2 },
};

export function HeroSection() {
  const [period, setPeriod] = useState<Period>('tahun');
  const [bottlesPerWeek, setBottlesPerWeek] = useState<number>(7);
  const [bagsPerWeek, setBagsPerWeek] = useState<number>(10);
  const [organicKgPerDay, setOrganicKgPerDay] = useState<number>(0.5);

  const weeksMultiplier = period === 'tahun' ? 52 : 4.33;
  const daysMultiplier = period === 'tahun' ? 365 : 30;

  // Weight calculations (realistic Indonesian household waste factors)
  // 1 PET bottle 600ml ≈ 25g, avg price saved Rp 4.500
  // 1 plastic carrier bag ≈ 10g, avg bag/packaging cost saved Rp 500
  // 1 kg food scrap composted saves ≈ 1 kg landfill organic mass & ~Rp 2.500 compost value / waste levy equivalent
  const plasticBottleKg = (bottlesPerWeek * weeksMultiplier * 0.025);
  const plasticBagKg = (bagsPerWeek * weeksMultiplier * 0.01);
  const organicSavedKg = organicKgPerDay * daysMultiplier;

  const totalWasteSavedKg = plasticBottleKg + plasticBagKg + organicSavedKg;
  const totalPlasticOnlyKg = plasticBottleKg + plasticBagKg;

  const rupiahSaved =
    bottlesPerWeek * weeksMultiplier * 4500 +
    bagsPerWeek * weeksMultiplier * 500 +
    organicSavedKg * 2500;

  // Emission factors: PET/HDPE ≈ 2.5 kg CO2e/kg, Landfill food waste methane ≈ 1.9 kg CO2e/kg
  const co2PreventedKg = totalPlasticOnlyKg * 2.5 + organicSavedKg * 1.9;

  const applyPreset = (key: keyof typeof PRESETS) => {
    const p = PRESETS[key];
    setBottlesPerWeek(p.bottlesPerWeek);
    setBagsPerWeek(p.bagsPerWeek);
    setOrganicKgPerDay(p.organicKgPerDay);
  };

  const resetDefaults = () => {
    setBottlesPerWeek(7);
    setBagsPerWeek(10);
    setOrganicKgPerDay(0.5);
  };

  return (
    <section
      aria-labelledby="hero-heading"
      className="border-b border-[#D5CFC3] bg-[#F6F4EF]"
    >
      <div className="mx-auto grid max-w-[1360px] grid-cols-1 items-stretch divide-y divide-[#D5CFC3] lg:grid-cols-12 lg:divide-x lg:divide-y-0">
        {/* Left 7 Columns: Editorial Manifesto & Hero Headline */}
        <div className="flex flex-col justify-between px-4 py-12 sm:px-6 md:py-16 lg:col-span-7 lg:px-10 lg:py-20">
          <div>
            <p className="font-mono text-xs text-[#5A5D52]">
              Laporan Lapangan 04 · Ekonomi Sirkular Nusantara
            </p>

            <h1
              id="hero-heading"
              className="mt-6 max-w-2xl font-serif text-[clamp(2.35rem,4.4vw,4.15rem)] leading-[1.06] font-medium tracking-[-0.03em] text-[#1A1A18] [text-wrap:balance]"
            >
              Sampah Bukan Akhir. Ia Hanya Materi yang Salah Tempat.
            </h1>

            <p className="mt-6 max-w-[60ch] text-base leading-[1.7] text-[#5A5D52] sm:text-[17px]">
              Setiap hari, ribuan ton plastik sekali pakai dan sisa pangan layak olah menumpuk di
              tempat pemrosesan akhir kota-kota Indonesia. Lingkar Bumi merangkai panduan praktis
              daur ulang rumah tangga dan karya perajin lokal agar setiap benda kembali berputar
              secara bermartabat.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <a
                href="#perlengkapan"
                className="inline-flex h-12 items-center gap-2.5 bg-[#2D4F3E] px-6 text-sm font-medium text-[#F6F4EF] transition-colors duration-150 hover:bg-[#1A1A18] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2D4F3E]"
              >
                <span>Lihat Perlengkapan Wajib</span>
                <ArrowRight className="h-4 w-4 stroke-[1.5]" aria-hidden="true" />
              </a>

              <a
                href="#edukasi"
                className="inline-flex h-12 items-center gap-2 border border-[#1A1A18] bg-transparent px-6 text-sm font-medium text-[#1A1A18] transition-colors duration-150 hover:bg-[#ECE8DF] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2D4F3E]"
              >
                <span>Pelajari Panduan 5R</span>
                <ArrowDownRight className="h-4 w-4 stroke-[1.5]" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Editorial Grounding Footnote */}
          <div className="mt-12 grid grid-cols-2 gap-6 border-t border-[#D5CFC3] pt-6 sm:grid-cols-3">
            <div>
              <p className="font-mono text-[11px] text-[#5A5D52]">Rantai Pasok</p>
              <p className="mt-1 text-sm font-medium text-[#1A1A18]">
                18 Titik Kumpul Jawa–Bali
              </p>
            </div>
            <div>
              <p className="font-mono text-[11px] text-[#5A5D52]">Standar Kemasan</p>
              <p className="mt-1 text-sm font-medium text-[#1A1A18]">
                Nol Plastik &amp; Kardus Sortir
              </p>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <p className="font-mono text-[11px] text-[#5A5D52]">Audit Dampak</p>
              <p className="mt-1 text-sm font-medium text-[#1A1A18]">
                Terukur per Gram Material
              </p>
            </div>
          </div>
        </div>

        {/* Right 5 Columns: Interactive Kalkulator Jejak Sampah Harian */}
        <div
          id="kalkulator"
          className="flex flex-col justify-between bg-[#ECE8DF] px-4 py-10 sm:px-6 lg:col-span-5 lg:px-8 lg:py-12"
        >
          <div>
            <div className="flex items-start justify-between gap-4 border-b border-[#D5CFC3] pb-5">
              <div>
                <p className="font-mono text-[11px] text-[#B85D3B]">
                  Simulasi Interaktif · Dampak Pribadi
                </p>
                <h2 className="mt-1.5 font-serif text-2xl font-medium tracking-[-0.02em] text-[#1A1A18]">
                  Kalkulator Jejak Sampah Harian
                </h2>
              </div>

              <button
                type="button"
                onClick={resetDefaults}
                aria-label="Atur ulang kalkulator ke nilai awal"
                title="Atur ulang"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center border border-[#D5CFC3] bg-[#F6F4EF] text-[#5A5D52] transition-colors hover:border-[#1A1A18] hover:text-[#1A1A18] cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5 stroke-[1.5]" />
              </button>
            </div>

            {/* Period Toggle & Quick Presets */}
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <div
                role="group"
                aria-label="Periode perhitungan"
                className="inline-flex border border-[#D5CFC3] bg-[#F6F4EF]"
              >
                <button
                  type="button"
                  onClick={() => setPeriod('bulan')}
                  className={`px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                    period === 'bulan'
                      ? 'bg-[#2D4F3E] text-[#F6F4EF]'
                      : 'text-[#5A5D52] hover:text-[#1A1A18]'
                  }`}
                >
                  Per Bulan
                </button>
                <button
                  type="button"
                  onClick={() => setPeriod('tahun')}
                  className={`px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                    period === 'tahun'
                      ? 'bg-[#2D4F3E] text-[#F6F4EF]'
                      : 'text-[#5A5D52] hover:text-[#1A1A18]'
                  }`}
                >
                  Per Tahun
                </button>
              </div>

              <div className="flex items-center gap-1.5">
                <span className="text-[11px] text-[#5A5D52]">Profil:</span>
                {(['pemula', 'keluarga', 'aktif'] as const).map((presetKey) => (
                  <button
                    key={presetKey}
                    type="button"
                    onClick={() => applyPreset(presetKey)}
                    className="border border-[#D5CFC3] bg-[#F6F4EF] px-2.5 py-1 text-[11px] font-medium capitalize text-[#1A1A18] transition-colors hover:border-[#1A1A18] cursor-pointer"
                  >
                    {presetKey}
                  </button>
                ))}
              </div>
            </div>

            {/* Sliders */}
            <div className="mt-7 space-y-6">
              <div>
                <div className="mb-2.5 flex items-baseline justify-between gap-2">
                  <label
                    htmlFor="slider-bottles"
                    className="text-sm font-medium text-[#1A1A18]"
                  >
                    Botol plastik diganti tumbler
                  </label>
                  <span className="font-mono text-sm font-medium tabular-nums text-[#2D4F3E]">
                    {bottlesPerWeek} botol / minggu
                  </span>
                </div>
                <input
                  id="slider-bottles"
                  type="range"
                  min={0}
                  max={28}
                  step={1}
                  value={bottlesPerWeek}
                  onChange={(e) => setBottlesPerWeek(Number(e.target.value))}
                  className="swiss-range"
                />
                <div className="mt-1.5 flex justify-between font-mono text-[10px] text-[#5A5D52]">
                  <span>0</span>
                  <span>14 botol</span>
                  <span>28 botol</span>
                </div>
              </div>

              <div>
                <div className="mb-2.5 flex items-baseline justify-between gap-2">
                  <label
                    htmlFor="slider-bags"
                    className="text-sm font-medium text-[#1A1A18]"
                  >
                    Kantong kresek ditolak dengan tas kain
                  </label>
                  <span className="font-mono text-sm font-medium tabular-nums text-[#2D4F3E]">
                    {bagsPerWeek} lembar / minggu
                  </span>
                </div>
                <input
                  id="slider-bags"
                  type="range"
                  min={0}
                  max={30}
                  step={1}
                  value={bagsPerWeek}
                  onChange={(e) => setBagsPerWeek(Number(e.target.value))}
                  className="swiss-range"
                />
                <div className="mt-1.5 flex justify-between font-mono text-[10px] text-[#5A5D52]">
                  <span>0</span>
                  <span>15 lembar</span>
                  <span>30 lembar</span>
                </div>
              </div>

              <div>
                <div className="mb-2.5 flex items-baseline justify-between gap-2">
                  <label
                    htmlFor="slider-organic"
                    className="text-sm font-medium text-[#1A1A18]"
                  >
                    Sisa dapur diolah jadi kompos Bokashi
                  </label>
                  <span className="font-mono text-sm font-medium tabular-nums text-[#2D4F3E]">
                    {organicKgPerDay.toLocaleString('id-ID', {
                      minimumFractionDigits: 1,
                      maximumFractionDigits: 1,
                    })}{' '}
                    kg / hari
                  </span>
                </div>
                <input
                  id="slider-organic"
                  type="range"
                  min={0}
                  max={1.5}
                  step={0.1}
                  value={organicKgPerDay}
                  onChange={(e) => setOrganicKgPerDay(Number(e.target.value))}
                  className="swiss-range"
                />
                <div className="mt-1.5 flex justify-between font-mono text-[10px] text-[#5A5D52]">
                  <span>0 kg</span>
                  <span>0,8 kg</span>
                  <span>1,5 kg</span>
                </div>
              </div>
            </div>
          </div>

          {/* Real-Time Output Matrix */}
          <div className="mt-8 border border-[#D5CFC3] bg-[#F6F4EF]">
            <div className="grid grid-cols-2 divide-x divide-[#D5CFC3] border-b border-[#D5CFC3]">
              <div className="p-4">
                <p className="font-mono text-[11px] text-[#5A5D52]">
                  Total Sampah Dicegah
                </p>
                <p className="mt-1.5 font-mono text-2xl font-semibold tabular-nums text-[#2D4F3E] sm:text-[26px]">
                  {totalWasteSavedKg.toLocaleString('id-ID', {
                    minimumFractionDigits: 1,
                    maximumFractionDigits: 1,
                  })}{' '}
                  <span className="text-sm font-normal text-[#5A5D52]">kg</span>
                </p>
                <p className="mt-1 font-mono text-[11px] tabular-nums text-[#5A5D52]">
                  Plastik:{' '}
                  {totalPlasticOnlyKg.toLocaleString('id-ID', {
                    minimumFractionDigits: 1,
                    maximumFractionDigits: 1,
                  })}{' '}
                  kg
                </p>
              </div>

              <div className="p-4">
                <p className="font-mono text-[11px] text-[#5A5D52]">
                  Estimasi Hemat Biaya
                </p>
                <p className="mt-1.5 font-mono text-xl font-semibold tabular-nums text-[#1A1A18] sm:text-2xl">
                  {formatIDR(rupiahSaved)}
                </p>
                <p className="mt-1 font-mono text-[11px] text-[#5A5D52]">
                  proyeksi per {period}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between gap-4 px-4 py-3 text-xs">
              <span className="text-[#5A5D52]">
                Reduksi emisi gas rumah kaca setara
              </span>
              <span className="font-mono font-medium tabular-nums text-[#B85D3B]">
                {co2PreventedKg.toLocaleString('id-ID', {
                  minimumFractionDigits: 1,
                  maximumFractionDigits: 1,
                })}{' '}
                kg CO₂e
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
