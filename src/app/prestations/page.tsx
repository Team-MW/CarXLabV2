import Navbar from "@/components/Navbar/Navbar";
import Footer from "@/components/Footer/Footer";
import FAQ from "@/components/FAQ/FAQ";
import Link from "next/link";
import styles from "./Prestations.module.css";

export default function PrestationsPage() {
  const details = [
    {
      title: "Recherche Personnalisée / Sourcing",
      desc: "Trouvez le véhicule de vos rêves sans bouger de chez vous. Nous filtrons, vérifions et négocions pour vous auprès des meilleurs réseaux en France et en Europe.",
      features: [
        "Recherche de configurations rares et exclusives",
        "Rapport détaillé d'historique (CarVertical, factures d'entretien)",
        "Contrôle technique et esthétique rigoureux sur place",
        "Livraison directement à votre domicile à Toulouse et environs",
        "Prise en charge complète des formalités d'immatriculation française",
      ],
    },
    {
      title: "Dépôt-Vente Physique & Virtuel",
      desc: "Maximisez vos chances de vendre votre voiture au meilleur prix du marché sans en subir les contraintes (appels, négociations farfelues, visites).",
      features: [
        "Exposition physique dans notre showroom sécurisé à Launaguet",
        "Shooting photo professionnel HD et diffusion sur les plateformes clés",
        "Valorisation esthétique complète du véhicule avant mise en vente",
        "Sécurisation complète de la transaction financière",
        "Possibilité de reprise ou de financement pour votre acheteur",
      ],
    },
    {
      title: "Achat Direct / Rachat Cash",
      desc: "Une solution simple et ultra-rapide pour vendre votre véhicule sans aucune contrainte ni obligation d'achat.",
      features: [
        "Estimation gratuite et sans engagement sous 24 heures",
        "Aucune obligation de contrôle technique pour le vendeur",
        "Règlement immédiat et sécurisé par virement bancaire",
        "Prise en charge administrative totale",
      ],
    },
    {
      title: "Financement, Garantie & Courtage",
      desc: "Bénéficiez de nos partenaires spécialisés pour financer ou assurer votre nouveau véhicule de prestige.",
      features: [
        "Solutions de financement sur-mesure (Crédit classique, LOA, LLD)",
        "Extensions de garanties mécaniques européennes de 6 à 60 mois",
        "Conseil en assurance pour véhicules d'exception",
        "Courtage administratif (démarches de carte grise, quitus fiscal)",
      ],
    },
  ];

  const steps = [
    {
      num: "1",
      title: "Cahier des charges",
      desc: "Définition précise du modèle recherché, des options obligatoires, de la couleur et de votre budget.",
    },
    {
      num: "2",
      title: "Sourcing & Sélection",
      desc: "Recherche active dans notre réseau de concessions partenaires en France et en Europe, et tri des meilleures opportunités.",
    },
    {
      num: "3",
      title: "Rapport & Validation",
      desc: "Nous vous fournissons un dossier complet (historique d'entretien, CarVertical) pour valider l'achat.",
    },
    {
      num: "4",
      title: "Inspection & Livraison",
      desc: "Vérification physique du véhicule, préparation esthétique haut de gamme, immatriculation et livraison à domicile.",
    },
  ];

  const faqItems = [
    {
      question: "Quels sont les délais moyens pour une recherche personnalisée (sourcing) ?",
      answer: "En moyenne, nous identifions et validons le véhicule correspondant à vos critères sous 7 à 15 jours. Ce délai varie selon la rareté de la configuration demandée.",
    },
    {
      question: "Comment garantissez-vous l'historique et l'état des véhicules importés ?",
      answer: "Chaque véhicule fait l'objet d'un contrôle rigoureux de l'historique (carnet d'entretien numérique constructeur, factures physiques et rapports d'accident). Sur place, nos experts partenaires effectuent une inspection physique complète en 120 points de contrôle avant d'initier la transaction.",
    },
    {
      question: "Est-il possible de faire reprendre mon ancien véhicule ?",
      answer: "Absolument. Nous proposons soit un rachat cash immédiat après expertise de votre ancien véhicule, soit une formule de dépôt-vente physique pour maximiser votre prix de vente.",
    },
    {
      question: "Quelles sont les solutions de financement disponibles chez CarXLab ?",
      answer: "Grâce à nos partenariats avec des banques spécialisées, nous vous accompagnons sur des offres de crédit classique, de Location avec Option d'Achat (LOA) ou de Location Longue Durée (LLD) adaptées aux particuliers comme aux dirigeants d'entreprises.",
    },
    {
      question: "Quelles garanties offrez-vous sur les véhicules commercialisés ?",
      answer: "Tous nos véhicules bénéficient d'une garantie mécanique minimale européenne de 6 mois. Nous proposons également des extensions allant de 12 à 60 mois couvrant les pannes électriques, électroniques et mécaniques, valables directement dans le réseau constructeur officiel.",
    },
  ];

  return (
    <>
      <Navbar />
      <div className="subpage-container">
        <div className="container">
          {/* Header */}
          <div className="subpage-header">
            <span className="subpage-subtitle">Nos Services</span>
            <h1 className="subpage-title">Nos Prestations Automobiles</h1>
            <p className={styles.timelineIntro} style={{ fontSize: "1.1rem" }}>
              Découvrez nos solutions clés en main d&apos;accompagnement à Launaguet pour concrétiser votre projet d&apos;achat ou de revente.
            </p>
          </div>

          {/* Details list */}
          <div className={styles.detailsContainer}>
            {details.map((item, index) => (
              <div key={index} className={styles.detailCard}>
                <h2 className={styles.cardTitle}>
                  {item.title}
                </h2>
                <p className={styles.cardDesc}>
                  {item.desc}
                </p>

                <h3 className={styles.bulletTitle}>
                  Avantages inclus :
                </h3>

                <ul className="grid-2" style={{ listStyle: "none", gap: "1rem 2rem", marginBottom: "2rem" }}>
                  {item.features.map((feature, idx) => (
                    <li key={idx} className={styles.bulletItem}>
                      <span className={styles.bulletDot}></span>
                      {feature}
                    </li>
                  ))}
                </ul>

                <Link href="/contact" className="btn-outline">
                  Faire une demande
                </Link>
              </div>
            ))}
          </div>

          <hr style={{ border: 0, borderTop: "1px solid rgba(9, 9, 11, 0.08)", margin: "5rem 0" }} />

          {/* Timeline Section */}
          <div className={styles.timelineSection}>
            <div className={styles.timelineHeader}>
              <span className="subpage-subtitle">Sourcing & Recherche</span>
              <h2 style={{ fontFamily: "var(--font-outfit)", fontSize: "2.2rem", fontWeight: "800", color: "#09090b" }}>Comment ça marche ?</h2>
              <p className={styles.timelineIntro}>
                Découvrez les 4 étapes clés de notre processus de recherche personnalisée pour acquérir votre véhicule idéal.
              </p>
            </div>

            <div className="grid-4">
              {steps.map((step, idx) => (
                <div key={idx} className={styles.stepCard}>
                  <div className={styles.stepNum}>
                    {step.num}
                  </div>
                  <h3 className={styles.stepTitle}>{step.title}</h3>
                  <p className={styles.stepDesc}>{step.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <hr style={{ border: 0, borderTop: "1px solid rgba(9, 9, 11, 0.08)", margin: "5rem 0" }} />

          {/* FAQ Section */}
          <FAQ title="FAQ Prestations & Financement" subtitle="Vos Questions" items={faqItems} />

        </div>
      </div>
      <Footer />
    </>
  );
}
