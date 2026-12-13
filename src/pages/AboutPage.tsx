import {
  BookOpen,
  ChevronRight,
  GraduationCap,
  Home,
  Landmark,
  Layers,
  Monitor,
  Users,
} from 'lucide-react';
import { SeriesShowcaseGrid } from '../components/SeriesShowcaseGrid';
import type { PageRoute, SeriesId } from '../data/pbmuData';

interface AboutPageProps {
  onNavigate: (route: PageRoute, seriesId?: SeriesId) => void;
}

const PROGRAM_GOALS = [
  {
    no: '01',
    text: 'Meningkatkan literasi masyarakat di bidang digital, keuangan, kesehatan, dan hukum.',
  },
  {
    no: '02',
    text: 'Memberikan ruang implementasi keilmuan bagi mahasiswa.',
  },
  {
    no: '03',
    text: 'Menguatkan kolaborasi lintas program studi.',
  },
  {
    no: '04',
    text: 'Menghasilkan materi edukasi yang bermanfaat bagi masyarakat.',
  },
  {
    no: '05',
    text: 'Menyusun buku kolaboratif berdasarkan topik kegiatan.',
  },
  {
    no: '06',
    text: 'Mendukung peran perguruan tinggi dalam pemberdayaan masyarakat.',
  },
];

const PROGRAM_BENEFITS = [
  {
    title: 'Bagi Masyarakat',
    description: 'Meningkatkan pengetahuan, keterampilan, dan literasi praktis.',
    icon: Users,
  },
  {
    title: 'Bagi Mahasiswa',
    description: 'Mengasah kompetensi, komunikasi publik, kerja sama tim, dan kepemimpinan.',
    icon: GraduationCap,
  },
  {
    title: 'Bagi Universitas',
    description: 'Memperkuat peran pengabdian kepada masyarakat dan jejaring kolaborasi.',
    icon: Landmark,
  },
];

const ACTIVITY_CONCEPTS = [
  {
    label: 'Bentuk:',
    value: 'Webinar daring (Zoom Meeting)',
    icon: Monitor,
  },
  {
    label: 'Jumlah:',
    value: '3 seri webinar',
    icon: Layers,
  },
  {
    label: 'Pembicara:',
    value: '11 mahasiswa & 3 narasumber eksternal',
    icon: Users,
  },
  {
    label: 'Luaran:',
    value: 'Buku kolaboratif, rekaman webinar, dan materi edukasi',
    icon: BookOpen,
  },
];

