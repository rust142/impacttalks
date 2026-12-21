import {
  ArrowRight,
  BookOpen,
  Check,
  ClipboardList,
  FileText,
  Megaphone,
  MonitorPlay,
  PlaySquare,
} from 'lucide-react';
import { HeroSection } from '../components/HeroSection';
import { SeriesShowcaseGrid } from '../components/SeriesShowcaseGrid';
import { SITE_MEDIA, type PageRoute, type SeriesId } from '../data/pbmuData';

interface HomePageProps {
  onNavigate: (route: PageRoute, seriesId?: SeriesId) => void;
}

const TIMELINE_STEPS = [
  {
    label: 'Persiapan',
    date: '(8 – 21 Okt 2026)',
    startDate: '2026-10-08',
    endDate: '2026-10-21',
    icon: ClipboardList,
  },
  {
    label: 'Publikasi',
    date: '(22 Nov – 5 Des 2026)',
    startDate: '2026-11-22',
    endDate: '2026-12-05',
    icon: Megaphone,
  },
  {
    label: 'Pelaksanaan Webinar',
    date: '(6, 12, 20 Des 2026)',
    startDate: '2026-12-06',
    endDate: '2026-12-20',
    icon: MonitorPlay,
  },
  {
    label: 'Penyusunan Buku',
    date: '(Des 2026 – Jan 2027)',
    startDate: '2026-12-21',
    endDate: '2027-01-26',
    icon: FileText,
  },
  {
    label: 'Pelaporan',
    date: '(s.d. 27 Jan 2027)',
    startDate: '2027-01-27',
    endDate: '2027-01-27',
    icon: Check,
  },
];

