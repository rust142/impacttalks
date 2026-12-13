import { CalendarPlus } from 'lucide-react';
import { MEDIA_ICONS, WEBINAR_SERIES, type SeriesId } from '../data/pbmuData';
import { downloadSeriesIcs } from '../utils/calendar';

interface SeriesExplorerProps {
  activeTab: SeriesId | 'all';
  onTabChange: (tab: SeriesId | 'all') => void;
}

export function SeriesExplorer({
  activeTab,
  onTabChange,
}: SeriesExplorerProps) {
  const activeSeries =
    activeTab === 'all' ? null : WEBINAR_SERIES.find((s) => s.id === activeTab) ?? WEBINAR_SERIES[0];

  return (
    <section id="rangkaian" className="border-b border-[#E3E0D6] py-8 lg:py-12">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-6">
        {/* Filter Tabs */}
        <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#E3E0D6]">
          <p className="text-sm text-[#4A524D]">
            Pilih salah satu serial di bawah untuk melihat topik bahasan dan pembicara.
          </p>

          <div
            role="tablist"
            aria-label="Pilih serial webinar"
            className="flex flex-wrap items-center gap-1 p-1 bg-[#EFECE4] rounded-lg border border-[#E3E0D6] shrink-0 self-start"
          >
            {WEBINAR_SERIES.map((series) => {
              const isActive = activeTab === series.id;
              return (
                <button
                  key={series.id}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => onTabChange(series.id)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${isActive
                      ? 'bg-[#09524B] text-white'
                      : 'text-[#4A524D] hover:text-[#141816]'
                    }`}
                >
                  {series.code}
                </button>
              );
            })}
            <button
              role="tab"
              aria-selected={activeTab === 'all'}
              type="button"
              onClick={() => onTabChange('all')}
              className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${activeTab === 'all'
                  ? 'bg-[#09524B] text-white'
                  : 'text-[#4A524D] hover:text-[#141816]'
                }`}
            >
              Semua Serial
            </button>
          </div>
        </div>

        {/* Single Series Detailed View */}
        {activeSeries ? (
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Series Overview Column with 16:9 SVG */}
            <div className="lg:col-span-5 space-y-5">
              <div className="aspect-[16/9] w-full rounded-xl overflow-hidden border border-[#E3E0D6] bg-[#083D45]">
                <img
                  src={activeSeries.imageUrl}
                  alt={activeSeries.imageAlt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain"
                />
              </div>

              <div>
                <p className="text-xs font-mono text-[#09524B] font-medium tabular-nums">
                  {activeSeries.code} · {activeSeries.dateLabel} · {activeSeries.timeLabel}
                </p>
                <h1 className="mt-1.5 font-display text-2xl font-semibold text-[#141816] leading-snug text-balance">
                  {activeSeries.title}
                </h1>
              </div>

              <dl className="divide-y divide-[#E3E0D6] border-y border-[#E3E0D6] text-sm">
                <div className="py-3">
                  <dt className="text-xs font-medium text-[#57615B]">Pembicara Utama</dt>
                  <dd className="mt-0.5 text-[#141816] font-medium">
                    {activeSeries.externalSpeakerProfile}
                  </dd>
                </div>
                <div className="py-3">
                  <dt className="text-xs font-medium text-[#57615B]">Cocok Untuk</dt>
                  <dd className="mt-0.5 text-[#2A302C]">{activeSeries.targetAudience}</dd>
                </div>
                <div className="py-3 flex items-center justify-between gap-4">
                  <dt className="text-xs font-medium text-[#57615B]">Akses</dt>
                  <dd className="text-xs font-semibold text-[#09524B]">
                    Zoom Meeting · Gratis
                  </dd>
                </div>
              </dl>

              <button
                type="button"
                onClick={() => downloadSeriesIcs(activeSeries)}
                className="inline-flex items-center gap-2.5 px-4 py-2 text-xs font-semibold text-[#141816] bg-[#F2F1EC] hover:bg-[#E7E4DC] border border-[#D8D4C8] rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <img
                  src={MEDIA_ICONS.download}
                  alt=""
                  aria-hidden="true"
                  className="w-5 h-5 rounded"
                />
                <span>Simpan Jadwal (.ics)</span>
              </button>
            </div>

            {/* Speakers Roster */}
            <div className="lg:col-span-7">
              <div className="flex items-baseline justify-between mb-4">
                <h2 className="text-sm font-semibold text-[#141816]">
                  Topik Bahasan ({activeSeries.speakers.length} Sesi · 15 Menit/Sesi)
                </h2>
                <span className="text-xs text-[#57615B]">Universitas Siber Muhammadiyah</span>
              </div>

              <div className="border border-[#E3E0D6] rounded-xl bg-white divide-y divide-[#E3E0D6] overflow-hidden">
                {activeSeries.speakers.map((speaker) => (
                  <article key={speaker.name} className="p-5">
                    <div className="flex items-center justify-between gap-2 text-xs text-[#57615B]">
                      <span className="font-mono tabular-nums text-[#09524B] font-medium">
                        0{speaker.no} · {speaker.programStudi}
                      </span>
                      <span className="font-medium text-[#141816]">{speaker.name}</span>
                    </div>
                    <h3 className="mt-1.5 font-display text-base font-semibold text-[#141816] leading-snug">
                      {speaker.subtopik}
                    </h3>
                    <p className="mt-1 text-sm text-[#4A524D] leading-relaxed">
                      {speaker.ringkasan}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        ) : (
          /* All Series Comparison Overview */
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
            {WEBINAR_SERIES.map((series) => (
              <div
                key={series.id}
                className="border border-[#E3E0D6] bg-white rounded-xl overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-[16/9] w-full bg-[#083D45] overflow-hidden border-b border-[#E3E0D6]">
                    <img
                      src={series.imageUrl}
                      alt={series.imageAlt}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div className="p-5">
                    <p className="font-mono text-xs text-[#09524B] font-medium tabular-nums">
                      {series.code} · {series.dateLabel}
                    </p>
                    <h2 className="mt-1.5 font-display text-lg font-semibold text-[#141816] leading-snug">
                      {series.shortTitle}
                    </h2>
                    <p className="mt-1.5 text-sm text-[#4A524D] leading-relaxed">
                      {series.mainTopic}
                    </p>

                    <ul className="mt-4 pt-3 border-t border-[#E3E0D6] space-y-2 text-xs text-[#3F4742]">
                      {series.speakers.map((sp) => (
                        <li key={sp.name} className="flex items-baseline justify-between gap-2">
                          <span className="font-medium text-[#141816]">{sp.name}</span>
                          <span className="text-[#57615B] shrink-0">{sp.programStudi}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="px-5 py-3.5 border-t border-[#E3E0D6] flex items-center justify-between gap-3 bg-[#FAF9F6]">
                  <button
                    type="button"
                    onClick={() => onTabChange(series.id)}
                    className="text-xs font-semibold text-[#09524B] hover:underline underline-offset-4 cursor-pointer"
                  >
                    Lihat Detail
                  </button>
                  <button
                    type="button"
                    onClick={() => downloadSeriesIcs(series)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#141816] bg-[#F2F1EC] hover:bg-[#E7E4DC] border border-[#D8D4C8] rounded-md transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <CalendarPlus className="w-3.5 h-3.5 text-[#09524B]" />
                    <span>Jadwal (.ics)</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
