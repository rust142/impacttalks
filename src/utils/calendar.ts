import type { WebinarSeries } from '../data/pbmuData';

export function downloadSeriesIcs(series: WebinarSeries): void {
  const description = [
    `IMPACT Talks 2026 - ${series.code}`,
    `Topik Utama: ${series.mainTopic}`,
    `Platform: ${series.platform} (${series.timeLabel})`,
    `Penyelenggara: Universitas Siber Muhammadiyah`,
    `Pembicara: ${series.speakers.map((s) => `${s.name} (${s.programStudi})`).join(', ')}`,
  ].join('\\n');

  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Universitas Siber Muhammadiyah//IMPACT Talks 2026//ID',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${series.id}-impact-talks-2026@sibermu.ac.id`,
    `DTSTAMP:20261118T000000Z`,
    `DTSTART:${series.isoDateStart}`,
    `DTEND:${series.isoDateEnd}`,
    `SUMMARY:IMPACT Talks 2026 ${series.code} — ${series.shortTitle}`,
    `DESCRIPTION:${description}`,
    `LOCATION:Zoom Meeting (Daring · Universitas Siber Muhammadiyah)`,
    'STATUS:CONFIRMED',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `IMPACT-Talks-2026-${series.id}.ics`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
