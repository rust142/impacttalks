import {
  BookOpen,
  Calendar,
  Coins,
  HeartPulse,
  Laptop,
  Mic,
  PlayCircle,
  Scale,
  Users,
} from 'lucide-react';
import type { SeriesId } from '../data/pbmuData';

interface HeroSectionProps {
  onSelectSeries: (id: SeriesId) => void;
  onExploreSeries: () => void;
  onLearnMore: () => void;
}

const HERO_PILLARS: {
  label: string;
  seriesId: SeriesId;
  icon: typeof Laptop;
}[] = [
  {
    label: 'Literasi Digital',
    seriesId: 'series-01',
    icon: Laptop,
  },
  {
    label: 'Literasi Keuangan',
    seriesId: 'series-02',
    icon: Coins,
  },
  {
    label: 'Kesehatan Masyarakat',
    seriesId: 'series-03',
    icon: HeartPulse,
  },
  {
    label: 'Perlindungan Hukum',
    seriesId: 'series-03',
    icon: Scale,
  },
];

export function HeroSection({ onSelectSeries, onExploreSeries, onLearnMore }: HeroSectionProps) {
  return (
    <section id="beranda" className="border-b border-[#D7E2DF]">
      {/* Dark Teal Split Hero with Webinar Illustration & Curved Gold Arc */}
      <div className="relative bg-[#063B3D] overflow-hidden">
        {/* Desktop Right-Side White Canvas + Curved Teal/Gold Transition */}
        <div className="hidden lg:block absolute inset-y-0 right-0 w-[55%] bg-white">
          {/* Curved Left Edge Mask + Gold Ribbon */}
          <svg
            viewBox="0 0 180 500"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="absolute inset-y-0 -left-px h-full w-28 xl:w-36 pointer-events-none z-10"
          >
            <path d="M0,0 L125,0 Q30,250 115,500 L0,500 Z" fill="#063B3D" />
            <path d="M115,0 Q20,250 105,500 L132,500 Q47,250 142,0 Z" fill="#EBB33A" />
          </svg>

          {/* Subtle Dot Grid Accent Top Right */}
          <div
            aria-hidden="true"
            className="absolute top-6 right-8 grid grid-cols-4 gap-2 opacity-65"
          >
            {Array.from({ length: 12 }).map((_, i) => (
              <span key={i} className="w-1.5 h-1.5 rounded-full bg-[#EBB33A]" />
            ))}
          </div>
        </div>

        {/* Main Hero Content Container */}
        <div className="max-w-[1280px] mx-auto px-5 sm:px-6 relative z-10 py-10 lg:py-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-6 space-y-4">
              <p className="text-xs font-medium tracking-wider text-[#9FD5C9] uppercase">
                PBMU USM 2026
              </p>

              <h1
                className="font-display font-bold tracking-tight leading-[1.05]"
                style={{ fontSize: 'clamp(2.3rem, 4.1vw, 3.4rem)' }}
              >
                <span className="text-white">IMPACT </span>
                <span className="text-[#F2B533]">Talks </span>
                <span className="text-white">2026</span>
              </h1>

              <p className="italic text-base sm:text-lg font-medium text-[#D7EFE9]">
                From Knowledge to Community Impact
              </p>

              <p className="font-display text-xl sm:text-2xl font-semibold text-white leading-snug text-balance max-w-[34ch]">
                Masyarakat Cerdas, Sehat, dan Berdaya di Era Digital
              </p>

              <p className="text-sm sm:text-[15px] text-[#CFE7E2] leading-relaxed max-w-[52ch]">
                Rangkaian webinar edukatif lintas disiplin yang menghadirkan kolaborasi mahasiswa,
                akademisi, praktisi, dan masyarakat untuk berbagi pengetahuan, solusi, dan
                inspirasi bagi perubahan sosial.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={onExploreSeries}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#063B3D] bg-[#EBB33A] hover:bg-[#DFA52C] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Lihat Rangkaian Webinar</span>
                </button>

                <button
                  type="button"
                  onClick={onLearnMore}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white border border-white/60 hover:bg-white/10 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <PlayCircle className="w-4 h-4" />
                  <span>Tentang Program</span>
                </button>
              </div>
            </div>

            {/* Right Column: Pillar Cards + Uploaded Webinar Illustration */}
            <div className="lg:col-span-6 lg:pl-14 xl:pl-16 flex flex-col gap-4">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {HERO_PILLARS.map((pillar) => {
                  const Icon = pillar.icon;
                  return (
                    <button
                      key={pillar.label}
                      type="button"
                      onClick={() => onSelectSeries(pillar.seriesId)}
                      className="bg-white hover:bg-[#F5FAF8] rounded-xl p-2.5 shadow-sm border border-[#DCE3E0] flex flex-col items-center text-center gap-1.5 transition-transform hover:-translate-y-0.5 cursor-pointer"
                    >
                      <span className="w-8 h-8 rounded-lg bg-[#E8F5F2] flex items-center justify-center text-[#09524B]">
                        <Icon className="w-4 h-4" />
                      </span>
                      <span className="text-[11px] font-semibold text-[#142624] leading-tight">
                        {pillar.label}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="rounded-2xl lg:rounded-none bg-white p-3 lg:p-0 overflow-hidden flex items-center justify-center">
                <img
                  src="/assets/images/image_4d45d5f6.png"
                  alt="Ilustrasi diskusi webinar daring interaktif IMPACT Talks 2026"
                  referrerPolicy="no-referrer"
                  className="w-full max-w-[460px] h-auto max-h-[280px] sm:max-h-[300px] object-contain block mx-auto"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 5-Item Key Program Highlights Bar */}
      <div className="bg-[#EAF1EF]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-6 py-4 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 lg:gap-0 lg:divide-x lg:divide-[#C9D8D4]">
          <div className="flex items-center gap-3 lg:pr-5">
            <Calendar className="w-6 h-6 text-[#0B5C54] shrink-0" />
            <div>
              <p className="font-display text-lg font-bold text-[#083D45] leading-none tabular-nums">
                3
              </p>
              <p className="mt-1 text-xs font-medium text-[#3F4742]">Series Webinar</p>
            </div>
          </div>

          <div className="flex items-center gap-3 lg:px-5">
            <Users className="w-6 h-6 text-[#0B5C54] shrink-0" />
            <div>
              <p className="font-display text-lg font-bold text-[#083D45] leading-none tabular-nums">
                11
              </p>
              <p className="mt-1 text-xs font-medium text-[#3F4742]">Mahasiswa Pembicara</p>
            </div>
          </div>

          <div className="flex items-center gap-3 lg:px-5">
            <Mic className="w-6 h-6 text-[#0B5C54] shrink-0" />
            <div>
              <p className="font-display text-lg font-bold text-[#083D45] leading-none tabular-nums">
                3
              </p>
              <p className="mt-1 text-xs font-medium text-[#3F4742]">Narasumber Eksternal</p>
            </div>
          </div>

          <div className="flex items-center gap-3 lg:px-5">
            <BookOpen className="w-6 h-6 text-[#0B5C54] shrink-0" />
            <div>
              <p className="font-display text-lg font-bold text-[#083D45] leading-none tabular-nums">
                1
              </p>
              <p className="mt-1 text-xs font-medium text-[#3F4742]">Buku Kolaboratif</p>
            </div>
          </div>

          <div className="flex items-center gap-3 lg:pl-5 col-span-2 sm:col-span-1">
            <Users className="w-6 h-6 text-[#0B5C54] shrink-0" />
            <div>
              <p className="font-display text-sm font-bold text-[#083D45] leading-tight">
                Terbuka untuk
              </p>
              <p className="text-xs font-medium text-[#3F4742]">Masyarakat Umum</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
