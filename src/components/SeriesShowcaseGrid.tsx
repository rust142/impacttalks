import { Calendar } from 'lucide-react';
import type { SeriesId } from '../data/pbmuData';

interface SeriesShowcaseGridProps {
  onSelectSeries: (id: SeriesId) => void;
}

export function SeriesShowcaseGrid({ onSelectSeries }: SeriesShowcaseGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {/* Series #01 */}
      <button
        type="button"
        onClick={() => onSelectSeries('series-01')}
        className="relative overflow-hidden text-left rounded-xl p-5 bg-gradient-to-br from-[#064E53] to-[#117980] text-white border border-[#0B666D]/30 flex flex-col justify-between min-h-[205px] hover:-translate-y-0.5 transition-transform cursor-pointer group shadow-xs"
      >

        <div className="relative z-10 w-full max-w-2xl">
          <span className="inline-block px-3 py-0.5 rounded-full bg-white text-[#0B666D] text-[11px] font-bold tracking-wide shadow-2xs">
            Series #01
          </span>
          <h3 className="mt-2.5 font-display text-[14.5px] font-bold leading-snug text-white">
            Masyarakat Cerdas Digital: Aman, Adaptif, dan Produktif di Era Teknologi
          </h3>
        </div>

        <div className="relative z-10 mt-5 flex items-center gap-1.5 text-xs font-medium text-white/95 tabular-nums">
          <Calendar className="w-3.5 h-3.5" />
          <span>6 Desember 2026</span>
        </div>
      </button>

      {/* Series #02 */}
      <button
        type="button"
        onClick={() => onSelectSeries('series-02')}
        className="relative overflow-hidden text-left rounded-xl p-5 bg-gradient-to-br from-[#F7E4AF] to-[#F2D388] text-[#142624] border border-[#E5CE8F] flex flex-col justify-between min-h-[205px] hover:-translate-y-0.5 transition-transform cursor-pointer group shadow-xs"
      >

        <div className="relative z-10 w-full max-w-2xl">
          <span className="inline-block px-3 py-0.5 rounded-full bg-[#D99B26] text-white text-[11px] font-bold tracking-wide shadow-2xs">
            Series #02
          </span>
          <h3 className="mt-2.5 font-display text-[14.5px] font-bold leading-snug text-[#142624]">
            Masyarakat Mandiri Finansial: Literasi Keuangan dan Pengembangan Usaha di Era Digital
          </h3>
        </div>

        <div className="relative z-10 mt-5 flex items-center gap-1.5 text-xs font-medium text-[#2A302C] tabular-nums">
          <Calendar className="w-3.5 h-3.5 text-[#9A630A]" />
          <span>12 Desember 2026</span>
        </div>
      </button>

      {/* Series #03 */}
      <button
        type="button"
        onClick={() => onSelectSeries('series-03')}
        className="relative overflow-hidden text-left rounded-xl p-5 bg-gradient-to-br from-[#D6EDE5] to-[#BFE2D6] text-[#142624] border border-[#B8D8CE] flex flex-col justify-between min-h-[205px] hover:-translate-y-0.5 transition-transform cursor-pointer group shadow-xs"
      >

        <div className="relative z-10 w-full max-w-2xl">
          <span className="inline-block px-3 py-0.5 rounded-full bg-[#0B7358] text-white text-[11px] font-bold tracking-wide shadow-2xs">
            Series #03
          </span>
          <h3 className="mt-2.5 font-display text-[14.5px] font-bold leading-snug text-[#142624]">
            Masyarakat Sehat dan Berdaya: Literasi Kesehatan, Hak Pasien, dan Perlindungan Hukum
          </h3>
        </div>

        <div className="relative z-10 mt-5 flex items-center gap-1.5 text-xs font-medium text-[#2A302C] tabular-nums">
          <Calendar className="w-3.5 h-3.5 text-[#09524B]" />
          <span>20 Desember 2026</span>
        </div>
      </button>
    </div>
  );
}
