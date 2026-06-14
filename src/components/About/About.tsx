import styles from "./About.module.css";

export default function About() {
  const stats = [
    { value: "+500", label: "Véhicules Livrés" },
    { value: "10+", label: "Ans d'Expertise" },
    { value: "15 min", label: "De Toulouse" },
    { value: "31", label: "Haute-Garonne" },
  ];

  return (
    <section id="apropos" className="section-dark" style={{ backgroundColor: "var(--bg-secondary)" }}>
      <div className="container">
        <div className={styles.layout}>
          {/* Left Block - Text Content */}
          <div className={styles.textContent}>
            <span className="section-subtitle">Qui Sommes-Nous ?</span>
            <h2 className={styles.aboutTitle}>L&apos;Amour des Pépites Automobiles</h2>
            <p className={styles.paragraph}>
              Chez <strong>CarXLab</strong>, basé à Launaguet, nous sommes spécialisés dans l&apos;achat, la revente 
              et le courtage de véhicules d&apos;occasion récents et de prestige. Notre showroom, idéalement situé à seulement 
              15 minutes de Toulouse, est animé par la passion de dénicher les plus belles configurations pour nos clients.
            </p>
            <p className={styles.paragraph}>
              Notre engagement est de vous proposer des voitures rigoureusement sélectionnées en Haute-Garonne et dans toute la France. 
              Parce que l&apos;acquisition d&apos;un véhicule de prestige exige une confiance totale, chaque pépite de notre showroom 
              bénéficie d&apos;un contrôle minutieux, d&apos;un historique transparent certifié et d&apos;une préparation de haut niveau.
            </p>
          </div>

          {/* Right Block - Stats Grid */}
          <div className={styles.statsGrid}>
            {stats.map((stat, index) => (
              <div key={index} className={styles.statCard}>
                <span className={styles.statValue}>{stat.value}</span>
                <span className={styles.statLabel}>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
