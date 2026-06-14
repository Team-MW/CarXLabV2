import Image from "next/image";
import Link from "next/link";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section id="accueil" className={styles.hero}>
      {/* Background Image Container */}
      <div className={styles.bgContainer}>
        <Image
          src="/hero-bg-custom.png"
          alt="Prestige car dealership showroom"
          fill
          priority
          className={styles.bgImage}
        />
        <div className={styles.overlay}></div>
      </div>

      {/* Hero Content */}
      <div className={styles.contentContainer}>
        <div className={styles.mainContent}>
          <div className={styles.badgeContainer}>
            <span className={styles.badgeText}>Prestige & Performance à Toulouse</span>
          </div>

          <h1 className={styles.title}>
            Achat & Revente de <span className="gold-gradient-text">Véhicules d&apos;Exception</span>
          </h1>

          <p className={styles.subtitle}>
            CarXLab est votre partenaire de confiance pour l&apos;achat et la revente de véhicules d&apos;occasion et de prestige à Launaguet. 
            Situés à 15 minutes de Toulouse, nous sélectionnons pour vous les meilleures pépites automobiles en Haute-Garonne.
          </p>

          <div className={styles.ctaGroup}>
            <Link href="/realisations" className={styles.primaryBtn}>
              Voir notre stock
            </Link>
            <Link href="/contact" className={styles.secondaryBtn}>
              Nous contacter
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