function getCurrentWibDate() {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Jakarta',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(new Date());
  const part = (type: string) => parts.find((item) => item.type === type)?.value ?? '';
  return `${part('year')}-${part('month')}-${part('day')}`;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const today = getCurrentWibDate();

  return (
    <div className="bg-white">
      <HeroSection
        onSelectSeries={(id) => onNavigate('/rangkaian-webinar', id)}
        onExploreSeries={() => onNavigate('/rangkaian-webinar')}
        onLearnMore={() => onNavigate('/tentang-program')}
      />

      {/* Middle Row: Tentang IMPACT Talks + 3 Rangkaian Webinar Cards */}
      <section className="border-b border-[#E3E0D6] py-10 lg:py-12">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Intro Column */}
            <div className="lg:col-span-4 space-y-4">
              <div className="flex items-center gap-2.5">
                <h2 className="font-display text-xl font-bold text-[#083D45]">
                  Tentang IMPACT Talks
                </h2>
              </div>

              <p className="text-sm text-[#3F4742] leading-relaxed">
                IMPACT Talks 2026 merupakan program Pengabdian Berbasis Masyarakat (PBMU)
                Universitas Siber Muhammadiyah yang menghadirkan rangkaian webinar tiga seri dengan
                tema literasi digital, keuangan dan kewirausahaan, serta kesehatan dan hukum.
              </p>

              <button
                type="button"
                onClick={() => onNavigate('/tentang-program')}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#083D45] border border-[#083D45]/45 hover:bg-[#083D45] hover:text-white rounded-full transition-colors cursor-pointer"
              >
                <span>Selengkapnya</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Right 3 Series Cards */}
            <div className="lg:col-span-8">
              <div className="flex items-center justify-between gap-4 mb-4">
                <div className="flex items-center gap-2.5">
                  <h2 className="font-display text-xl font-bold text-[#083D45]">
                    Rangkaian Webinar
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={() => onNavigate('/rangkaian-webinar')}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-[#142624] bg-[#F2F1EC] hover:bg-[#E7E4DC] border border-[#D8D4C8] rounded-full transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Lihat Semua</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <SeriesShowcaseGrid
                onSelectSeries={(id) => onNavigate('/rangkaian-webinar', id)}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Row: Output Kegiatan + Timeline Kegiatan + Buku IMPACT Talks 2026 */}
      <section className="py-10 lg:py-12">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Output Kegiatan */}
            <div className="lg:col-span-3 space-y-4">
              <div className="flex items-center gap-2.5">
                <h2 className="font-display text-lg font-bold text-[#083D45]">Output Kegiatan</h2>
              </div>

              <div className="space-y-3">
                <button
                  type="button"
                  onClick={() => onNavigate('/buku')}
                  className="w-full text-left flex items-start gap-3 p-2 -mx-2 rounded-lg hover:bg-[#F2F1EC] transition-colors cursor-pointer"
                >
                  <span className="w-9 h-9 rounded-lg bg-[#E8F5F2] text-[#09524B] flex items-center justify-center shrink-0">
                    <BookOpen className="w-4 h-4" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-[#141816]">Buku Kolaboratif</p>
                    <p className="text-xs text-[#57615B]">Kumpulan tulisan dari 11 mahasiswa</p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('/publikasi')}
                  className="w-full text-left flex items-start gap-3 p-2 -mx-2 rounded-lg hover:bg-[#F2F1EC] transition-colors cursor-pointer"
                >
                  <span className="w-9 h-9 rounded-lg bg-[#E8F5F2] text-[#09524B] flex items-center justify-center shrink-0">
                    <PlaySquare className="w-4 h-4" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-[#141816]">Rekaman Webinar</p>
                    <p className="text-xs text-[#57615B]">Tiga seri webinar edukatif</p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('/buku')}
                  className="w-full text-left flex items-start gap-3 p-2 -mx-2 rounded-lg hover:bg-[#F2F1EC] transition-colors cursor-pointer"
                >
                  <span className="w-9 h-9 rounded-lg bg-[#E8F5F2] text-[#09524B] flex items-center justify-center shrink-0">
                    <FileText className="w-4 h-4" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-[#141816]">Materi Edukasi</p>
                    <p className="text-xs text-[#57615B]">Infografik dan panduan praktis</p>
                  </div>
                </button>
              </div>
            </div>

            {/* Timeline Kegiatan */}
            <div className="lg:col-span-5 space-y-5">
              <div className="flex items-center gap-2.5">
                <h2 className="font-display text-lg font-bold text-[#083D45]">
                  Timeline Kegiatan
                </h2>
              </div>

              <div className="relative pt-1">
                <div
                  aria-hidden="true"
                  className="hidden sm:block absolute top-6 left-8 right-8 h-0.5 bg-[#D4E2DD]"
                />

                <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 sm:gap-2 relative z-10">
                  {TIMELINE_STEPS.map((step) => {
                    const Icon = step.icon;
                    const isActive = today >= step.startDate && today <= step.endDate;
                    return (
                      <div key={step.label} aria-current={isActive ? 'step' : undefined} className="flex flex-col items-center text-center">
                        <span
                          className={`w-10 h-10 rounded-full flex items-center justify-center border-2 ${isActive
                            ? 'bg-[#EBB33A] border-[#F6D68A] text-white shadow-xs'
                            : 'bg-[#D7EBE5] border-white text-[#09524B]'
                            }`}
                        >
                          <Icon className="w-4 h-4" />
                        </span>
                        <p className="mt-2.5 text-xs font-bold text-[#142624] leading-tight">
                          {step.label}
                        </p>
                        <p className="mt-0.5 text-[11px] text-[#57615B] leading-tight tabular-nums">
                          {step.date}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right Book Showcase Card */}
            <div className="lg:col-span-4">
              <div className="bg-[#F3F5F4] border border-[#E3E0D6] rounded-xl p-5 flex items-center gap-5">
                <div className="relative shrink-0 w-24 sm:w-28 py-2 pl-1">
                  <div
                    aria-hidden="true"
                    className="absolute bottom-1 left-2 right-0 h-3 rounded-sm bg-[#D9B664] border border-[#B99645]/40"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute bottom-2.5 left-1 right-1 h-3 rounded-sm bg-[#E5C97B] border border-[#B99645]/40"
                  />
                  <div className="relative rounded-md overflow-hidden border border-[#083D45]/30 shadow-md transform -rotate-3 bg-[#083D45] aspect-[2/3]">
                    <img
                      src={SITE_MEDIA.bookCover.imageUrl}
                      alt={SITE_MEDIA.bookCover.imageAlt}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-contain"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-white/95 px-2 py-1 flex items-center justify-center border-t border-[#E3E0D6]">
                      <img
                        src="/assets/images/image_67a3b217.png"
                        alt="Logo SiberMu"
                        referrerPolicy="no-referrer"
                        className="h-3.5 w-auto object-contain"
                      />
                    </div>
                  </div>
                </div>

                <div className="min-w-0 space-y-2.5">
                  <h2 className="font-display text-lg font-bold text-[#083D45] leading-snug">
                    Buku IMPACT Talks 2026
                  </h2>
                  <p className="text-xs text-[#4A524D] leading-relaxed">
                    Kumpulan gagasan dan solusi mahasiswa untuk masyarakat.
                  </p>
                  <button
                    type="button"
                    onClick={() => onNavigate('/buku')}
                    className="inline-flex items-center px-4 py-2 text-xs font-semibold text-white bg-[#DFA52C] hover:bg-[#C9911D] rounded-full transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>Segera Terbit</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
