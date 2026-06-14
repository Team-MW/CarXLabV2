import Navbar from "@/components/Navbar/Navbar";
import Footer from "@/components/Footer/Footer";
import FAQ from "@/components/FAQ/FAQ";
import styles from "./Apropos.module.css";

export default function AproposPage() {
  const pillars = [
    {
      num: "01",
      title: "Sélection Intransigeante",
      desc: "Chaque véhicule que nous commercialisons ou prenons en dépôt-vente fait l'objet d'un examen minutieux en 120 points de contrôle. Nous certifions le kilométrage et l'historique complet d'entretien.",
    },
    {
      num: "02",
      title: "Accompagnement de Proximité",
      desc: "Situés à Launaguet, nous privilégions les relations humaines et locales. Nous vous conseillons de manière personnalisée pour trouver la perle rare adaptée à vos critères et à votre budget.",
    },
    {
      num: "03",
      title: "Transparence & Sécurité",
      desc: "Toutes nos transactions sont sécurisées et encadrées légalement. Pas de frais de dossier cachés, pas de mauvaises surprises. La clarté est au cœur de notre éthique.",
    },
  ];

  const stats = [
    { value: "+500", label: "Véhicules livrés" },
    { value: "120", label: "Points de contrôle" },
    { value: "98%", label: "Satisfaction client" },
    { value: "+10 ans", label: "D'expérience cumulée" },
  ];

  const faqItems = [
    {
      question: "D'où proviennent les véhicules que vous proposez à la vente ?",
      answer: "Nos véhicules proviennent majoritairement de réseaux officiels de constructeurs, de concessions partenaires en France et en Europe (principalement Allemagne, Italie, Luxembourg) et de reprises de clients particuliers méticuleux.",
    },
    {
      question: "Quelle est la différence entre CarXLab et une concession traditionnelle ?",
      answer: "CarXLab offre un accompagnement ultra-personnalisé, une plus grande flexibilité (nous ne sommes pas limités à une seule marque) et des tarifs compétitifs sans les frais de structure élevés des grandes concessions. Notre indépendance nous permet d'être 100% impartiaux dans le choix de votre véhicule.",
    },
    {
      question: "Où est situé exactement votre showroom ?",
      answer: "Notre showroom est situé au 125 Route de Toulouse, 31140 Launaguet. Nous sommes à seulement 15 minutes du centre-ville de Toulouse et facilement accessibles depuis le périphérique nord (sortie 12).",
    },
    {
      question: "Peut-on venir visiter le showroom sans rendez-vous ?",
      answer: "Bien que notre showroom soit ouvert du lundi au vendredi, nous recommandons fortement de prendre rendez-vous au préalable. Cela nous permet de vous accueillir individuellement, de préparer le véhicule de votre choix pour une présentation optimale, et de vous accorder toute notre attention.",
    },
  ];

  return (
    <>
      <Navbar />
      <div className="subpage-container">
        <div className="container">
          {/* Header */}
          <div className="subpage-header">
            <span className="subpage-subtitle">Qui Sommes-Nous ?</span>
            <h1 className="subpage-title">À Propos de CarXLab</h1>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "4rem", maxWidth: "900px", margin: "0 auto" }}>
            {/* Story */}
            <div className={styles.storyText}>
              <p style={{ marginBottom: "1.5rem" }}>
                <strong>CarXLab</strong> est votre partenaire de confiance pour l&apos;achat, la revente et la recherche de véhicules 
                d&apos;occasion et de prestige à <strong>Launaguet</strong>. Situés à seulement 15 minutes de <strong>Toulouse</strong>, 
                nous sélectionnons avec passion les meilleures pépites automobiles en <strong>Haute-Garonne</strong>.
              </p>
              <p>
                Né de la passion automobile et d&apos;une volonté d&apos;apporter de la rigueur et de la transparence au marché 
                des voitures d&apos;occasion haut de gamme, CarXLab accompagne les acheteurs et les vendeurs dans toutes 
                leurs démarches avec une approche moderne et clé en main.
              </p>
            </div>

            {/* Stats grid */}
            <div className={`grid-4 ${styles.statsContainer}`}>
              {stats.map((stat, index) => (
                <div key={index}>
                  <div className={styles.statValue}>
                    {stat.value}
                  </div>
                  <div className={styles.statLabel}>
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            <hr style={{ border: 0, borderTop: "1px solid rgba(9, 9, 11, 0.08)", margin: "1rem 0" }} />

            {/* Pillars Section */}
            <div>
              <h2 className={styles.pillarsTitle}>
                Nos Engagements
              </h2>

              <div className={styles.pillarsList}>
                {pillars.map((pillar, index) => (
                  <div key={index} className={styles.pillarCard}>
                    <span className={styles.pillarNum}>
                      {pillar.num}
                    </span>
                    <div className={styles.pillarContent}>
                      <h3 className={styles.pillarTitleText}>
                        {pillar.title}
                      </h3>
                      <p className={styles.pillarDesc}>
                        {pillar.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <hr style={{ border: 0, borderTop: "1px solid rgba(9, 9, 11, 0.08)", margin: "1rem 0" }} />

            {/* FAQ component */}
            <FAQ title="FAQ À Propos de Nous" subtitle="Vos Questions" items={faqItems} />

          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
