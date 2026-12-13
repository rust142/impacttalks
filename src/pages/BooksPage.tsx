import {
  BookOpen,
  Calendar,
  Check,
  ChevronRight,
  Home,
  Layers,
  Library,
  Lightbulb,
  Share2,
  Users,
} from 'lucide-react';
import { useState } from 'react';
import { SITE_MEDIA, type PageRoute } from '../data/pbmuData';

interface BooksPageProps {
  onNavigate: (route: PageRoute) => void;
}

interface ChapterItem {
  bab: string;
  title: string;
  author: string;
}

interface BookPart {
  partLabel: string;
  title: string;
  babCountLabel: string;
  headerBg: string;
  badgeClass: string;
  bodyBg: string;
  bodyBorder: string;
  dividerClass: string;
  babPillClass: string;
  chapters: ChapterItem[];
}

const BOOK_PARTS: BookPart[] = [
  {
    partLabel: 'Bagian I',
    title: 'Literasi dan Pemberdayaan Digital',
    babCountLabel: '4 Bab',
    headerBg: 'bg-[#064E53]',
    badgeClass: 'bg-white text-[#064E53]',
    bodyBg: 'bg-[#FAFBFB]',
    bodyBorder: 'border-[#DCE3E0]',
    dividerClass: 'divide-[#E6ECEA]',
    babPillClass: 'bg-[#E3EFEC] text-[#064E53]',
    chapters: [
      {
        bab: 'Bab 1',
        title: 'Pemanfaatan AI secara Bijak untuk Kehidupan Sehari-hari',
        author: 'Agung Maulana Malik',
      },
      {
        bab: 'Bab 2',
        title: 'Melindungi Data Pribadi di Era Digital',
        author: 'Andang Kirmawan',
      },
      {
        bab: 'Bab 3',
        title: 'Pemanfaatan Ruang Digital sebagai Daya Ungkit UMKM Lokal',
        author: 'Agus Widiyanto',
      },
      {
        bab: 'Bab 4',
        title: 'Memanfaatkan Layanan Digital untuk Produktivitas Masyarakat',
        author: 'Leonando Prastiko',
      },
    ],
  },
  {
    partLabel: 'Bagian II',
    title: 'Literasi Keuangan dan Kemandirian Ekonomi',
    babCountLabel: '4 Bab',
    headerBg: 'bg-[#D99B26]',
    badgeClass: 'bg-white text-[#8C5E08]',
    bodyBg: 'bg-[#FDF8EC]',
    bodyBorder: 'border-[#EFE2C3]',
    dividerClass: 'divide-[#EFE3C6]',
    babPillClass: 'bg-[#F5E4BC] text-[#7D560A]',
    chapters: [
      {
        bab: 'Bab 5',
        title: 'Pencatatan Keuangan Sederhana untuk Keluarga dan Usaha',
        author: 'Rizal Ode',
      },
      {
        bab: 'Bab 6',
        title: 'Mengenali Bank Digital yang Aman dan Risiko Investasi di Era Digital',
        author: 'Edwin Cahyo Putranto',
      },
      {
        bab: 'Bab 7',
        title: 'Langkah Praktis Memulai dan Mengelola Usaha Kecil',
        author: 'Anita Rahayu',
      },
      {
        bab: 'Bab 8',
        title: 'Strategi Pemasaran Digital bagi Pelaku UMKM',
        author: 'Maman Rosmana',
      },
    ],
  },
  {
    partLabel: 'Bagian III',
    title: 'Literasi Kesehatan dan Perlindungan Hukum',
    babCountLabel: '3 Bab',
    headerBg: 'bg-[#0B6A5E]',
    badgeClass: 'bg-white text-[#0B6A5E]',
    bodyBg: 'bg-[#F3FAF7]',
    bodyBorder: 'border-[#D4E6DF]',
    dividerClass: 'divide-[#DDECE6]',
    babPillClass: 'bg-[#DCF0E8] text-[#085348]',
    chapters: [
      {
        bab: 'Bab 9',
        title: 'Memahami Hak dan Kewajiban Peserta JKN',
        author: 'Muhammad Rafli Rivaldi',
      },
      {
        bab: 'Bab 10',
        title: 'Perlindungan Hukum bagi Pasien dan Pengguna Layanan Kesehatan',
        author: 'Febi Rahmat',
      },
      {
        bab: 'Bab 11',
        title: 'Mekanisme Pengaduan dan Penyelesaian Sengketa Pelayanan Kesehatan',
        author: 'Hafidz Choiron Ahmad',
      },
    ],
  },
];

