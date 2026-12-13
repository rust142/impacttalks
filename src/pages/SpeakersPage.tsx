import { ChevronRight, Home, Landmark, UserRound, Users } from 'lucide-react';
import perdanaPhoto from '../assets/images/narasumber/Perdana Nur Ambar Setyawan, S.H., M.H., SHEL, CTT.png';
import { WEBINAR_SERIES, type PageRoute, type SeriesId } from '../data/pbmuData';

interface SpeakersPageProps {
  onNavigate: (route: PageRoute, seriesId?: SeriesId) => void;
}

interface ExternalSpeakerCard {
  seriesId: SeriesId;
  badgeLabel: string;
  badgeClass: string;
  name: string;
  role: string;
  institution: string;
  institutionIconClass: string;
  avatarUrl: string;
  avatarBgClass: string;
  cornerPrimary: string;
  cornerSecondary: string;
}

const EXTERNAL_SPEAKERS: ExternalSpeakerCard[] = [
  {
    seriesId: 'series-01',
    badgeLabel: 'Series #01 – Literasi Digital',
    badgeClass: 'bg-[#064E53] text-white',
    name: 'Arif Nur Faudin, S.Kom., M.Kom',
    role: 'Kepala Unit IT SIMRS',
    institution: 'RS PKU Muhammadiyah Mayong Jepara',
    institutionIconClass: 'text-[#064E53]',
    avatarUrl: '/src/assets/images/narasumber/Arif%20Nur%20Faudin,%20S.Kom,%20M.Kom.png',
    avatarBgClass: 'border-[#CFE5DF] bg-[#D9EDE7]',
    cornerPrimary: '#93C6B6',
    cornerSecondary: '#CFE5DF',
  },
  {
    seriesId: 'series-02',
    badgeLabel: 'Series #02 – Literasi Keuangan',
    badgeClass: 'bg-[#D99B26] text-white',
    name: 'Perdana Nur Ambar Setyawan, S.H., S.Ak(c), M.H., SHEL, CBrev',
    role: 'Corporate Legal & Tax Specialist · Co-Founder',
    institution: 'PT Jogjalawkarta Legal Karya',
    institutionIconClass: 'text-[#B67814]',
    avatarUrl: perdanaPhoto,
    avatarBgClass: 'border-[#F4DFAC] bg-[#FAF0D4]',
    cornerPrimary: '#EBB33A',
    cornerSecondary: '#F8E3B0',
  },
  {
    seriesId: 'series-03',
    badgeLabel: 'Series #03 – Kesehatan & Hukum',
    badgeClass: 'bg-[#0B7358] text-white',
    name: 'Ns. Siti Nurhayatun, S.Kep.',
    role: 'Kepala Satuan Pengawas Internal dan Manajer Pelayanan Pasien',
    institution: 'RS Islam Yogyakarta PDHI',
    institutionIconClass: 'text-[#0B7358]',
    avatarUrl: '/src/assets/images/narasumber/Ns. Siti Nurhayatun, S.Kep.JPG',
    avatarBgClass: 'border-[#CBE5DC] bg-[#DFF0EA]',
    cornerPrimary: '#86C4AF',
    cornerSecondary: '#CFE8DF',
  },
];

const STUDENT_SERIES_STYLES: Record<
  SeriesId,
  {
    headerBg: string;
    subBandBg: string;
    subBandBorder: string;
    subtitle: string;
    badgeClass: string;
    avatarRing: string;
  }
> = {
  'series-01': {
    headerBg: 'bg-[#064E53]',
    subBandBg: 'bg-[#E5F1EE]',
    subBandBorder: 'border-[#D7E6E2]',
    subtitle: 'Masyarakat Cerdas Digital: Aman, Adaptif, dan Produktif di Era Teknologi',
    badgeClass: 'bg-[#E5F1EE] text-[#064E53]',
    avatarRing: 'border-[#CFE2DD] bg-[#E5F1EE]',
  },
  'series-02': {
    headerBg: 'bg-[#D99B26]',
    subBandBg: 'bg-[#FBF3E0]',
    subBandBorder: 'border-[#EFE2C3]',
    subtitle:
      'Masyarakat Mandiri Finansial: Literasi Keuangan dan Pengembangan Usaha di Era Digital',
    badgeClass: 'bg-[#FBF3E0] text-[#7D560A]',
    avatarRing: 'border-[#EFE0BA] bg-[#FBF3E0]',
  },
  'series-03': {
    headerBg: 'bg-[#0B6A5E]',
    subBandBg: 'bg-[#E4F2EE]',
    subBandBorder: 'border-[#D5E7E1]',
    subtitle: 'Masyarakat Sehat dan Berdaya: Literasi Kesehatan, Hak Pasien, dan Perlindungan Hukum',
    badgeClass: 'bg-[#DFF0EA] text-[#085348]',
    avatarRing: 'border-[#CAE2D9] bg-[#E4F2EE]',
  },
};

