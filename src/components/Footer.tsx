import { Calendar } from 'lucide-react';
import pmbuLogo from '../assets/images/mitra/PMBU.png';
import jogjalawkartaLogo from '../assets/images/mitra/PT Jogjalawkarta Legal Karya.png';
import mayongLogo from '../assets/images/mitra/RS PKU Muhammadiyah Mayong.png';
import pdhiLogo from '../assets/images/mitra/RSIY PDHI.png';
import { INSTITUTION_INFO, type PageRoute } from '../data/pbmuData';

interface FooterProps {
  onNavigate: (route: PageRoute) => void;
}

const FOOTER_LINKS: { label: string; route: PageRoute }[] = [
  { label: 'Beranda', route: '/' },
  { label: 'Tentang Program', route: '/tentang-program' },
  { label: 'Rangkaian Webinar', route: '/rangkaian-webinar' },
  { label: 'Buku', route: '/buku' },
  { label: 'Publikasi', route: '/publikasi' },
];

export function Footer({ onNavigate }: FooterProps) {
  function handleClick(e: React.MouseEvent, route: PageRoute) {
    e.preventDefault();
    onNavigate(route);
  }

  return (
    <footer className="bg-[#063B3D] text-white border-t border-white/10">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-6 pt-6 flex flex-wrap items-center gap-4">
        <div className="rounded-lg bg-white px-2 py-1">
          <img src={mayongLogo} alt="Logo RS PKU Muhammadiyah Mayong Jepara" className="h-10 w-auto max-w-36 object-contain" />
        </div>
        <div className="rounded-lg bg-white px-2 py-1">
          <img src={pdhiLogo} alt="Logo RS Islam Yogyakarta PDHI" className="h-10 w-auto max-w-36 object-contain" />
        </div>
        <div className="rounded-lg bg-white px-2 py-1">
          <img src={jogjalawkartaLogo} alt="Logo PT Jogjalawkarta Legal Karya" className="h-10 w-auto max-w-36 object-contain" />
        </div>
      </div>
      <div className="max-w-[1280px] mx-auto px-5 sm:px-6 py-7 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        {/* Left University & Program Lockup */}
        <div className="flex flex-wrap items-center gap-4">
          <div className="bg-white rounded-lg px-3 py-1.5 shadow-xs shrink-0">
            <img
              src="/assets/images/image_67a3b217.png"
              alt="Logo SiberMu Universitas Siber Muhammadiyah"
              referrerPolicy="no-referrer"
              className="h-7 sm:h-8 w-auto object-contain block"
            />
          </div>
          <div className="bg-white rounded-lg px-3 py-1.5 shadow-xs shrink-0">
            <img src={pmbuLogo} alt="Logo PMBU" className="h-7 sm:h-8 w-auto max-w-32 object-contain block" />
          </div>

          <span className="h-7 w-px bg-white/25 hidden sm:block" aria-hidden="true" />

          <div>
            <p className="font-display text-sm font-bold tracking-tight">
              <span className="text-white">IMPACT </span>
              <span className="text-[#EBB33A]">Talks </span>
              <span className="text-white">2026</span>
            </p>
            <p className="text-[11px] italic text-[#C5DFDA]">{INSTITUTION_INFO.tagline}</p>
          </div>
        </div>

        {/* Center Links */}
        <nav
          aria-label="Navigasi footer"
          className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#D7EFE9]"
        >
          {FOOTER_LINKS.map((link, idx) => (
            <span key={link.route} className="inline-flex items-center gap-4">
              <a
                href={link.route}
                onClick={(e) => handleClick(e, link.route)}
                className="hover:text-[#EBB33A] transition-colors whitespace-nowrap"
              >
                {link.label}
              </a>
              {idx < FOOTER_LINKS.length - 1 && (
                <span aria-hidden="true" className="text-white/25">
                  |
                </span>
              )}
            </span>
          ))}
        </nav>

        {/* Right Quick Registration CTA */}
        <div>
          <a
            href="/rangkaian-webinar"
            onClick={(e) => handleClick(e, '/rangkaian-webinar')}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#063B3D] bg-[#EBB33A] hover:bg-[#DFA52C] rounded-lg transition-colors whitespace-nowrap"
          >
            <Calendar className="w-3.5 h-3.5" />
            <span>Registrasi Peserta</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
