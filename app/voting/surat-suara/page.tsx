import type { Metadata } from "next";
import BallotClient from "./ballot-client";

export const metadata: Metadata = {
  title: "Surat Suara",
  description:
    "Surat suara elektronik Pemilihan Ketua Umum Forum Alumni Telkom University 2026.",
};

export default function SuratSuaraPage() {
  return <BallotClient />;
}
