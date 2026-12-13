import { PARTICIPANT_BENEFITS, RUNDOWN_ACARA } from '../data/pbmuData';

export function ScheduleAndMethod() {
  return (
    <section id="jadwal" className="border-b border-[#E3E0D6] bg-[#F2F1EC]/65 py-12 lg:py-16">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left: Rundown */}
          <div className="lg:col-span-6">
            <div className="flex items-baseline justify-between mb-4">
              <h2 className="font-display text-2xl font-semibold text-[#141816]">
                Susunan Acara Setiap Serial
              </h2>
              <span className="font-mono text-xs text-[#09524B] font-medium tabular-nums">
                125–140 menit
              </span>
            </div>

            <div className="border border-[#E3E0D6] bg-white rounded-xl overflow-hidden">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-[#E3E0D6] bg-[#FAF9F6] text-xs font-medium text-[#57615B]">
                    <th className="py-3 px-4 w-10">No</th>
                    <th className="py-3 px-3">Agenda</th>
                    <th className="py-3 px-4 text-right whitespace-nowrap">Durasi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E3E0D6]">
                  {RUNDOWN_ACARA.map((item) => (
                    <tr key={item.no}>
                      <td className="py-3 px-4 font-mono text-xs text-[#57615B] tabular-nums align-top">
                        0{item.no}
                      </td>
                      <td className="py-3 px-3 align-top">
                        <p className="font-medium text-[#141816]">{item.agenda}</p>
                        <p className="text-xs text-[#57615B] mt-0.5">{item.keterangan}</p>
                      </td>
                      <td className="py-3 px-4 font-mono text-xs text-[#09524B] text-right whitespace-nowrap tabular-nums align-top">
                        {item.durasi}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Right: Participant Benefits with SVG Icons */}
          <div className="lg:col-span-6">
            <div className="mb-4">
              <h2 className="font-display text-2xl font-semibold text-[#141816]">
                Manfaat Bagi Peserta
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {PARTICIPANT_BENEFITS.map((benefit) => (
                <div
                  key={benefit.step}
                  className="border border-[#E3E0D6] bg-white rounded-xl p-5 flex flex-col gap-3"
                >
                  <div>
                    <h3 className="font-display text-base font-semibold text-[#141816] leading-snug">
                      {benefit.title}
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm text-[#4A524D] leading-relaxed">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