const BOOK_ABOUT_POINTS = [
  {
    icon: BookOpen,
    text: 'Rangkaian materi edukatif berbasis kebutuhan masyarakat.',
  },
  {
    icon: Lightbulb,
    text: 'Berisi solusi praktis dan contoh penerapan di kehidupan sehari-hari.',
  },
  {
    icon: Share2,
    text: 'Ditulis lintas disiplin: teknologi, ekonomi, manajemen, kesehatan, dan hukum.',
  },
  {
    icon: Users,
    text: 'Luaran program pengabdian untuk memperluas dampak literasi masyarakat.',
  },
];

const BOOK_TIMELINE = [
  {
    label: 'Penyusunan Outline',
    date: '(Nov 2026)',
    status: 'done' as const,
  },
  {
    label: 'Penulisan Naskah',
    date: '(Nov – Des 2026)',
    status: 'active' as const,
  },
  {
    label: 'Review & Penyuntingan',
    date: '(Des 2026)',
    status: 'upcoming' as const,
  },
  {
    label: 'Penerbitan',
    date: '(Jan 2027)',
    status: 'upcoming' as const,
  },
];

export function BooksPage({ onNavigate }: BooksPageProps) {
  const [selectedChapter, setSelectedChapter] = useState<ChapterItem | null>(null);
  return (
    <div className="bg-white relative overflow-x-clip">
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
              <span className="font-semibold text-white">Buku</span>
            </nav>

            <div className="flex items-center gap-3">
              <span className="w-1.5 h-8 rounded-full bg-[#EBB33A]" aria-hidden="true" />
              <h1 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
                Buku IMPACT Talks 2026
              </h1>
            </div>

            <p className="text-sm sm:text-[15px] text-[#D7EFE9] leading-relaxed max-w-[46ch]">
              Karya kolaboratif mahasiswa sebagai luaran kegiatan pengabdian kepada masyarakat.
            </p>
          </div>
        </div>
      </section>

      {/* Section 1: 3D Book Mockup + Overview + Tentang Buku */}
      <section className="pt-8 pb-6">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-8 items-center">
            {/* Left: 3D Book + Stacked Books Showcase */}
            <div className="lg:col-span-3 flex justify-center py-2">
              <div className="relative w-56 h-72 flex items-center justify-center">
                {/* Ambient desk shadow */}
                <div
                  aria-hidden="true"
                  className="absolute bottom-3 left-5 right-3 h-6 rounded-full bg-[#083D45]/18 blur-md"
                />

                {/* Bottom Stacked Book */}
                <div
                  aria-hidden="true"
                  className="absolute bottom-5 left-2 w-40 h-7 rounded-l-sm bg-[#064E53] border border-[#04363A] shadow-md transform -rotate-2 flex items-center"
                >
                  <div className="w-6 h-full bg-[#053A3E] border-r border-[#F2B533]/50" />
                  <div className="flex-1 h-5 mx-1 bg-[#F5F2E8] rounded-r-xs border-y border-r border-[#C9C2B2]" />
                </div>

                {/* Middle Stacked Book */}
                <div
                  aria-hidden="true"
                  className="absolute bottom-11 left-3 w-40 h-7 rounded-l-sm bg-[#095E60] border border-[#053F41] shadow-md transform -rotate-1 flex items-center"
                >
                  <div className="w-6 h-full bg-[#06484A] border-r border-[#F2B533]/50" />
                  <div className="flex-1 h-5 mx-1 bg-[#FAF8F2] rounded-r-xs border-y border-r border-[#CFC8B8]" />
                </div>

                {/* Main Standing 3D Hardcover Book */}
                <div className="relative ml-8 flex items-stretch shadow-[14px_18px_30px_rgba(6,59,61,0.28)] rounded-r-md transform -rotate-2">
                  {/* Spine */}
                  <div className="w-7 bg-gradient-to-r from-[#042E33] via-[#064A50] to-[#083D45] rounded-l-sm border-r border-[#F2B533]/40 flex items-center justify-center py-4">
                    <span className="text-[7px] font-bold tracking-wider text-[#F2B533] uppercase [writing-mode:vertical-rl] rotate-180 whitespace-nowrap">
                      IMPACT Talks 2026
                    </span>
                  </div>
                  {/* Front Cover */}
                  <div className="relative w-40 sm:w-44 aspect-[2/3] bg-[#083D45] rounded-r-md overflow-hidden border-y border-r border-[#0B5C54]">
                    <img
                      src={SITE_MEDIA.bookCover.imageUrl}
                      alt={SITE_MEDIA.bookCover.imageAlt}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-white/95 px-3 py-1.5 flex items-center justify-center border-t border-[#E3E0D6]">
                      <img
                        src="/assets/images/image_67a3b217.png"
                        alt="Logo SiberMu Universitas Siber Muhammadiyah"
                        referrerPolicy="no-referrer"
                        className="h-5 w-auto object-contain"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Middle: Book Description & 4 Key Metrics */}
            <div className="lg:col-span-5 space-y-3.5">
              <span className="inline-block px-3.5 py-1 rounded-full bg-[#DCEEE9] text-[#084D47] text-xs font-semibold">
                Buku Kolaboratif PBMU
              </span>

              <h2 className="font-display text-2xl sm:text-[28px] font-bold text-[#083D45] leading-tight text-balance">
                Masyarakat Cerdas, Sehat, dan Berdaya di Era Digital
              </h2>

              <p className="font-display italic text-sm sm:text-base font-medium text-[#2F3E3A]">
                Literasi, Inovasi, dan Solusi Praktis Lintas Disiplin
              </p>

              <p className="text-sm text-[#3F4742] leading-relaxed">
                Buku ini merupakan kumpulan gagasan, kajian, dan panduan praktis dari 11 mahasiswa
                Universitas Siber Muhammadiyah yang disusun berdasarkan topik pada rangkaian webinar
                IMPACT Talks 2026. Buku ini diharapkan menjadi sumber literasi yang bermanfaat bagi
                masyarakat dalam menghadapi tantangan era digital.
              </p>

              {/* 4 Metrics Strip */}
              <div className="pt-3 border-t border-[#E6ECEA] grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-0 sm:divide-x sm:divide-[#DCE3E0]">
                <div className="flex items-center gap-2 sm:pr-3">
                  <span className="font-display text-xs sm:text-[13px] font-bold text-[#083D45] tabular-nums">
                    11 Bab
                  </span>
                </div>

                <div className="flex items-center gap-2 sm:px-3">
                  <span className="font-display text-xs sm:text-[13px] font-bold text-[#083D45] tabular-nums">
                    3 Tema Utama
                  </span>
                </div>

                <div className="flex items-center gap-2 sm:pl-3">
                  <div className="leading-tight">
                    <p className="font-display text-xs sm:text-[13px] font-bold text-[#083D45]">
                      Terbit
                    </p>
                    <p className="text-[11px] text-[#57615B] tabular-nums">Januari 2027</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Tentang Buku Card */}
            <aside className="lg:col-span-4 bg-[#EFF6F4] border border-[#DCE7E4] rounded-2xl p-5">
              <div className="flex items-center gap-2.5 pb-3">
                <span className="w-1 h-5 rounded-full bg-[#EBB33A]" aria-hidden="true" />
                <h3 className="font-display text-lg font-bold text-[#083D45]">Tentang Buku</h3>
              </div>

              <ul className="divide-y divide-[#DCE7E4]">
                {BOOK_ABOUT_POINTS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <li key={item.text} className="py-3 first:pt-1 last:pb-1 flex items-start gap-3">
                      <Icon className="w-5 h-5 text-[#0B5C54] shrink-0 mt-0.5" aria-hidden="true" />
                      <span className="text-xs sm:text-[13px] text-[#2A302C] leading-snug">
                        {item.text}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </aside>
          </div>
        </div>
      </section>

      {/* Section 2: Daftar Bab dan Penulis */}
      <section className="py-6">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-5">
            <div className="flex items-center gap-2.5 shrink-0">
              <span className="w-1 h-6 rounded-full bg-[#EBB33A]" aria-hidden="true" />
              <h2 className="font-display text-xl sm:text-2xl font-bold text-[#083D45]">
                Daftar Bab dan Penulis
              </h2>
            </div>
            <p className="text-sm text-[#3F4742]">
              Rencana buku terdiri dari 11 bab yang terbagi dalam tiga bagian utama sesuai rangkaian webinar
              IMPACT Talks 2026.
            </p>
          </div>

          <div className="mt-5 border-l-4 border-[#D99B26] bg-[#FDF8EC] px-4 py-3 text-sm leading-relaxed text-[#493B20]" role="status">
            <strong className="block text-[#765000]">Segera disusun</strong>
            Daftar bab dan penulis berikut merupakan rencana. Penyusunan buku dimulai setelah ketiga webinar selesai.
            <button type="button" onClick={() => setSelectedChapter({ bab: 'Buku lengkap', title: 'IMPACT Talks 2026', author: '' })} className="mt-3 block rounded-md bg-[#064E53] px-4 py-2 text-sm font-semibold text-white hover:bg-[#053C40]">Buku lengkap · Segera hadir</button>
          </div>

          <div className="mt-5 grid grid-cols-1 lg:grid-cols-3 gap-5 items-stretch">
            {BOOK_PARTS.map((part) => {
              return (
                <article
                  key={part.partLabel}
                  className={`${part.bodyBg} border ${part.bodyBorder} rounded-2xl overflow-hidden shadow-xs flex flex-col`}
                >
                  {/* Colored Part Header */}
                  <div
                    className={`${part.headerBg} px-5 py-3.5 text-white flex items-center justify-between gap-3`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="min-w-0">
                        <h3 className="font-display text-base font-bold leading-tight">
                          {part.partLabel}
                        </h3>
                        <p className="text-xs text-white/90 leading-snug truncate">{part.title}</p>
                      </div>
                    </div>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-bold whitespace-nowrap shrink-0 ${part.badgeClass}`}
                    >
                      {part.babCountLabel}
                    </span>
                  </div>

                  {/* Chapters List */}
                  <ul className={`flex-1 px-4 py-2 divide-y ${part.dividerClass}`}>
                    {part.chapters.map((chapter) => (
                      <li key={chapter.bab} className="py-3 flex items-start gap-3">
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold whitespace-nowrap shrink-0 mt-0.5 ${part.babPillClass}`}
                        >
                          {chapter.bab}
                        </span>
                        <p className="text-xs sm:text-[13px] text-[#222B28] leading-snug">
                          <span>{chapter.title} — </span>
                          <span className="font-semibold text-[#083D45]">{chapter.author}</span>
                        </p>
                        <button type="button" onClick={() => setSelectedChapter(chapter)} className="ml-auto shrink-0 rounded-md border border-[#C8D7D4] px-2 py-1 text-xs font-semibold text-[#09524B] hover:bg-[#E3EFEC]" aria-label={`Unduh ${chapter.bab}: ${chapter.title}`}>Unduh</button>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {selectedChapter && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" onClick={() => setSelectedChapter(null)}>
          <div role="dialog" aria-modal="true" aria-labelledby="chapter-dialog-title" className="w-full max-w-md rounded-lg bg-white p-6 shadow-xl" onClick={(event) => event.stopPropagation()}>
            <h2 id="chapter-dialog-title" className="text-lg font-bold text-[#083D45]">Materi segera hadir</h2>
            <p className="mt-3 text-sm text-[#3F4742]">{selectedChapter.bab}: {selectedChapter.title} belum tersedia. Buku akan disusun setelah ketiga webinar selesai.</p>
            <button type="button" onClick={() => setSelectedChapter(null)} className="mt-5 rounded-md bg-[#064E53] px-4 py-2 text-sm font-semibold text-white hover:bg-[#053C40]">Tutup</button>
          </div>
        </div>
      )}

      {/* Section 3: Publications Link */}
      <section className="pt-2 pb-12 relative">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-6 relative z-10">
          <div className="flex flex-col lg:flex-row items-stretch lg:items-center gap-5">
            <button
              type="button"
              onClick={() => onNavigate('/publikasi')}
              className="flex-1 min-h-24 rounded-2xl bg-[#F7F9F8] border border-[#DCE3E0] px-6 py-5 flex items-center justify-between gap-4 text-left hover:bg-[#EFF6F4] transition-colors cursor-pointer"
            >
              <span>
                <span className="block font-display text-base sm:text-lg font-bold text-[#083D45]">
                  Lihat Publikasi dan Kabar Terbaru IMPACT Talks
                </span>
                <span className="mt-1 block text-sm text-[#57615B]">
                  Temukan berita kegiatan, rekaman webinar, galeri, dan materi edukasi.
                </span>
              </span>
              <ChevronRight className="w-5 h-5 shrink-0 text-[#064E53]" aria-hidden="true" />
            </button>

          </div>
        </div>

        {/* Subtle Bottom Corner Curved Ribbons */}
        <svg
          viewBox="0 0 180 60"
          aria-hidden="true"
          className="hidden lg:block absolute bottom-0 left-0 w-44 h-12 pointer-events-none"
        >
          <path d="M0,0 Q75,20 155,60 L0,60 Z" fill="#EBB33A" />
          <path d="M0,22 Q55,34 115,60 L0,60 Z" fill="#064E53" />
        </svg>
        <svg
          viewBox="0 0 180 60"
          aria-hidden="true"
          className="hidden lg:block absolute bottom-0 right-0 w-44 h-12 pointer-events-none"
        >
          <path d="M180,0 Q105,20 25,60 L180,60 Z" fill="#0B666D" />
          <path d="M180,22 Q125,34 65,60 L180,60 Z" fill="#064E53" />
        </svg>
      </section>
    </div>
  );
}
