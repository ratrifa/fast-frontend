export interface Article {
  slug: string;
  title: string;
  category: string;
  date: string;
  author: string;
  excerpt: string;
  paragraphs: string[];
}

export const articles: Article[] = [
  {
    slug: "dpt-pemilihan-2026-ditetapkan",
    title: "DPT Pemilihan Ketua Umum Forum Alumni 2026 Resmi Ditetapkan",
    category: "Pemilihan",
    date: "26 Juni 2026",
    author: "Panitia Pemilihan FAST",
    excerpt:
      "Sebanyak 38.412 alumni tercatat dalam Daftar Pemilih Tetap setelah masa sanggah DPS berakhir pada 20 Juni 2026.",
    paragraphs: [
      "Panitia Pemilihan Forum Alumni Telkom University menetapkan Daftar Pemilih Tetap (DPT) untuk Pemilihan Ketua Umum 2026 pada 25 Juni 2026, pukul 16.00 WIB. Sebanyak 38.412 alumni dari seluruh jenjang dan angkatan tercatat memiliki hak suara.",
      "Penetapan dilakukan setelah masa sanggah Daftar Pemilih Sementara (DPS) berakhir pada 20 Juni 2026. Selama masa sanggah, panitia menerima 214 pengajuan koreksi data — sebagian besar terkait penggabungan profil alumni multi-jenjang agar setiap alumni hanya tercatat sebagai satu pemilih.",
      "Seluruh perubahan DPS menuju DPT tercatat pada audit log dengan stempel waktu dan identitas operator. DPT yang telah dikunci tidak dapat diubah hingga pemilihan selesai; kondisi penguncian ini juga tercatat dan dapat diperiksa oleh auditor independen.",
      "Alumni yang telah terverifikasi dapat memeriksa status kepemilikan hak suara melalui dashboard masing-masing. Bagi alumni yang merasa datanya belum tercatat, tim bantuan tetap menerima laporan sebagai bahan evaluasi penyelenggaraan berikutnya.",
    ],
  },
  {
    slug: "tiga-pasangan-kandidat-lolos-penetapan",
    title: "Tiga Pasangan Kandidat Lolos Tahap Penetapan",
    category: "Pemilihan",
    date: "28 Juni 2026",
    author: "Panitia Pemilihan FAST",
    excerpt:
      "Panitia menetapkan tiga pasangan calon Ketua Umum dan Wakil Ketua Umum yang memenuhi seluruh persyaratan administratif.",
    paragraphs: [
      "Setelah proses verifikasi berkas dan dukungan, Panitia Pemilihan menetapkan tiga pasangan calon Ketua Umum dan Wakil Ketua Umum Forum Alumni Telkom University periode 2026–2030.",
      "Ketiga pasangan dinyatakan memenuhi persyaratan administratif, termasuk status keanggotaan aktif, surat pernyataan kesediaan, dan dukungan minimal dari alumni terverifikasi lintas angkatan. Nomor urut ditetapkan melalui pengundian terbuka yang disaksikan perwakilan tiap pasangan.",
      "Profil singkat, visi, dan program utama setiap pasangan dapat dibaca pada halaman Voting. Panitia menampilkan seluruh kandidat dengan porsi informasi yang setara dan tidak menerbitkan hasil survei ataupun prediksi apa pun selama periode pemilihan.",
      "Masa pengenalan kandidat berlangsung hingga 9 Juli 2026. Alumni diundang mengikuti sesi tanya jawab daring yang jadwalnya diumumkan melalui halaman Berita.",
    ],
  },
  {
    slug: "panduan-verifikasi-alumni-angkatan-lama",
    title: "Panduan Verifikasi untuk Alumni Angkatan 2000 ke Bawah",
    category: "Registrasi",
    date: "12 Mei 2026",
    author: "Sekretariat FAST",
    excerpt:
      "Data digital alumni angkatan lama terbatas. FAST menyediakan jalur social approving dan review manual agar semua alumni tetap dapat bergabung.",
    paragraphs: [
      "Tidak semua alumni memiliki jejak data digital yang sama. Alumni yang lulus sebelum tahun 2000 umumnya tidak tercatat pada sistem akademik digital, sehingga pencocokan otomatis tidak selalu berhasil. Ini bukan kesalahan data Anda — ini keterbatasan arsip yang kami pahami.",
      "Untuk itu FAST menyediakan jalur social approving: verifikasi melalui persetujuan minimal dua alumni terverifikasi dari angkatan atau program studi yang sama, atau melalui review administrator. Seluruh proses persetujuan tercatat pada audit log.",
      "Prosesnya sederhana. Isi data alumni seperti biasa pada halaman registrasi. Jika data belum dapat dicocokkan secara otomatis, sistem akan menawarkan jalur social approving dan meminta beberapa informasi tambahan, misalnya nama teman seangkatan yang sudah terdaftar.",
      "Waktu penyelesaian verifikasi jalur ini umumnya 1–3 hari kerja. Status dapat dipantau melalui dashboard, dan setiap perubahan status juga dikirimkan melalui email.",
    ],
  },
  {
    slug: "cara-fast-menjaga-kerahasiaan-suara",
    title: "Bagaimana FAST Menjaga Kerahasiaan Suara Anda",
    category: "Keamanan",
    date: "5 Juli 2026",
    author: "Tim Teknologi FAST",
    excerpt:
      "Suara dienkripsi berlapis, terpisah dari identitas, dan hanya dapat dibuka dengan dua kunci berbeda setelah voting berakhir.",
    paragraphs: [
      "Kepercayaan terhadap hasil pemilihan dimulai dari kerahasiaan suara. FAST memisahkan identitas pemilih dari isi suara sejak awal: sistem mencatat bahwa Anda sudah memilih, tetapi tidak mencatat apa yang Anda pilih bersama identitas Anda.",
      "Setiap suara dienkripsi berlapis sebelum dikirim dari peramban Anda. Kotak suara digital hanya dapat dibuka setelah periode voting berakhir, dan pembukaannya membutuhkan dua kunci privat yang dipegang oleh dua pihak berbeda. Tidak ada satu pihak pun — termasuk pengelola sistem — yang dapat membuka hasil secara sepihak.",
      "Seluruh aktivitas penting, mulai dari penerbitan surat suara hingga penggunaan kunci, dicatat pada audit log yang tidak dapat diubah. Log ini dapat diperiksa oleh auditor yang berwenang setelah pemilihan selesai.",
      "Kami tidak membuat klaim bahwa sistem mustahil diserang. Yang kami lakukan adalah membangun pertahanan berlapis, membatasi siapa yang dapat melihat apa, dan memastikan setiap tindakan meninggalkan jejak yang dapat diaudit.",
      "Setelah memilih, Anda menerima kode referensi sebagai bukti bahwa suara diterima. Kode ini sengaja tidak memuat pilihan Anda, sehingga tidak dapat digunakan pihak lain untuk menekan atau membeli suara.",
    ],
  },
  {
    slug: "reuni-akbar-bandung-2026",
    title: "Reuni Akbar Alumni Digelar di Bandung, 5.000 Alumni Hadir",
    category: "Komunitas",
    date: "20 April 2026",
    author: "Sari Kusumawardani",
    excerpt:
      "Alumni lintas angkatan berkumpul kembali di kampus Telkom University dalam rangkaian Dies Natalis dan sosialisasi pemilihan 2026.",
    paragraphs: [
      "Lebih dari 5.000 alumni dari berbagai angkatan menghadiri Reuni Akbar di kawasan kampus Telkom University, Bandung, pada 18 April 2026. Acara ini menjadi pertemuan luring terbesar alumni dalam lima tahun terakhir.",
      "Selain temu kangen lintas angkatan, acara diisi sesi sosialisasi Pemilihan Ketua Umum Forum Alumni 2026. Panitia menjelaskan tahapan registrasi, verifikasi identitas, hingga cara memberikan suara secara daring melalui platform FAST.",
      "Booth registrasi di lokasi membantu 800 lebih alumni menyelesaikan pendaftaran di tempat, termasuk alumni angkatan 1990-an yang dibantu melalui jalur verifikasi social approving oleh rekan seangkatannya.",
      "Kegiatan ditutup dengan peluncuran program mentoring alumni-mahasiswa dan komitmen penguatan jejaring alumni di 30 lebih negara tempat alumni Telkom University kini berkarya.",
    ],
  },
  {
    slug: "direktori-alumni-terhubung-linkedin",
    title: "Direktori Alumni Kini Terhubung dengan LinkedIn",
    category: "Jejaring",
    date: "2 Maret 2026",
    author: "Bimo Prakoso",
    excerpt:
      "Alumni dapat menautkan profil LinkedIn ke direktori FAST untuk memperluas jejaring profesional lintas angkatan dan industri.",
    paragraphs: [
      "FAST meluncurkan integrasi direktori alumni dengan LinkedIn. Alumni terverifikasi kini dapat menautkan profil LinkedIn mereka sehingga sesama alumni lebih mudah terhubung secara profesional.",
      "Direktori menampilkan nama, program studi, dan tahun lulus, disertai tombol menuju profil LinkedIn bagi alumni yang memilih menautkannya. Pencarian dapat dilakukan berdasarkan nama, program studi, atau tahun lulus.",
      "Privasi tetap menjadi kendali penuh alumni. Setiap alumni dapat memilih untuk tidak menampilkan profilnya di direktori melalui preferensi privasi, dan pilihan tersebut dapat diubah kapan saja.",
      "Integrasi ini melengkapi tujuan FAST sebagai satu pintu jejaring alumni: lebih dari 100 ribu alumni, tersebar di 30 lebih negara, dengan 500 lebih mitra industri yang terhubung dengan ekosistem Telkom University.",
    ],
  },
];

