import type { Metadata, Viewport } from "next";
import "./globals.css";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: {
    default: "FAST — Forum Alumni Telkom University",
    template: "%s · FAST",
  },
  description:
    "Platform resmi Forum Alumni Telkom University: registrasi dan verifikasi alumni, pemilihan (e-voting) yang aman dan dapat diaudit, berita, serta direktori alumni.",
};

// Dark mode bukan scope v1 (keputusan desain #12) — light interface eksplisit.
export const viewport: Viewport = {
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body>
        <a className="skip-link" href="#konten-utama">
          Lewati ke konten utama
        </a>
        <SiteHeader />
        <main id="konten-utama">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
