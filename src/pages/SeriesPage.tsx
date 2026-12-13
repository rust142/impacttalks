import {
  ArrowRight,
  Calendar,
  Check,
  ChevronRight,
  Clock,
  FileText,
  GraduationCap,
  Home,
  Laptop,
  Mic,
  UserRound,
  Users,
  X,
} from 'lucide-react';
import { useState } from 'react';
import perdanaPhoto from '../assets/images/narasumber/Perdana Nur Ambar Setyawan, S.H., M.H., SHEL, CTT.png';
import { WEBINAR_SERIES, type PageRoute, type SeriesId, type WebinarSeries } from '../data/pbmuData';

interface SeriesPageProps {
  initialDetail?: SeriesId | null;
  activeSeriesTab: SeriesId | 'all';
  onTabChange: (tab: SeriesId | 'all') => void;
  onNavigate: (route: PageRoute) => void;
}

const SERIES_TOPICS: Record<SeriesId, string[]> = {
  'series-01': [
    'Pemanfaatan AI secara Bijak untuk Kehidupan Sehari-hari',
    'Melindungi Data Pribadi dan Menghindari Penipuan Digital',
    'Pemanfaatan Ruang Digital sebagai Daya Ungkit UMKM Lokal Berdaya Saing Global atau Cara Mudah Mengenalkan Unique Selling Produk bagi Start Up UMKM',
    'Memanfaatkan Layanan Digital untuk Produktivitas Masyarakat',
  ],
  'series-02': [
    'Pencatatan Keuangan Sederhana untuk Keluarga dan Usaha',
    'Mengenali Bank Digital yang Aman dan Risiko Investasi di Era Digital',
    'Langkah Praktis Memulai dan Mengelola Usaha Kecil',
    'Strategi Pemasaran Digital bagi Pelaku UMKM',
  ],
  'series-03': [
    'Memahami Hak dan Kewajiban Peserta JKN',
    'Perlindungan Hukum bagi Pasien dan Pengguna Layanan Kesehatan',
    'Mekanisme Pengaduan dan Penyelesaian Sengketa Pelayanan Kesehatan',
  ],
};

const CARD_STYLES: Record<
  SeriesId,
  {
    headerBg: string;
    image: string;
    badge: string;
    titleColor: string;
    headerTitle: string;
    externalRole: string;
    externalBadge: string;
    bulletColor: string;
    topicBg: string;
    checkColor: string;
    ctaClass: string;
  }
> = {
  'series-01': {
    headerBg: 'bg-gradient-to-br from-[#064E53] to-[#117980]',
    image: '/assets/series-01-vector.svg',
    badge: 'bg-white text-[#0B666D]',
    titleColor: 'text-white',
    headerTitle: 'Masyarakat Cerdas Digital: Aman, Adaptif, dan Produktif di Era Teknologi',
    externalRole: 'Arif Nur Faudin, S.Kom., M.Kom. — Kepala Unit IT SIMRS, RS PKU Muhammadiyah Mayong Jepara',
    externalBadge: 'bg-[#F7E5B0] text-[#5B410C]',
    bulletColor: 'bg-[#0B666D]',
    topicBg: 'bg-[#EEF5F4]',
    checkColor: 'text-[#0B666D]',
    ctaClass: 'bg-[#064E53] hover:bg-[#053C40] text-white',
  },
  'series-02': {
    headerBg: 'bg-gradient-to-br from-[#F7E4AF] to-[#F2D388]',
    image: '/assets/series-02-vector.svg',
    badge: 'bg-[#D99B26] text-white',
    titleColor: 'text-[#142624]',
    headerTitle:
      'Masyarakat Mandiri Finansial: Literasi Keuangan dan Pengembangan Usaha di Era Digital',
    externalRole: 'Perdana Nur Ambar Setyawan, S.H., S.Ak(c), M.H., SHEL, CBrev — Corporate Legal & Tax Specialist, Co-Founder PT Jogjalawkarta Legal Karya',
    externalBadge: 'bg-[#F7E5B0] text-[#5B410C]',
    bulletColor: 'bg-[#D99B26]',
    topicBg: 'bg-[#FAF3E3]',
    checkColor: 'text-[#B67814]',
    ctaClass: 'bg-[#D9A226] hover:bg-[#C28E1C] text-white',
  },
  'series-03': {
    headerBg: 'bg-gradient-to-br from-[#D6EDE5] to-[#BFE2D6]',
    image: '/assets/series-03-vector.svg',
    badge: 'bg-[#0B7358] text-white',
    titleColor: 'text-[#142624]',
    headerTitle:
      'Masyarakat Sehat dan Berdaya: Literasi Kesehatan, Hak Pasien, dan Perlindungan Hukum',
    externalRole: 'Ns. Siti Nurhayatun, S.Kep. — Kepala Satuan Pengawas Internal dan Manajer Pelayanan Pasien, RS Islam Yogyakarta PDHI',
    externalBadge: 'bg-[#F7E5B0] text-[#5B410C]',
    bulletColor: 'bg-[#0B7358]',
    topicBg: 'bg-[#EEF5F4]',
    checkColor: 'text-[#0B7358]',
    ctaClass: 'bg-[#0B5C4B] hover:bg-[#084639] text-white',
  },
};

