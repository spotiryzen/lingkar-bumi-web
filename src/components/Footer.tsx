export function Footer() {
  return (
    <footer className="bg-[#ECE8DF] text-[#1A1A18]">
      <div className="mx-auto grid max-w-[1360px] grid-cols-1 divide-y divide-[#D5CFC3] md:grid-cols-12 md:divide-x md:divide-y-0">
        <div className="px-4 py-10 sm:px-6 md:col-span-5 lg:px-10">
          <p className="font-serif text-2xl font-semibold tracking-[-0.02em] text-[#1A1A18]">
            LINGKAR BUMI
          </p>
          <p className="mt-1 font-mono text-[11px] text-[#5A5D52]">
            EST. 2026 • ZERO-WASTE INITIATIVE
          </p>
          <p className="mt-4 max-w-sm text-xs leading-[1.7] text-[#5A5D52]">
            Gerakan warga, ruang belajar daur ulang rumah tangga, dan kurasi karya perajin
            upcycle Indonesia untuk memutus ketergantungan pada plastik sekali pakai.
          </p>
        </div>

        <div className="px-4 py-10 sm:px-6 md:col-span-3 lg:px-8">
          <p className="font-mono text-[11px] font-medium text-[#5A5D52]">Navigasi</p>
          <ul className="mt-4 space-y-2.5 text-sm text-[#1A1A18]">
            <li>
              <a href="#kampanye" className="hover:text-[#2D4F3E] hover:underline">
                Kampanye &amp; Manifesto
              </a>
            </li>
            <li>
              <a href="#edukasi" className="hover:text-[#2D4F3E] hover:underline">
                Edukasi &amp; Panduan DIY
              </a>
            </li>
            <li>
              <a href="#perlengkapan" className="hover:text-[#2D4F3E] hover:underline">
                Perlengkapan Wajib Kampanye
              </a>
            </li>
            <li>
              <a href="#kalkulator" className="hover:text-[#2D4F3E] hover:underline">
                Kalkulator Jejak Sampah
              </a>
            </li>
          </ul>
        </div>

        <div className="px-4 py-10 sm:px-6 md:col-span-4 lg:px-8">
          <p className="font-mono text-[11px] font-medium text-[#5A5D52]">
            Kontak &amp; Penjemputan
          </p>
          <div className="mt-4 space-y-3 text-xs leading-relaxed text-[#5A5D52]">
            <p className="text-sm font-medium text-[#1A1A18]">
              Kontak kami untuk koordinasi penjemputan sampah daur ulang
            </p>
            <p className="font-mono text-xs text-[#2D4F3E]">
              email :{' '}
              <a
                href="mailto:halo@lingkarbumi.id"
                className="underline underline-offset-4 hover:text-[#1A1A18]"
              >
                halo@lingkarbumi.id
              </a>
            </p>
          </div>
        </div>
      </div>

      <div className="border-t border-[#D5CFC3]">
        <div className="mx-auto flex max-w-[1360px] flex-col items-start justify-between gap-2 px-4 py-4 font-mono text-[11px] text-[#5A5D52] sm:flex-row sm:items-center sm:px-6 lg:px-10">
          <span>© 2026 Lingkar Bumi Indonesia. Dirancang untuk ekonomi sirkular.</span>
          <span>Semua metrik berbasis timbangan sortir mitra lokal.</span>
        </div>
      </div>
    </footer>
  );
}
