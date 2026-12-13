import { Calendar, Menu, X } from 'lucide-react';
import { useState } from 'react';
import type { PageRoute } from '../data/pbmuData';

interface NavbarProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
}

const NAV_ITEMS: { label: string; route: PageRoute }[] = [
  { label: 'Beranda', route: '/' },
  { label: 'Tentang Program', route: '/tentang-program' },
  { label: 'Rangkaian Webinar', route: '/rangkaian-webinar' },
  { label: 'Pembicara', route: '/pembicara' },
  { label: 'Team Project', route: '/team-project' },
  { label: 'Buku', route: '/buku' },
  { label: 'Publikasi', route: '/publikasi' },
];

export function Navbar({ currentRoute, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  function handleNavClick(e: React.MouseEvent, route: PageRoute) {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(route);
  }

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-[#E3E0D6]">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-6 h-[72px] flex items-center justify-between gap-4 xl:gap-6">
        {/* Left University Logo & Program Lockup */}
        <a
          href="/"
          onClick={(e) => handleNavClick(e, '/')}
          className="flex items-center gap-3 shrink-0"
        >
          <img
            src="/assets/images/image_67a3b217.png"
            alt="Logo SiberMu Universitas Siber Muhammadiyah"
            referrerPolicy="no-referrer"
            className="h-8 sm:h-9 w-auto object-contain shrink-0"
          />

          <span className="h-7 w-px bg-[#0B3B36]/25 hidden sm:block" aria-hidden="true" />

          <span className="hidden sm:inline-flex items-baseline gap-1 font-display text-[18px] xl:text-[19px] font-bold tracking-tight whitespace-nowrap">
            <span className="text-[#0B3B36]">IMPACT</span>
            <span className="text-[#D49B38]">Talks</span>
            <span className="text-[#0B3B36]">2026</span>
          </span>
        </a>

        {/* Center Multi-page Navigation */}
        <nav
          aria-label="Navigasi utama"
          className="hidden lg:flex items-center gap-6 text-[13px]"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = currentRoute === item.route;
            return (
              <a
                key={item.route}
                href={item.route}
                onClick={(e) => handleNavClick(e, item.route)}
                aria-current={isActive ? 'page' : undefined}
                className={`py-1.5 border-b-2 transition-colors whitespace-nowrap shrink-0 ${isActive
                  ? 'font-semibold text-[#0B3B36] border-[#D49B38]'
                  : 'font-medium text-[#4A524D] border-transparent hover:text-[#0B3B36]'
                  }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Right Primary Pill Action + Mobile Menu */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="/rangkaian-webinar"
            onClick={(e) => handleNavClick(e, '/rangkaian-webinar')}
            className="hidden sm:inline-flex items-center justify-center gap-2 px-5 py-2.5 text-[13px] font-semibold text-white bg-[#09524B] hover:bg-[#073E38] rounded-lg transition-colors whitespace-nowrap shrink-0"
          >
            <Calendar className="w-4 h-4" />
            <span>Registrasi</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Tutup menu' : 'Buka menu'}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 text-[#0B3B36] hover:bg-[#F2F1EC] rounded-md transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-[#E3E0D6] bg-white px-6 py-4 space-y-3">
          <nav className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = currentRoute === item.route;
              return (
                <a
                  key={item.route}
                  href={item.route}
                  onClick={(e) => handleNavClick(e, item.route)}
                  className={`py-2.5 px-3 rounded-md text-sm ${isActive
                    ? 'font-semibold text-[#0B3B36] bg-[#F2F1EC]'
                    : 'font-medium text-[#3F4742] hover:bg-[#FAF9F6]'
                    }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
          <a
            href="/rangkaian-webinar"
            onClick={(e) => handleNavClick(e, '/rangkaian-webinar')}
            className="flex items-center justify-center gap-2 w-full py-2.5 px-4 text-sm font-semibold text-white bg-[#09524B] rounded-lg"
          >
            <Calendar className="w-4 h-4" />
            <span>Registrasi</span>
          </a>
        </div>
      )}
    </header>
  );
}
