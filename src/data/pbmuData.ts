export type SeriesId = 'series-01' | 'series-02' | 'series-03';

export type PageRoute =
  | '/'
  | '/tentang-program'
  | '/rangkaian-webinar'
  | '/pembicara'
  | '/tim'
  | '/team-project'
  | '/buku'
  | '/publikasi'
  | '/publikasi/galeri'
  | '/publikasi/berita'
  | '/registrasi';

export interface StudentSpeaker {
  no: number;
  name: string;
  programStudi: string;
  subtopik: string;
  ringkasan: string;
}

export interface WebinarSeries {
  id: SeriesId;
  code: string;
  shortTitle: string;
  title: string;
  mainTopic: string;
  dateLabel: string;
  isoDateStart: string;
  isoDateEnd: string;
  timeLabel: string;
  platform: string;
  externalSpeakerProfile: string;
  targetAudience: string;
  imageUrl: string;
  imageAlt: string;
  iconUrl: string;
  speakers: StudentSpeaker[];
  evaluationFocus: string;
  evaluationExample: string;
}

export interface AgendaItem {
  no: number;
  agenda: string;
  durasi: string;
  keterangan: string;
}

export interface BenefitItem {
  step: string;
  title: string;
  description: string;
  iconUrl: string;
}

export interface PocketGuide {
  id: SeriesId;
  code: string;
  title: string;
  audience: string;
  summary: string;
  imageUrl: string;
  imageAlt: string;
  keyTakeaways: string[];
}

export const MEDIA_ICONS = {
  book: '/assets/images/ikon-book_727bbc62.svg',
  coins: '/assets/images/ikon-coins_5ebbf355.svg',
  download: '/assets/images/ikon-download_3bfecf90.svg',
  health: '/assets/images/ikon-health_084ed551.svg',
  image: '/assets/images/ikon-image_fa1ab514.svg',
  people: '/assets/images/ikon-people_e7294ce9.svg',
  shield: '/assets/images/ikon-shield_ec7ff835.svg',
  spark: '/assets/images/ikon-spark_1a085a6c.svg',
  video: '/assets/images/ikon-video_2fc53481.svg',
};

export const SITE_MEDIA = {
  bookCover: {
    imageUrl: '/assets/images/sampul-buku-depan_d18c65c2.svg',
    imageAlt: 'Sampul Buku Kolaboratif IMPACT Talks 2026: Masyarakat Cerdas, Sehat, dan Berdaya di Era Digital',
  },
  speakerPlaceholder: {
    imageUrl: '/assets/images/placeholder-profil_7b9ba825.svg',
    imageAlt: 'Foto profil pembicara IMPACT Talks 2026',
  },
  waveOrnament: {
    imageUrl: '/assets/images/ornamen-gelombang_18b8e954.svg',
    imageAlt: 'Ornamen gelombang visual IMPACT Talks 2026',
  },
};

export const INSTITUTION_INFO = {
  programName: 'IMPACT Talks 2026',
  fullTitle: 'Rangkaian Webinar Masyarakat Cerdas, Sehat & Berdaya',
  tagline: 'From Knowledge to Community Impact',
  theme: 'Masyarakat Cerdas, Sehat, dan Berdaya di Era Digital',
  university: 'Universitas Siber Muhammadiyah',
  unit: 'Lembaga Penelitian dan Pengabdian kepada Masyarakat (LPPM)',
  city: 'Yogyakarta',
  googleFormUrl: '',
  supervisor: {
    name: 'Awaludin, S.KM., M.P.H.',
    role: 'Dosen Pembimbing Program',
  },
  headOfPbmu: {
    name: 'Dinda Riskanita, S.H., M.H.',
    role: 'Ketua Tim Pengabdian Masyarakat',
  },
  programCoordinator: {
    name: 'Edwin Cahyo Putranto',
    role: 'Koordinator Pelaksana Program',
  },
};

