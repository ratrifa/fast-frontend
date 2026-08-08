import type { Metadata } from "next";
import DirectoryClient from "./directory-client";

export const metadata: Metadata = {
  title: "Direktori Alumni",
  description:
    "Temukan alumni Telkom University berdasarkan nama, program studi, dan tahun lulus, lalu terhubung melalui LinkedIn.",
};

export default function DirektoriPage() {
  return (
    <>
      <div className="page-head">
        <div className="container">
          <p className="kicker">Jejaring Profesional</p>
          <h1>Direktori Alumni</h1>
          <p className="lead">
            Temukan sesama alumni berdasarkan nama, program studi, atau tahun
            lulus, lalu terhubung secara profesional melalui LinkedIn.
          </p>
        </div>
      </div>
      <DirectoryClient />
    </>
  );
}