export interface AlumniProfile {
  id: string;
  name: string;
  program: string;
  graduationYear: number;
  linkedinSlug: string;
}

export const alumniDirectory: AlumniProfile[] = [
  { id: "al-01", name: "Andi Pratama Nugraha", program: "S1 Teknik Telekomunikasi", graduationYear: 2012, linkedinSlug: "andi-pratama-nugraha" },
  { id: "al-02", name: "Siti Rahmawati", program: "S1 Informatika", graduationYear: 2018, linkedinSlug: "siti-rahmawati" },
  { id: "al-03", name: "Budi Santoso", program: "D3 Teknik Informatika", graduationYear: 2003, linkedinSlug: "budi-santoso-telu" },
  { id: "al-04", name: "Ratna Dewi Lestari", program: "S1 Sistem Informasi", graduationYear: 2015, linkedinSlug: "ratna-dewi-lestari" },
  { id: "al-05", name: "Fajar Ramadhan", program: "S1 Teknik Elektro", graduationYear: 2010, linkedinSlug: "fajar-ramadhan" },
  { id: "al-06", name: "Maya Puspita Sari", program: "S2 Manajemen", graduationYear: 2020, linkedinSlug: "maya-puspita-sari" },
  { id: "al-07", name: "Hendra Wijaya", program: "S1 Teknik Industri", graduationYear: 1998, linkedinSlug: "hendra-wijaya" },
  { id: "al-08", name: "Nurul Aini", program: "S1 Informatika", graduationYear: 2022, linkedinSlug: "nurul-aini" },
  { id: "al-09", name: "Agus Setiawan", program: "D3 Sistem Informasi", graduationYear: 1996, linkedinSlug: "agus-setiawan" },
  { id: "al-10", name: "Putri Maharani", program: "S1 Desain Komunikasi Visual", graduationYear: 2019, linkedinSlug: "putri-maharani" },
  { id: "al-11", name: "Rizky Firmansyah", program: "S1 Teknik Telekomunikasi", graduationYear: 2008, linkedinSlug: "rizky-firmansyah" },
  { id: "al-12", name: "Lia Kartika Dewi", program: "S2 Informatika", graduationYear: 2024, linkedinSlug: "lia-kartika-dewi" },
];