function BullseyeTargetIllustration() {
  return (
    <svg
      width="74"
      height="74"
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="shrink-0"
    >
      <circle cx="38" cy="42" r="28" fill="#EBB33A" />
      <circle cx="38" cy="42" r="20" fill="#FFFFFF" />
      <circle cx="38" cy="42" r="13" fill="#EBB33A" />
      <circle cx="38" cy="42" r="6" fill="#09524B" />
      <path d="M40 40 L68 12" stroke="#083D45" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M68 12 L59 13 L67 21 Z" fill="#09524B" />
      <path d="M38 42 L43 34 L46 39 Z" fill="#083D45" />
    </svg>
  );
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div className="bg-white">
      {/* Dark Teal Page Header Banner */}
      <section className="relative bg-[#063B3D] overflow-hidden border-b border-[#0B5C54]">

        <div className="max-w-[1280px] mx-auto px-5 sm:px-6 relative z-10 py-8 lg:py-11">
          <div className="max-w-xl space-y-3">
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-[#CBE5DE]">
              <button
                type="button"
                onClick={() => onNavigate('/')}
                className="inline-flex items-center gap-1.5 hover:text-[#F2B533] transition-colors cursor-pointer"
              >
                <Home className="w-3.5 h-3.5" />
                <span>Beranda</span>
              </button>
              <ChevronRight className="w-3.5 h-3.5 text-[#8AB8AF]" />
              <span className="font-semibold text-white">Tentang Program</span>
            </nav>

            <div className="flex items-center gap-3">
              <span className="w-1.5 h-8 rounded-full bg-[#EBB33A]" aria-hidden="true" />
              <h1 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
                Tentang Program
              </h1>
            </div>

            <p className="text-sm sm:text-[15px] text-[#D7EFE9] leading-relaxed max-w-[46ch]">
              Mengenal lebih dekat IMPACT Talks 2026, program pengabdian berbasis masyarakat
              Universitas Siber Muhammadiyah.
            </p>
          </div>
        </div>
      </section>

      {/* Row 1: Apa itu IMPACT Talks? + Illustration | Tujuan Program (01–06) */}
      <section className="py-10 lg:py-12 border-b border-[#E3E0D6]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Intro + Flat Webinar Illustration */}
            <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              <div className="md:col-span-6 space-y-3.5">
                <div className="flex items-center gap-2.5">
                  <span className="w-1 h-5 rounded-full bg-[#EBB33A]" aria-hidden="true" />
                  <h2 className="font-display text-xl font-bold text-[#083D45]">
                    Apa itu IMPACT Talks?
                  </h2>
                </div>
                <p className="text-sm text-[#3F4742] leading-relaxed">
                  IMPACT Talks 2026 adalah program Pengabdian Berbasis Masyarakat (PBMU) Universitas
                  Siber Muhammadiyah yang diselenggarakan dalam bentuk rangkaian webinar edukatif
                  lintas disiplin. Program ini menghadirkan kolaborasi mahasiswa, akademisi,
                  praktisi, dan masyarakat untuk berbagi pengetahuan, solusi, dan inspirasi dalam
                  mewujudkan masyarakat yang cerdas, sehat, dan berdaya di era digital.
                </p>
              </div>

              <div className="md:col-span-6 flex justify-center">
                <img
                  src="/assets/images/image_2228b1e8.png"
                  alt="Ilustrasi laptop sesi webinar daring interaktif IMPACT Talks 2026"
                  referrerPolicy="no-referrer"
                  className="w-full max-w-[360px] h-auto rounded-2xl border border-[#D4E3DF] shadow-xs object-cover"
                />
              </div>
            </div>

            {/* Right Tujuan Program 01–06 */}
            <div className="lg:col-span-5 space-y-4 lg:border-l lg:border-[#E3E0D6] lg:pl-8">
              <div className="flex items-center gap-2.5">
                <span className="w-1 h-5 rounded-full bg-[#EBB33A]" aria-hidden="true" />
                <h2 className="font-display text-xl font-bold text-[#083D45]">Tujuan Program</h2>
              </div>

              <ol className="space-y-2.5">
                {PROGRAM_GOALS.map((goal) => (
                  <li key={goal.no} className="flex items-start gap-3">
                    <span className="inline-flex items-center justify-center w-8 h-6 rounded-full bg-[#D8ECE7] text-[#09524B] font-mono text-xs font-bold tabular-nums shrink-0 mt-0.5">
                      {goal.no}
                    </span>
                    <span className="text-sm text-[#2A302C] leading-snug">{goal.text}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* Row 2: Filosofi IMPACT Talks | Manfaat Program | Konsep Kegiatan */}
      <section className="py-10 lg:py-12 border-b border-[#E3E0D6]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Filosofi Card */}
            <div className="lg:col-span-3 bg-[#EAF4F1] border border-[#D4E6E0] rounded-xl p-5 flex flex-col justify-between gap-4">
              <div className="space-y-3">
                <div className="flex items-center gap-2.5">
                  <span className="w-1 h-5 rounded-full bg-[#EBB33A]" aria-hidden="true" />
                  <h2 className="font-display text-lg font-bold text-[#083D45]">
                    Filosofi IMPACT Talks
                  </h2>
                </div>

                <div className="flex items-center justify-between gap-3">
                  <p className="font-display italic text-base font-bold text-[#083D45] leading-snug">
                    From Knowledge to Community Impact
                  </p>
                  <BullseyeTargetIllustration />
                </div>
              </div>

              <p className="text-xs sm:text-sm text-[#3F4742] leading-relaxed">
                Mengubah pengetahuan akademik menjadi edukasi praktis yang memberikan manfaat nyata
                bagi masyarakat.
              </p>
            </div>

            {/* Manfaat Program (3 Columns) */}
            <div className="lg:col-span-5 bg-white border border-[#E3E0D6] rounded-xl p-5 flex flex-col justify-between">
              <div className="flex items-center gap-2.5 mb-4">
                <span className="w-1 h-5 rounded-full bg-[#EBB33A]" aria-hidden="true" />
                <h2 className="font-display text-lg font-bold text-[#083D45]">Manfaat Program</h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[#E3E0D6] flex-1">
                {PROGRAM_BENEFITS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="py-3 sm:py-0 sm:px-3.5 first:pt-0 first:sm:pl-0 last:pb-0 last:sm:pr-0 flex flex-col items-center text-center"
                    >
                      <span className="w-10 h-10 rounded-full bg-[#E8F5F2] text-[#09524B] flex items-center justify-center mb-2.5">
                        <Icon className="w-5 h-5" />
                      </span>
                      <h3 className="font-display text-sm font-bold text-[#083D45]">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-xs text-[#4A524D] leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Konsep Kegiatan */}
            <div className="lg:col-span-4 bg-[#EAF4F1] border border-[#D4E6E0] rounded-xl p-5 flex flex-col justify-between">
              <div className="flex items-center gap-2.5 mb-3">
                <span className="w-1 h-5 rounded-full bg-[#EBB33A]" aria-hidden="true" />
                <h2 className="font-display text-lg font-bold text-[#083D45]">Konsep Kegiatan</h2>
              </div>

              <dl className="divide-y divide-[#D4E6E0] text-xs sm:text-sm">
                {ACTIVITY_CONCEPTS.map((row) => {
                  const Icon = row.icon;
                  return (
                    <div key={row.label} className="py-2.5 first:pt-1 last:pb-0 flex items-start gap-3">
                      <Icon className="w-4 h-4 text-[#09524B] shrink-0 mt-0.5" />
                      <div className="leading-snug">
                        <dt className="inline font-bold text-[#083D45] mr-1">{row.label}</dt>
                        <dd className="inline text-[#2A302C]">{row.value}</dd>
                      </div>
                    </div>
                  );
                })}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* Row 3: Rangkaian Kegiatan Webinar */}
      <section className="py-10 lg:py-12">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-6">
          <div className="flex items-center gap-2.5 mb-5">
            <span className="w-1 h-5 rounded-full bg-[#EBB33A]" aria-hidden="true" />
            <h2 className="font-display text-xl font-bold text-[#083D45]">
              Rangkaian Kegiatan Webinar
            </h2>
          </div>

          <SeriesShowcaseGrid onSelectSeries={(id) => onNavigate('/rangkaian-webinar', id)} />
        </div>
      </section>

      {/* Bottom Quote Banner */}
      <section className="relative bg-[#063B3D] overflow-hidden py-5 px-5 sm:px-6">
        <div
          aria-hidden="true"
          className="hidden sm:block absolute left-0 inset-y-0 w-28 bg-[#0B666D] rounded-r-full -translate-x-10 opacity-70"
        />
        <div
          aria-hidden="true"
          className="hidden sm:block absolute right-0 inset-y-0 w-28 bg-[#EBB33A] rounded-l-full translate-x-12 opacity-90"
        />
        <div className="max-w-[1100px] mx-auto relative z-10 flex items-center justify-center gap-4 text-center">
          <span className="hidden md:block flex-1 h-px bg-[#EBB33A]/55" aria-hidden="true" />
          <p className="font-display italic text-base sm:text-xl font-semibold text-white">
            <span className="text-[#EBB33A] mr-2">&ldquo;</span>
            Masyarakat Cerdas, Sehat, dan Berdaya di Era Digital
            <span className="text-[#EBB33A] ml-2">&rdquo;</span>
          </p>
          <span className="hidden md:block flex-1 h-px bg-[#EBB33A]/55" aria-hidden="true" />
        </div>
      </section>
    </div>
  );
}
