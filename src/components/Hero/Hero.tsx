import Image from "next/image";
import Link from "next/link";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section id="accueil" className={styles.hero}>
      {/* Background Image Container */}
      <div className={styles.bgContainer}>
        <Image
          src="/showroom-bg.png"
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
          <h1 className={styles.title}>
            Achat & Revente de <br />
            <span className="gold-gradient-text">Véhicules d&apos;Exception</span>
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

        {/* Feature Highlights Grid */}
        <div className={styles.highlightsGrid}>
          <div className={styles.highlightCard}>
            <div className={styles.cardHeader}>
              <span className={styles.cardNum}>01</span>
              <h3 className={styles.cardTitle}>Sélection Locale</h3>
            </div>
            <p className={styles.cardText}>
              Nous chinons et inspectons rigoureusement les plus belles occasions de la Haute-Garonne.
            </p>
          </div>

          <div className={styles.highlightCard}>
            <div className={styles.cardHeader}>
              <span className={styles.cardNum}>02</span>
              <h3 className={styles.cardTitle}>Proximité Toulouse</h3>
            </div>
            <p className={styles.cardText}>
              Notre showroom est situé à Launaguet, à seulement 15 minutes du centre-ville toulousain.
            </p>
          </div>

          <div className={styles.highlightCard}>
            <div className={styles.cardHeader}>
              <span className={styles.cardNum}>03</span>
              <h3 className={styles.cardTitle}>Achat & Vente</h3>
            </div>
            <p className={styles.cardText}>
              Rachat cash immédiat ou dépôt-vente clé en main pour valoriser au mieux votre véhicule.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