export interface CandidatePair {
  id: string;
  number: number;
  ketua: { name: string; background: string };
  wakil: { name: string; background: string };
  vision: string;
}

export const candidates: CandidatePair[] = [
  {
    id: "paslon-1",
    number: 1,
    ketua: {
      name: "Dr. Hendra Gunawan",
      background: "S1 Teknik Elektro 1999 · Direktur teknologi perusahaan telekomunikasi",
    },
    wakil: {
      name: "Ratih Purnamasari, M.M.",
      background: "S1 Teknik Telekomunikasi 2005 · Praktisi pengembangan SDM",
    },
    vision:
      "Menghubungkan alumni lintas angkatan melalui program mentoring terstruktur dan basis data karier terpadu.",
  },
  {
    id: "paslon-2",
    number: 2,
    ketua: {
      name: "Ir. Bambang Priyambodo",
      background: "D3 Teknik Telekomunikasi 1996 · Konsultan infrastruktur jaringan",
    },
    wakil: {
      name: "Dian Safitri, M.T.",
      background: "S1 Informatika 2011 · Engineering manager perusahaan teknologi",
    },
    vision:
      "Memperkuat kontribusi alumni untuk almamater melalui dana beasiswa dan jejaring industri di daerah.",
  },
  {
    id: "paslon-3",
    number: 3,
    ketua: {
      name: "Arief Kurniawan, M.Sc.",
      background: "S1 Sistem Informasi 2008 · Pendiri startup teknologi pendidikan",
    },
    wakil: {
      name: "Melati Wulandari",
      background: "S1 Desain Komunikasi Visual 2014 · Pengelola komunitas kreatif alumni",
    },
    vision:
      "Menjadikan forum alumni lebih terbuka: program transparan, layanan digital, dan inklusif bagi seluruh angkatan.",
  },
];

