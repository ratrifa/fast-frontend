"use client";

import { useId, useMemo, useState } from "react";
import { ExternalLink, UsersRound } from "lucide-react";
import Alert from "@/components/Alert";
import Button from "@/components/Button";
import FormField from "@/components/FormField";
import {
  alumniDirectory,
  graduationRanges,
  programStudiOptions,
} from "@/lib/data";
import styles from "./page.module.css";

function initialsOf(name: string) {
  return name
    .split(" ")
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

function inRange(year: number, range: string) {
  if (range === "semua") {
    return true;
  }
  const [start, end] = range.split("-").map(Number);
  return year >= start && year <= end;
}

export default function DirectoryClient() {
  const baseId = useId();
  const [query, setQuery] = useState("");
  const [program, setProgram] = useState("semua");
  const [range, setRange] = useState("semua");

  const results = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return alumniDirectory.filter((alumni) => {
      const matchesQuery =
        normalized === "" || alumni.name.toLowerCase().includes(normalized);
      const matchesProgram =
        program === "semua" || alumni.program === program;
      const matchesRange = inRange(alumni.graduationYear, range);
      return matchesQuery && matchesProgram && matchesRange;
    });
  }, [query, program, range]);

  const resetFilters = () => {
    setQuery("");
    setProgram("semua");
    setRange("semua");
  };

  return (
    <div className={`container ${styles.wrap}`}>
      <form
        className={styles.filters}
        role="search"
        aria-label="Pencarian direktori alumni"
        onSubmit={(event) => event.preventDefault()}
      >
        <FormField id={`${baseId}-cari`} label="Cari nama alumni">
          <input
            id={`${baseId}-cari`}
            className="input"
            type="search"
            placeholder="Contoh: Siti Rahmawati"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </FormField>
        <FormField id={`${baseId}-prodi`} label="Program studi">
          <select
            id={`${baseId}-prodi`}
            className="input"
            value={program}
            onChange={(event) => setProgram(event.target.value)}
          >
            <option value="semua">Semua program studi</option>
            {programStudiOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </FormField>
        <FormField id={`${baseId}-tahun`} label="Tahun lulus">
          <select
            id={`${baseId}-tahun`}
            className="input"
            value={range}
            onChange={(event) => setRange(event.target.value)}
          >
            <option value="semua">Semua tahun</option>
            {graduationRanges.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>
        </FormField>
      </form>

      <p className={styles.count} role="status">
        Menampilkan {results.length} dari {alumniDirectory.length} alumni.
      </p>

      {results.length > 0 ? (
        <ul className={styles.grid} style={{ listStyle: "none", margin: 0, padding: 0 }}>
          {results.map((alumni) => (
            <li key={alumni.id} className={styles.card}>
              <span className={styles.avatar} aria-hidden="true">
                {initialsOf(alumni.name)}
              </span>
              <div>
                <h2 className={styles.name}>{alumni.name}</h2>
                <p className={styles.detail}>
                  {alumni.program}
                  <br />
                  Lulus {alumni.graduationYear}
                </p>
              </div>
              <div className={styles.linkedin}>
                {/* Third-party rule §3.4: tombol Trust Blue milik FAST,
                    bukan LinkedIn blue. Official "in" mark ditambahkan saat
                    brand asset resmi tersedia (§5.8). */}
                <a
                  className="btn btn-blue"
                  href={`https://www.linkedin.com/in/${alumni.linkedinSlug}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Buka profil LinkedIn ${alumni.name} — tab baru`}
                >
                  <span>Lihat LinkedIn</span>
                  <ExternalLink size={16} strokeWidth={2} aria-hidden="true" />
                </a>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <div className={styles.empty}>
          <span className={styles.emptyIcon}>
            <UsersRound size={40} strokeWidth={1.5} aria-hidden="true" />
          </span>
          <h2>Alumni belum ditemukan</h2>
          <p>
            Data dengan kombinasi pencarian tersebut belum dapat ditemukan.
            Coba ubah kata kunci atau kosongkan salah satu filter.
          </p>
          <Button variant="secondary" onClick={resetFilters}>
            Kosongkan semua filter
          </Button>
        </div>
      )}

      <div className={styles.privacy}>
        <Alert variant="info" title="Privasi direktori">
          Direktori hanya menampilkan alumni terverifikasi yang menyetujui
          profilnya ditampilkan. Anda dapat menyembunyikan profil kapan saja
          melalui preferensi privasi di dashboard.
        </Alert>
      </div>
    </div>
  );
}
