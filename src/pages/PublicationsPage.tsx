import {
  ArrowRight,
  BookOpen,
  Calendar,
  Check,
  ChevronLeft,
  ChevronRight,
  Download,
  FileText,
  Image as ImageIcon,
  Newspaper,
  Play,
  PlaySquare,
  X,
} from 'lucide-react';
import { useState } from 'react';
import { POCKET_GUIDES, SITE_MEDIA, WEBINAR_SERIES, type PageRoute, type SeriesId, type WebinarSeries } from '../data/pbmuData';

interface PublicationsPageProps {
  onNavigate: (route: PageRoute, seriesId?: SeriesId) => void;
  galleryOnly?: boolean;
  newsOnly?: boolean;
}

interface NewsArticle {
  id: string;
  date: string;
  title: string;
  excerpt: string;
  body: string[];
  schedule?: readonly WebinarSeries[];
  imageUrl: string;
  imageAlt: string;
  featured?: boolean;
}

interface RecordingItem {
  seriesId?: SeriesId;
  code: string;
  badgeClass: string;
  thumbBgClass: string;
  title: string;
  youtubeId?: string;
  dateLabel: string;
  imageUrl: string;
  imageAlt: string;
  summary: string;
}

interface MaterialItem {
  seriesId: SeriesId;
  title: string;
  subtitle: string;
}

interface GalleryPhoto {
  id: string;
  title: string;
  caption: string;
  imageUrl: string;
  imageAlt: string;
}

const NEWS_ARTICLES: NewsArticle[] = [
  {
    id: 'news-01',
    date: '4 Des 2026',
    title: 'Kelompok 8 PBMU SiberMu Gelar Sosialisasi Program dan Luncurkan Website IMPACT Talks 2026',
    excerpt:
      'Kelompok 8 PBMU Universitas Siber Muhammadiyah memperkenalkan program dan meluncurkan website IMPACT Talks 2026 melalui Zoom Meeting.',
    body: [
      'Yogyakarta, 4 Desember 2026 — Kelompok 8 Proyek Berbasis Masyarakat Universitas (PBMU) Universitas Siber Muhammadiyah menyelenggarakan sosialisasi program dan peluncuran website IMPACT Talks 2026 secara daring melalui Zoom Meeting.',
      'Acara dipandu Maman Rosmana dan dihadiri Dinda Riskanita, S.H., M.H., selaku Ketua Tim PBMU dan Pengabdian, Awaludin, S.KM., M.P.H., selaku supervisor, serta anggota Kelompok 8 dari enam program studi.',
      'Rangkaian acara meliputi pembukaan, sambutan, pemaparan program oleh ketua kelompok Edwin Cahyo Putranto, penayangan video peluncuran, dan pengenalan website IMPACT Talks 2026.',
      'Program ini mencakup tiga komponen: edukasi masyarakat melalui tiga seri webinar, pengembangan website sebagai pusat informasi, serta rencana penerbitan buku kolaboratif mahasiswa setelah rangkaian webinar selesai.',
      'Webinar dijadwalkan pada 6, 12, dan 20 Desember 2026 dengan tema literasi digital, keuangan dan pengembangan usaha, serta kesehatan dan perlindungan hukum. Informasi dan pendaftaran tersedia melalui website IMPACT Talks 2026.',
    ],
    imageUrl: '/src/assets/images/about_webinar_illustration_1795014700098.jpg',
    imageAlt: 'Laptop menayangkan webinar IMPACT Talks 2026 Universitas Siber Muhammadiyah',
    featured: true,
  },
  {
    id: 'news-02',
    date: '6 Des 2026',
    title: 'Webinar Series 1 IMPACT Talks 2026: Masyarakat Cerdas Digital',
    excerpt:
      'Series 1 membahas pemanfaatan teknologi digital secara aman, bijak, dan produktif.',
    body: [
      'Yogyakarta, Ahad, 6 Desember 2026 — Kelompok 8 Proyek Berbasis Masyarakat Universitas (PBMU) Universitas Siber Muhammadiyah melaksanakan Webinar Series 1 IMPACT Talks 2026 secara daring melalui Zoom Meeting pada pukul 09.00 WIB. Kegiatan bertema Masyarakat Cerdas Digital: Aman, Adaptif, dan Produktif di Era Teknologi ini dihadiri masyarakat umum, pelajar, mahasiswa, serta pelaku UMKM.',
      'Narasumber eksternal Arif Nur Faudin, S.Kom., M.Kom., Kepala Unit IT RS PKU Muhammadiyah Mayong Jepara, menyampaikan topik Membangun Masyarakat Cerdas dan Aman di Tengah Transformasi Digital.',
      'Pembicara mahasiswa Kelompok 8 turut menyampaikan materi: Agung Maulana Malik tentang pemanfaatan AI secara bijak; Andang Kirmawan tentang perlindungan data pribadi dan penipuan digital; Agus Widiyanto tentang ruang digital bagi UMKM lokal; dan Leonando Prastiko tentang layanan digital untuk produktivitas masyarakat.',
      'Acara dipandu MC sekaligus moderator Edwin Cahyo Putranto, dengan dukungan tim admin Zoom, presensi, pre-test dan post-test, serta notulensi dari anggota Kelompok 8. Sesi dilengkapi pre-test, post-test, dan tanya jawab bersama peserta.',
      'Webinar ini menjadi pembuka rangkaian IMPACT Talks 2026 yang dilanjutkan dengan Series 2 pada 12 Desember dan Series 3 pada 20 Desember 2026. Kegiatan gratis dan terbuka untuk umum.',
      'Dokumentasi dan rekaman tersedia melalui website IMPACT Talks 2026 dan grup WhatsApp peserta. Informasi lanjutan dapat diakses melalui https://s.id/registrasiwebinarpbmu.',
    ],
    imageUrl: '/src/assets/images/about_webinar_illustration_1795014700098.jpg',
    imageAlt: 'Koordinasi persiapan materi webinar oleh mahasiswa',
  },
  {
    id: 'news-03',
    date: '8 Nov 2026',
    title: 'Buku Kolaboratif IMPACT Talks 2026 Direncanakan Setelah Tiga Seri Webinar',
    excerpt:
      'Buku kolaboratif direncanakan disusun setelah seluruh rangkaian webinar selesai.',
    body: [
      'Setelah tiga seri webinar selesai, sebelas mahasiswa pembicara akan menyusun buku kolaboratif bertajuk Masyarakat Cerdas, Sehat, dan Berdaya di Era Digital.',
      'Setiap bab ditulis berdasarkan topik masing-masing pembicara dalam webinar sehingga menjadi panduan lengkap yang terstruktur bagi keluarga maupun pelaku UMKM.',
    ],
    imageUrl: '/src/assets/images/about_webinar_illustration_1795014700098.jpg',
    imageAlt: 'Kolaborasi mahasiswa menyusun naskah buku IMPACT Talks 2026',
  },
  {
    id: 'news-04',
    date: '1 Nov 2026',
    title: 'Jadwal Resmi Tiga Seri Webinar IMPACT Talks 2026',
    excerpt:
      'Catat jadwal pelaksanaan 6, 12, dan 20 Desember 2026 secara daring melalui Zoom Meeting.',
    body: [
      'Pendaftaran resmi IMPACT Talks 2026 dibuka untuk masyarakat umum, pelajar, mahasiswa, dan pelaku UMKM tanpa dipungut biaya.',
    ],
    schedule: WEBINAR_SERIES,
    imageUrl: '/src/assets/images/about_webinar_illustration_1795014700098.jpg',
    imageAlt: 'Jadwal resmi tiga seri webinar IMPACT Talks 2026',
  },
];