export const WEBINAR_SERIES: WebinarSeries[] = [
  {
    id: 'series-01',
    code: 'Series #01',
    shortTitle: 'Masyarakat Cerdas Digital',
    title: 'Masyarakat Cerdas Digital: Aman, Adaptif, dan Produktif di Era Teknologi',
    mainTopic: 'Membangun masyarakat yang cerdas memakai AI dan aman dari penipuan daring.',
    dateLabel: 'Ahad, 6 Desember 2026',
    isoDateStart: '20261206T020000Z',
    isoDateEnd: '20261206T235900Z',
    timeLabel: '09.00 WIB – selesai',
    platform: 'Zoom Meeting',
    externalSpeakerProfile: 'Arif Nur Faudin, S.Kom., M.Kom. — Kepala Unit IT SIMRS, RS PKU Muhammadiyah Mayong Jepara',
    targetAudience: 'Pelajar, mahasiswa, keluarga & pengguna layanan digital.',
    imageUrl: '/assets/images/webinar-series-01_ba6394ed.svg',
    imageAlt: 'Kartu Webinar Series #01: Literasi Digital - AI, keamanan data, dan produktivitas',
    iconUrl: MEDIA_ICONS.shield,
    evaluationFocus:
      'Perlindungan data pribadi, ciri penipuan digital, cek fakta, serta pemanfaatan AI secara bijak.',
    evaluationExample:
      'Mengenali modus file APK palsu, hoaks, dan langkah pengamanan akun harian.',
    speakers: [
      {
        no: 1,
        name: 'Agung Maulana Malik',
        programStudi: 'Informatika',
        subtopik: 'Pemanfaatan AI secara Bijak untuk Kehidupan Sehari-hari',
        ringkasan: 'Cara pakai AI yang tepat guna, aman privasi, dan tetap terverifikasi.',
      },
      {
        no: 2,
        name: 'Andang Kirmawan',
        programStudi: 'Informatika',
        subtopik: 'Melindungi Data Pribadi dan Menghindari Penipuan Digital',
        ringkasan: 'Mewaspadai tautan phishing, file APK berbahaya, dan mengaktifkan 2FA.',
      },
      {
        no: 3,
        name: 'Agus Widiyanto',
        programStudi: 'Sistem Informasi',
        subtopik: 'Pemanfaatan Ruang Digital sebagai Daya Ungkit UMKM Lokal Berdaya Saing Global atau Cara Mudah Mengenalkan Unique Selling Produk bagi Start Up UMKM',
        ringkasan: 'Menonjolkan nilai unik produk lokal lewat etalase digital yang menarik.',
      },
      {
        no: 4,
        name: 'Leonando Prastiko',
        programStudi: 'Sistem Informasi',
        subtopik: 'Memanfaatkan Layanan Digital untuk Produktivitas Masyarakat',
        ringkasan: 'Mengoptimalkan aplikasi daring untuk kerja, belajar, dan administrasi.',
      },
    ],
  },
  {
    id: 'series-02',
    code: 'Series #02',
    shortTitle: 'Masyarakat Mandiri Finansial',
    title: 'Masyarakat Mandiri Finansial: Literasi Keuangan dan Pengembangan Usaha di Era Digital',
    mainTopic: 'Mengelola kas keluarga, memilih bank digital aman, dan memasarkan usaha kecil.',
    dateLabel: 'Sabtu, 12 Desember 2026',
    isoDateStart: '20261212T020000Z',
    isoDateEnd: '20261212T235900Z',
    timeLabel: '09.00 WIB – selesai',
    platform: 'Zoom Meeting',
    externalSpeakerProfile: 'Perdana Nur Ambar Setyawan, S.H., S.Ak(c), M.H., SHEL, CBrev — Corporate Legal & Tax Specialist, Co-Founder PT Jogjalawkarta Legal Karya',
    targetAudience: 'Keluarga, pelaku UMKM, dan calon wirausaha.',
    imageUrl: '/assets/images/webinar-series-02_86b0f1a1.svg',
    imageAlt: 'Kartu Webinar Series #02: Literasi Keuangan - Keuangan keluarga dan UMKM',
    iconUrl: MEDIA_ICONS.coins,
    evaluationFocus:
      'Pencatatan kas sederhana, bank digital aman, risiko investasi, dan pemasaran digital.',
    evaluationExample:
      'Memeriksa legalitas layanan keuangan dan memisahkan uang pribadi dengan usaha.',
    speakers: [
      {
        no: 1,
        name: 'Rizal Ode',
        programStudi: 'Akuntansi',
        subtopik: 'Pencatatan Keuangan Sederhana untuk Keluarga dan Usaha',
        ringkasan: 'Memisahkan kas rumah tangga dan usaha dengan buku catatan harian.',
      },
      {
        no: 2,
        name: 'Edwin Cahyo Putranto',
        programStudi: 'Akuntansi',
        subtopik: 'Mengenali Bank Digital yang Aman dan Risiko Investasi di Era Digital',
        ringkasan: 'Cek izin OJK & LPS serta prinsip 2L agar terhindar dari investasi ilegal.',
      },
      {
        no: 3,
        name: 'Anita Rahayu',
        programStudi: 'Manajemen',
        subtopik: 'Langkah Praktis Memulai dan Mengelola Usaha Kecil',
        ringkasan: 'Uji pasar skala kecil, hitung harga pokok, dan kelola stok usaha.',
      },
      {
        no: 4,
        name: 'Maman Rosmana',
        programStudi: 'Manajemen',
        subtopik: 'Strategi Pemasaran Digital bagi Pelaku UMKM',
        ringkasan: 'Promosi efektif lewat katalog WhatsApp Business dan media sosial lokal.',
      },
    ],
  },
  {
    id: 'series-03',
    code: 'Series #03',
    shortTitle: 'Masyarakat Sehat & Berdaya',
    title: 'Masyarakat Sehat dan Berdaya: Literasi Kesehatan, Hak Pasien, dan Perlindungan Hukum',
    mainTopic: 'Memahami alur layanan JKN, hak pasien, dan jalur pengaduan kesehatan.',
    dateLabel: 'Ahad, 20 Desember 2026',
    isoDateStart: '20261220T020000Z',
    isoDateEnd: '20261220T235900Z',
    timeLabel: '09.00 WIB – selesai',
    platform: 'Zoom Meeting',
    externalSpeakerProfile: 'Ns. Siti Nurhayatun, S.Kep. — Kepala Satuan Pengawas Internal dan Manajer Pelayanan Pasien, RS Islam Yogyakarta PDHI',
    targetAudience: 'Masyarakat umum, peserta JKN, dan pengguna layanan kesehatan.',
    imageUrl: '/assets/images/webinar-series-03_787af3e8.svg',
    imageAlt: 'Kartu Webinar Series #03: Kesehatan dan Hukum - Hak pasien dan perlindungan hukum',
    iconUrl: MEDIA_ICONS.health,
    evaluationFocus:
      'Hak & kewajiban peserta JKN, perlindungan pasien, dan alur pengaduan layanan.',
    evaluationExample:
      'Prosedur rujukan berjenjang FKTP, informed consent, dan Care Center 165.',
    speakers: [
      {
        no: 1,
        name: 'Muhammad Rafli Rivaldi',
        programStudi: 'Administrasi Kesehatan',
        subtopik: 'Memahami Hak dan Kewajiban Peserta JKN',
        ringkasan: 'Alur layanan FKTP, rujukan berjenjang, dan kondisi gawat darurat.',
      },
      {
        no: 2,
        name: 'Febi Rahmat',
        programStudi: 'Hukum',
        subtopik: 'Perlindungan Hukum bagi Pasien dan Pengguna Layanan Kesehatan',
        ringkasan: 'Hak persetujuan tindakan medis dan kerahasiaan rekam medis pasien.',
      },
      {
        no: 3,
        name: 'Hafidz Choiron Ahmad',
        programStudi: 'Hukum',
        subtopik: 'Mekanisme Pengaduan dan Penyelesaian Sengketa Kesehatan',
        ringkasan: 'Jalur resmi keluhan di rumah sakit, petugas PIPP, hingga mediasi medik.',
      },
    ],
  },
];

