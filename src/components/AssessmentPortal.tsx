import { CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import { useEffect, useState } from 'react';
import { ASSESSMENT_BANK } from '../data/assessments';
import { WEBINAR_SERIES, type SeriesId } from '../data/pbmuData';

export interface LiveStats {
  totalUniqueRegistrants: number;
  seriesCounts: Record<SeriesId, number>;
  targetPerSeries: number;
  totalAssessmentSubmissions: number;
  averagePreScore: number | null;
  averagePostScore: number | null;
}

interface AssessmentPortalProps {
  onStatsUpdated: (stats: LiveStats) => void;
  defaultParticipantKey?: string;
}

interface BreakdownItem {
  questionId: string;
  selectedIndex: number;
  correctIndex: number;
  isCorrect: boolean;
  explanation: string;
}

interface SubmissionResult {
  attempt: {
    id: string;
    seriesId: SeriesId;
    mode: 'pre-test' | 'post-test';
    score: number;
    total: number;
    percentage: number;
  };
  breakdown: BreakdownItem[];
  pairedComparison: {
    prePercentage: number;
    postPercentage: number;
    relativeGainPercent: number;
  } | null;
}

export function AssessmentPortal({
  onStatsUpdated,
  defaultParticipantKey = '',
}: AssessmentPortalProps) {
  const [seriesId, setSeriesId] = useState<SeriesId>('series-01');
  const [mode, setMode] = useState<'pre-test' | 'post-test'>('pre-test');
  const [participantKey, setParticipantKey] = useState(defaultParticipantKey);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<SubmissionResult | null>(null);

  useEffect(() => {
    if (defaultParticipantKey) {
      setParticipantKey(defaultParticipantKey);
    }
  }, [defaultParticipantKey]);

  const questions = ASSESSMENT_BANK[seriesId];
  const activeSeries = WEBINAR_SERIES.find((s) => s.id === seriesId) ?? WEBINAR_SERIES[0];
  const answeredCount = questions.filter((q) => typeof answers[q.id] === 'number').length;

  function handleSelectSeries(nextId: SeriesId) {
    setSeriesId(nextId);
    setAnswers({});
    setResult(null);
    setError(null);
  }

  function handleSelectMode(nextMode: 'pre-test' | 'post-test') {
    setMode(nextMode);
    setAnswers({});
    setResult(null);
    setError(null);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (answeredCount < questions.length) {
      setError(`Harap lengkapi seluruh ${questions.length} butir pertanyaan sebelum mengirim.`);
      return;
    }

    setSubmitting(true);
    try {
      const answerArray = questions.map((q) => answers[q.id]);
      const response = await fetch('/api/assessments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          seriesId,
          mode,
          participantKey: participantKey.trim() || defaultParticipantKey,
          answers: answerArray,
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        setError(data.error || 'Gagal menyimpan hasil kuis.');
      } else {
        setResult(data as SubmissionResult);
        if (data.stats) {
          onStatsUpdated(data.stats as LiveStats);
        }
      }
    } catch {
      setError('Terjadi kendala jaringan saat mengirim jawaban.');
    } finally {
      setSubmitting(false);
    }
  }

  function handleReset() {
    setAnswers({});
    setResult(null);
    setError(null);
  }

  return (
    <section id="evaluasi" className="border-b border-[#E3E0D6] py-16 lg:py-20">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#E3E0D6]">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wide text-[#57615B]">
              Kuis Pemahaman Peserta
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#141816] text-balance">
              Uji Pemahaman Sebelum &amp; Sesudah Sesi
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#4A524D] leading-relaxed">
              Selesaikan lima pertanyaan singkat (± 5 menit) untuk mengukur wawasan Anda seputar
              literasi digital, keuangan UMKM, serta hak layanan kesehatan beserta pembahasannya.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <div className="inline-flex items-center gap-1 p-1 bg-[#EFECE4] rounded-lg border border-[#E3E0D6]">
              {WEBINAR_SERIES.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => handleSelectSeries(s.id)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                    seriesId === s.id
                      ? 'bg-[#113C2B] text-[#FAF9F6]'
                      : 'text-[#4A524D] hover:text-[#141816]'
                  }`}
                >
                  {s.code}
                </button>
              ))}
            </div>

            <div className="inline-flex items-center gap-1 p-1 bg-[#EFECE4] rounded-lg border border-[#E3E0D6]">
              <button
                type="button"
                onClick={() => handleSelectMode('pre-test')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  mode === 'pre-test'
                    ? 'bg-white text-[#113C2B] shadow-xs'
                    : 'text-[#4A524D] hover:text-[#141816]'
                }`}
              >
                Pre-Test
              </button>
              <button
                type="button"
                onClick={() => handleSelectMode('post-test')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  mode === 'post-test'
                    ? 'bg-white text-[#113C2B] shadow-xs'
                    : 'text-[#4A524D] hover:text-[#141816]'
                }`}
              >
                Post-Test
              </button>
            </div>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Topic Summary */}
          <div className="lg:col-span-4 space-y-5">
            <div className="border border-[#E3E0D6] bg-[#F2F1EC] rounded-lg p-6">
              <p className="font-mono text-xs text-[#113C2B] font-medium">
                Topik Kuis · {activeSeries.code}
              </p>
              <h3 className="mt-1.5 font-display text-lg font-semibold text-[#141816]">
                {activeSeries.shortTitle}
              </h3>

              <dl className="mt-4 space-y-3 text-sm border-t border-[#E3E0D6] pt-4">
                <div>
                  <dt className="text-xs font-medium text-[#57615B]">Materi yang Diuji</dt>
                  <dd className="mt-1 text-[#2A302C] leading-relaxed">
                    {activeSeries.evaluationFocus}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-medium text-[#57615B]">Manfaat Praktis</dt>
                  <dd className="mt-1 text-[#2A302C] leading-relaxed">
                    {activeSeries.evaluationExample}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="border border-[#E3E0D6] bg-white rounded-lg p-6">
              <label
                htmlFor="eval-participant-key"
                className="block text-xs font-semibold text-[#141816]"
              >
                Alamat Surel Anda (Opsional)
              </label>
              <input
                id="eval-participant-key"
                type="text"
                value={participantKey}
                onChange={(e) => setParticipantKey(e.target.value)}
                placeholder="Contoh: nama@email.com"
                className="mt-2 w-full px-3.5 py-2.5 text-sm bg-[#FAF9F6] border border-[#D8D4C8] rounded-md text-[#141816] placeholder:text-[#8A918C] focus:border-[#113C2B] focus:outline-none"
              />
              <p className="mt-2 text-xs text-[#57615B] leading-relaxed">
                Masukkan alamat surel yang sama saat mengerjakan Pre-Test dan Post-Test untuk
                melihat perbandingan peningkatan skor Anda secara langsung.
              </p>
            </div>
          </div>

          {/* Right Question Form / Results */}
          <div className="lg:col-span-8">
            {result ? (
              <div className="border border-[#E3E0D6] bg-white rounded-lg p-6 sm:p-8 space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#E3E0D6]">
                  <div>
                    <p className="font-mono text-xs text-[#113C2B] uppercase">
                      Hasil {result.attempt.mode === 'pre-test' ? 'Pre-Test' : 'Post-Test'} ·{' '}
                      {activeSeries.code}
                    </p>
                    <h3 className="mt-1 font-display text-2xl font-semibold text-[#141816] tabular-nums">
                      Skor Anda: {result.attempt.score}/{result.attempt.total} ({result.attempt.percentage}%)
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#141816] bg-[#F2F1EC] hover:bg-[#E7E4DC] border border-[#D8D4C8] rounded-md transition-colors self-start cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Kerjakan Ulang</span>
                  </button>
                </div>

                {result.pairedComparison && (
                  <div className="bg-[#113C2B] text-[#FAF9F6] rounded-lg p-5 grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <p className="text-xs text-[#C6D3CC]">Skor Pre-Test</p>
                      <p className="mt-1 font-mono text-xl font-semibold tabular-nums">
                        {result.pairedComparison.prePercentage}%
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-[#C6D3CC]">Skor Post-Test</p>
                      <p className="mt-1 font-mono text-xl font-semibold tabular-nums">
                        {result.pairedComparison.postPercentage}%
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-[#E5B869]">Peningkatan Pemahaman</p>
                      <p className="mt-1 font-mono text-xl font-semibold text-[#E5B869] tabular-nums">
                        {result.pairedComparison.relativeGainPercent >= 0 ? '+' : ''}
                        {result.pairedComparison.relativeGainPercent}%
                      </p>
                    </div>
                  </div>
                )}

                <div className="divide-y divide-[#E3E0D6]">
                  {questions.map((q, idx) => {
                    const item = result.breakdown[idx];
                    return (
                      <div key={q.id} className="py-4 first:pt-0 last:pb-0">
                        <div className="flex items-start gap-3">
                          {item.isCorrect ? (
                            <CheckCircle2 className="w-5 h-5 text-[#113C2B] shrink-0 mt-0.5" />
                          ) : (
                            <XCircle className="w-5 h-5 text-[#9A3412] shrink-0 mt-0.5" />
                          )}
                          <div className="space-y-1.5">
                            <p className="text-sm font-semibold text-[#141816]">
                              {idx + 1}. {q.question}
                            </p>
                            <p className="text-xs text-[#4A524D]">
                              Jawaban tepat:{' '}
                              <span className="font-semibold text-[#113C2B]">
                                {q.options[item.correctIndex]}
                              </span>
                            </p>
                            <p className="text-xs text-[#57615B] leading-relaxed">
                              {item.explanation}
                            </p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="border border-[#E3E0D6] bg-white rounded-lg p-6 sm:p-8 space-y-6"
              >
                <div className="flex items-center justify-between pb-4 border-b border-[#E3E0D6]">
                  <span className="text-sm font-semibold text-[#141816]">
                    {mode === 'pre-test' ? 'Kuis Awal (Pre-Test)' : 'Kuis Akhir (Post-Test)'} ·{' '}
                    {activeSeries.code}
                  </span>
                  <span className="font-mono text-xs text-[#57615B] tabular-nums">
                    {answeredCount}/{questions.length} terjawab
                  </span>
                </div>

                <div className="space-y-6">
                  {questions.map((q, qIdx) => (
                    <fieldset key={q.id} className="space-y-2.5">
                      <legend className="text-sm font-semibold text-[#141816] leading-snug">
                        <span className="font-mono text-[#113C2B] mr-1.5 tabular-nums">
                          0{qIdx + 1}.
                        </span>
                        {q.question}
                      </legend>
                      <div className="space-y-2 pt-1">
                        {q.options.map((opt, oIdx) => {
                          const checked = answers[q.id] === oIdx;
                          return (
                            <label
                              key={oIdx}
                              className={`flex items-start gap-3 p-3 rounded-md border text-sm transition-colors cursor-pointer ${
                                checked
                                  ? 'border-[#113C2B] bg-[#113C2B]/5 text-[#141816] font-medium'
                                  : 'border-[#E3E0D6] bg-[#FAF9F6] text-[#3F4742] hover:border-[#B8B2A2]'
                              }`}
                            >
                              <input
                                type="radio"
                                name={q.id}
                                checked={checked}
                                onChange={() =>
                                  setAnswers((prev) => ({ ...prev, [q.id]: oIdx }))
                                }
                                className="mt-0.5 accent-[#113C2B]"
                              />
                              <span className="leading-snug">{opt}</span>
                            </label>
                          );
                        })}
                      </div>
                    </fieldset>
                  ))}
                </div>

                {error && (
                  <div
                    role="alert"
                    className="p-3.5 rounded-md border border-[#9A3412]/30 bg-[#FEF2F2] text-xs font-medium text-[#9A3412]"
                  >
                    {error}
                  </div>
                )}

                <div className="pt-2 flex flex-wrap items-center justify-between gap-4 border-t border-[#E3E0D6]">
                  <p className="text-xs text-[#57615B]">
                    Estimasi waktu pengerjaan: ± 5 menit secara daring.
                  </p>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="px-6 py-2.5 text-xs font-semibold text-[#FAF9F6] bg-[#113C2B] hover:bg-[#0B291D] disabled:opacity-60 rounded-md transition-colors whitespace-nowrap cursor-pointer"
                  >
                    {submitting
                      ? 'Menilai Jawaban...'
                      : `Kirim Jawaban ${mode === 'pre-test' ? 'Pre-Test' : 'Post-Test'}`}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
