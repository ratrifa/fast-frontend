import Link from "next/link";
import { ArrowRight, CalendarClock, UserCheck, Users, Vote } from "lucide-react";
import Button from "@/components/Button";
import HeroIllustration from "@/components/HeroIllustration";
import SectionHeading from "@/components/SectionHeading";
import ServiceCard from "@/components/ServiceCard";
import { electionPhase, heroByPhase } from "@/lib/config";

export default function Home() {
  const hero = heroByPhase[electionPhase];

  return (
    <>
      {/* Hero adaptif per fase pemilihan (§D12) */}
      <section className="hero soft-grid">
        <div className="container hero-inner">
          <div>
            <p className="eyebrow">{hero.eyebrow}</p>
            <h1 className="hero-title">
              {hero.titleTop}
              <br />
              <span>{hero.titleAccent}</span>
            </h1>
            <p className="hero-lead">{hero.lead}</p>
            {/* Status/countdown ringkas dengan waktu absolut, sebelum CTA */}
            <p className="hero-status">
              <CalendarClock size={20} strokeWidth={2} aria-hidden="true" />
              <span>{hero.supporting}</span>
            </p>
            <div className="hero-actions" style={{ marginTop: 26 }}>
              <Button href={hero.ctaHref} variant="primary" cta>
                {hero.ctaLabel}
              </Button>
              <Link href={hero.secondaryHref} className="btn btn-tertiary">
                <span>{hero.secondaryLabel}</span>
                <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
              </Link>
            </div>
          </div>
          <HeroIllustration />
        </div>
      </section>

      {/* Trust Blue stats band (§5.0 #4) */}
      <section className="stats" aria-label="Statistik alumni">
        <div className="container stat-grid">
          <div className="stat">
            <strong>100K+</strong>
            <span>Total alumni</span>
          </div>
          <div className="stat">
            <strong>30+</strong>
            <span>Negara</span>
          </div>
          <div className="stat">
            <strong>500+</strong>
            <span>Mitra industri</span>
          </div>
          <p className="stat-copy">
            Terhubung lintas generasi,
            <br />
            profesi, dan negara.
          </p>
        </div>
      </section>

      {/* Editorial: tentang */}
      <section className="section">
        <div className="container">
          <SectionHeading
            kicker="01 — Tentang FAST"
            title={
              <>
                Satu pintu untuk
                <br />
                seluruh <span>alumni.</span>
              </>
            }
            lead="FAST menyatukan data alumni yang selama ini tersebar, lalu membangun kepercayaan di atasnya: verifikasi identitas yang adil lintas angkatan dan pemilihan yang rahasia serta dapat diaudit."
          />
        </div>
      </section>

      {/* Service cards */}
      <section className="section section-alt">
        <div className="container">
          <SectionHeading
            kicker="02 — Layanan utama"
            title={
              <>
                Terdaftar. Terverifikasi.
                <br />
                <span>Bersuara.</span>
              </>
            }
            lead="Tiga layanan inti FAST dirancang saling terhubung: satu profil terverifikasi berlaku untuk pemilihan, berita, dan jejaring alumni."
          />
          <div className="cards">
            <ServiceCard
              number="01"
              icon={<UserCheck size={24} strokeWidth={2} />}
              title="Registrasi & Verifikasi"
              description="Daftarkan diri dengan data alumni Anda. Sistem mencocokkan data dan merekomendasikan metode verifikasi yang paling sesuai untuk angkatan Anda."
              href="/registrasi"
              linkLabel="Mulai registrasi"
            />
            <ServiceCard
              number="02"
              icon={<Vote size={24} strokeWidth={2} />}
              title="Voting"
              description="Gunakan hak suara secara rahasia. Suara dienkripsi berlapis, dihitung sekali, dan seluruh proses tercatat pada audit log."
              href="/voting"
              linkLabel="Lihat pemilihan"
            />
            <ServiceCard
              number="03"
              icon={<Users size={24} strokeWidth={2} />}
              title="Direktori Alumni"
              description="Temukan sesama alumni berdasarkan program studi dan tahun lulus, lalu terhubung secara profesional melalui LinkedIn."
              href="/direktori"
              linkLabel="Jelajahi direktori"
            />
          </div>
        </div>
      </section>

      {/* Soft-blue centered CTA */}
      <section className="cta soft-grid">
        <p className="kicker">03 — Mari berpartisipasi</p>
        <h2 className="display-2">
          Satu almamater.
          <br />
          <span>Satu suara.</span>
        </h2>
        <p>
          Pastikan Anda terdaftar dan terverifikasi agar suara Anda tercatat
          dalam pemilihan Forum Alumni 2026.
        </p>
        <Button href="/registrasi" variant="primary" cta>
          Mulai registrasi
        </Button>
      </section>
    </>
  );
}