export const RUNDOWN_ACARA: AgendaItem[] = [
  {
    no: 1,
    agenda: 'Registrasi & pembukaan',
    durasi: '10 menit',
    keterangan: 'Peserta bergabung di ruang Zoom Meeting',
  },
  {
    no: 2,
    agenda: 'Sambutan pembimbing',
    durasi: '5 menit',
    keterangan: 'Pengantar pembukaan sesi',
  },
  {
    no: 3,
    agenda: 'Pre-test singkat',
    durasi: '5 menit',
    keterangan: '5 pertanyaan ringan sebelum materi',
  },
  {
    no: 4,
    agenda: 'Sesi narasumber pakar',
    durasi: '30 menit',
    keterangan: 'Pemaparan utama oleh praktisi bidang terkait',
  },
  {
    no: 5,
    agenda: 'Pemaparan subtopik terapan',
    durasi: '45–60 menit',
    keterangan: 'Tips praktis lintas bidang (15 menit/sesi)',
  },
  {
    no: 6,
    agenda: 'Diskusi & tanya jawab',
    durasi: '20 menit',
    keterangan: 'Konsultasi interaktif langsung bersama narasumber',
  },
  {
    no: 7,
    agenda: 'Post-test & penutupan',
    durasi: '10 menit',
    keterangan: 'Kuis akhir, umpan balik & dokumentasi',
  },
];

