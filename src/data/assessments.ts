import type { SeriesId } from './pbmuData';

export interface AssessmentQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const ASSESSMENT_BANK: Record<SeriesId, AssessmentQuestion[]> = {
  'series-01': [
    {
      id: 's1-q1',
      question:
        'Saat menerima pesan WhatsApp dari nomor tak dikenal berisi file berformat .apk yang diklaim sebagai "Undangan Resmi" atau "Resi Paket", langkah paling aman yang harus dilakukan adalah:',
      options: [
        'Mengunduh dan memasangnya untuk melihat isi pengirimannya',
        'Meneruskan file tersebut ke grup keluarga agar ikut memeriksa',
        'Tidak mengunduh atau memasang file .apk tersebut, lalu memblokir pengirim',
        'Membalas pesan dengan mengirimkan foto KTP untuk konfirmasi',
      ],
      correctIndex: 2,
      explanation:
        'File .apk di luar toko aplikasi resmi sering berisi malware pencuri OTP dan data perbankan. Jangan pernah memasang file APK dari pengirim tak dikenal.',
    },
    {
      id: 's1-q2',
      question:
        'Manakah praktik terbaik saat memanfaatkan kecerdasan buatan (AI) generatif untuk kebutuhan sehari-hari maupun pekerjaan?',
      options: [
        'Memasukkan data sensitif seperti PIN, kata sandi, dan nomor rekening ke dalam prompt agar jawaban akurat',
        'Memverifikasi ulang fakta, angka, dan rujukan yang dihasilkan AI sebelum disebarkan',
        'Menganggap seluruh jawaban AI pasti benar tanpa perlu penyuntingan',
        'Menyalin mentah-mentah keluaran AI sebagai dokumen resmi tanpa peninjauan',
      ],
      correctIndex: 1,
      explanation:
        'AI generatif dapat mengalami halusinasi fakta dan menyimpan risiko kebocoran privasi bila diberi data rahasia. Selalu lakukan verifikasi dan jaga kerahasiaan data pribadi.',
    },
    {
      id: 's1-q3',
      question:
        'Mengapa pengaktifan otentikasi dua faktor (2FA) penting untuk melindungi akun media sosial, surel, dan perbankan digital?',
      options: [
        'Membuat koneksi internet menjadi lebih cepat',
        'Menghapus kebutuhan penggunaan kata sandi sepenuhnya',
        'Memberikan lapisan verifikasi tambahan selain kata sandi jika kata sandi bocor',
        'Membebaskan akun dari seluruh pembaruan sistem keamanan',
      ],
      correctIndex: 2,
      explanation:
        '2FA memastikan bahwa pihak yang mengetahui kata sandi Anda tetap tidak dapat masuk tanpa kode verifikasi kedua dari perangkat atau aplikasi autentikator Anda.',
    },
    {
      id: 's1-q4',
      question:
        'Bagi pelaku Start Up UMKM, apa fungsi utama merumuskan Unique Selling Proposition (USP) di ruang digital?',
      options: [
        'Meniru seluruh desain dan deskripsi produk kompetitor besar',
        'Menjelaskan keunggulan khas produk yang membedakannya dari pesaing kepada calon pembeli',
        'Menyembunyikan harga produk hingga pembeli datang langsung ke toko',
        'Mengurangi kualitas produk agar harga selalu paling murah di pasaran',
      ],
      correctIndex: 1,
      explanation:
        'Unique Selling Proposition membantu UMKM menonjolkan nilai tambah spesifik produknya di pasar digital yang padat pesaing.',
    },
    {
      id: 's1-q5',
      question:
        'Sebelum menyebarkan berita atau informasi kebijakan publik yang beredar di media sosial, langkah verifikasi awal yang tepat adalah:',
      options: [
        'Langsung membagikan agar menjadi pihak pertama yang memberi kabar',
        'Melihat jumlah suka (likes) dan komentar untuk memastikan kebenarannya',
        'Memeriksa sumber resmi, tanggal publikasi, serta melakukan cek silang pada kanal terpercaya',
        'Memercayai informasi jika dikirim oleh kenalan dekat di grup percakapan',
      ],
      correctIndex: 2,
      explanation:
        'Popularitas unggahan tidak menjamin kebenaran. Cek sumber resmi dan tanggal konteks sangat penting untuk memutus rantai hoaks.',
    },
  ],
  'series-02': [
    {
      id: 's2-q1',
      question:
        'Prinsip dasar paling penting dalam pencatatan keuangan bagi pemilik usaha kecil atau UMKM adalah:',
      options: [
        'Menggabungkan uang belanja rumah tangga dan modal usaha dalam satu dompet agar praktis',
        'Memisahkan rekening dan catatan arus kas pribadi dari arus kas usaha',
        'Hanya mencatat transaksi penjualan di akhir tahun buku',
        'Mengabaikan pengeluaran kecil di bawah Rp50.000',
      ],
      correctIndex: 1,
      explanation:
        'Pemisahan keuangan keluarga dan usaha membuat pelaku UMKM dapat mengetahui keuntungan bersih sebenarnya serta menjaga kesehatan modal kerja.',
    },
    {
      id: 's2-q2',
      question:
        'Indikator utama untuk memastikan bahwa sebuah bank digital aman dan beroperasi secara resmi di Indonesia adalah:',
      options: [
        'Menawarkan bunga simpanan jauh di atas tingkat wajar pasar tanpa syarat',
        'Berizin dan diawasi oleh Otoritas Jasa Keuangan (OJK) serta menjadi peserta penjaminan LPS',
        'Hanya mempromosikan aplikasi melalui tautan pesan pribadi tanpa situs resmi',
        'Menjanjikan hadiah instan setelah membagikan kode OTP',
      ],
      correctIndex: 1,
      explanation:
        'Bank digital yang aman wajib berizin dan diawasi OJK, serta simpanannya dijamin oleh Lembaga Penjamin Simpanan (LPS) sesuai ketentuan suku bunga penjaminan.',
    },
    {
      id: 's2-q3',
      question:
        'Dalam menilai tawaran investasi digital, prinsip "2L" yang direkomendasikan untuk menghindari investasi ilegal adalah:',
      options: [
        'Laris dan Lengkap',
        'Legal (berizin resmi) dan Logis (imbal hasil masuk akal sesuai risiko)',
        'Lama dan Luas',
        'Lokal dan Lancar',
      ],
      correctIndex: 1,
      explanation:
        'Prinsip 2L memastikan masyarakat memeriksa legalitas penyelenggara di otoritas berwenang serta menilai kewajaran imbal hasil yang dijanjikan.',
    },
    {
      id: 's2-q4',
      question:
        'Langkah praktis pertama sebelum memproduksi barang secara massal saat memulai usaha kecil adalah:',
      options: [
        'Mengajukan pinjaman modal terbesar sejak hari pertama',
        'Melakukan uji coba pasar skala kecil untuk memvalidasi minat pembeli dan menghitung harga pokok',
        'Membuka banyak cabang sebelum produk dikenal',
        'Menghabiskan seluruh modal untuk dekorasi ruang kerja',
      ],
      correctIndex: 1,
      explanation:
        'Validasi pasar skala kecil dan perhitungan HPP yang tepat menekan risiko kerugian di tahap awal pendirian usaha.',
    },
    {
      id: 's2-q5',
      question:
        'Strategi pemasaran digital yang efektif dan berbiaya terjangkau bagi pelaku UMKM pemula adalah:',
      options: [
        'Mengunggah foto produk dengan pencahayaan jelas, deskripsi manfaat lengkap, katalog WhatsApp Business, dan ajakan kontak yang jelas',
        'Mengunggah puluhan iklan tanpa informasi harga dan cara pemesanan',
        'Mengirim pesan promosi berulang kali secara acak ke nomor orang yang tidak dikenal',
        'Menunggu pembeli mencari toko tanpa membangun profil katalog daring',
      ],
      correctIndex: 0,
      explanation:
        'Katalog terstruktur, narasi manfaat yang jujur, dan akses pemesanan yang mudah merupakan fondasi pemasaran digital UMKM yang berkelanjutan.',
    },
  ],
  'series-03': [
    {
      id: 's3-q1',
      question:
        'Dalam alur pelayanan Program Jaminan Kesehatan Nasional (JKN), peserta yang membutuhkan layanan non-gawat darurat dianjurkan mendatangi fasilitas mana terlebih dahulu?',
      options: [
        'Langsung menuju dokter spesialis di rumah sakit rujukan nasional',
        'Fasilitas Kesehatan Tingkat Pertama (FKTP) tempat peserta terdaftar, seperti Puskesmas atau klinik pratama',
        'Apotek swasta tanpa pemeriksaan medis',
        'Unit Gawat Darurat rumah sakit untuk keluhan ringan non-darurat',
      ],
      correctIndex: 1,
      explanation:
        'Sistem rujukan berjenjang dimulai dari FKTP terdaftar agar pelayanan efektif, kecuali pada kondisi gawat darurat medis yang dapat langsung ke UGD rumah sakit terdekat.',
    },
    {
      id: 's3-q2',
      question:
        'Kewajiban dasar peserta JKN agar manfaat jaminan pelayanan kesehatan tetap aktif dan dapat digunakan sewaktu-waktu adalah:',
      options: [
        'Menghubungi rumah sakit setiap minggu meski dalam keadaan sehat',
        'Memastikan status kepesertaan aktif, membayar iuran tepat waktu, serta menjaga dan memperbarui data kepesertaan',
        'Mengganti FKTP setiap bulan secara bergantian',
        'Membagikan kartu kepesertaan kepada anggota keluarga yang belum terdaftar',
      ],
      correctIndex: 1,
      explanation:
        'Pembayaran iuran tepat waktu dan pemutakhiran data kepesertaan menjaga status kepesertaan tetap aktif saat layanan dibutuhkan.',
    },
    {
      id: 's3-q3',
      question:
        'Apa makna hak pasien atas "Informed Consent" sebelum dilakukan tindakan kedokteran tertentu?',
      options: [
        'Hak untuk memperoleh penjelasan yang jujur mengenai diagnosis, tujuan, risiko, dan alternatif tindakan sebelum memberikan persetujuan',
        'Kewajiban pasien untuk menandatangani formulir tanpa boleh bertanya kepada dokter',
        'Hak rumah sakit untuk memublikasikan riwayat penyakit pasien secara terbuka',
        'Pengalihan seluruh biaya pengobatan ke fasilitas kesehatan tanpa syarat',
      ],
      correctIndex: 0,
      explanation:
        'Persetujuan tindakan kedokteran (informed consent) hanya sah apabila pasien atau keluarga mendapat informasi medis yang memadai dan memahaminya.',
    },
    {
      id: 's3-q4',
      question:
        'Bagaimana perlindungan hukum terhadap kerahasiaan rekam medis pasien di fasilitas pelayanan kesehatan?',
      options: [
        'Rekam medis boleh diunggah di media sosial untuk promosi kesembuhan tanpa izin pasien',
        'Isi rekam medis bersifat rahasia dan hanya dapat dibuka untuk kepentingan hukum atau atas persetujuan pasien sesuai ketentuan peraturan perundang-undangan',
        'Rekam medis bebas dibaca oleh seluruh pengunjung klinik',
        'Pasien dilarang mengetahui ringkasan kondisi kesehatannya sendiri',
      ],
      correctIndex: 1,
      explanation:
        'Kerahasiaan isi rekam medis dilindungi undang-undang guna menjaga martabat dan privasi pasien.',
    },
    {
      id: 's3-q5',
      question:
        'Jika peserta JKN atau pasien mengalami kendala pelayanan di rumah sakit, jalur pengaduan awal yang resmi dan konstruktif adalah:',
      options: [
        'Menyebarkan data pribadi tenaga medis tanpa konfirmasi di media sosial',
        'Menggunakan unit pengaduan fasilitas kesehatan, Petugas Pemberian Informasi dan Penanganan Pengaduan (PIPP) BPJS Kesehatan, atau kanal resmi Care Center 165',
        'Menghentikan seluruh pengobatan medis secara sepihak tanpa konsultasi',
        'Meminta bantuan pihak tidak resmi di luar rumah sakit dengan imbalan dana',
      ],
      correctIndex: 1,
      explanation:
        'Setiap rumah sakit mitra JKN memiliki kanal pengaduan internal dan petugas PIPP BPJS Kesehatan (serta Care Center 165) untuk penyelesaian keluhan secara cepat dan tertib.',
    },
  ],
};