const STUDENT_PHOTOS: Record<string, string> = {
  'Agung Maulana Malik': '/src/assets/images/pembicara/IMG_Agung%20Maulana%20Malik.png',
  'Agus Widiyanto': '/src/assets/images/pembicara/IMG_Agus%20Widiyanto.JPG',
  'Andang Kirmawan': '/src/assets/images/pembicara/IMG_Andang%20Kirawan.JPG',
  'Anita Rahayu': '/src/assets/images/pembicara/IMG_Anita%20Rahayu.jpg',
  'Edwin Cahyo Putranto': '/src/assets/images/pembicara/IMG_Edwin%20Cahyo%20Putranto.JPG',
  'Febi Rahmat': '/src/assets/images/pembicara/IMG_Febi%20Rahmat.JPG',
  'Hafidz Choiron Ahmad': '/src/assets/images/pembicara/IMG_Hafidz%20Choiron%20Ahmad.JPG',
  'Leonando Prastiko': '/src/assets/images/pembicara/IMG_Leonando%20Prastiko.JPG',
  'Maman Rosmana': '/src/assets/images/pembicara/IMG_Maman%20Rosmana.JPG',
  'Muhammad Rafli Rivaldi': '/src/assets/images/pembicara/IMG_Muhammad%20Rafli%20Rivaldi.JPG',
  'Rizal Ode': '/src/assets/images/pembicara/IMG_Rizal%20Ode%20.JPG',
};

function getStudentAvatar(name: string): string | undefined {
  return STUDENT_PHOTOS[name];
}

