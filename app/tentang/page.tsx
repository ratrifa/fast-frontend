import type { Metadata } from "next";
import Button from "@/components/Button";
import SectionHeading from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "Tentang FAST",
  description:
    "FAST adalah platform resmi Forum Alumni Telkom University untuk registrasi alumni, pemilihan yang aman, berita, dan direktori alumni.",
};

const principles = [
  {
    title: "Satu data alumni",
    body: "Data alumni yang selama ini tersebar disatukan menjadi satu profil terverifikasi per alumni — termasuk penggabungan riwayat multi-jenjang agar setiap alumni hanya dihitung sebagai satu pemilih.",
  },
  {
    title: "Pemilihan yang dapat diaudit",
    body: "Suara dienkripsi berlapis, hasil hanya dapat dibuka dengan dua kunci yang dipegang pihak berbeda, dan seluruh proses tercatat pada audit log yang tidak dapat diubah.",
  },
  {
    title: "Inklusif lintas angkatan",
    body: "Metode verifikasi menyesuaikan ketersediaan arsip tiap angkatan — dari akun Microsoft hingga persetujuan sosial — sehingga alumni angkatan lama tetap dapat berpartisipasi.",
  },
  {
    title: "Privasi sejak desain",
    body: "Pilihan suara tidak pernah tersimpan bersama identitas, receipt tidak memuat pilihan, dan alumni memegang kendali penuh atas tampil-tidaknya profil di direktori.",
  },
];

export default function TentangPage() {
  return (
    <>
      <section className="section">
        <div className="container">
          <SectionHeading
            kicker="Tentang FAST"
            title={
              <>
                Rumah digital
                <br />
                <span>alumni.</span>
              </>
            }
            lead="FAST — Forum Alumni Telkom University — adalah platform resmi yang menyatukan registrasi alumni, pemilihan organisasi, berita, dan jejaring profesional dalam satu pintu."
          />
          <div
            style={{
              maxWidth: 760,
              display: "grid",
              gap: 20,
              fontSize: 17,
              lineHeight: 1.75,
            }}
          >
            <p>
              Lebih dari 100 ribu alumni Telkom University kini tersebar di 30
              lebih negara dan terhubung dengan 500 lebih mitra industri.
              Namun data alumni selama ini tersebar di berbagai sistem, dan
              organisasi alumni belum memiliki sarana pemilihan yang aman dan
              dipercaya bersama. FAST dibangun untuk menjawab dua hal itu.
            </p>
            <p>
              Platform ini dikembangkan bersama Forum Alumni, panitia
              pemilihan, dan tim teknologi, dengan prinsip sederhana:
              keamanan dijelaskan dengan bahasa yang bisa dipahami, status
              selalu terlihat, dan tidak ada klaim yang tidak dapat
              dibuktikan.
            </p>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <SectionHeading
            kicker="Prinsip kami"
            title={
              <>
                Dibangun di atas
                <br />
                <span>kepercayaan.</span>
              </>
            }
          />
          <div className="cards cards-2">
            {principles.map((principle, index) => (
              <article key={principle.title} className="card" style={{ minHeight: 0 }}>
                <span className="card-number">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 style={{ marginTop: 20 }}>{principle.title}</h3>
                <p>{principle.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="cta soft-grid">
        <p className="kicker">Mari bergabung</p>
        <h2 className="display-2">
          Jaringanmu
          <br />
          <span>menunggumu.</span>
        </h2>
        <p>
          Daftarkan diri, verifikasi identitas Anda, dan jadilah bagian dari
          keputusan bersama alumni.
        </p>
        <Button href="/registrasi" variant="primary" cta>
          Mulai registrasi
        </Button>
      </section>
    </>
  );
}
