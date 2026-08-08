import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";

interface SecurityItem {
  question: string;
  answer: string;
}

const defaultItems: SecurityItem[] = [
  {
    question: "Apa yang dilindungi?",
    answer:
      "Pilihan Anda dienkripsi berlapis di peramban sebelum dikirim dan disimpan terpisah dari identitas Anda.",
  },
  {
    question: "Apa yang tidak dapat dilihat sistem?",
    answer:
      "Panitia dan pengelola sistem hanya melihat bahwa Anda sudah memilih — bukan apa yang Anda pilih. Hasil hanya dapat dibuka dengan dua kunci berbeda setelah voting berakhir.",
  },
  {
    question: "Apakah tindakan ini dapat dibatalkan?",
    answer:
      "Tidak. Suara yang telah dikirim bersifat final dan tidak dapat diubah atau dikirim ulang.",
  },
  {
    question: "Di mana bukti tersedia?",
    answer:
      "Anda menerima kode referensi sebagai bukti suara diterima, dan seluruh proses tercatat pada audit log yang tidak dapat diubah.",
  },
];

/**
 * Security context panel (DESIGN.md §5.7) — menjelaskan perlindungan dalam
 * bahasa sederhana, tanpa jargon dan tanpa klaim absolut.
 */
export default function SecurityContextPanel({
  items = defaultItems,
}: {
  items?: SecurityItem[];
}) {
  return (
    <aside className="security-panel" aria-label="Konteks keamanan">
      <p className="security-panel-title">
        <ShieldCheck size={24} strokeWidth={2} aria-hidden="true" />
        <strong>Bagaimana suara Anda dilindungi</strong>
      </p>
      <dl>
        {items.map((item) => (
          <div key={item.question}>
            <dt>{item.question}</dt>
            <dd>{item.answer}</dd>
          </div>
        ))}
      </dl>
      <Link href="/bantuan" className="btn btn-tertiary">
        <span>Pelajari cara kerja keamanan</span>
        <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
      </Link>
    </aside>
  );
}
