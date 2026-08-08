import type { Metadata } from "next";
import MasukClient from "./masuk-client";

export const metadata: Metadata = {
  title: "Masuk",
  description:
    "Masuk ke akun alumni FAST untuk mengakses dashboard, status verifikasi, dan surat suara.",
};

export default function MasukPage() {
  return <MasukClient />;
}