function getNewsAuthor(article: NewsArticle): string {
  if (article.id === 'news-01') return 'Edwin Cahyo Putranto';
  if (article.id === 'news-02') return 'Rizal Ode dan Maman Rosmana';
  return 'Agung Maulana Malik';
}

function NewsScheduleTable({ series }: { series: readonly WebinarSeries[] }) {
  return (
    <section className="space-y-2" aria-labelledby="news-schedule-heading">
      <h3 id="news-schedule-heading" className="text-sm font-semibold text-[#083D45]">
        Jadwal Tiga Seri Webinar
      </h3>
      <p className="text-xs text-[#57615B] sm:hidden">Geser tabel ke samping untuk melihat seluruh jadwal.</p>
      <div
        role="region"
        aria-label="Jadwal tiga seri webinar IMPACT Talks 2026"
        tabIndex={0}
        className="overflow-x-auto rounded-lg border border-[#DCE3E0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#09524B]"
      >
        <table className="w-full min-w-[36rem] text-left text-sm">
          <caption className="sr-only">Tanggal, waktu, dan tema setiap seri webinar IMPACT Talks 2026.</caption>
          <thead className="bg-[#EEF5F4] text-[#083D45]">
            <tr>
              <th scope="col" className="px-3 py-2.5 font-semibold">Seri</th>
              <th scope="col" className="px-3 py-2.5 font-semibold">Hari, tanggal &amp; waktu</th>
              <th scope="col" className="px-3 py-2.5 font-semibold">Tema</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E6ECEA] text-[#3F4742]">
            {series.map((session) => (
              <tr key={session.id} className="align-top">
                <th scope="row" className="whitespace-nowrap px-3 py-3 font-semibold text-[#083D45]">
                  {session.code}
                </th>
                <td className="whitespace-nowrap px-3 py-3 leading-relaxed">
                  <p>{session.dateLabel}</p>
                  <p className="mt-1 text-xs font-semibold text-[#09524B]">{session.timeLabel}</p>
                </td>
                <td className="min-w-[16rem] px-3 py-3 leading-relaxed">{session.title}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-xs leading-relaxed text-[#57615B]">
        Seluruh sesi melalui Zoom Meeting, dengan estimasi durasi 125–140 menit.
      </p>
    </section>
  );
}

const RECORDING_ITEMS: RecordingItem[] = [
  {
    seriesId: 'series-01',
    code: 'Series #01',
    badgeClass: 'bg-[#064E53] text-white',
    thumbBgClass: 'bg-gradient-to-br from-[#064E53] to-[#117980]',
    title: 'Masyarakat Cerdas Digital: Aman, Adaptif, dan Produktif di Era Teknologi',
    youtubeId: 'A98YPD-Z1Zc',
    dateLabel: 'Ahad, 6 Desember 2026',
    imageUrl: 'https://i.ytimg.com/vi/A98YPD-Z1Zc/hqdefault.jpg',
    imageAlt: 'Thumbnail rekaman Series #01 Literasi Digital',
    summary:
      'Membahas pemanfaatan AI secara bijak, perlindungan data pribadi, verifikasi hoaks, dan digitalisasi produk lokal.',
  },
  {
    seriesId: 'series-02',
    code: 'Series #02',
    badgeClass: 'bg-[#D99B26] text-white',
    thumbBgClass: 'bg-gradient-to-br from-[#F7E4AF] to-[#F2D388]',
    title: 'Masyarakat Mandiri Finansial: Literasi Keuangan dan Pengembangan Usaha',
    youtubeId: '91aqqvZjCgo',
    dateLabel: 'Sabtu, 12 Desember 2026',
    imageUrl: 'https://i.ytimg.com/vi/91aqqvZjCgo/hqdefault.jpg',
    imageAlt: 'Thumbnail rekaman Series #02 Literasi Keuangan',
    summary:
      'Membahas pencatatan kas rumah tangga dan UMKM, pemilihan bank digital yang aman, serta strategi pemasaran digital.',
  },
  {
    seriesId: 'series-03',
    code: 'Series #03',
    badgeClass: 'bg-[#0B6A5E] text-white',
    thumbBgClass: 'bg-gradient-to-br from-[#D6EDE5] to-[#BFE2D6]',
    title: 'Masyarakat Sehat dan Berdaya: Literasi Kesehatan, Hak Pasien, dan Perlindungan Hukum',
    dateLabel: 'Ahad, 20 Desember 2026',
    imageUrl: '/src/assets/images/about_webinar_illustration_1795014700098.jpg',
    imageAlt: 'Thumbnail rekaman Series #03 Kesehatan dan Hukum',
    summary:
      'Membahas hak dan kewajiban peserta JKN, persetujuan tindakan medis, serta mekanisme resmi pengaduan layanan kesehatan.',
  },
];

const KICKOFF_RECORDING: RecordingItem = {
  code: 'Kick Off',
  badgeClass: 'bg-[#064E53] text-white',
  thumbBgClass: 'bg-gradient-to-br from-[#064E53] to-[#117980]',
  title: 'Kick Off IMPACT Talks 2026',
  youtubeId: 'a7ORIYVUuEg',
  dateLabel: 'Jumat, 4 Desember 2026',
  imageUrl: 'https://i.ytimg.com/vi/a7ORIYVUuEg/hqdefault.jpg',
  imageAlt: 'Thumbnail rekaman Kick Off IMPACT Talks 2026',
  summary: 'Peluncuran program dan pengenalan website IMPACT Talks 2026.',
};

const MATERIAL_ITEMS: MaterialItem[] = [
  {
    seriesId: 'series-01',
    title: 'Presentasi Series #01',
    subtitle: 'Literasi Digital dan Pemberdayaan Digital',
  },
  {
    seriesId: 'series-02',
    title: 'Presentasi Series #02',
    subtitle: 'Literasi Keuangan dan Kemandirian Ekonomi',
  },
  {
    seriesId: 'series-03',
    title: 'Presentasi Series #03',
    subtitle: 'Literasi Kesehatan dan Perlindungan Hukum',
  },
];

const KICKOFF_PHOTOS: GalleryPhoto[] = [
  '1796383039022', '1796383046298', '1796383052884',
  '1796383059275', '1796383065688', '1796383072291', '1796383078260', '1796383084789',
  '1796383090832', '1796383097133', '1796383103127', '1796383109686', '1796383138985',
  '1796383150819', '1796383157063', '1796383162915', '1796383170430', '1796383179390',
].map((id, index) => ({
  id,
  title: 'Kick Off IMPACT Talks 2026',
  caption: 'Sosialisasi PBMU dan peluncuran website, 4 Desember 2026.',
  imageUrl: `/src/assets/images/publikasi/kick-off/image-${id}.png`,
  imageAlt: `Dokumentasi Kick Off IMPACT Talks 2026, foto ${index + 1}`,
}));

type CategoryAnchor = 'berita' | 'rekaman' | 'galeri' | 'materi';

export function PublicationsPage({ onNavigate, galleryOnly = false, newsOnly = false }: PublicationsPageProps) {
  const [activeCategory, setActiveCategory] = useState<CategoryAnchor>('berita');
  const [selectedArticle, setSelectedArticle] = useState<NewsArticle | null>(null);
  const [selectedRecording, setSelectedRecording] = useState<RecordingItem | null>(null);
  const [selectedGalleryIndex, setSelectedGalleryIndex] = useState<number | null>(null);
  const [galleryFilter, setGalleryFilter] = useState(() => {
    const filter = new URLSearchParams(window.location.search).get('kegiatan');
    return filter && ['Semua', 'Kick Off', 'Series 1', 'Series 2', 'Series 3'].includes(filter) ? filter : 'Semua';
  });
  const seriesOnePhotos: GalleryPhoto[] = Object.entries(import.meta.glob('../assets/images/publikasi/webinar-01/*.{JPG,jpeg}', { eager: true, query: '?url', import: 'default' })).sort(([first], [second]) => first.localeCompare(second, undefined, { numeric: true })).map(([path, url], index) => ({ id: path, title: 'Webinar Series 1', caption: 'Dokumentasi Webinar Series 1, 6 Desember 2026.', imageUrl: url as string, imageAlt: `Dokumentasi Webinar Series 1, foto ${index + 1}` }));
  const seriesTwoPhotos: GalleryPhoto[] = Object.entries(
    import.meta.glob('../assets/images/publikasi/webinar-02/*.jpg', { eager: true, query: '?url', import: 'default' }),
  ).sort(([first], [second]) => first.localeCompare(second, undefined, { numeric: true })).map(([path, url], index) => ({
    id: path,
    title: 'Webinar Series 2',
    caption: 'Dokumentasi Webinar Series 2, 12 Desember 2026.',
    imageUrl: url as string,
    imageAlt: `Dokumentasi Webinar Series 2, foto ${index + 1}`,
  }));
  const GALLERY_PHOTOS: GalleryPhoto[] = galleryFilter === 'Semua' ? [...KICKOFF_PHOTOS, ...seriesOnePhotos, ...seriesTwoPhotos] : galleryFilter === 'Kick Off' ? KICKOFF_PHOTOS : galleryFilter === 'Series 1' ? seriesOnePhotos : galleryFilter === 'Series 2' ? seriesTwoPhotos : [];
  const [materialSeries, setMaterialSeries] = useState(1);
  const seriesTwoMaterials = [
    ['Perdana Nur Ambar Setyawan', 'Aspek hukum perbankan digital', new URL('../assets/pdf/publikasi/web-series2/01-perdana-nur-ambar-setyawan-aspek-hukum-perbankan-digital.pdf', import.meta.url).href],
    ['Rizal Ode', 'Pencatatan keuangan sederhana untuk keluarga dan usaha', new URL('../assets/pdf/publikasi/web-series2/02-rizal-ode-pencatatan-keuangan-sederhana-untuk-keluarga-dan-usaha.pdf', import.meta.url).href],
    ['Edwin Cahyo Putranto', 'Mengenali bank digital yang aman dan risiko investasi di era digital', new URL('../assets/pdf/publikasi/web-series2/03-edwin-cahyo-putranto-mengenali-bank-digital-yang-aman-dan-risiko-investasi-di-era-digital.pdf', import.meta.url).href],
    ['Anita Rahayu', 'Langkah praktis memulai dan mengelola usaha kecil', new URL('../assets/pdf/publikasi/web-series2/04-anita-rahayu-langkah-praktis-memulai-dan-mengelola-usaha-kecil.pdf', import.meta.url).href],
    ['Maman Rosmana', 'Strategi pemasaran digital bagi pelaku UMKM', new URL('../assets/pdf/publikasi/web-series2/05-maman-rosmana-strategi-pemasaran-digital-bagi-pelaku-umkm.pdf', import.meta.url).href],
  ];

  const featuredNews = NEWS_ARTICLES[1];
  const secondaryNews = NEWS_ARTICLES.filter((article) => article !== featuredNews);

  function jumpToSection(category: CategoryAnchor, elementId: string) {
    setActiveCategory(category);
    const el = document.getElementById(elementId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  if (newsOnly) {
    return (
      <div className="max-w-4xl mx-auto px-5 sm:px-6 py-10">
        <button type="button" onClick={() => selectedArticle ? setSelectedArticle(null) : onNavigate('/publikasi')} className="text-sm font-semibold text-[#09524B] hover:underline">← {selectedArticle ? 'Kembali ke daftar berita' : 'Kembali ke Publikasi'}</button>
        {selectedArticle ? (
          <article className="mt-6">
            <p className="text-sm text-[#57615B]">{selectedArticle.date} · {getNewsAuthor(selectedArticle)}</p>
            <h1 className="mt-2 text-2xl sm:text-3xl font-bold text-[#083D45]">{selectedArticle.title}</h1>
            <img src={selectedArticle.imageUrl} alt={selectedArticle.imageAlt} className="mt-6 w-full max-h-96 object-contain bg-[#F5F8F7] rounded-lg" />
            <div className="mt-6 space-y-4 text-sm sm:text-base leading-relaxed text-[#3F4742]">
              {selectedArticle.body.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
              {selectedArticle.schedule && <NewsScheduleTable series={selectedArticle.schedule} />}
            </div>
          </article>
        ) : (
          <section>
            <h1 className="mt-6 text-3xl font-bold text-[#083D45]">Berita &amp; Informasi</h1>
            <div className="mt-6 divide-y divide-[#DCE3E0] border-y border-[#DCE3E0]">{[featuredNews, ...secondaryNews].map((article) => (
              <button key={article.id} type="button" onClick={() => { setSelectedArticle(article); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="w-full flex items-center gap-4 py-4 text-left hover:bg-[#F5F8F7]">
                <img src={article.imageUrl} alt="" className="w-24 sm:w-32 aspect-video rounded-md object-cover shrink-0" />
                <span className="min-w-0 flex-1"><span className="block text-xs text-[#57615B]">{article.date} · {getNewsAuthor(article)}</span><span className="mt-1 block font-semibold text-[#083D45]">{article.title}</span><span className="mt-1 block text-sm text-[#57615B]">{article.excerpt}</span></span>
                <ArrowRight className="w-4 h-4 shrink-0 text-[#09524B]" aria-hidden="true" />
              </button>
            ))}</div>
          </section>
        )}
      </div>
    );
  }

  if (galleryOnly) {
    return (
      <main className="max-w-[1280px] mx-auto px-5 sm:px-6 py-10">
        <button type="button" onClick={() => onNavigate('/publikasi')} className="text-sm font-semibold text-[#09524B] hover:underline">← Kembali ke Publikasi</button>
        <h1 className="mt-5 text-3xl font-bold text-[#083D45]">Galeri Kegiatan</h1>
        <div role="group" aria-label="Filter galeri kegiatan" className="mt-5 flex flex-wrap gap-2">
          {['Semua', 'Kick Off', 'Series 1', 'Series 2', 'Series 3'].map((filter) => (
            <button key={filter} type="button" aria-pressed={galleryFilter === filter} onClick={() => setGalleryFilter(filter)} className={`rounded-md px-3 py-2 text-sm font-semibold ${galleryFilter === filter ? 'bg-[#064E53] text-white' : 'bg-[#EFF5F4] text-[#083D45] hover:bg-[#D4E9E3]'}`}>{filter}</button>
          ))}
        </div>
        {GALLERY_PHOTOS.length > 0 ? <div className="mt-6 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {GALLERY_PHOTOS.map((photo, index) => <button key={photo.id} type="button" onClick={() => setSelectedGalleryIndex(index)} className="relative overflow-hidden rounded-lg border border-[#DCE3E0] text-left"><img src={photo.imageUrl} alt={photo.imageAlt} loading="lazy" className="aspect-video w-full object-cover" /><span className="absolute bottom-2 left-2 rounded bg-[#064E53] px-2 py-1 text-xs font-semibold text-white">{photo.title === 'Webinar Series 1' ? 'Series 1' : photo.title === 'Webinar Series 2' ? 'Series 2' : 'Kick Off'}</span></button>)}
        </div> : <p className="py-12 text-sm text-[#57615B]">Dokumentasi {galleryFilter} belum tersedia.</p>}
        {selectedGalleryIndex !== null && <div role="dialog" aria-modal="true" aria-label="Galeri Foto Kegiatan" className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4" onClick={() => setSelectedGalleryIndex(null)}><div className="max-h-[90vh] max-w-full overflow-auto rounded-lg bg-white" onClick={(event) => event.stopPropagation()}><img src={GALLERY_PHOTOS[selectedGalleryIndex].imageUrl} alt={GALLERY_PHOTOS[selectedGalleryIndex].imageAlt} className="max-h-[70vh] max-w-full object-contain" /><div className="flex items-center justify-between gap-4 p-4"><span className="text-sm font-semibold">{GALLERY_PHOTOS[selectedGalleryIndex].title} · {selectedGalleryIndex + 1} / {GALLERY_PHOTOS.length}</span><div className="flex gap-2"><button type="button" aria-label="Foto sebelumnya" onClick={() => setSelectedGalleryIndex((selectedGalleryIndex - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length)}><ChevronLeft /></button><button type="button" aria-label="Foto berikutnya" onClick={() => setSelectedGalleryIndex((selectedGalleryIndex + 1) % GALLERY_PHOTOS.length)}><ChevronRight /></button><button type="button" aria-label="Tutup galeri" onClick={() => setSelectedGalleryIndex(null)}><X /></button></div></div></div></div>}
      </main>
    );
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
                <span>Beranda</span>
              </button>
              <ChevronRight className="w-3.5 h-3.5 text-[#8AB8AF]" />
              <span className="font-semibold text-white">Publikasi</span>
            </nav>

            <div className="flex items-center">
              <h1 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
                Publikasi
              </h1>
            </div>

            <p className="text-sm sm:text-[15px] text-[#D7EFE9] leading-relaxed max-w-[46ch]">
              Kumpulan berita, dokumentasi, rekaman, dan materi edukasi kegiatan IMPACT Talks 2026.
            </p>
          </div>
        </div>
      </section>

      {/* 4-Category Navigation Strip */}
      <section className="pt-5 pb-2">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-6">
          <div className="bg-[#EEF5F4] border border-[#D8E5E2] rounded-xl grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-[#D3E1DD]">
            {[
              {
                id: 'berita' as CategoryAnchor,
                target: 'sec-berita',
                label: 'Berita & Informasi',
                icon: Newspaper,
              },
              {
                id: 'rekaman' as CategoryAnchor,
                target: 'sec-rekaman',
                label: 'Rekaman Webinar',
                icon: PlaySquare,
              },
              {
                id: 'galeri' as CategoryAnchor,
                target: 'sec-galeri',
                label: 'Galeri Kegiatan',
                icon: ImageIcon,
              },
              {
                id: 'materi' as CategoryAnchor,
                target: 'sec-materi',
                label: 'Buku Kolaboratif',
                icon: BookOpen,
              },
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => jumpToSection(tab.id, tab.target)}
                  className={`px-4 py-3.5 flex items-center justify-center gap-2.5 text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${isActive
                    ? 'text-[#064E53] bg-white/70'
                    : 'text-[#142624] hover:text-[#064E53] hover:bg-white/40'
                    }`}
                >
                  <Icon className="w-5 h-5 text-[#09524B] shrink-0" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Main 3-Column Content Grid */}
      <section className="py-6 pb-12">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
            {/* Column 1: Berita & Informasi Terbaru */}
            <div id="sec-berita" className="space-y-4">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <h2 className="font-display text-lg sm:text-xl font-bold text-[#083D45]">
                    Berita &amp; Informasi Terbaru
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('/publikasi/berita')}
                  className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold text-[#083D45] bg-[#F5F8F7] hover:bg-[#E8F1EF] border border-[#D4E0DD] rounded-full transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Lihat Semua</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Featured News Card */}
              <article className="bg-white border border-[#DCE3E0] rounded-2xl p-4 shadow-xs grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
                <div className="sm:col-span-6 relative rounded-xl overflow-hidden aspect-[4/3] bg-[#083D45]">
                  <img
                    src={featuredNews.imageUrl}
                    alt={featuredNews.imageAlt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-[#EBB33A] text-white text-[11px] font-bold shadow-xs">
                    Berita Utama
                  </span>
                </div>

                <div className="sm:col-span-6 space-y-2">
                  <div className="flex items-center gap-1.5 text-xs text-[#57615B]">
                    <Calendar className="w-3.5 h-3.5 text-[#09524B]" />
                    <span className="tabular-nums">{featuredNews.date} · {getNewsAuthor(featuredNews)}</span>
                  </div>
                  <h3 className="font-display text-[15px] font-bold text-[#083D45] leading-snug">
                    {featuredNews.title}
                  </h3>
                  <p className="text-xs text-[#4A524D] leading-relaxed line-clamp-3">
                    {featuredNews.excerpt}
                  </p>
                  <button
                    type="button"
                    onClick={() => setSelectedArticle(featuredNews)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-[#083D45] bg-white hover:bg-[#EFF5F4] border border-[#C8D7D4] rounded-full transition-colors cursor-pointer"
                  >
                    <span>Baca Selengkapnya</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>

              {/* 3 Compact Secondary News Items */}
              <div className="space-y-3">
                {secondaryNews.map((article) => (
                  <article
                    key={article.id}
                    onClick={() => setSelectedArticle(article)}
                    className="bg-white border border-[#DCE3E0] hover:border-[#09524B]/40 rounded-2xl p-2.5 flex items-center gap-3.5 transition-colors cursor-pointer group"
                  >
                    <img
                      src={article.imageUrl}
                      alt={article.imageAlt}
                      referrerPolicy="no-referrer"
                      className="w-24 sm:w-28 aspect-[4/3] rounded-xl object-cover shrink-0 bg-[#EEF5F4]"
                    />
                    <div className="min-w-0 flex-1 space-y-1">
                      <div className="flex items-center gap-1.5 text-[11px] text-[#57615B]">
                        <Calendar className="w-3 h-3 text-[#09524B]" />
                        <span className="tabular-nums">{article.date} · {getNewsAuthor(article)}</span>
                      </div>
                      <h3 className="font-display text-xs sm:text-[13px] font-bold text-[#083D45] leading-snug group-hover:text-[#09524B]">
                        {article.title}
                      </h3>
                    </div>
                    <span className="w-8 h-8 rounded-full border border-[#D4E0DD] text-[#09524B] flex items-center justify-center shrink-0 group-hover:bg-[#09524B] group-hover:text-white transition-colors">
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </article>
                ))}
              </div>
            </div>

            {/* Column 2: Rekaman Webinar + Galeri Kegiatan */}
            <div className="space-y-6">
              {/* Rekaman Webinar */}
              <div id="sec-rekaman" className="space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <h2 className="font-display text-lg sm:text-xl font-bold text-[#083D45]">
                      Rekaman Webinar
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedRecording(RECORDING_ITEMS[0])}
                    className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold text-[#083D45] bg-[#F5F8F7] hover:bg-[#E8F1EF] border border-[#D4E0DD] rounded-full transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>Lihat Semua</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="bg-white border border-[#DCE3E0] rounded-2xl divide-y divide-[#E6ECEA] shadow-xs overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setSelectedRecording(KICKOFF_RECORDING)}
                    className="w-full p-3 flex items-center gap-3 text-left hover:bg-[#F7FAF9] transition-colors group"
                  >
                    <span className="relative w-28 sm:w-32 aspect-video rounded-xl overflow-hidden shrink-0">
                      <img
                        src="https://i.ytimg.com/vi/a7ORIYVUuEg/hqdefault.jpg"
                        alt=""
                        className="h-full w-full object-cover"
                      />
                      <span className="absolute inset-0 bg-black/15 flex items-center justify-center">
                        <span className="w-8 h-8 rounded-full bg-white/85 text-[#083D45] flex items-center justify-center shadow-sm transition-transform group-hover:scale-105">
                          <Play className="w-3.5 h-3.5 fill-current ml-0.5" aria-hidden="true" />
                        </span>
                      </span>
                    </span>
                    <span className="min-w-0">
                      <span className="block font-display text-sm font-bold text-[#083D45]">Kick Off IMPACT Talks 2026</span>
                      <span className="mt-1 block text-xs leading-relaxed text-[#57615B]">Peluncuran program dan pengenalan website IMPACT Talks 2026.</span>
                    </span>
                  </button>
                  {RECORDING_ITEMS.map((rec) => (
                    <button
                      key={rec.seriesId}
                      type="button"
                      onClick={() => setSelectedRecording(rec)}
                      className="w-full p-3 flex items-center gap-3 text-left hover:bg-[#F7FAF9] transition-colors cursor-pointer group"
                    >
                      <div className="relative w-28 sm:w-32 aspect-video rounded-xl overflow-hidden shrink-0">
                        <img
                          src={rec.imageUrl}
                          alt={rec.imageAlt}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-black/15 flex items-center justify-center">
                          <span className="w-8 h-8 rounded-full bg-white/85 text-[#083D45] flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
                            <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                          </span>
                        </div>
                      </div>

                      <div className="min-w-0 flex-1 space-y-1">
                        <span
                          className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold ${rec.badgeClass}`}
                        >
                          {rec.code}
                        </span>
                        <h3 className="font-display text-xs sm:text-[13px] font-bold text-[#083D45] leading-snug">
                          {rec.title}
                        </h3>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Galeri Kegiatan */}
              <div id="sec-galeri" className="space-y-3.5">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <h2 className="font-display text-lg sm:text-xl font-bold text-[#083D45]">
                      Galeri Kegiatan
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      onNavigate('/publikasi/galeri');
                      window.history.replaceState({}, '', `/publikasi/galeri?kegiatan=${encodeURIComponent(galleryFilter)}`);
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold text-[#083D45] bg-[#F5F8F7] hover:bg-[#E8F1EF] border border-[#D4E0DD] rounded-full transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>Lihat Semua</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div role="group" aria-label="Filter galeri kegiatan" className="flex flex-wrap gap-2">
                  {['Semua', 'Kick Off', 'Series 1', 'Series 2', 'Series 3'].map((filter) => (
                    <button key={filter} type="button" aria-pressed={galleryFilter === filter} onClick={() => setGalleryFilter(filter)} className={`rounded-md px-3 py-1.5 text-xs font-semibold cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#064E53] ${galleryFilter === filter ? 'bg-[#064E53] text-white hover:bg-[#083D45]' : 'bg-[#EFF5F4] text-[#083D45] hover:bg-[#D4E9E3]'}`}>
                      {filter}
                    </button>
                  ))}
                </div>
                {GALLERY_PHOTOS.length > 0 ? <div className="grid grid-cols-3 gap-3">
                  {(galleryFilter === 'Semua' ? [KICKOFF_PHOTOS[0], seriesOnePhotos[0], seriesTwoPhotos[0]].filter(Boolean) : GALLERY_PHOTOS.slice(0, 3)).map((photo) => (
                    <button
                      key={photo.id}
                      type="button"
                      onClick={() => setSelectedGalleryIndex(GALLERY_PHOTOS.indexOf(photo))}
                      className="group relative aspect-[4/3] rounded-xl overflow-hidden border border-[#DCE3E0] bg-[#EEF5F4] cursor-pointer"
                    >
                      <img
                        src={photo.imageUrl}
                        alt={photo.imageAlt}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                      />
                      <span className="absolute bottom-1 left-1 rounded bg-[#064E53] px-1.5 py-0.5 text-[10px] font-semibold text-white">{photo.title === 'Webinar Series 1' ? 'Series 1' : photo.title === 'Webinar Series 2' ? 'Series 2' : 'Kick Off'}</span>
                    </button>
                  ))}
                </div> : <p className="py-5 text-sm text-[#57615B]">Dokumentasi {galleryFilter} belum tersedia.</p>}
              </div>
            </div>

            <section className="lg:col-span-2" aria-labelledby="webinar-materials">
              <div className="flex flex-col gap-4 border-b border-[#DCE3E0] pb-4 sm:flex-row sm:items-end sm:justify-between">
                <div><h2 id="webinar-materials" className="font-display text-xl font-bold text-[#083D45]">Materi Webinar</h2><p className="mt-1 text-sm text-[#57615B]">Materi narasumber dan pembicara setiap seri.</p></div>
                <div role="group" aria-label="Pilih seri materi" className="flex flex-wrap gap-2">{[1, 2, 3].map((series) => <button key={series} type="button" aria-pressed={materialSeries === series} onClick={() => setMaterialSeries(series)} className={`rounded-md px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#064E53] ${materialSeries === series ? 'bg-[#064E53] text-white' : 'bg-[#EFF5F4] text-[#083D45] hover:bg-[#D4E9E3]'}`}>Series {series}</button>)}</div>
              </div>
              {materialSeries === 1 ? <div className="mt-4 divide-y divide-[#DCE3E0]">
                {[
                  ['Arif Nur Faudin, S.Kom., M.Kom.', 'Masyarakat Cerdas Digital', '01-arif-nur-faudin-masyarakat-cerdas-digital.pdf'],
                  ['Agung Maulana Malik', 'Pemanfaatan AI secara bijak untuk kehidupan sehari-hari', '02-agung-maulana-malik-pemanfaatan-ai.pdf'],
                  ['Andang Kirmawan', 'Melindungi data pribadi dan menghindari penipuan digital', '03-andang-kirmawan-perlindungan-data-pribadi.pdf'],
                  ['Agus Widiyanto', 'Pemanfaatan ruang digital bagi UMKM', '04-agus-widiyanto-ruang-digital-umkm.pdf'],
                  ['Leonando Prastiko', 'Memanfaatkan Layanan Digital untuk Produktivitas Masyarakat', '05-leonando-prastiko-produktivitas-digital.pdf'],
                ].map(([speaker, title, filename]) => (
                  <a key={filename} href={`/src/assets/pdf/publikasi/web-series1/${encodeURIComponent(filename)}`} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-4 px-2 py-4 text-sm transition-colors hover:bg-[#F5F8F7] focus-visible:outline-2 focus-visible:outline-[#064E53]">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-[#E3EFEC] text-[#09524B]"><FileText className="h-5 w-5" aria-hidden="true" /></span>
                    <span className="min-w-0 flex-1"><span className="block font-semibold text-[#083D45]">{title}</span><span className="mt-1 block text-[#57615B]">{speaker}</span></span>
                    <span className="inline-flex shrink-0 items-center gap-1 font-semibold text-[#09524B]">PDF <ArrowRight className="h-4 w-4" aria-hidden="true" /></span>
                  </a>
                ))}
              </div> : materialSeries === 2 ? <div className="mt-4 divide-y divide-[#DCE3E0]">
                {seriesTwoMaterials.map(([speaker, title, pdfUrl]) => (
                  <a key={pdfUrl} href={pdfUrl} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-4 px-2 py-4 text-sm transition-colors hover:bg-[#F5F8F7] focus-visible:outline-2 focus-visible:outline-[#064E53]">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-[#E3EFEC] text-[#09524B]"><FileText className="h-5 w-5" aria-hidden="true" /></span>
                    <span className="min-w-0 flex-1"><span className="block font-semibold text-[#083D45]">{title}</span><span className="mt-1 block text-[#57615B]">{speaker}</span></span>
                    <span className="inline-flex shrink-0 items-center gap-1 font-semibold text-[#09524B]">PDF <ArrowRight className="h-4 w-4" aria-hidden="true" /></span>
                  </a>
                ))}
              </div> : <p className="py-8 text-sm text-[#57615B]">Materi Series {materialSeries} belum tersedia.</p>}
            </section>

            {/* Buku Kolaboratif Promo */}
            <div id="sec-materi" className="lg:col-span-2">
              {/* Buku Kolaboratif Promo Card */}
              <div className="bg-[#E9F3F0] border border-[#D4E4DF] rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-center gap-5">
                <div className="relative shrink-0 w-32 sm:w-36 py-1">
                  <div className="relative rounded-r-md overflow-hidden border border-[#083D45]/25 shadow-lg transform -rotate-3 bg-[#083D45] aspect-[2/3] flex">
                    <div className="w-2.5 bg-[#05333A] border-r border-[#F2B533]/40 shrink-0" />
                    <div className="relative flex-1 h-full">
                      <img
                        src={SITE_MEDIA.bookCover.imageUrl}
                        alt={SITE_MEDIA.bookCover.imageAlt}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-x-0 bottom-0 bg-white/95 px-1.5 py-1 flex items-center justify-center border-t border-[#E3E0D6]">
                        <img
                          src="/assets/images/image_67a3b217.png"
                          alt="Logo SiberMu"
                          referrerPolicy="no-referrer"
                          className="h-3 w-auto object-contain"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="w-full max-w-3xl space-y-3">
                  <h3 className="font-display text-lg sm:text-xl font-bold text-[#083D45] leading-snug">
                    Buku Kolaboratif IMPACT Talks 2026
                  </h3>
                  <p className="text-sm text-[#3F4742] leading-relaxed">
                    Kumpulan 11 bab karya mahasiswa lintas disiplin, terbagi dalam tiga tema: literasi digital, kemandirian ekonomi, serta kesehatan dan perlindungan hukum.
                  </p>
                  <p className="text-xs font-semibold text-[#57615B]">Rencana terbit Januari 2027</p>
                  <button
                    type="button"
                    onClick={() => onNavigate('/buku')}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#EBB33A] hover:bg-[#D59D24] text-[#142624] text-xs font-bold transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>Lihat Buku</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* News Article Reader Modal */}
      {selectedArticle && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="news-modal-title"
          className="fixed inset-0 z-50 bg-black/55 backdrop-blur-2xs flex items-center justify-center p-4"
          onClick={() => setSelectedArticle(null)}
        >
          <div
            className={`bg-white border border-[#DCE3E0] rounded-2xl max-w-2xl w-full ${selectedArticle.schedule ? 'max-h-[96vh]' : 'max-h-[88vh]'} flex flex-col overflow-hidden shadow-xl`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className={`relative shrink-0 aspect-[16/9] ${selectedArticle.schedule ? 'max-h-[16vh]' : 'max-h-[30vh]'} w-full bg-[#083D45]`}>
              <img
                src={selectedArticle.imageUrl}
                alt={selectedArticle.imageAlt}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setSelectedArticle(null)}
                aria-label="Tutup berita"
                className="absolute top-3 right-3 p-2 rounded-full bg-white/90 text-[#141816] hover:bg-white shadow-sm cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 space-y-3 overflow-y-auto min-h-0">
              <div className="flex items-center gap-2 text-xs text-[#57615B]">
                <Calendar className="w-3.5 h-3.5 text-[#09524B]" />
                <span className="tabular-nums">{selectedArticle.date} · {getNewsAuthor(selectedArticle)}</span>
              </div>
              <h2
                id="news-modal-title"
                className="font-display text-xl font-bold text-[#083D45] leading-snug"
              >
                {selectedArticle.title}
              </h2>
              <div className="space-y-3 text-sm text-[#3F4742] leading-relaxed">
                {selectedArticle.body.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
                {selectedArticle.schedule && <NewsScheduleTable series={selectedArticle.schedule} />}
              </div>
            </div>
            <div className="p-4 shrink-0 border-t border-[#E6ECEA] flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => {
                  setSelectedArticle(null);
                  onNavigate('/rangkaian-webinar');
                }}
                className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#064E53] hover:bg-[#053C40] text-white text-xs font-semibold transition-colors cursor-pointer"
              >
                <span>Daftar Webinar Gratis</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setSelectedArticle(null)}
                className="px-4 py-2 text-xs font-semibold text-[#4A524D] hover:text-[#141816] cursor-pointer"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Webinar Recording Preview Modal */}
      {selectedRecording && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Pratinjau ${selectedRecording.title}`}
          className="fixed inset-0 z-50 bg-black/55 backdrop-blur-2xs flex items-center justify-center p-4"
          onClick={() => setSelectedRecording(null)}
        >
          <div
            className={`border rounded-2xl max-w-5xl w-full max-h-[90vh] flex flex-col overflow-hidden shadow-xl ${selectedRecording.youtubeId ? 'bg-black border-black' : 'bg-white border-[#DCE3E0]'}`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className={`relative shrink-0 aspect-video w-full max-h-[85vh] overflow-hidden ${selectedRecording.youtubeId ? 'bg-black' : `p-4 ${selectedRecording.thumbBgClass}`}`}>
              {selectedRecording.youtubeId ? (
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${selectedRecording.youtubeId}?autoplay=1`}
                  title={`Rekaman ${selectedRecording.code}: ${selectedRecording.title}`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                  className="absolute inset-0 h-full w-full border-0"
                />
              ) : (
                <>
                  <img
                    src={selectedRecording.imageUrl}
                    alt={selectedRecording.imageAlt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain"
                  />
                  <div className="absolute inset-0 bg-black/35 flex items-center justify-center text-white text-center px-6">
                    <span className="px-3 py-1 rounded-full bg-[#EBB33A] text-[#142624] text-xs font-bold">
                      Akan Dirilis Pasca-Sesi · {selectedRecording.dateLabel}
                    </span>
                  </div>
                </>
              )}
              <button
                type="button"
                onClick={() => setSelectedRecording(null)}
                aria-label="Tutup pratinjau rekaman"
                className="absolute top-3 right-3 p-2 rounded-full bg-white/90 text-[#141816] hover:bg-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

          </div>
        </div>
      )}

      {/* Gallery Lightbox Modal */}
      {selectedGalleryIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Galeri Foto Kegiatan"
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-2xs flex items-center justify-center p-4"
          onClick={() => setSelectedGalleryIndex(null)}
        >
          <div
            className="bg-white rounded-2xl w-fit max-w-full max-h-[90vh] flex flex-col overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative min-h-0 overflow-auto bg-[#083D45]">
              <img
                src={GALLERY_PHOTOS[selectedGalleryIndex].imageUrl}
                alt={GALLERY_PHOTOS[selectedGalleryIndex].imageAlt}
                referrerPolicy="no-referrer"
                className="block w-auto h-auto max-w-full max-h-[70vh] object-contain"
              />
              <button
                type="button"
                onClick={() => setSelectedGalleryIndex(null)}
                aria-label="Tutup galeri"
                className="absolute top-3 right-3 p-2 rounded-full bg-white/90 text-[#141816] hover:bg-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-4 sm:p-5 shrink-0 flex items-center justify-between gap-4">
              <div>
                <h3 className="font-display text-base font-bold text-[#083D45]">
                  {GALLERY_PHOTOS[selectedGalleryIndex].title}
                </h3>
                <p className="mt-0.5 text-xs text-[#4A524D]">
                  {GALLERY_PHOTOS[selectedGalleryIndex].caption}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    setSelectedGalleryIndex(
                      (selectedGalleryIndex - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length
                    )
                  }
                  aria-label="Foto sebelumnya"
                  className="p-2 rounded-full border border-[#DCE3E0] text-[#083D45] hover:bg-[#EEF5F4] cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setSelectedGalleryIndex((selectedGalleryIndex + 1) % GALLERY_PHOTOS.length)
                  }
                  aria-label="Foto berikutnya"
                  className="p-2 rounded-full border border-[#DCE3E0] text-[#083D45] hover:bg-[#EEF5F4] cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