export function SpeakersPage({ onNavigate }: SpeakersPageProps) {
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
              <span className="font-semibold text-white">Pembicara</span>
            </nav>

            <div className="flex items-center gap-3">
              <span className="w-1.5 h-8 rounded-full bg-[#EBB33A]" aria-hidden="true" />
              <h1 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
                Pembicara
              </h1>
            </div>

            <p className="text-sm sm:text-[15px] text-[#D7EFE9] leading-relaxed max-w-[44ch]">
              Narasumber eksternal dan mahasiswa pembicara dalam rangkaian IMPACT Talks 2026.
            </p>
          </div>
        </div>
      </section>

      {/* Section 1: Narasumber Eksternal */}
      <section className="pt-9 pb-6">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-5">
            <div className="flex items-center gap-2.5 shrink-0">
              <span className="w-1 h-6 rounded-full bg-[#EBB33A]" aria-hidden="true" />
              <h2 className="font-display text-xl sm:text-2xl font-bold text-[#083D45]">
                Narasumber Eksternal
              </h2>
            </div>
            <p className="text-sm text-[#3F4742]">
              Praktisi dan akademisi yang berbagi pengalaman dan perspektif pada setiap seri webinar.
            </p>
          </div>

          <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-5">
            {EXTERNAL_SPEAKERS.map((speaker) => (
              <article
                key={speaker.seriesId}
                className="relative overflow-hidden bg-white border border-[#DCE3E0] rounded-2xl p-5 shadow-xs flex flex-col justify-between"
              >
                {/* Decorative Bottom-Right Curved Ribbon */}
                <svg
                  viewBox="0 0 140 70"
                  aria-hidden="true"
                  className="absolute bottom-0 right-0 w-28 h-14 pointer-events-none opacity-85"
                >
                  <path d="M140,70 L140,12 Q85,20 45,70 Z" fill={speaker.cornerSecondary} />
                  <path d="M140,70 L140,34 Q100,40 74,70 Z" fill={speaker.cornerPrimary} />
                </svg>

                <div className="relative z-10">
                  <span
                    className={`inline-block px-3.5 py-1 rounded-full text-xs font-semibold ${speaker.badgeClass}`}
                  >
                    {speaker.badgeLabel}
                  </span>

                  <div className="mt-4 flex items-center gap-4">
                    <div className={`w-24 h-24 rounded-full shrink-0 border-[3px] overflow-hidden flex items-center justify-center text-[#5D736E] ${speaker.avatarBgClass}`}>
                      {speaker.avatarUrl ? (
                        <img src={speaker.avatarUrl} alt={`Foto ${speaker.name}`} className="w-full h-full object-cover object-top" />
                      ) : (
                        <UserRound className="w-10 h-10" aria-hidden="true" />
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="font-display text-base sm:text-[17px] font-bold text-[#083D45] leading-snug">
                        {speaker.name}
                      </h3>
                      <p className="mt-1 text-xs sm:text-[13px] text-[#3F4742] leading-snug">
                        {speaker.role}
                      </p>
                      <div className="mt-2.5 pt-2.5 border-t border-[#E6ECEA] flex items-center gap-2">
                        <Landmark
                          className={`w-4 h-4 shrink-0 ${speaker.institutionIconClass}`}
                          aria-hidden="true"
                        />
                        <span className="text-xs font-medium text-[#142624]">
                          {speaker.institution}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 2: Pembicara Mahasiswa */}
      <section className="py-6">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-5">
            <div className="flex items-center gap-2.5 shrink-0">
              <span className="w-1 h-6 rounded-full bg-[#EBB33A]" aria-hidden="true" />
              <h2 className="font-display text-xl sm:text-2xl font-bold text-[#083D45]">
                Pembicara Mahasiswa
              </h2>
            </div>
            <p className="text-sm text-[#3F4742]">
              Sebelas mahasiswa dari enam program studi yang akan membahas topik-topik edukatif
              sesuai keilmuan masing-masing.
            </p>
          </div>

          <div className="mt-5 grid grid-cols-1 lg:grid-cols-3 gap-5 items-stretch">
            {WEBINAR_SERIES.map((series) => {
              const style = STUDENT_SERIES_STYLES[series.id];

              return (
                <article
                  key={series.id}
                  className="bg-white border border-[#DCE3E0] rounded-2xl overflow-hidden shadow-xs flex flex-col"
                >
                  {/* Series Header Bar */}
                  <button
                    type="button"
                    onClick={() => onNavigate('/rangkaian-webinar', series.id)}
                    className={`${style.headerBg} px-5 py-3 flex items-center gap-3 text-left text-white hover:brightness-105 transition-all cursor-pointer`}
                  >
                    <span className="font-display text-base font-bold tracking-tight">
                      {series.code}
                    </span>
                    <span className="h-4 w-px bg-white/30" aria-hidden="true" />
                  </button>

                  {/* Sub-band Title */}
                  <div className={`${style.subBandBg} border-b ${style.subBandBorder} px-5 py-3.5`}>
                    <p className="text-center font-display text-xs sm:text-[13px] font-bold text-[#083D45] leading-snug">
                      {style.subtitle}
                    </p>
                  </div>

                  {/* Student Speakers Grid */}
                  <div className="flex-1 grid grid-cols-1 divide-y divide-[#E6ECEA]">
                    {series.speakers.map((speaker, idx) => {
                      return (
                        <div
                          key={speaker.name}
                          className="p-4 flex flex-row items-center justify-start gap-3 text-left"
                        >
                          {getStudentAvatar(speaker.name) ? (
                            <img
                              src={getStudentAvatar(speaker.name)}
                              alt={`Foto ${speaker.name}`}
                              className="w-14 h-14 rounded-full shrink-0 border border-[#DCE3E0] object-cover object-top"
                            />
                          ) : (
                            <div className={`w-14 h-14 rounded-full shrink-0 border flex items-center justify-center text-[#5D736E] ${style.avatarRing}`} aria-hidden="true">
                              <UserRound className="w-7 h-7" />
                            </div>
                          )}
                          <div className="min-w-0">
                            <h3 className="font-display text-xs sm:text-[13px] font-bold text-[#083D45] leading-snug">
                              {speaker.name}
                            </h3>
                            <span
                              className={`mt-1.5 inline-block px-2.5 py-0.5 rounded-full text-[11px] font-semibold leading-tight ${style.badgeClass}`}
                            >
                              S1 {speaker.programStudi}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 3: Bottom Kolaborasi Lintas Disiplin Banner */}
      <section className="pt-2 pb-12">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-6">
          <div className="relative overflow-hidden bg-[#EAF2F0] border border-[#D4E3DF] rounded-2xl px-6 py-5 sm:py-6 flex flex-col md:flex-row items-start md:items-center gap-4 md:gap-6">
            <div className="flex items-center gap-3.5 shrink-0">
              <Users className="w-9 h-9 text-[#083D45]" aria-hidden="true" />
              <h2 className="font-display text-lg sm:text-xl font-bold text-[#083D45]">
                Kolaborasi Lintas Disiplin
              </h2>
            </div>

            <span className="hidden md:block w-px h-10 bg-[#C7D8D3] shrink-0" aria-hidden="true" />

            <p className="relative z-10 text-sm text-[#2A302C] leading-relaxed max-w-[54ch] lg:pr-44">
              Bersama praktisi dan mahasiswa, IMPACT Talks 2026 menghadirkan perspektif yang beragam
              untuk memberikan solusi nyata bagi masyarakat di era digital.
            </p>

            {/* Bottom-Right Curved Ribbon Accent */}
            <svg
              viewBox="0 0 260 90"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="hidden lg:block absolute inset-y-0 right-0 h-full w-60 pointer-events-none"
            >
              <path d="M260,0 L260,90 L40,90 Q150,70 260,0 Z" fill="#0B666D" />
              <path d="M260,12 L260,90 L85,90 Q175,65 260,12 Z" fill="#064E53" />
              <path d="M260,0 L260,24 Q155,75 80,90 L40,90 Q135,68 260,0 Z" fill="#EBB33A" />
            </svg>
          </div>
        </div>
      </section>
    </div>
  );
}
