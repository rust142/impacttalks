import { ArrowRight, CalendarCheck, CalendarPlus, ExternalLink } from 'lucide-react';
import {
  INSTITUTION_INFO,
  WEBINAR_SERIES,
  type PageRoute,
} from '../data/pbmuData';
import { downloadSeriesIcs } from '../utils/calendar';

interface RegistrationPageProps {
  onNavigate: (route: PageRoute) => void;
}

export function RegistrationPage({ onNavigate }: RegistrationPageProps) {
  const hasGoogleForm = Boolean(INSTITUTION_INFO.googleFormUrl);

  return (
    <div>
      <section className="border-b border-[#E3E0D6] py-10 lg:py-14">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-6 space-y-5">
              <div className="flex items-center gap-3">
                <div
                  aria-hidden="true"
                  className="w-11 h-11 rounded-lg bg-gradient-to-br from-[#083D45] to-[#0B5C54] flex items-center justify-center shrink-0"
                >
                  <CalendarCheck className="w-6 h-6 text-[#F2B533]" />
                </div>
                <p className="text-xs font-medium tracking-wide text-[#57615B]">
                  Pendaftaran Peserta · {INSTITUTION_INFO.university}
                </p>
              </div>

              <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#141816] text-balance leading-[1.12]">
                Registrasi Webinar Gratis untuk Umum
              </h1>

              <p className="text-sm sm:text-base text-[#3F4742] leading-relaxed">
                Pendaftaran peserta IMPACT Talks 2026 dilakukan melalui formulir daring resmi
                (Google Form). Anda dapat mengikuti satu serial pilihan atau seluruh rangkaian.
              </p>

              <div className="border border-[#E3E0D6] bg-white rounded-xl p-6 space-y-4">
                <h2 className="font-display text-lg font-semibold text-[#141816]">
                  Akses Formulir Pendaftaran (Google Form)
                </h2>
                {hasGoogleForm ? (
                  <a
                    href={INSTITUTION_INFO.googleFormUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#09524B] hover:bg-[#073E38] rounded-full transition-colors"
                  >
                    <span>Buka Google Form Pendaftaran</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                ) : (
                  <div className="space-y-3">
                    <p className="text-sm text-[#4A524D] leading-relaxed">
                      Tautan Google Form pendaftaran akan dibuka menjelang pelaksanaan masing-masing
                      serial. Simpan jadwal kegiatan di samping ke kalender Anda terlebih dahulu.
                    </p>
                    <div className="flex flex-wrap items-center gap-3 pt-1">
                      <button
                        type="button"
                        onClick={() => onNavigate('/rangkaian-webinar')}
                        className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-[#09524B] hover:bg-[#073E38] rounded-full transition-colors cursor-pointer"
                      >
                        <span>Lihat Rangkaian Webinar</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onNavigate('/buku')}
                        className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#141816] bg-[#F2F1EC] hover:bg-[#E7E4DC] border border-[#D8D4C8] rounded-full transition-colors cursor-pointer"
                      >
                        <span>Buka Buku &amp; Kuis</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="border border-[#E3E0D6] bg-[#F2F1EC] rounded-xl p-6">
                <h2 className="font-display text-lg font-semibold text-[#141816]">
                  Simpan Jadwal ke Kalender Anda
                </h2>
                <p className="mt-1 text-xs text-[#57615B]">
                  Seluruh serial berlangsung secara daring melalui Zoom Meeting pukul 09.00 WIB.
                </p>

                <div className="mt-4 space-y-3">
                  {WEBINAR_SERIES.map((series) => (
                    <div
                      key={series.id}
                      className="bg-white border border-[#E3E0D6] rounded-lg p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <img
                          src={series.iconUrl}
                          alt=""
                          aria-hidden="true"
                          className="w-10 h-10 rounded-lg shrink-0"
                        />
                        <div className="min-w-0">
                          <p className="font-mono text-xs text-[#09524B] font-medium tabular-nums">
                            {series.code} · {series.dateLabel}
                          </p>
                          <p className="mt-0.5 text-sm font-semibold text-[#141816] truncate">
                            {series.shortTitle}
                          </p>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => downloadSeriesIcs(series)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#141816] bg-[#FAF9F6] hover:bg-[#EFECE4] border border-[#D8D4C8] rounded-md transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto cursor-pointer"
                      >
                        <CalendarPlus className="w-3.5 h-3.5 text-[#09524B]" />
                        <span>Simpan (.ics)</span>
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
