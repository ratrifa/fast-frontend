import type { Metadata } from "next";
import Link from "next/link";
import { articles } from "@/lib/data";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Berita",
  description:
    "Berita dan pengumuman resmi Forum Alumni Telkom University: pemilihan, registrasi, keamanan, dan kegiatan komunitas alumni.",
};

export default function BeritaPage() {
  return (
    <>
      <div className="page-head">
        <div className="container">
          <p className="kicker">Berita &amp; Pengumuman</p>
          <h1>Berita</h1>
          <p className="lead">
            Informasi resmi seputar pemilihan, registrasi, keamanan sistem,
            dan kegiatan komunitas alumni — semuanya dari satu sumber.
          </p>
        </div>
      </div>
      <div className={`container ${styles.list}`}>
        {articles.map((article) => (
          <article key={article.slug} className={styles.row}>
            <div className={styles.meta}>
              <span className={styles.category}>{article.category}</span>
              <span className={styles.date}>{article.date}</span>
              <span className={styles.author}>{article.author}</span>
            </div>
            <div>
              <h2 className={styles.title}>
                <Link href={`/berita/${article.slug}`}>{article.title}</Link>
              </h2>
              <p className={styles.excerpt}>{article.excerpt}</p>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