export function SeriesPage({ onTabChange, onNavigate, initialDetail }: SeriesPageProps) {
  const [selectedDetail, setSelectedDetail] = useState<WebinarSeries | null>(
    () => WEBINAR_SERIES.find((series) => series.id === initialDetail) ?? null,
  );

  function handleOpenDetail(series: WebinarSeries) {
    onTabChange(series.id);
    setSelectedDetail(series);
  }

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
              <span className="font-semibold text-white">Rangkaian Webinar</span>
            </nav>

            <div className="flex items-center gap-3">
              <span className="w-1.5 h-8 rounded-full bg-[#EBB33A]" aria-hidden="true" />
              <h1 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
                Rangkaian Webinar
              </h1>
            </div>

            <p className="text-sm sm:text-[15px] text-[#D7EFE9] leading-relaxed max-w-[50ch]">
              Tiga seri webinar edukatif lintas disiplin yang menghadirkan kolaborasi mahasiswa,
              akademisi, praktisi, dan masyarakat untuk berbagi pengetahuan, solusi, dan inspirasi
              bagi masyarakat.
            </p>
          </div>
        </div>
      </section>

      {/* 3 Full-Detail Series Cards */}
      <section className="py-10 lg:py-12">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-6">
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 items-stretch">
            {WEBINAR_SERIES.map((series) => {
              const style = CARD_STYLES[series.id];
              const topics = SERIES_TOPICS[series.id];

              return (
                <article
                  key={series.id}
                  id={series.id}
                  className={`bg-white border border-[#DCE3E0] rounded-2xl overflow-hidden shadow-xs flex flex-col ${series.id === 'series-03' ? 'xl:col-start-1 xl:col-span-2 xl:justify-self-center xl:w-[calc(50%-0.75rem)]' : ''}`}
                >
                  <div>
                    {/* Illustrated Card Top */}
                    <div
                      className={`relative overflow-hidden p-5 min-h-[175px] flex flex-col justify-center ${style.headerBg}`}
                    >
                      <div className="relative z-10 w-full max-w-2xl">
                        <span
                          className={`inline-block px-3 py-0.5 rounded-full text-[11px] font-bold tracking-wide shadow-2xs ${style.badge}`}
                        >
                          {series.code}
                        </span>
                        <h2
                          className={`mt-2.5 font-display text-base sm:text-lg font-bold leading-snug ${style.titleColor}`}
                        >
                          {style.headerTitle}
                        </h2>
                      </div>
                    </div>

                    {/* Date & Time Row */}
                    <div className="px-4 py-2.5 border-b border-[#E3E0D6] bg-[#FAFBFB] flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-[#142624]">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-[#09524B]" />
                        <span>{series.dateLabel}</span>
                      </span>
                      <span className="inline-flex items-center gap-1.5 tabular-nums text-[#3F4742]">
                        <Clock className="w-3.5 h-3.5 text-[#09524B]" />
                        <span>09.00 – selesai WIB</span>
                      </span>
                    </div>

                    {/* External & Student Speakers */}
                    <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-4 items-start">
                      {/* Narasumber Eksternal */}
                      <div className="bg-[#FAFBFB] border border-[#E6ECEA] rounded-xl p-4 flex flex-col items-center text-center">
                        <p className="text-xs font-bold text-[#083D45]">Narasumber Eksternal</p>
                        <div className="mt-2.5 w-14 h-14 rounded-full overflow-hidden bg-[#DCE6E3] flex items-center justify-center text-[#5D736E]">
                          {series.id === 'series-01' ? (
                            <img
                              src="/src/assets/images/narasumber/Arif%20Nur%20Faudin,%20S.Kom,%20M.Kom.png"
                              alt="Foto Arif Nur Faudin, S.Kom., M.Kom."
                              className="w-full h-full object-cover object-top"
                            />
                          ) : series.id === 'series-02' ? (
                            <img
                              src={perdanaPhoto}
                              alt="Foto Perdana Nur Ambar Setyawan, S.H., S.Ak(c), M.H., SHEL, CBrev"
                              className="w-full h-full object-cover object-top"
                            />
                          ) : series.id === 'series-03' ? (
                            <img
                              src="/src/assets/images/narasumber/Ns. Siti Nurhayatun, S.Kep.JPG"
                              alt="Foto Ns. Siti Nurhayatun, S.Kep."
                              className="w-full h-full object-cover object-top"
                            />
                          ) : (
                            <UserRound className="w-8 h-8" aria-hidden="true" />
                          )}
                        </div>
                        <p
                          className={`mt-2 w-full rounded-md px-3 py-2 text-xs font-semibold leading-relaxed ${style.externalBadge}`}
                        >
                          {style.externalRole}
                        </p>
                      </div>

                      {/* Pembicara Mahasiswa */}
                      <div className="space-y-2 pt-0.5">
                        <div className="flex items-center gap-1.5 text-xs font-bold text-[#083D45]">
                          <GraduationCap className="w-4 h-4 text-[#09524B] shrink-0" />
                          <span>Pembicara Mahasiswa</span>
                        </div>
                        <ul className="space-y-2.5 text-sm text-[#2A302C]">
                          {series.speakers.map((sp) => (
                            <li key={sp.name} className="flex items-start gap-2 leading-snug">
                              <span
                                className={`w-1.5 h-1.5 rounded-full mt-1.5 shrink-0 ${style.bulletColor}`}
                                aria-hidden="true"
                              />
                              <div>
                                <p className="font-semibold text-[#141816]">{sp.name}</p>
                                <p className="text-[11px] text-[#57615B]">({sp.programStudi})</p>
                              </div>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Topik Bahasan Box */}
                    <div className="px-4 pb-4">
                      <div className={`${style.topicBg} rounded-xl p-3.5 space-y-2`}>
                        <div className="flex items-center gap-2 text-xs font-bold text-[#083D45]">
                          <FileText className="w-3.5 h-3.5 text-[#09524B]" />
                          <span>Topik Bahasan</span>
                        </div>
                        <ul className="space-y-2 text-sm text-[#2A302C]">
                          {topics.map((topic) => (
                            <li key={topic} className="flex items-start gap-2 leading-snug">
                              <Check className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${style.checkColor}`} />
                              <span>{topic}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Bottom CTA Button */}
                  <div className="px-4 pb-5 pt-1 mt-auto flex justify-center">
                    <button
                      id={`${series.id}-registrasi`}
                      type="button"
                      onClick={() => handleOpenDetail(series)}
                      className={`inline-flex items-center justify-center gap-2 px-6 py-2.5 text-xs font-semibold rounded-full transition-colors cursor-pointer whitespace-nowrap ${style.ctaClass}`}
                    >
                      <span>Detail &amp; Registrasi</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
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
            From Knowledge to Community Impact
            <span className="text-[#EBB33A] ml-2">&rdquo;</span>
          </p>
          <span className="hidden md:block flex-1 h-px bg-[#EBB33A]/55" aria-hidden="true" />
        </div>
      </section>

      {/* Interactive Series Detail & Schedule Modal */}
      {selectedDetail && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="series-detail-title"
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-2xs flex items-center justify-center p-4"
          onClick={() => setSelectedDetail(null)}
        >
          <div
            className="bg-white border border-[#E3E0D6] rounded-2xl max-w-2xl w-full max-h-[88vh] flex flex-col overflow-hidden shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-5 sm:p-6 border-b border-[#E3E0D6] flex items-start justify-between gap-4">
              <div>
                <p className="max-w-[calc(100%-2.5rem)] text-xs sm:text-sm font-semibold leading-relaxed text-[#57615B]">
                  <span className="text-[#09524B]">{selectedDetail.code}</span>
                  <span aria-hidden="true"> · </span>
                  {selectedDetail.dateLabel}
                  <span aria-hidden="true"> · </span>
                  09.00 – selesai WIB
                </p>
                <h2
                  id="series-detail-title"
                  className="mt-1 font-display text-xl font-bold text-[#083D45]"
                >
                  {selectedDetail.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelectedDetail(null)}
                aria-label="Tutup detail serial"
                className="p-2 rounded-lg text-[#57615B] hover:bg-[#F2F1EC] hover:text-[#141816] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 sm:p-6 space-y-5 overflow-y-auto">
              <p className="text-sm text-[#3F4742] leading-relaxed">{selectedDetail.mainTopic}</p>

              <div className="space-y-2.5">
                <h3 className="text-xs font-bold uppercase tracking-wide text-[#57615B]">
                  Rincian Subtopik Pembicara Mahasiswa
                </h3>
                <div className="border border-[#E3E0D6] rounded-xl divide-y divide-[#E3E0D6]">
                  {selectedDetail.speakers.map((sp) => (
                    <div key={sp.name} className="p-3.5">
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="font-semibold text-[#141816]">{sp.name}</span>
                        <span className="text-[#09524B] font-medium">{sp.programStudi}</span>
                      </div>
                      <p className="mt-1 text-sm font-semibold text-[#083D45]">{sp.subtopik}</p>
                      <p className="mt-0.5 text-xs text-[#4A524D]">{sp.ringkasan}</p>
                    </div>
                  ))}
                </div>
              </div>

            </div>
            <div className="shrink-0 border-t border-[#E3E0D6] bg-white p-4 sm:px-6 flex justify-end">
              <button
                type="button"
                onClick={() => {
                  setSelectedDetail(null);
                  if (selectedDetail.id === 'series-01') {
                    window.open(import.meta.env.VITE_REGISTRATION_URL_SERIES_1, '_blank', 'noopener,noreferrer');
                    return;
                  }
                  if (selectedDetail.id === 'series-02') {
                    window.open(import.meta.env.VITE_REGISTRATION_URL_SERIES_2, '_blank', 'noopener,noreferrer');
                    return;
                  }
                  if (selectedDetail.id === 'series-03') {
                    window.open(import.meta.env.VITE_REGISTRATION_URL_SERIES_3, '_blank', 'noopener,noreferrer');
                    return;
                  }
                  onNavigate('/registrasi');
                  window.history.replaceState({}, '', `/registrasi?webinar=${selectedDetail.id}`);
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#09524B] hover:bg-[#073E38] rounded-lg transition-colors cursor-pointer"
              >
                <span>Lanjut ke Registrasi</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
