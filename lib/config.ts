export type ElectionPhase =
  | "pra-registrasi"
  | "registrasi"
  | "dps"
  | "voting"
  | "penghitungan"
  | "hasil";

/**
 * Fase pemilihan aktif. Mengubah nilai ini menyesuaikan hero beranda,
 * highlight navigasi, dan status pada halaman Voting (DESIGN.md §D12).
 */
export const electionPhase: ElectionPhase = "voting";

export const election = {
  id: "FAST-PEMILU-2026-01",
  name: "Pemilihan Ketua Umum Forum Alumni Telkom University 2026",
  votingStart: "11 Juli 2026, 08.00 WIB",
  votingDeadline: "18 Juli 2026, 20.00 WIB",
  votingDeadlineRelative: "2 hari lagi",
  dptCount: "38.412",
};

export const phaseLabels: Record<ElectionPhase, string> = {
  "pra-registrasi": "Pra-registrasi",
  registrasi: "Registrasi dibuka",
  dps: "DPS & masa sanggah",
  voting: "Voting aktif",
  penghitungan: "Penghitungan suara",
  hasil: "Hasil resmi",
};

export interface PhaseTimelineItem {
  key: ElectionPhase;
  label: string;
  period: string;
}

export const phaseTimeline: PhaseTimelineItem[] = [
  { key: "pra-registrasi", label: "Pra-registrasi", period: "1 – 31 Maret 2026" },
  { key: "registrasi", label: "Registrasi & verifikasi", period: "1 April – 31 Mei 2026" },
  { key: "dps", label: "DPS & masa sanggah", period: "1 – 20 Juni 2026" },
  { key: "voting", label: "Voting", period: "11 – 18 Juli 2026" },
  { key: "penghitungan", label: "Penghitungan suara", period: "19 – 21 Juli 2026" },
  { key: "hasil", label: "Hasil resmi", period: "22 Juli 2026" },
];

export interface HeroContent {
  eyebrow: string;
  titleTop: string;
  titleAccent: string;
  lead: string;
  ctaLabel: string;
  ctaHref: string;
  /** Status/countdown ringkas — ditampilkan sebelum CTA saat relevan. */
  supporting: string;
  secondaryLabel: string;
  secondaryHref: string;
}

export const heroByPhase: Record<ElectionPhase, HeroContent> = {
  "pra-registrasi": {
    eyebrow: "Forum Alumni Telkom University",
    titleTop: "KENALI",
    titleAccent: "FAST.",
    lead: "Platform resmi registrasi, verifikasi, dan pemilihan Forum Alumni Telkom University. Kenali prosesnya dan persiapkan data Anda.",
    ctaLabel: "Pelajari proses",
    ctaHref: "/tentang",
    supporting: "Registrasi dibuka 1 April 2026 · Empat metode verifikasi tersedia",
    secondaryLabel: "Lihat timeline pemilihan",
    secondaryHref: "/voting",
  },
  registrasi: {
    eyebrow: "Registrasi alumni telah dibuka",
    titleTop: "DAFTARKAN",
    titleAccent: "DIRIMU.",
    lead: "Registrasi dan verifikasi identitas alumni kini dibuka. Satu profil terverifikasi untuk voting, berita, dan direktori.",
    ctaLabel: "Mulai registrasi",
    ctaHref: "/registrasi",
    supporting: "Registrasi ditutup 31 Mei 2026, 23.59 WIB",
    secondaryLabel: "Lihat metode verifikasi",
    secondaryHref: "/bantuan",
  },
  dps: {
    eyebrow: "Daftar Pemilih Sementara diumumkan",
    titleTop: "PERIKSA",
    titleAccent: "STATUSMU.",
    lead: "Daftar Pemilih Sementara telah diumumkan. Pastikan nama Anda tercatat dan ajukan koreksi bila diperlukan.",
    ctaLabel: "Periksa DPS",
    ctaHref: "/voting",
    supporting: "Masa sanggah berakhir 20 Juni 2026, 23.59 WIB",
    secondaryLabel: "Cara mengajukan koreksi",
    secondaryHref: "/bantuan",
  },
  voting: {
    eyebrow: "Pemilihan Ketua Umum Forum Alumni 2026",
    titleTop: "GUNAKAN",
    titleAccent: "SUARAMU.",
    lead: "Periode voting sedang berlangsung. Suara Anda rahasia, dihitung sekali, dan seluruh prosesnya tercatat untuk audit.",
    ctaLabel: "Masuk untuk memilih",
    ctaHref: "/voting/surat-suara",
    supporting: "Berakhir 18 Juli 2026, 20.00 WIB · 2 hari lagi · 38.412 pemilih dalam DPT",
    secondaryLabel: "Lihat kandidat",
    secondaryHref: "/voting",
  },
  penghitungan: {
    eyebrow: "Periode voting telah ditutup",
    titleTop: "SUARA",
    titleAccent: "DIHITUNG.",
    lead: "Penghitungan sedang berlangsung dengan otorisasi dua kunci terpisah. Setiap tahap tercatat pada audit log.",
    ctaLabel: "Lihat proses audit",
    ctaHref: "/voting",
    supporting: "Voting ditutup 18 Juli 2026, 20.00 WIB · Dekripsi dual-key dijadwalkan 19 Juli 2026, 10.00 WIB",
    secondaryLabel: "Pelajari cara kerja keamanan",
    secondaryHref: "/bantuan",
  },
  hasil: {
    eyebrow: "Pemilihan Ketua Umum Forum Alumni 2026",
    titleTop: "HASIL",
    titleAccent: "RESMI.",
    lead: "Hasil resmi pemilihan telah diterbitkan bersama ringkasan audit dan tingkat partisipasi pemilih.",
    ctaLabel: "Lihat hasil resmi",
    ctaHref: "/voting",
    supporting: "Diterbitkan 22 Juli 2026, 10.00 WIB · Partisipasi 78% dari DPT",
    secondaryLabel: "Ringkasan audit",
    secondaryHref: "/bantuan",
  },
};
