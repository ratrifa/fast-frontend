/**
 * Ilustrasi alumni geometris — porting langsung dari teknik CSS
 * `docs/design/alumni-palette.html`. Sesuai keputusan desain #8, ini adalah
 * fallback development yang disetujui sampai SVG production dari Product
 * Design tersedia. Elemen sepenuhnya dekoratif (aria-hidden).
 */
export default function HeroIllustration() {
  return (
    <div className="hero-visual" aria-hidden="true">
      <div className="il-circle" />
      <div className="il-grad il-g1">
        <i className="il-cap" />
        <i className="il-face" />
        <i className="il-body" />
      </div>
      <div className="il-grad il-g2">
        <i className="il-cap" />
        <i className="il-face" />
        <i className="il-body" />
      </div>
      <div className="il-grad il-g3">
        <i className="il-cap" />
        <i className="il-face" />
        <i className="il-body" />
      </div>
      <div className="il-network">
        <small>JARINGAN ALUMNI</small>
        <strong>100K+</strong>
        <p>alumni di Indonesia dan dunia</p>
      </div>
      <div className="il-badge">
        T<small>ALUMNI</small>
      </div>
    </div>
  );
}
