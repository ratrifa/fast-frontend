import type { Metadata } from "next";
import { ChevronDown, Mail } from "lucide-react";
import { faqs } from "@/lib/data";

export const metadata: Metadata = {
  title: "Bantuan & FAQ",
  description:
    "Pertanyaan yang sering diajukan seputar registrasi, verifikasi identitas, dan keamanan pemilihan Forum Alumni Telkom University.",
};

export default function BantuanPage() {
  return (
    <>
      <div className="page-head">
        <div className="container">
          <p className="kicker">Pusat Bantuan</p>
          <h1>Bantuan &amp; FAQ</h1>
          <p className="lead">
            Jawaban untuk pertanyaan yang paling sering diajukan seputar
            registrasi, verifikasi identitas, dan keamanan pemilihan.
          </p>
        </div>
      </div>

      <div
        className="container"
        style={{ maxWidth: 760, padding: "48px 0 64px" }}
      >
        {faqs.map((faq) => (
          <details key={faq.question} className="faq">
            <summary>
              {faq.question}
              <ChevronDown size={20} strokeWidth={2} aria-hidden="true" />
            </summary>
            <p className="faq-answer">{faq.answer}</p>
          </details>
        ))}

        <div className="panel" style={{ marginTop: 40 }}>
          <p className="panel-title">
            <Mail size={24} strokeWidth={2} aria-hidden="true" />
            <strong>Masih butuh bantuan?</strong>
          </p>
          <p>
            Tim bantuan FAST siap membantu melalui email{" "}
            <a
              href="mailto:halo@fast.telkomuniversity.ac.id"
              style={{ textDecoration: "underline", fontWeight: 700 }}
            >
              halo@fast.telkomuniversity.ac.id
            </a>
            . Kami membalas dalam 1×24 jam pada hari kerja. Sertakan kode
            referensi bila pertanyaan Anda menyangkut receipt suara.
          </p>
        </div>
      </div>
    </>
  );
}
