import { useState } from 'react';
import { Menu, MessageSquare, X } from 'lucide-react';
import { WebhookStatus } from '../types';

interface NavbarProps {
  webhookStatus: WebhookStatus;
  onOpenChatbot: () => void;
}

const NAV_LINKS = [
  { label: 'Kampanye', href: '#kampanye' },
  { label: 'Edukasi & Daur Ulang', href: '#edukasi' },
  { label: 'Perlengkapan Wajib', href: '#perlengkapan' },
  { label: 'Kalkulator Dampak', href: '#kalkulator' },
];

export function Navbar({ webhookStatus, onOpenChatbot }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const webhookStatusLabel =
    webhookStatus === 'online'
      ? 'Terhubung ke layanan obrolan'
      : webhookStatus === 'offline'
        ? 'Mode offline lokal'
        : 'Siap menjawab pertanyaan';

  const webhookDotColor =
    webhookStatus === 'online'
      ? 'bg-[#2D4F3E]'
      : webhookStatus === 'offline'
        ? 'bg-[#B85D3B]'
        : 'bg-[#ECE8DF]';

  return (
    <header className="sticky top-0 z-40 border-b border-[#D5CFC3] bg-[#F6F4EF]/95 backdrop-blur-xs">
      <div className="mx-auto flex h-16 max-w-[1360px] items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        {/* Left: Editorial Brand Mark */}
        <a
          href="#"
          className="flex items-baseline gap-3 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2D4F3E]"
        >
          <span className="font-serif text-lg font-semibold tracking-[-0.02em] text-[#1A1A18] sm:text-xl">
            LINGKAR BUMI
          </span>
          <span className="hidden font-mono text-[10px] tracking-[0.06em] text-[#5A5D52] xl:inline">
            EST. 2026 • ZERO-WASTE INITIATIVE
          </span>
        </a>

        {/* Center: Minimalist Anchor Links */}
        <nav
          aria-label="Navigasi utama"
          className="hidden items-center gap-7 lg:flex"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap shrink-0 text-[13px] font-medium text-[#5A5D52] underline-offset-4 transition-colors duration-150 hover:text-[#1A1A18] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2D4F3E]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right: Chat Minim Sampah Button + Mobile Menu */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onOpenChatbot}
            title={`Chat Minim Sampah — ${webhookStatusLabel}`}
            aria-label={`Buka Chat Minim Sampah (${webhookStatusLabel})`}
            className="inline-flex h-10 items-center gap-2 border border-[#1A1A18] bg-[#1A1A18] px-3.5 text-xs font-medium text-[#F6F4EF] transition-colors duration-150 hover:border-[#2D4F3E] hover:bg-[#2D4F3E] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2D4F3E]"
          >
            <span
              className={`h-2 w-2 rounded-full ${webhookDotColor}`}
              aria-hidden="true"
            />
            <MessageSquare className="h-3.5 w-3.5 stroke-[1.5]" aria-hidden="true" />
            <span>Chat Minim Sampah</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            className="inline-flex h-10 w-10 items-center justify-center border border-[#D5CFC3] text-[#1A1A18] transition-colors hover:border-[#1A1A18] lg:hidden cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="h-4 w-4 stroke-[1.5]" />
            ) : (
              <Menu className="h-4 w-4 stroke-[1.5]" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileMenuOpen && (
        <nav
          aria-label="Navigasi seluler"
          className="border-t border-[#D5CFC3] bg-[#F6F4EF] px-4 py-3 lg:hidden"
        >
          <p className="mb-2 font-mono text-[10px] tracking-[0.06em] text-[#5A5D52]">
            EST. 2026 • ZERO-WASTE INITIATIVE
          </p>
          <div className="flex flex-col divide-y divide-[#D5CFC3]">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-3 text-sm font-medium text-[#1A1A18] hover:text-[#2D4F3E]"
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
