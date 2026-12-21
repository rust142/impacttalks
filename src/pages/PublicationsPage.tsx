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

type NewsInlineText = string | { italic: string } | { bold: string };
type NewsArticleBlock = string | { heading: string } | { paragraph: NewsInlineText[]; align?: 'center' } | { listItems: NewsInlineText[][] } | { image: { src: string; alt: string } } | { table: { headers: string[]; rows: string[][] } };

interface NewsArticle {
  id: string;
  date: string;
  title: string;
  excerpt: string;
  showExcerptInArticle?: boolean;
  showMetaInArticle?: boolean;
  showHeroImage?: boolean;
  body: NewsArticleBlock[];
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

function NewsArticleBody({ blocks, compact = false }: { blocks: NewsArticleBlock[]; compact?: boolean }) {
  const renderInlineText = (parts: NewsInlineText[]) => parts.map((part, index) => {
    if (typeof part === 'string') return part;
    return 'italic' in part
      ? <em key={index}>{part.italic}</em>
      : <strong key={index}>{part.bold}</strong>;
  });

  return (
    <>
      {blocks.map((block, index) => {
        if (typeof block === 'string') return <p key={index}>{block}</p>;
        if ('heading' in block) {
          return compact ? (
            <h3 key={index} className="pt-1 font-display text-sm font-bold text-[#083D45]">{block.heading}</h3>
          ) : (
            <h2 key={index} className="font-display text-lg font-bold text-[#083D45]">{block.heading}</h2>
          );
        }
        if ('paragraph' in block) return <p key={index} className={block.align === 'center' ? 'text-center' : undefined}>{renderInlineText(block.paragraph)}</p>;
        if ('image' in block) {
          return (
            <figure key={index} className="overflow-hidden rounded-lg border border-[#DCE3E0] bg-[#F5F8F7]">
              <img src={block.image.src} alt={block.image.alt} loading="lazy" className="block h-auto w-full object-contain" />
            </figure>
          );
        }
        if ('table' in block) {
          return (
            <div key={index} role="region" aria-label="Jadwal webinar IMPACT Talks 2026" tabIndex={0} className="overflow-x-auto rounded-lg border border-[#DCE3E0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#09524B]">
              <table className="w-full min-w-[48rem] text-left text-sm">
                <caption className="sr-only">Tema dan narasumber eksternal untuk tiga seri webinar IMPACT Talks 2026.</caption>
                <thead className="bg-[#EEF5F4] text-[#083D45]">
                  <tr>{block.table.headers.map((header) => <th key={header} scope="col" className="px-3 py-2.5 font-semibold">{header}</th>)}</tr>
                </thead>
                <tbody className="divide-y divide-[#E6ECEA] text-[#3F4742]">
                  {block.table.rows.map((row, rowIndex) => (
                    <tr key={rowIndex} className="align-top">
                      {row.map((cell, cellIndex) => cellIndex === 0
                        ? <th key={cellIndex} scope="row" className="whitespace-pre-line px-3 py-3 font-semibold text-[#083D45]">{cell}</th>
                        : <td key={cellIndex} className="whitespace-pre-line px-3 py-3 leading-relaxed">{cell}</td>)}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        }
        return (
          <ul key={index} className="list-disc space-y-1.5 pl-5">
            {block.listItems.map((item, itemIndex) => <li key={itemIndex}>{renderInlineText(item)}</li>)}
          </ul>
        );
      })}
    </>
  );
}

const NEWS_ARTICLES: NewsArticle[] = [
  {
    id: 'news-01',
    date: '4 Des 2026',
    title: 'Kelompok 8 PBMU Universitas Siber Muhammadiyah Resmi Luncurkan Website IMPACT Talks 2026',
    excerpt: 'Kick-off digelar daring, tiga seri webinar literasi digital, keuangan, dan kesehatan siap digelar mulai 6 Desember',
    showHeroImage: false,
    body: [
      { paragraph: [{ bold: 'YOGYAKARTA' }, ' — Kelompok 8 Proyek Berbasis Masyarakat Universitas (PBMU) Universitas Siber Muhammadiyah (Sibermu) resmi meluncurkan website IMPACT Talks 2026 dalam kegiatan Sosialisasi Program PBMU dan Kick-Off IMPACT Talks 2026, Jumat (4/12/2026). Kegiatan yang dimulai pukul 15.30 WIB tersebut berlangsung secara daring melalui Zoom Meeting dan diikuti sekitar 40 peserta, mulai dari dosen, mahasiswa, hingga tim pelaksana program.'] },
      'Kick-off ini menjadi pembuka rangkaian IMPACT Talks 2026 yang mengusung tema “From Knowledge to Community Impact: Masyarakat Cerdas, Sehat, dan Berdaya di Era Digital”. Program tersebut mengemas pengetahuan akademik menjadi edukasi praktis bagi masyarakat melalui tiga seri webinar, sebuah website resmi, dan buku kolaboratif karya mahasiswa.',
      { image: { src: new URL('../assets/images/publikasi/kick-off/reportase/01-IMAGE-REPORTASE.jpg', import.meta.url).href, alt: 'Poster kegiatan Kick-Off dan peluncuran website IMPACT Talks 2026' } },
      { paragraph: [{ italic: 'Poster kegiatan Kick-Off dan peluncuran website IMPACT Talks 2026.' }], align: 'center' },
      { heading: 'Dibuka dengan Basmalah, Dipandu Mahasiswa Manajemen' },
      'Acara dipandu oleh Maman Rosmana, mahasiswa Manajemen yang juga bertugas sebagai koordinator teknis Zoom. Ia membuka kegiatan dengan salam, menyampaikan maksud acara, lalu membacakan susunan acara yang meliputi pembukaan, sambutan, pemaparan program, penayangan video, peluncuran website, dan penutup. Peserta kemudian diajak membaca basmalah bersama. Selama acara berlangsung, peserta diminta mematikan mikrofon dan menyampaikan pertanyaan atau tanggapan melalui kolom chat Zoom.',
      { heading: 'Supervisor: Pengetahuan Harus Berujung pada Manfaat' },
      'Sambutan pertama disampaikan Supervisor Kelompok 8 PBMU, Awaludin, S.K.M., M.P.H. Ia menjelaskan bahwa IMPACT Talks berangkat dari gagasan sederhana mahasiswa, yakni menerjemahkan pengetahuan yang diperoleh di perguruan tinggi menjadi manfaat nyata bagi masyarakat. Program ini, menurutnya, tidak hanya dimaksudkan untuk memenuhi kewajiban akademik, tetapi juga diharapkan melahirkan karya dan manfaat yang berkelanjutan.',
      'Awaludin menyebutkan, Kelompok 8 beranggotakan 11 mahasiswa dari enam program studi, yaitu Informatika, Sistem Informasi, Manajemen, Akuntansi, Hukum, dan Administrasi Kesehatan. Perbedaan latar belakang keilmuan itu dipandang sebagai kekuatan untuk menghadirkan solusi dan edukasi melalui pendekatan multidisiplin.',
      { image: { src: new URL('../assets/images/publikasi/kick-off/reportase/02-IMAGE-REPORTASE.jpg', import.meta.url).href, alt: 'Awaludin menyampaikan sambutan dan pengantar program' } },
      { paragraph: [{ italic: 'Supervisor Kelompok 8 PBMU, Awaludin, S.K.M., M.P.H., menyampaikan sambutan dan pengantar program.' }], align: 'center' },
      'Ia kemudian memaparkan tiga komponen utama program: community education melalui rangkaian webinar, digital innovation lewat pengembangan website resmi IMPACT Talks 2026, serta knowledge publication berupa buku kolaboratif yang memuat 11 bab. Harapannya, pengetahuan yang dibagikan tidak berhenti ketika webinar usai, melainkan tetap dapat diakses masyarakat melalui website.',
      'Di akhir sambutan, Awaludin mengapresiasi kerja keras mahasiswa selama beberapa pekan terakhir dalam mengelola proyek lintas keilmuan dan lintas lokasi. Ia berharap mereka belajar menjadi pembicara, pemimpin, pengelola proyek, penulis, sekaligus inovator yang mampu bekerja sama dan bertanggung jawab. Program ini juga diharapkan menjadi contoh pengabdian masyarakat yang inovatif, kolaboratif, dan berkelanjutan dari perguruan tinggi berbasis pendidikan jarak jauh, dengan keberhasilan yang diukur dari besarnya manfaat, bukan dari banyaknya kegiatan.',
      { heading: 'Ketua Tim PBMU: Ruang Kolaborasi Akademisi dan Masyarakat' },
      'Sambutan berikutnya disampaikan Ketua Tim PBMU dan Pengabdian Universitas Siber Muhammadiyah, Dinda Riskanita, S.H., M.H. Ia menyebut IMPACT Talks sebagai ikhtiar PBMU Sibermu untuk menghadirkan pengetahuan yang tidak hanya berkembang di lingkungan akademik, tetapi juga memberi dampak nyata bagi masyarakat.',
      { image: { src: new URL('../assets/images/publikasi/kick-off/reportase/03-IMAGE-REPORTASE.jpg', import.meta.url).href, alt: 'Dinda Riskanita memberikan sambutan' } },
      { paragraph: [{ italic: 'Ketua Tim PBMU dan Pengabdian Universitas Siber Muhammadiyah, Dinda Riskanita, S.H., M.H., memberikan sambutan.' }], align: 'center' },
      'Dinda menyampaikan apresiasi kepada Kelompok 8 dan kepada supervisor atas pendampingan serta pengarahan yang diberikan. Ia berharap kegiatan ini menjadi ruang kolaborasi antara akademisi, mahasiswa, praktisi, dan masyarakat dalam membangun masyarakat yang cerdas, sehat, dan berdaya di era digital. Menurutnya, kerja sama supervisor dan tim menjadi kunci agar kegiatan tidak sekadar terlaksana, tetapi juga bermanfaat, serta diharapkan menjadi awal kolaborasi yang berkelanjutan dan berdampak.',
      { heading: 'Tiga Seri Webinar, Satu Buku, dan Rekaman yang Bisa Diakses Ulang' },
      'Memasuki agenda pemaparan program, Ketua Kelompok 8 sekaligus mahasiswa Akuntansi, Edwin Cahyo Putranto, menjelaskan gambaran umum IMPACT Talks 2026. Filosofi program ini adalah mengubah pengetahuan akademik menjadi edukasi praktis yang bermanfaat bagi masyarakat, dengan tujuan meningkatkan literasi dan kapasitas masyarakat dalam menghadapi tantangan digital. Kegiatan diwujudkan dalam tiga seri webinar melalui Zoom Meeting yang menghadirkan narasumber eksternal serta pembicara internal dari mahasiswa lintas program studi.',
      { image: { src: new URL('../assets/images/publikasi/kick-off/reportase/04-IMAGE-REPORTASE.jpg', import.meta.url).href, alt: 'Edwin Cahyo Putranto memaparkan program IMPACT Talks 2026 kepada peserta' } },
      { paragraph: [{ italic: 'Edwin Cahyo Putranto memaparkan program IMPACT Talks 2026 kepada peserta.' }], align: 'center' },
      'Edwin menilai format webinar memiliki sejumlah keunggulan: memungkinkan diskusi dua arah antara peserta dan narasumber, dapat diikuti dari mana saja, dan dapat direkam sehingga bisa ditonton kembali sebagai sumber pengetahuan. Seluruh seri dijadwalkan pukul 09.00 WIB melalui Zoom Meeting, dengan rincian sebagai berikut.',
      { table: { headers: ['Seri', 'Tema', 'Narasumber Eksternal'], rows: [
        ['Seri 1\nAhad, 6 Desember 2026', 'Masyarakat Cerdas Digital: Aman, Adaptif, dan Produktif di Era Teknologi', 'Arif Nur Faudin, S.Kom., M.Kom.\n(Kepala Unit IT SIMRS RS PKU Muhammadiyah Mayong Jepara)'],
        ['Seri 2\nSabtu, 12 Desember 2026', 'Masyarakat Mandiri Finansial: Literasi Keuangan dan Pengembangan Usaha di Era Digital', 'Perdana Nur Ambar Setyawan, S.H., S.Ak(c), M.H., SHEL, CBrev\n(Corporate Legal & Tax Specialist, Co-Founder PT Jogjalawkarta Legal Karya)'],
        ['Seri 3\nAhad, 20 Desember 2026', 'Masyarakat Sehat dan Berdaya: Literasi Kesehatan, Hak Pasien, dan Perlindungan Hukum', 'Siti Nurhayatun, S.Kep.\n(Kepala Satuan Pengawas Internal dan Manajer Pelayanan Pasien RS Islam Yogyakarta)'],
      ] } },
      'Pada setiap seri, narasumber eksternal berbagi panggung dengan mahasiswa. Seri pertama diisi Agung Maulana Malik dan Andang Kirmawan (Informatika) serta Agus Widianto dan Leonando Prastiko (Sistem Informasi). Seri kedua menampilkan Rizal Ode dan Edwin Cahyo Putranto (Akuntansi) serta Anita Rahayu dan Maman Rosmana (Manajemen). Adapun seri ketiga diisi Muhammad Rafli Rivaldi, Febri Rahmat (Hukum), dan Hafid Choiron Ahmad.',
      'Edwin juga memaparkan tahapan program. Dua pekan pertama digunakan untuk persiapan, rapat, dan penyusunan kebutuhan materi, disusul satu pekan publikasi yang mencakup pembuatan poster, registrasi, dan penyebaran poster. Tiga pekan berikutnya diisi pelaksanaan webinar yang dimulai Ahad, 6 Desember 2026, sebelum ditutup satu pekan evaluasi dan pelaporan pada akhir Desember atau awal Januari. Dari rangkaian itu, program menargetkan tiga luaran: tiga rekaman webinar yang dapat diakses berulang melalui website, satu buku IMPACT Talks yang memuat 11 subtopik dari 11 mahasiswa pemateri, serta satu laporan program PBMU.',
      'Edwin turut memaparkan struktur Kelompok 8, yakni Anita Rahayu sebagai sekretaris, Hafid Choiron Ahmad sebagai bendahara, Andang Kirmawan sebagai koordinator narasumber, dan Agung Maulana Malik sebagai pengembang website sekaligus penanggung jawab surat-menyurat. Selanjutnya Maman Rosmana sebagai koordinator teknis Zoom, Leonando Prastiko di bidang dokumentasi dan rekaman, Muhammad Rafli Rivaldi sebagai koordinator acara dan rundown, Rizal Ode di bidang publikasi dan kemitraan, Febri Rahmat di bidang registrasi dan data peserta, serta Agus Widianto di bidang monitoring dan evaluasi. Ia menutup paparannya dengan ajakan untuk mengubah pengetahuan menjadi dampak bagi masyarakat dan mengimplementasikan apa yang diperoleh di kelas seluas-luasnya.',
      { heading: 'Hitung Mundur dan Peluncuran Resmi Website' },
      'Acara kemudian memasuki momen yang dinanti, yaitu penayangan video dan peluncuran website. Dipandu supervisor, video peluncuran ditayangkan dan dilanjutkan dengan hitung mundur. Dengan membaca basmalah, website resmi IMPACT Talks 2026 dinyatakan resmi diluncurkan.',
      { image: { src: new URL('../assets/images/publikasi/kick-off/reportase/05-IMAGE-REPORTASE.jpg', import.meta.url).href, alt: 'Peserta mengikuti Kick-Off IMPACT Talks 2026 secara daring melalui Zoom Meeting' } },
      { paragraph: [{ italic: 'Peserta mengikuti rangkaian kick-off IMPACT Talks 2026 secara daring melalui Zoom Meeting.' }], align: 'center' },
      'Awaludin berharap website tersebut tidak hanya menjadi pusat informasi kegiatan, tetapi juga ruang berbagi pengetahuan dan sumber literasi bagi masyarakat luas. Ia pun meminta tautan website segera dibagikan kepada peserta dan jejaring tim.',
      { heading: 'Menjelajahi Website: dari Jadwal Webinar hingga Pendaftaran' },
      'Pengembang website, Agung Maulana Malik, kemudian memperkenalkan fitur-fitur website yang dapat diakses melalui sibermu-impact-talks.vercel.app. Ia menjelaskan, website dirancang sebagai pusat informasi kegiatan yang memungkinkan pengunjung mengenal program, melihat jadwal dan topik webinar, mengenal pembicara dan tim pelaksana, hingga menuju formulir pendaftaran.',
      { image: { src: new URL('../assets/images/publikasi/kick-off/reportase/06-IMAGE-REPORTASE.jpg', import.meta.url).href, alt: 'Agung Maulana Malik mendemonstrasikan halaman Rangkaian Webinar pada website IMPACT Talks 2026' } },
      { paragraph: [{ italic: 'Agung Maulana Malik mendemonstrasikan halaman Rangkaian Webinar pada website IMPACT Talks 2026.' }], align: 'center' },
      'Dalam demonstrasinya, Agung menelusuri sejumlah menu utama. Beranda menampilkan nama dan tema acara, penjelasan program, pilihan tiga seri webinar, luaran kegiatan, linimasa, serta informasi buku IMPACT Talks 2026 yang segera terbit setelah webinar selesai. Menu Program memuat detail program, filosofi, dan manfaatnya bagi masyarakat, mahasiswa, serta universitas. Menu Rangkaian Webinar merinci tiga seri beserta narasumber, pembicara mahasiswa, dan topik bahasan, sedangkan menu Pembicara memperkenalkan narasumber eksternal dan 11 mahasiswa pembicara. Menu Tim Project menampilkan supervisor, anggota tim lintas program studi, dan rencana buku, adapun menu Publikasi akan menjadi wadah berita, rekaman webinar, galeri kegiatan, dan buku kolaboratif.',
      'Menu Program juga memuat enam tujuan kegiatan, yaitu meningkatkan literasi masyarakat di bidang digital, keuangan, kesehatan, dan hukum; memberikan ruang implementasi keilmuan bagi mahasiswa; menguatkan kolaborasi lintas program studi; menghasilkan materi edukasi yang bermanfaat; menyusun buku kolaboratif; serta mendukung peran perguruan tinggi dalam pemberdayaan masyarakat.',
      'Agung turut memandu peserta mendaftar webinar. Peserta cukup membuka halaman Rangkaian Webinar, memilih seri yang diminati, mengeklik “Detail & Registrasi”, lalu menekan tombol registrasi di bagian bawah halaman. Peserta akan diarahkan ke Google Form sesuai seri yang dipilih. Di akhir demonstrasi, ia menyatakan tim terbuka terhadap masukan perbaikan maupun penambahan informasi dari supervisor dan rekan-rekan tim.',
      { heading: 'Ditutup dengan Hamdalah dan Foto Bersama' },
      'Di penghujung acara, MC menyatakan website PBMU telah resmi diluncurkan, dan tim teknis membagikan tautan website kepada peserta melalui kolom chat Zoom. Peserta kemudian diminta menyalakan kamera untuk sesi tangkapan layar bersama sebagai dokumentasi. MC juga mengajak seluruh peserta mengikuti ketiga seri webinar pukul 09.00 WIB melalui Zoom, dengan tautan yang tersedia di kolom chat.',
      { image: { src: new URL('../assets/images/publikasi/kick-off/reportase/07-IMAGE-REPORTASE.jpg', import.meta.url).href, alt: 'Foto bersama peserta Sosialisasi PBMU dan Peluncuran Website IMPACT Talks 2026' } },
      { paragraph: [{ italic: 'Foto bersama peserta Sosialisasi PBMU dan Peluncuran Website IMPACT Talks 2026.' }], align: 'center' },
      'Kegiatan ditutup dengan hamdalah dan doa kafaratul majelis. Peserta yang belum mengisi presensi diminta melakukannya melalui tautan presensi di kolom chat Zoom.',
      'Dengan diluncurkannya website ini, Kelompok 8 PBMU Sibermu bersiap menggelar seri pertama webinar pada Ahad, 6 Desember 2026, pukul 09.00 WIB, bertema literasi digital. Masyarakat yang berminat dapat mengakses informasi dan mendaftar melalui sibermu-impact-talks.vercel.app.',
    ],
    imageUrl: new URL('../assets/images/publikasi/kick-off/reportase/01-IMAGE-REPORTASE.jpg', import.meta.url).href,
    imageAlt: 'Poster kegiatan Kick-Off dan peluncuran website IMPACT Talks 2026',
  },
  {
    id: 'news-02',
    date: '6 Des 2026',
    title: 'Waspada Penipuan Digital dan Ketergantungan AI, Impact Talks 2026 Ajak Masyarakat Jadi Cerdas Digital',
    excerpt: 'Satu berkas undangan pernikahan berformat APK di WhatsApp dapat menjadi pintu masuk pelaku kejahatan untuk mencuri data pribadi korbannya.',
    showExcerptInArticle: false,
    showMetaInArticle: false,
    showHeroImage: false,
    body: [
      'Reporter: Rizal Ode dan Maman Rosmana  |  Minggu, 6 Desember 2026',
      { image: { src: new URL('../assets/images/publikasi/webinar-01/reportase/00-thumbnail-reportase.png', import.meta.url).href, alt: 'Poster Webinar Series #1 IMPACT Talks 2026 dengan foto para pemateri' } },
      { paragraph: [{ italic: 'Foto 1. Poster Webinar Series #1 IMPACT Talks 2026. (Dok. SiberMu)' }], align: 'center' },
      { image: { src: new URL('../assets/images/publikasi/webinar-01/reportase/01-image-reportase.jpg', import.meta.url).href, alt: 'Materi pembuka Masyarakat Cerdas Digital dari narasumber utama Arif Nur Faudin' } },
      { paragraph: [{ italic: 'Gambar 1. Materi pembuka “Masyarakat Cerdas Digital” dari narasumber utama, Arif Nur Faudin, M.Kom.' }], align: 'center' },
      { paragraph: [{ bold: 'IMPACT TALKS' }, ' — Satu berkas undangan pernikahan berformat APK di WhatsApp dapat menjadi pintu masuk pelaku kejahatan untuk mencuri data pribadi korbannya. Ancaman yang dekat dengan keseharian inilah salah satu sorotan dalam webinar Impact Talks 2026 Series 1 pada Minggu (6/12/2026).'] },
      { paragraph: ['Webinar yang digelar Kelompok 8 PBMU Universitas Siber Muhammadiyah (SiberMu) melalui Zoom Meeting itu mengangkat tema ', { bold: '“Masyarakat Cerdas Digital: Aman, Adaptif, dan Produktif di Era Teknologi”' }, '. Acara yang dimulai pukul 09.00 WIB ini dipandu moderator Edwin Cahyo Putranto dan menghadirkan Arif Nur Faudin, S.Kom., M.Kom., Kepala Unit IT SIMRS RS PKU Muhammadiyah Mayong, Jepara, sebagai narasumber utama.'] },
      { heading: 'Bukan Sekadar Bisa Memakai Gawai' },
      'Setelah lagu Indonesia Raya, Mars Muhammadiyah, dan Mars SiberMu berkumandang, Supervisor Kelompok 8, Awaludin, S.KM., M.P.H., membuka wawasan peserta. Ia mengingatkan bahwa mahir menggunakan teknologi belum tentu berarti memiliki literasi digital yang baik.',
      'Menurutnya, masyarakat perlu memakai teknologi secara bijak, aman, bertanggung jawab, dan produktif. Ia juga menegaskan bahwa kegiatan ini bukan sekadar pemenuhan tugas kuliah, melainkan kesempatan bagi mahasiswa untuk memberi manfaat nyata bagi masyarakat.',
      { image: { src: new URL('../assets/images/publikasi/webinar-01/reportase/02-image-reportase.jpg', import.meta.url).href, alt: 'Supervisor Kelompok 8 Awaludin menyampaikan sambutan di hadapan peserta' } },
      { paragraph: [{ italic: 'Gambar 2. Supervisor Kelompok 8, Awaludin (bingkai hijau), menyampaikan sambutan di hadapan peserta webinar.' }], align: 'center' },
      { heading: 'Tiga Kunci: Aman, Adaptif, Produktif' },
      'Arif memaparkan tiga pilar yang perlu dimiliki masyarakat.',
      { paragraph: [{ bold: 'Pilar pertama, aman:' }, ' gunakan kata sandi berbeda untuk setiap akun, aktifkan verifikasi dua langkah, jaga informasi pribadi, dan jangan mudah percaya pada pesan yang mendesak.'] },
      { paragraph: [{ bold: 'Pilar kedua, adaptif:' }, ' terus belajar mengikuti perkembangan teknologi, termasuk kecerdasan buatan (Artificial Intelligence/AI). Ia menekankan bahwa AI adalah asisten, bukan pengganti manusia. Hasilnya wajib diperiksa ulang, dan data rahasia tidak boleh sembarangan dimasukkan.'] },
      { image: { src: new URL('../assets/images/publikasi/webinar-01/reportase/03-image-reportase.jpg', import.meta.url).href, alt: 'Arif Nur Faudin menjelaskan cara menggunakan AI secara kritis' } },
      { paragraph: [{ italic: 'Gambar 3. Arif Nur Faudin menjelaskan cara menggunakan AI secara kritis: minta bantuan, periksa lagi, dan jaga rahasia.' }], align: 'center' },
      { paragraph: [{ bold: 'Pilar ketiga, produktif:' }, ' teknologi dapat membuat pekerjaan lebih efisien dan membuka peluang ekonomi, misalnya pemasaran produk UMKM lewat media sosial. Arif juga berbagi pengalaman digitalisasi rumah sakit, mulai dari pendaftaran dan antrean daring hingga rekam medis digital. Kemudahan itu, tegasnya, harus disertai perlindungan ketat atas data pasien.'] },
      { heading: 'Mahasiswa Tawarkan Solusi Praktis' },
      'Panggung berikutnya diisi empat mahasiswa SiberMu. Agung Maulana Malik dari Program Studi Informatika mengupas pemanfaatan AI secara bijak, termasuk cara menyusun prompt yang jelas. Ia mengingatkan bahwa AI bisa keliru, sehingga keputusan tetap berada di tangan manusia, terutama untuk urusan medis, keuangan, hukum, dan keamanan akun.',
      { image: { src: new URL('../assets/images/publikasi/webinar-01/reportase/04-image-reportase.jpg', import.meta.url).href, alt: 'Agung Maulana Malik memaparkan perbedaan mesin pencari dan AI generatif' } },
      { paragraph: [{ italic: 'Gambar 4. Agung Maulana Malik memaparkan perbedaan mesin pencari dan AI generatif.' }], align: 'center' },
      'Andang Kirmawan, juga dari Informatika, membongkar modus penipuan digital: hadiah palsu, kurir gadungan pengirim berkas APK, lowongan kerja fiktif, investasi bodong, hingga petugas bank palsu. Pesannya tegas: jangan pernah membagikan PIN, kata sandi, dan kode OTP, serta verifikasi informasi melalui saluran resmi.',
      'Dari Program Studi Sistem Informasi, Agus Widiyanto menyoroti peluang UMKM lokal di ruang digital. Menurutnya, pelaku usaha perlu membaca kebutuhan pasar dan memiliki keunggulan lewat kemasan, merek, serta garansi. Ia juga merekomendasikan Meta Business Suite untuk membangun basis data pelanggan sendiri.',
      'Sementara itu, Leonando Prastiko, juga dari Sistem Informasi, memperlihatkan bahwa digitalisasi bisa dimulai dari hal sederhana: katalog dan label pesanan di WhatsApp Business, pembayaran QRIS, serta pencatatan keuangan dengan Google Sheets, Excel, atau aplikasi kasir.',
      { image: { src: new URL('../assets/images/publikasi/webinar-01/reportase/05-image-reportase.jpg', import.meta.url).href, alt: 'Leonando Prastiko mencontohkan penggunaan katalog dan label di WhatsApp Business' } },
      { paragraph: [{ italic: 'Gambar 5. Leonando Prastiko mencontohkan penggunaan katalog dan label di WhatsApp Business.' }], align: 'center' },
      { heading: 'Diskusi: Dari Daya Kritis hingga Kesenjangan Digital' },
      'Sesi tanya jawab, yang dipandu moderator bersama Awaludin, mengangkat persoalan yang lebih mendalam. Soal ketergantungan mahasiswa pada AI, Agung menilai teknologi itu cukup menjadi alat bantu, sementara kemampuan berpikir dan mengambil keputusan harus terus diasah. Awaludin menambahkan bahwa isu ini masih perlu dikaji lebih dalam.',
      'Mengenai tanggung jawab atas data pribadi, Andang menjawab bahwa kewajiban itu ada pada individu sekaligus organisasi pengelola data. Ia menyinggung Undang-Undang Nomor 27 Tahun 2022 tentang Pelindungan Data Pribadi serta pentingnya petugas pelindungan data atau Data Protection Officer.',
      'Agus menjelaskan bahwa pemilihan platform pemasaran perlu memperhitungkan biaya mendapatkan pelanggan (Cost per Acquisition), modal, produk, target konsumen, dan akses terhadap data pelanggan.',
      'Adapun untuk mencegah melebarnya kesenjangan digital, Leonando menawarkan tiga langkah: memakai teknologi yang tepat guna dan ringan, menerapkan pendekatan offline first, serta bertransformasi secara bertahap.',
      { heading: 'Mulai dari Diri Sendiri' },
      'Benang merah webinar ini jelas: kesadaran digital perlu dimulai dari diri sendiri, lalu ditularkan kepada keluarga dan orang terdekat. Teknologi boleh semakin canggih, tetapi kehati-hatian dan daya pikir penggunanya tetap menjadi penentu.',
      { image: { src: new URL('../assets/images/publikasi/webinar-01/reportase/06-image-reportase.jpg', import.meta.url).href, alt: 'Suasana peserta, pemateri, dan panitia Impact Talks 2026 Series 1 di ruang Zoom' } },
      { paragraph: [{ italic: 'Gambar 6. Suasana peserta, pemateri, dan panitia Impact Talks 2026 Series 1 di ruang Zoom.' }], align: 'center' },
      'Di akhir acara, peserta diingatkan untuk mengisi presensi dan post-test. Materi webinar tersedia melalui situs resmi Impact Talks 2026, dan panitia mengumumkan rencana pelaksanaan Series 2 pada Sabtu, 12 Desember 2026.',
      { paragraph: [{ italic: '(Rizal Ode dan Maman Rosmana)' }], align: 'center' },
    ],
    imageUrl: new URL('../assets/images/publikasi/webinar-01/reportase/00-thumbnail-reportase.png', import.meta.url).href,
    imageAlt: 'Poster Webinar Series #1 IMPACT Talks 2026 dan foto para pemateri',
  },
  {
    id: 'news-05',
    date: '12 Des 2026',
    title: 'Jangan Tergiur Bunga Tinggi, Impact Talks 2026 Ajak Masyarakat Mandiri Finansial',
    excerpt: 'Akses masyarakat Indonesia terhadap layanan keuangan makin luas, tetapi pemahamannya belum sejalan.',
    showExcerptInArticle: false,
    showMetaInArticle: false,
    showHeroImage: false,
    body: [
      'Reporter: Muhammad Rafli Rivaldi  |  Sabtu, 12 Desember 2026',
      { image: { src: new URL('../assets/images/publikasi/webinar-02/reportase/00-thumbnail-reportase.png', import.meta.url).href, alt: 'Poster Webinar Series #2 IMPACT Talks 2026 dengan foto lima pemateri' } },
      { paragraph: [{ italic: 'Foto 1. Poster Webinar Series #2 IMPACT Talks 2026. (Dok. SiberMu)' }], align: 'center' },
      { image: { src: new URL('../assets/images/publikasi/webinar-02/reportase/01-image-reportase.jpg', import.meta.url).href, alt: 'Narasumber Perdana Nur Ambar Setyawan memaparkan kewajiban hukum bank digital terhadap nasabah' } },
      { paragraph: [{ italic: 'Gambar 1. Narasumber utama, Perdana Nur Ambar Setyawan, memaparkan kewajiban hukum bank digital terhadap nasabah.' }], align: 'center' },
      { paragraph: [{ bold: 'IMPACT TALKS' }, ' — Akses masyarakat Indonesia terhadap layanan keuangan makin luas, tetapi pemahamannya belum sejalan. Survei Nasional Literasi dan Inklusi Keuangan (SNLIK) 2026 mencatat indeks inklusi keuangan sebesar 93,61 persen, sedangkan indeks literasinya 69,57 persen.'] },
      'Kesenjangan itu menjadi salah satu sorotan webinar Impact Talks 2026 Series 2 yang digelar Kelompok 8 PBMU Universitas Siber Muhammadiyah (SiberMu) melalui Zoom Meeting, Sabtu (12/12/2026), mulai pukul 09.00 WIB. Temanya “Masyarakat Mandiri Finansial: Literasi Keuangan dan Pengembangan Usaha di Era Digital”.',
      'Acara dipandu moderator Edwin Cahyo Putranto. Supervisor Kelompok 8, Awaludin, S.KM., M.P.H., yang pagi itu dalam penerbangan, menitipkan sambutan yang dibacakan moderator. Ia menilai tema tersebut relevan karena masyarakat perlu mampu mengelola keuangan, memakai teknologi digital secara aman, dan mengembangkan usaha secara berkelanjutan.',
      { heading: 'Bank Digital Praktis, Data Pribadi Wajib Dijaga' },
      'Narasumber utama, Perdana Nur Ambar Setyawan, S.H., M.H., SHEL, CTT., Corporate Legal and Tax Specialist sekaligus Co-Founder PT Jogjalawkarta Legal Karya, membedah aspek hukum perbankan digital. Merujuk POJK Nomor 21 Tahun 2023, ia memaparkan bahwa bank wajib antara lain menjamin keamanan sistem dan transaksi, melindungi data pribadi nasabah, serta menyediakan layanan pengaduan.',
      'Nasabah pun diminta waspada. PIN, kata sandi, dan kode OTP jangan dibagikan kepada siapa pun. Lembaga keuangan resmi tidak pernah memintanya lewat pesan pribadi. Bukti transaksi dan perjanjian juga perlu disimpan.',
      { image: { src: new URL('../assets/images/publikasi/webinar-02/reportase/02-image-reportase.jpg', import.meta.url).href, alt: 'Paparan mengenai pelindungan data pribadi nasabah berdasarkan UU Nomor 27 Tahun 2022' } },
      { paragraph: [{ italic: 'Gambar 2. Paparan mengenai pelindungan data pribadi nasabah berdasarkan UU Nomor 27 Tahun 2022.' }], align: 'center' },
      { heading: 'Dari Simpanan Rp2 Miliar hingga Fotokopi KTP' },
      'Sesi tanya jawab berlangsung hidup. Menjawab Diana Kurniawati soal perlindungan uang di atas Rp2 miliar yang hilang di bank, Perdana menjelaskan bahwa Lembaga Penjamin Simpanan (LPS) menjamin simpanan maksimal Rp2 miliar. Adapun kerugian akibat penyalahgunaan dapat diadukan sesuai mekanisme yang berlaku, termasuk kepada Otoritas Jasa Keuangan (OJK).',
      { paragraph: [{ bold: 'Catatan redaksi:' }, ' penjaminan LPS berlaku ketika izin usaha bank dicabut dan simpanan memenuhi syarat, bukan untuk uang yang hilang saat bank masih beroperasi. Kehilangan semacam itu dilaporkan lebih dulu ke bank, lalu dapat diadukan ke OJK melalui Kontak 157.'] },
      'Seorang pelaku UMKM kemudian bertanya soal fotokopi KTP yang dijadikan pembungkus makanan. Perdana mengingatkan bahwa dokumen identitas memuat data pribadi, sehingga penanganan dan penggunaannya tanpa izin dapat berimplikasi hukum.',
      'Penanya lain, Muhammad Rifki, mengaku memiliki sepuluh rekening bank digital. Menurut Perdana, hal itu tidak menjadi masalah selama dikelola dengan baik. Rekening yang tak lagi dipakai sebaiknya ditutup melalui prosedur resmi.',
      { image: { src: new URL('../assets/images/publikasi/webinar-02/reportase/03-image-reportase.jpg', import.meta.url).href, alt: 'Narasumber, pemateri, panitia, dan peserta mengikuti webinar di ruang Zoom' } },
      { paragraph: [{ italic: 'Gambar 3. Narasumber, pemateri, panitia, dan peserta mengikuti webinar di ruang Zoom.' }], align: 'center' },
      { heading: 'Empat Mahasiswa, Empat Bekal' },
      'Rizal Ode dari PJJ Akuntansi membuka sesi mahasiswa dengan materi pencatatan keuangan sederhana. Kuncinya: catat setiap transaksi, pisahkan uang keluarga dan uang usaha, buat rekap rutin, lalu evaluasi.',
      { image: { src: new URL('../assets/images/publikasi/webinar-02/reportase/04-image-reportase.jpg', import.meta.url).href, alt: 'Rizal Ode membawakan materi laporan keuangan sederhana' } },
      { paragraph: [{ italic: 'Gambar 4. Rizal Ode membawakan materi laporan keuangan sederhana.' }], align: 'center' },
      'Edwin Cahyo Putranto, yang juga menjadi moderator, mengingatkan bahaya investasi bodong, skema Ponzi, dan pinjaman daring ilegal. Paparannya menyebut kerugian akibat investasi ilegal mencapai Rp142 triliun sepanjang 2017–2025 menurut data SIPASTI. Sebelum memakai layanan atau menanam modal, pastikan izinnya di OJK, keuntungannya logis, dan risikonya dipahami.',
      { image: { src: new URL('../assets/images/publikasi/webinar-02/reportase/05-image-reportase.jpg', import.meta.url).href, alt: 'Edwin Cahyo Putranto memaparkan data literasi keuangan dan kerugian investasi ilegal' } },
      { paragraph: [{ italic: 'Gambar 5. Edwin Cahyo Putranto memaparkan data literasi keuangan dan kerugian investasi ilegal.' }], align: 'center' },
      'Anita Rahayu kemudian mengajak peserta berani memulai usaha dari keahlian, hobi, atau kebutuhan warga sekitar. Modal besar bukan syarat mutlak. Yang penting, harga jual dihitung cermat, uang usaha dipisahkan, dan transaksi dicatat.',
      { image: { src: new URL('../assets/images/publikasi/webinar-02/reportase/06-image-reportase.jpg', import.meta.url).href, alt: 'Anita Rahayu menyampaikan langkah praktis memulai dan mengelola usaha kecil' } },
      { paragraph: [{ italic: 'Gambar 6. Anita Rahayu menyampaikan langkah praktis memulai dan mengelola usaha kecil.' }], align: 'center' },
      'Materi penutup dibawakan Maman Rosmana dari Program Studi Manajemen. Ia mendorong UMKM mengenali target pasar, membuat akun khusus usaha, menampilkan foto dan video produk yang menarik, serta memanfaatkan WhatsApp Business dan marketplace. Kejujuran informasi dan kualitas yang konsisten menjadi modal kepercayaan pelanggan.',
      { image: { src: new URL('../assets/images/publikasi/webinar-02/reportase/07-image-reportase.jpg', import.meta.url).href, alt: 'Maman Rosmana memaparkan strategi pemasaran digital bagi pelaku UMKM' } },
      { paragraph: [{ italic: 'Gambar 7. Maman Rosmana memaparkan strategi pemasaran digital bagi pelaku UMKM.' }], align: 'center' },
      { heading: 'Diuji Supervisor: Untung Belum Tentu Ada Uang' },
      'Awaludin, yang hadir menyusul, menguji keempat pemateri dengan persoalan nyata. Kepada Rizal, ia bertanya tentang usaha yang untung tetapi kesulitan membayar gaji dan bahan baku. Rizal menjawab, arus kas harus dipantau melalui anggaran dan pencatatan, disertai cadangan kas.',
      'Soal bank digital berbunga tinggi yang belum tentu memenuhi syarat penjaminan LPS, Edwin menegaskan bahwa keamanan dana harus didahulukan. Periksa izin banknya, pahami produknya, dan curigai tawaran yang terlalu indah untuk dipercaya.',
      'Anita, yang ditanya dasar pembagian modal 45 persen untuk modal awal, 35 persen operasional, dan 20 persen cadangan, menjelaskan bahwa angka itu hanya contoh dan perlu disesuaikan dengan jenis usaha. Sementara Maman menyebut efektivitas pemasaran tidak cukup diukur dari interaksi dan jumlah pengikut, tetapi terutama dari kenaikan penjualan dan pembelian ulang.',
      { heading: 'Literasi, Proteksi, Produktif' },
      'Webinar ini bermuara pada tiga pesan: pahami cara mengelola uang, lindungi dana dan data pribadi, lalu manfaatkan teknologi agar usaha makin produktif.',
      'Acara ditutup moderator dengan ucapan terima kasih dan permohonan maaf atas segala kekurangan.',
    ],
    imageUrl: new URL('../assets/images/publikasi/webinar-02/reportase/00-thumbnail-reportase.png', import.meta.url).href,
    imageAlt: 'Poster Webinar Series #02 dan foto lima pemateri',
  },
  {
    id: 'news-06',
    date: '20 Des 2026',
    title: 'Kenali Hak, Jalankan Kewajiban: Webinar SiberMu Ajak Masyarakat Melek Kesehatan dan Hukum',
    excerpt: 'Webinar Kelompok 8 PBMU Universitas Siber Muhammadiyah menghadirkan praktisi rumah sakit dan mahasiswa hukum serta administrasi kesehatan untuk membahas akses layanan, hak dan kewajiban peserta JKN, jalur pengaduan, hingga mediasi medik.',
    showMetaInArticle: false,
    showHeroImage: false,
    body: [
      'Reporter: Edwin Cahyo Putranto  |  Minggu, 20 Desember 2026',
      { image: { src: new URL('../assets/images/publikasi/webinar-01/reportase/00-thumbnail-series-03-reportase.png', import.meta.url).href, alt: 'Poster Webinar Series #3 IMPACT Talks 2026 dengan foto pemateri' } },
      { paragraph: [{ italic: 'Foto 1. Poster Webinar Series #3 IMPACT Talks 2026. (Dok. SiberMu)' }], align: 'center' },
      { image: { src: new URL('../assets/images/publikasi/webinar-03/reportase/01-IMAGE-REPORTASE.jpg', import.meta.url).href, alt: 'Ns. Siti Nurhayatun, S.Kep. memaparkan materi pada Webinar Series 3 Impact Talks 2026' } },
      { paragraph: [{ italic: 'Ns. Siti Nurhayatun, S.Kep. memaparkan materi penguatan akses pelayanan kesehatan dalam Webinar Series 3 Impact Talks 2026. (Dok. Kelompok 8 PBMU)' }], align: 'center' },
      { paragraph: [{ bold: 'YOGYAKARTA' }, ' – Hak atas pelayanan kesehatan kerap baru disadari ketika seseorang sudah menjadi pasien. Karena itu, pada Minggu pagi (20/12/2026), Universitas Siber Muhammadiyah (SiberMu) mengajak masyarakat memahaminya lebih awal melalui Webinar Series 3 Impact Talks 2026 yang digelar lewat Zoom Meeting.'] },
      'Kegiatan yang dimulai pukul 09.00 WIB itu diselenggarakan Kelompok 8 Proyek Berbasis Masyarakat Universitas (PBMU) dengan tema “Masyarakat Sehat dan Berdaya: Literasi Kesehatan, Hak Pasien, dan Perlindungan Hukum”. Selain narasumber dari kalangan praktisi rumah sakit, webinar ini menampilkan tiga mahasiswa SiberMu dari program S1 PJJ Administrasi Kesehatan dan S1 PJJ Hukum.',
      { heading: 'Supervisor: Mengakses Layanan Belum Tentu Paham Hak' },
      'Dalam sambutannya, supervisor Kelompok 8, Awaludin, S.KM., M.P.H., menyampaikan apresiasi kepada narasumber dan mahasiswa yang telah menyiapkan kegiatan. Menurutnya, tema kesehatan sangat dekat dengan kehidupan sehari-hari karena hampir setiap orang pada suatu waktu membutuhkan pelayanan kesehatan, dan banyak masyarakat telah terdaftar sebagai peserta jaminan kesehatan.',
      'Namun, kemampuan mengakses layanan belum tentu menunjukkan bahwa seseorang memahami hak dan kewajibannya sebagai pasien maupun peserta jaminan kesehatan. Masyarakat perlu mengetahui alur pelayanan, hak atas informasi dan persetujuan tindakan medis, kewajiban yang harus dipenuhi, serta jalur pengaduan bila haknya tidak terpenuhi.',
      'Awaludin juga menegaskan bahwa kegiatan ini bukan sekadar pemenuhan tugas akademik. Kegiatan ini menjadi kesempatan bagi mahasiswa menerapkan ilmu yang diperoleh selama perkuliahan, khususnya di bidang administrasi kesehatan dan hukum, agar memberikan manfaat nyata bagi masyarakat.',
      { image: { src: new URL('../assets/images/publikasi/webinar-03/reportase/02-IMAGE-REPORTASE.jpg', import.meta.url).href, alt: 'Awaludin Sape menyampaikan sambutan pada pembukaan webinar' } },
      { paragraph: [{ italic: 'Supervisor Kelompok 8, Awaludin, S.KM., M.P.H., menyampaikan sambutan pada pembukaan webinar. (Dok. Kelompok 8 PBMU)' }], align: 'center' },
      { heading: 'Narasumber: Layanan Harus Adil, Merata, dan Bermutu' },
      'Narasumber utama, Ns. Siti Nurhayatun, S.Kep., yang menjabat Kepala Satuan Pengawas Internal dan Manajer Pelayanan Pasien RS Islam Yogyakarta PDHI, membuka paparan dengan menegaskan bahwa pelayanan kesehatan merupakan hak dasar warga negara. Negara, menurutnya, berkewajiban memastikan layanan tersedia, dapat dijangkau, aman, bermutu, dan tidak diskriminatif, yang dirumuskan dalam tiga prinsip: adil, merata, dan bermutu.',
      { image: { src: new URL('../assets/images/publikasi/webinar-03/reportase/03-IMAGE-REPORTASE.jpg', import.meta.url).href, alt: 'Slide tentang penguatan akses kesehatan melalui layanan adil, merata, dan bermutu' } },
      { paragraph: [{ italic: 'Slide narasumber: pelayanan kesehatan harus adil, merata, dan bermutu. (Dok. Kelompok 8 PBMU)' }], align: 'center' },
      'Siti menguraikan landasan hukumnya, mulai dari Pasal 28H dan Pasal 34 UUD 1945, UU Nomor 17 Tahun 2023 tentang Kesehatan, UU Nomor 40 Tahun 2004 tentang Sistem Jaminan Sosial Nasional, hingga Perpres Nomor 117 Tahun 2026 tentang Jaminan Kesehatan. Dalam UU Kesehatan, pasien berhak atas informasi yang lengkap, penjelasan atas tindakan medis, menyetujui atau menolak tindakan tersebut (informed consent), mengakses rekam medis, serta meminta pendapat kedua atau second opinion. Fasilitas kesehatan pun wajib memberikan pertolongan darurat untuk menyelamatkan nyawa.',
      'Untuk kebijakan terbaru, narasumber memaparkan perubahan kelas rawat inap 1, 2, dan 3 menjadi Kelas Rawat Inap Standar (KRIS) dengan 12 kriteria fasilitas dan maksimal empat tempat tidur per ruangan, serta peralihan sistem tarif rumah sakit dari INA-CBGs ke iDRG. Menurut materi tersebut, pasien yang pulang atas permintaan sendiri tanpa persetujuan dokter penanggung jawab pelayanan tidak lagi dijamin pembiayaannya oleh BPJS Kesehatan.',
      'Soal cakupan, kepesertaan JKN hingga 31 Oktober 2026 disebutkan mencapai 285,24 juta jiwa atau lebih dari 98 persen penduduk Indonesia, berdasarkan laporan BPJS Kesehatan yang dikutip dalam materi. Meski begitu, sekitar 52 juta jiwa berstatus nonaktif akibat tunggakan iuran maupun pemutakhiran data penerima bantuan. Siti menilai, akses pembiayaan yang semakin luas belum otomatis menyelesaikan persoalan ketersediaan layanan dan pengalaman pasien. Ia menyebut tantangan berupa ketimpangan fasilitas, data penerima bantuan iuran yang tidak akurat, alur rujukan yang panjang, sengketa biaya, serta kanal pengaduan dan sanksi yang belum kuat.',
      'Sebagai arah penguatan, narasumber mendorong penguatan layanan primer, pemerataan tenaga medis dan spesialis, percepatan infrastruktur kesehatan, pengembangan telemedisin, serta penguatan kanal pengaduan, pengawasan, dan penegakan standar mutu.',
      { heading: 'Tiga Mahasiswa Bedah Hak, Pengaduan, dan Hukum' },
      { image: { src: new URL('../assets/images/publikasi/webinar-03/reportase/05-IMAGE-REPORTASE.jpg', import.meta.url).href, alt: 'Pemateri, supervisor, dan peserta mengikuti webinar melalui Zoom' } },
      { paragraph: [{ italic: 'Sebagian pemateri, supervisor, dan peserta mengikuti webinar melalui Zoom, dari kiri: Edwin Cahyo Putranto, Muhammad Rafli Rivaldi, Rizal Ode, Awaludin Sape, Andang Kirmawan, dan vida eka. (Dok. Kelompok 8 PBMU)' }], align: 'center' },
      'Usai sesi narasumber, tiga mahasiswa SiberMu tampil bergantian. Muhammad Rafli Rivaldi dari S1 PJJ Administrasi Kesehatan membahas hak dan kewajiban peserta JKN. Ia mengingatkan alur pelayanan berjenjang: peserta berobat ke fasilitas kesehatan tingkat pertama tempat terdaftar, lalu dirujuk ke fasilitas rujukan tingkat lanjut bila diperlukan, kecuali dalam kondisi gawat darurat yang boleh langsung ke IGD tanpa surat rujukan. Hak peserta, kata Rafli, baru terpenuhi optimal bila kewajiban dijalankan, antara lain membayar iuran paling lambat tanggal 10 setiap bulan dan memperbarui data kepesertaan. Bila pelayanan bermasalah, peserta dapat mengadu lewat petugas fasilitas kesehatan, BPJS Kesehatan Care Center 165, kantor cabang, aplikasi Mobile JKN, Dinas Kesehatan, atau Ombudsman.',
      'Hafidz Choiron Ahmad dari S1 PJJ Hukum menjelaskan jalur resmi penyelesaian keluhan. Di rumah sakit, pintu pertama adalah Petugas Pemberi Informasi dan Penanganan Pengaduan (PIPP), dilanjutkan klarifikasi hingga mediasi medik bila belum ada titik temu. Untuk sengketa dengan BPJS, ia memaparkan tahapan dalam UU Nomor 24 Tahun 2011: pengaduan wajib ditangani paling lama lima hari kerja, mediasi paling lama 30 hari kerja, dan pengadilan sebagai jalur terakhir. Penyelesaian sengketa, menurut Hafidz, bukan semata soal siapa yang benar dan siapa yang salah, melainkan bagaimana hak setiap pihak memperoleh perlindungan dan keadilan.',
      'Sementara itu, Febi Rahmat dari S1 PJJ Hukum mengulas perlindungan hukum bagi pasien menurut UU Nomor 17 Tahun 2023, mulai dari tujuh hak dan empat kewajiban pasien hingga tiga jalur pertanggungjawaban hukum, yaitu perdata, pidana, dan disiplin profesi. Febi menekankan bahwa tidak semua hasil buruk adalah malpraktik. Komplikasi yang sudah dijelaskan dan terjadi walau standar dipenuhi merupakan risiko medis, bukan otomatis kelalaian. Ia juga mengingatkan peserta untuk memeriksa status dan naskah resmi peraturan sebelum dijadikan rujukan.',
      { heading: 'Pesan Penutup' },
      { image: { src: new URL('../assets/images/publikasi/webinar-03/reportase/04-IMAGE-REPORTASE.jpg', import.meta.url).href, alt: 'Slide berisi pesan penutup narasumber tentang hak atas pelayanan kesehatan' } },
      { paragraph: [{ italic: 'Pesan penutup dalam materi narasumber. (Dok. Kelompok 8 PBMU)' }], align: 'center' },
      'Di akhir materinya, Siti menutup dengan pesan: “Pelayanan kesehatan bukan sekadar kewajiban negara, melainkan hak setiap warga negara yang harus dijamin dengan keadilan, kepastian hukum, dan tanpa diskriminasi.”',
      'Kegiatan ditutup oleh moderator dengan apresiasi kepada narasumber, supervisor, mahasiswa, dan peserta. Peserta juga diingatkan untuk mengerjakan post-test melalui kolom chat. Dari seluruh paparan, benang merahnya jelas: hak pasien dan peserta jaminan kesehatan baru bermakna bila dipahami, dijalankan dengan tertib, dan diperjuangkan melalui jalur yang tepat.',
      'Webinar ini merupakan bagian dari rangkaian Impact Talks 2026 “From Knowledge to Community Impact” yang diselenggarakan Kelompok 8 PBMU Universitas Siber Muhammadiyah.',
    ],
    imageUrl: new URL('../assets/images/publikasi/webinar-01/reportase/00-thumbnail-series-03-reportase.png', import.meta.url).href,
    imageAlt: 'Poster Webinar Series #03 Masyarakat Sehat dan Berdaya dengan foto para pemateri',
    featured: true,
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
  if (article.id === 'news-06') return 'Edwin Cahyo Putranto';
  if (article.id === 'news-05') return 'Muhammad Rafli Rivaldi';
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
    youtubeId: 'Wmp0vGRq3d0',
    dateLabel: 'Ahad, 20 Desember 2026',
    imageUrl: 'https://i.ytimg.com/vi/Wmp0vGRq3d0/hqdefault.jpg',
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
  const seriesThreePhotos: GalleryPhoto[] = Object.entries(
    import.meta.glob('../assets/images/publikasi/webinar-03/*.{JPG,png}', { eager: true, query: '?url', import: 'default' }),
  ).sort(([first], [second]) => first.localeCompare(second, undefined, { numeric: true })).map(([path, url], index) => ({
    id: path,
    title: 'Webinar Series 3',
    caption: 'Dokumentasi Webinar Series 3, 20 Desember 2026.',
    imageUrl: url as string,
    imageAlt: `Dokumentasi Webinar Series 3, foto ${index + 1}`,
  }));
  const GALLERY_PHOTOS: GalleryPhoto[] = galleryFilter === 'Semua' ? [...KICKOFF_PHOTOS, ...seriesOnePhotos, ...seriesTwoPhotos, ...seriesThreePhotos] : galleryFilter === 'Kick Off' ? KICKOFF_PHOTOS : galleryFilter === 'Series 1' ? seriesOnePhotos : galleryFilter === 'Series 2' ? seriesTwoPhotos : galleryFilter === 'Series 3' ? seriesThreePhotos : [];
  const [materialSeries, setMaterialSeries] = useState(1);
  const seriesTwoMaterials = [
    ['Perdana Nur Ambar Setyawan', 'Aspek hukum perbankan digital', new URL('../assets/pdf/publikasi/web-series2/01-perdana-nur-ambar-setyawan-aspek-hukum-perbankan-digital.pdf', import.meta.url).href],
    ['Rizal Ode', 'Pencatatan keuangan sederhana untuk keluarga dan usaha', new URL('../assets/pdf/publikasi/web-series2/02-rizal-ode-pencatatan-keuangan-sederhana-untuk-keluarga-dan-usaha.pdf', import.meta.url).href],
    ['Edwin Cahyo Putranto', 'Mengenali bank digital yang aman dan risiko investasi di era digital', new URL('../assets/pdf/publikasi/web-series2/03-edwin-cahyo-putranto-mengenali-bank-digital-yang-aman-dan-risiko-investasi-di-era-digital.pdf', import.meta.url).href],
    ['Anita Rahayu', 'Langkah praktis memulai dan mengelola usaha kecil', new URL('../assets/pdf/publikasi/web-series2/04-anita-rahayu-langkah-praktis-memulai-dan-mengelola-usaha-kecil.pdf', import.meta.url).href],
    ['Maman Rosmana', 'Strategi pemasaran digital bagi pelaku UMKM', new URL('../assets/pdf/publikasi/web-series2/05-maman-rosmana-strategi-pemasaran-digital-bagi-pelaku-umkm.pdf', import.meta.url).href],
  ];
  const seriesThreeMaterials = [
    ['Siti Nurhayatun', 'Akses pelayanan kesehatan dan perlindungan hak pasien', new URL('../assets/pdf/publikasi/web-series3/01-siti-nurhayatun-akses-pelayanan-kesehatan-dan-perlindungan-hak-pasien.pdf', import.meta.url).href],
    ['M. Rafli Rivaldi', 'Hak dan kewajiban peserta JKN', new URL('../assets/pdf/publikasi/web-series3/02-m-rafli-rivaldi-hak-dan-kewajiban-peserta-jkn.pdf', import.meta.url).href],
    ['Hafidz Choiron Ahmad', 'Mekanisme penyelesaian sengketa', new URL('../assets/pdf/publikasi/web-series3/03-hafidz-choiron-ahmad-mekanisme-penyelesaian-sengketa.pdf', import.meta.url).href],
    ['Febi Rahmat', 'Perlindungan hukum bagi pasien dan pengguna layanan kesehatan', new URL('../assets/pdf/publikasi/web-series3/04-febi-rahmat-perlindungan-hukum-bagi-pasien-dan-pengguna-layanan-kesehatan.pdf', import.meta.url).href],
  ];

  const featuredNews = NEWS_ARTICLES.find((article) => article.featured) ?? NEWS_ARTICLES[1];
  const secondaryNews = [
    ...NEWS_ARTICLES.filter((article) => article.id === 'news-05' && article !== featuredNews),
    ...NEWS_ARTICLES.filter((article) => article.id === 'news-02' && article !== featuredNews),
    ...NEWS_ARTICLES.filter((article) => article.id !== 'news-02' && article.id !== 'news-05' && article.id !== 'news-06' && article !== featuredNews),
  ];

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
            {selectedArticle.showMetaInArticle !== false && <p className="text-sm text-[#57615B]">{selectedArticle.date} · {getNewsAuthor(selectedArticle)}</p>}
            <h1 className="mt-2 text-2xl sm:text-3xl font-bold text-[#083D45]">{selectedArticle.title}</h1>
            {selectedArticle.showExcerptInArticle !== false && <p className="mt-3 text-base sm:text-lg font-medium leading-relaxed text-[#3F4742]">{selectedArticle.excerpt}</p>}
            {selectedArticle.showHeroImage !== false && <img src={selectedArticle.imageUrl} alt={selectedArticle.imageAlt} className="mt-6 w-full max-h-96 object-contain bg-[#F5F8F7] rounded-lg" />}
            <div className="mt-6 space-y-4 text-sm sm:text-base leading-relaxed text-[#3F4742]">
              <NewsArticleBody blocks={selectedArticle.body} />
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
          {GALLERY_PHOTOS.map((photo, index) => <button key={photo.id} type="button" onClick={() => setSelectedGalleryIndex(index)} className="relative overflow-hidden rounded-lg border border-[#DCE3E0] text-left"><img src={photo.imageUrl} alt={photo.imageAlt} loading="lazy" className="aspect-video w-full object-cover" /><span className="absolute bottom-2 left-2 rounded bg-[#064E53] px-2 py-1 text-xs font-semibold text-white">{photo.title === 'Webinar Series 1' ? 'Series 1' : photo.title === 'Webinar Series 2' ? 'Series 2' : photo.title === 'Webinar Series 3' ? 'Series 3' : 'Kick Off'}</span></button>)}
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
                <div className="sm:col-span-6 relative rounded-xl overflow-hidden aspect-video bg-[#083D45]">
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
                      <span className="absolute bottom-1 left-1 rounded bg-[#064E53] px-1.5 py-0.5 text-[10px] font-semibold text-white">{photo.title === 'Webinar Series 1' ? 'Series 1' : photo.title === 'Webinar Series 2' ? 'Series 2' : photo.title === 'Webinar Series 3' ? 'Series 3' : 'Kick Off'}</span>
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
              </div> : materialSeries === 3 ? <div className="mt-4 divide-y divide-[#DCE3E0]">
                {seriesThreeMaterials.map(([speaker, title, pdfUrl]) => (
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
            className={`relative bg-white border border-[#DCE3E0] rounded-2xl max-w-2xl w-full ${selectedArticle.schedule ? 'max-h-[96vh]' : 'max-h-[88vh]'} flex flex-col overflow-hidden shadow-xl`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="overflow-y-auto min-h-0">
              {selectedArticle.showHeroImage !== false && <div className={`relative aspect-[16/9] ${selectedArticle.schedule ? 'max-h-[16vh]' : 'max-h-[30vh]'} w-full bg-[#083D45]`}>
                  <img
                    src={selectedArticle.imageUrl}
                    alt={selectedArticle.imageAlt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>}
              <div className="p-6 space-y-3">
                {selectedArticle.showMetaInArticle !== false && <div className="flex items-center gap-2 text-xs text-[#57615B]">
                    <Calendar className="w-3.5 h-3.5 text-[#09524B]" />
                    <span className="tabular-nums">{selectedArticle.date} · {getNewsAuthor(selectedArticle)}</span>
                  </div>}
                <h2
                  id="news-modal-title"
                  className="font-display text-xl font-bold text-[#083D45] leading-snug"
                >
                  {selectedArticle.title}
                </h2>
                {selectedArticle.showExcerptInArticle !== false && <p className="text-sm font-medium text-[#3F4742] leading-relaxed">{selectedArticle.excerpt}</p>}
                <div className="space-y-3 text-sm text-[#3F4742] leading-relaxed">
                  <NewsArticleBody blocks={selectedArticle.body} compact />
                  {selectedArticle.schedule && <NewsScheduleTable series={selectedArticle.schedule} />}
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setSelectedArticle(null)}
              aria-label="Tutup berita"
              className="absolute top-3 right-3 z-10 p-2 rounded-full bg-white/90 text-[#141816] hover:bg-white shadow-sm cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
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
