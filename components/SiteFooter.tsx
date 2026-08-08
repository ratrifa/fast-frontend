import Link from "next/link";
import Image from "next/image";

/**
 * Footer near-black #111116 (§5.0 #8) — kompak, terstruktur, low-noise.
 */
export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="brand brand-footer">
              <Image
                className="brand-footer-logo"
                src="/telkom-university-logo.png"
                alt="Telkom University"
                width={4192}
                height={1467}
              />
            </div>
            <p style={{ marginTop: 18 }}>
              Platform resmi registrasi, pemilihan, berita, dan direktori
              Forum Alumni Telkom University.
            </p>
          </div>
          <nav aria-label="Navigasi footer">
            <p className="footer-title">Layanan</p>
            <ul className="footer-links">
              <li>
                <Link href="/registrasi">Registrasi &amp; Verifikasi</Link>
              </li>
              <li>
                <Link href="/voting">Voting</Link>
              </li>
              <li>
                <Link href="/direktori">Direktori Alumni</Link>
              </li>
              <li>
                <Link href="/berita">Berita</Link>
              </li>
            </ul>
          </nav>
          <nav aria-label="Informasi footer">
            <p className="footer-title">Informasi</p>
            <ul className="footer-links">
              <li>
                <Link href="/tentang">Tentang FAST</Link>
              </li>
              <li>
                <Link href="/bantuan">Bantuan &amp; FAQ</Link>
              </li>
              <li>
                <Link href="/masuk">Masuk</Link>
              </li>
            </ul>
          </nav>
          <div>
            <p className="footer-title">Kontak</p>
            <p>
              Jl. Telekomunikasi No. 1<br />
              Bandung, Indonesia
              <br />
              halo@fast.telkomuniversity.ac.id
            </p>
          </div>
        </div>
        <p className="footer-meta">
          © 2026 Forum Alumni Telkom University. Seluruh aktivitas pemilihan
          tercatat pada audit log yang dapat diperiksa auditor berwenang.
        </p>
      </div>
    </footer>
  );
}
