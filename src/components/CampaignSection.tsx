const MARQUEE_PHRASE =
  'TOLAK SEKALI PAKAI • GUNA ULANG • OLAH KOMPOS • DUKUNG PERAJIN LOKAL • EKONOMI SIRKULAR';

const IMPACT_METRICS = [
  {
    index: '01',
    figure: '12,4 Ton',
    unit: 'Periode 2025–2026',
    title: 'Sampah dialihkan dari TPA',
    detail:
      'Terkumpul dari 18 titik sortir warga di Bandung, Jakarta, Yogyakarta, Surabaya, dan Denpasar untuk dibersihkan dan diolah ulang.',
  },
  {
    index: '02',
    figure: '340+',
    unit: 'Mitra Bengkel & Koperasi',
    title: 'Perajin upcycle lokal berdaya',
    detail:
      'Penjahit terpal, pembubut kayu jati sisa mebel, hingga perajin serat gambas yang memperoleh upah adil dan kontrak produksi berkelanjutan.',
  },
  {
    index: '03',
    figure: '100%',
    unit: 'Standar Logistik Lingkar',
    title: 'Kemasan kirim bebas plastik',
    detail:
      'Setiap paket dikemas memakai kardus bekas layak pakai, bantalan kertas koran daur ulang, dan segel lakban kertas berbahan pati singkong.',
  },
];

const FIVE_R_PRINCIPLES = [
  { num: '01', title: 'Tolak', desc: 'Hentikan barang sekali pakai sejak di kasir.' },
  { num: '02', title: 'Kurangi', desc: 'Beli sesuai kebutuhan, habiskan stok lama.' },
  { num: '03', title: 'Guna Ulang', desc: 'Pilih wadah awet, isi ulang, dan perbaiki.' },
  { num: '04', title: 'Daur Ulang', desc: 'Pilah material bersih agar bernilai kembali.' },
  { num: '05', title: 'Komposkan', desc: 'Kembalikan nutrisi sisa pangan ke tanah.' },
];

export function CampaignSection() {
  return (
    <section id="kampanye" aria-labelledby="kampanye-heading" className="bg-[#F6F4EF]">
      {/* Thin Bordered Editorial Marquee */}
      <div
        aria-hidden="true"
        className="overflow-hidden border-b border-[#D5CFC3] bg-[#ECE8DF] py-3"
      >
        <div className="animate-marquee flex items-center gap-8">
          {Array.from({ length: 6 }).map((_, i) => (
            <span
              key={i}
              className="whitespace-nowrap font-mono text-xs tracking-[0.08em] text-[#1A1A18]"
            >
              {MARQUEE_PHRASE} •
            </span>
          ))}
        </div>
      </div>

      {/* 3-Column Swiss Grid Metrics */}
      <div className="border-b border-[#D5CFC3]">
        <div className="mx-auto max-w-[1360px]">
          <div className="border-b border-[#D5CFC3] px-4 py-8 sm:px-6 lg:flex lg:items-end lg:justify-between lg:px-10">
            <div>
              <p className="font-mono text-xs text-[#5A5D52]">
                Kampanye &amp; Manifesto Terukur
              </p>
              <h2
                id="kampanye-heading"
                className="mt-2 font-serif text-3xl font-medium tracking-[-0.03em] text-[#1A1A18] sm:text-4xl"
              >
                Catatan Dampak Kolektif
              </h2>
            </div>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-[#5A5D52] lg:mt-0 lg:text-right">
              Kami tidak menjual janji hijau yang samar. Setiap ton material yang terselamatkan
              dicatat berdasarkan timbangan serah terima bengkel perajin.
            </p>
          </div>

          <div className="grid grid-cols-1 divide-y divide-[#D5CFC3] md:grid-cols-3 md:divide-x md:divide-y-0">
            {IMPACT_METRICS.map((metric) => (
              <div
                key={metric.index}
                className="flex flex-col justify-between px-4 py-8 sm:px-6 lg:px-10 lg:py-11"
              >
                <div>
                  <div className="flex items-center justify-between font-mono text-xs text-[#5A5D52]">
                    <span>{metric.index}</span>
                    <span>{metric.unit}</span>
                  </div>
                  <p className="mt-5 font-serif text-5xl font-medium tracking-[-0.03em] tabular-nums text-[#2D4F3E] lg:text-[56px]">
                    {metric.figure}
                  </p>
                  <h3 className="mt-3 font-sans text-base font-semibold text-[#1A1A18]">
                    {metric.title}
                  </h3>
                </div>
                <p className="mt-3 text-sm leading-[1.65] text-[#5A5D52]">
                  {metric.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Structured 5R Editorial Strip */}
      <div className="border-b border-[#D5CFC3] bg-[#ECE8DF]/55">
        <div className="mx-auto grid max-w-[1360px] grid-cols-1 divide-y divide-[#D5CFC3] sm:grid-cols-2 md:grid-cols-5 md:divide-x md:divide-y-0">
          {FIVE_R_PRINCIPLES.map((step) => (
            <div key={step.num} className="px-4 py-5 sm:px-6">
              <p className="font-mono text-[11px] text-[#B85D3B]">
                Prinsip {step.num}
              </p>
              <p className="mt-1 font-serif text-lg font-medium text-[#1A1A18]">
                {step.title}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#5A5D52]">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