export const PARTICIPANT_BENEFITS: BenefitItem[] = [
  {
    step: '01',
    title: 'Bahasa Sederhana & Praktis',
    description: 'Contoh kasus sehari-hari tanpa istilah teknis yang rumit.',
    iconUrl: MEDIA_ICONS.spark,
  },
  {
    step: '02',
    title: 'Tanya Jawab Langsung',
    description: 'Diskusi dua arah bersama pakar dan pembicara mahasiswa.',
    iconUrl: MEDIA_ICONS.people,
  },
  {
    step: '03',
    title: 'Buku Saku Ringkas',
    description: 'Rangkuman materi praktis yang mudah disimpan untuk keluarga.',
    iconUrl: MEDIA_ICONS.book,
  },
  {
    step: '04',
    title: 'Gratis & E-Sertifikat',
    description: 'Terbuka untuk umum dengan e-sertifikat bagi peserta aktif.',
    iconUrl: MEDIA_ICONS.download,
  },
];

export const POCKET_GUIDES: PocketGuide[] = [
  {
    id: 'series-01',
    code: 'Panduan Seri #01',
    title: 'Cerdas & Aman di Ruang Digital',
    audience: 'Pelajar, Keluarga & Pengguna Digital',
    summary: 'Langkah menjaga data pribadi, menyaring informasi, dan memakai AI dengan bijak.',
    imageUrl: '/assets/images/webinar-series-01_ba6394ed.svg',
    imageAlt: 'Panduan Seri #01: Literasi Digital',
    keyTakeaways: [
      'Aktifkan otentikasi dua faktor (2FA) di surel, media sosial, dan perbankan.',
      'Tolak pemasangan file .apk dari nomor tak dikenal dan jaga kerahasiaan OTP.',
      'Cek ulang sumber resmi sebelum menyebarkan berita atau hasil jawaban AI.',
      'Tampilkan keunggulan unik produk UMKM dengan foto dan deskripsi jujur.',
    ],
  },
  {
    id: 'series-02',
    code: 'Panduan Seri #02',
    title: 'Keuangan Keluarga & UMKM Digital',
    audience: 'Keluarga, UMKM & Calon Wirausaha',
    summary: 'Cara sederhana mencatat arus kas, mengecek keamanan bank digital, dan promosi UMKM.',
    imageUrl: '/assets/images/webinar-series-02_86b0f1a1.svg',
    imageAlt: 'Panduan Seri #02: Literasi Keuangan',
    keyTakeaways: [
      'Pisahkan dompet dan catatan keuangan pribadi dari modal usaha harian.',
      'Pastikan bank digital berizin OJK dan simpanannya dijamin LPS.',
      'Gunakan prinsip 2L (Legal dan Logis) sebelum berinvestasi.',
      'Optimalkan katalog WhatsApp Business dan foto produk yang rapi.',
    ],
  },
  {
    id: 'series-03',
    code: 'Panduan Seri #03',
    title: 'Hak Pasien & Layanan JKN',
    audience: 'Masyarakat Umum & Peserta JKN',
    summary: 'Panduan ringkas alur berobat JKN, persetujuan medis, dan jalur pengaduan resmi.',
    imageUrl: '/assets/images/webinar-series-03_787af3e8.svg',
    imageAlt: 'Panduan Seri #03: Kesehatan dan Hukum',
    keyTakeaways: [
      'Mulai dari FKTP terdaftar untuk keluhan non-darurat, atau langsung ke IGD saat darurat.',
      'Pastikan iuran dan data kepesertaan JKN keluarga selalu aktif.',
      'Pahami penjelasan dokter (informed consent) sebelum menyetujui tindakan.',
      'Gunakan unit pengaduan RS, petugas PIPP, atau Care Center 165 bila ada kendala.',
    ],
  },
];