export const programStudiOptions = [
  "D3 Sistem Informasi",
  "D3 Teknik Informatika",
  "D3 Teknik Telekomunikasi",
  "S1 Desain Komunikasi Visual",
  "S1 Informatika",
  "S1 Sistem Informasi",
  "S1 Teknik Elektro",
  "S1 Teknik Industri",
  "S1 Teknik Telekomunikasi",
  "S2 Informatika",
  "S2 Manajemen",
  "S3 Informatika",
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const faqs: FaqItem[] = [
  {
    question: "Siapa yang dapat mendaftar di FAST?",
    answer:
      "Seluruh alumni Telkom University (termasuk institusi pendahulunya seperti STT Telkom dan IT Telkom) dari semua jenjang — D3, S1, S2, dan S3 — dapat mendaftar. Registrasi membutuhkan nama lengkap, NIM, program studi, tahun lulus, dan email aktif.",
  },
  {
    question: "Mengapa metode verifikasi saya berbeda dengan alumni lain?",
    answer:
      "Kualitas arsip data berbeda antar angkatan, sehingga sistem merekomendasikan metode yang paling cepat untuk data yang tersedia. Alumni 2010 ke atas umumnya dapat memakai akun Microsoft, alumni sebelum 2010 memakai verifikasi dokumen (KYC) dan liveness, sedangkan alumni sebelum 2000 dapat memakai persetujuan sosial dari sesama alumni terverifikasi. Anda dapat memilih metode lain bila memenuhi syarat.",
  },
  {
    question: "Apa yang terjadi jika data saya belum dapat dicocokkan?",
    answer:
      "Registrasi Anda tidak ditolak. Sistem akan meneruskan data Anda ke review manual oleh administrator, dan Anda akan menerima pemberitahuan melalui email. Proses review umumnya selesai dalam 1–3 hari kerja.",
  },
  {
    question: "Saya lulus dari dua jenjang di Telkom University. Apakah perlu mendaftar dua kali?",
    answer:
      "Tidak. Cukup daftar satu kali. Sistem dan administrator akan menggabungkan seluruh riwayat pendidikan Anda ke dalam satu profil, dan profil gabungan tersebut hanya memiliki satu hak suara.",
  },
  {
    question: "Apakah pilihan saya dapat diketahui pihak lain?",
    answer:
      "Tidak. Suara dienkripsi berlapis dan disimpan terpisah dari identitas Anda. Panitia dan pengelola sistem hanya dapat melihat bahwa Anda sudah menggunakan hak suara — bukan apa yang Anda pilih. Hasil hanya dapat dibuka setelah voting berakhir dengan dua kunci yang dipegang pihak berbeda.",
  },
  {
    question: "Apa itu kode referensi pada receipt? Apakah memuat pilihan saya?",
    answer:
      "Kode referensi adalah bukti bahwa suara Anda berhasil diterima sistem. Kode ini sengaja tidak memuat dan tidak dapat diturunkan menjadi pilihan Anda, sehingga tidak dapat dipakai untuk membuktikan pilihan kepada pihak lain. Simpan kode ini untuk keperluan bantuan.",
  },
  {
    question: "Apakah saya dapat mengubah suara setelah dikirim?",
    answer:
      "Tidak. Suara yang sudah dikirim bersifat final dan tidak dapat diubah. Karena itu sistem meminta Anda mereview pilihan dan memberikan konfirmasi eksplisit sebelum suara dikirim.",
  },
  {
    question: "Kapan periode voting berakhir?",
    answer:
      "Periode voting berlangsung 11 – 18 Juli 2026 dan berakhir 18 Juli 2026, 20.00 WIB. Suara yang masuk setelah batas waktu tidak dapat diterima, jadi jangan menunggu hingga menit terakhir.",
  },
];

export interface EducationRecord {
  jenjang: string;
  nim: string;
  tahunMasuk: number;
  tahunLulus: number;
}

export interface DashboardUser {
  name: string;
  email: string;
  primaryNim: string;
  verificationMethod: string;
  verifiedAt: string;
  voteReceivedAt: string;
  voteReferenceCode: string;
  education: EducationRecord[];
}

/** Contoh alumni multi-jenjang untuk dashboard mock (US-R06). */
export const dashboardUser: DashboardUser = {
  name: "Budi Santoso",
  email: "budi.santoso@gmail.com",
  primaryNim: "613010034",
  verificationMethod: "Verifikasi dokumen (KYC) + liveness check",
  verifiedAt: "8 Mei 2026, 14.20 WIB",
  voteReceivedAt: "16 Juli 2026, 19.42 WIB",
  voteReferenceCode: "FAST26-9K4T-QW7R-2MXD",
  education: [
    {
      jenjang: "D3 Teknik Informatika",
      nim: "613010034",
      tahunMasuk: 2000,
      tahunLulus: 2003,
    },
    {
      jenjang: "S1 Sistem Informasi",
      nim: "116040112",
      tahunMasuk: 2004,
      tahunLulus: 2007,
    },
  ],
};

/** Rentang tahun lulus untuk filter direktori. */
export const graduationRanges = [
  { value: "1995-2004", label: "1995 – 2004" },
  { value: "2005-2014", label: "2005 – 2014" },
  { value: "2015-2026", label: "2015 – 2026" },
] as const;
