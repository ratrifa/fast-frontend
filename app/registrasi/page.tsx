import type { Metadata } from "next";
import RegistrasiClient from "./registrasi-client";

export const metadata: Metadata = {
  title: "Registrasi Alumni",
  description:
    "Daftarkan diri sebagai alumni Telkom University: pencocokan data, verifikasi identitas, dan aktivasi hak suara dalam lima langkah.",
};

export default function RegistrasiPage() {
  return (
    <>
      <div className="page-head">
        <div className="container">
          <p className="kicker">Registrasi &amp; Verifikasi</p>
          <h1>Registrasi Alumni</h1>
          <p className="lead">
            Lima langkah untuk mendapatkan satu profil alumni terverifikasi —
            berlaku untuk voting, berita, dan direktori.
          </p>
        </div>
      </div>
      <RegistrasiClient />
    </>
  );
}
