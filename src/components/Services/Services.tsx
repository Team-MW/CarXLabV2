import Link from "next/link";
import styles from "./Services.module.css";

export default function Services() {
  const servicesList = [
    {
      num: "01",
      title: "Recherche Personnalisée",
      tagline: "Sourcing sur-mesure",
      desc: "Vous recherchez un modèle ou une configuration spécifique ? Nous recherchons et sélectionnons pour vous la voiture idéale auprès de notre réseau européen.",
      bullets: [
        "Négociation et vérification complète du véhicule",
        "Gestion intégrée du transport et de l'immatriculation",
        "Garantie mécanique européenne incluse",
      ],
      price: "Accompagnement clé en main",
    },
    {
      num: "02",
      title: "Dépôt-Vente Premium",
      tagline: "Vendez au meilleur prix",
      desc: "Confiez-nous la vente de votre véhicule. Il sera exposé dans notre showroom et bénéficiera d'une campagne de communication professionnelle à large spectre.",
      bullets: [
        "Shooting photo & vidéo HD de qualité studio",
        "Gestion intégrée des visites et négociations",
        "Financement et garantie proposés aux acheteurs",
      ],
      price: "Commission transparente",
    },
    {
      num: "03",
      title: "Achat Sec & Reprise",
      tagline: "Transaction rapide",
      desc: "Vous souhaitez vendre votre voiture immédiatement sans contraintes ? Nous réalisons une expertise physique et formulons une offre de rachat ferme sous 24h.",
      bullets: [
        "Paiement sécurisé et immédiat par virement",
        "Démarches administratives prises en charge",
        "Aucune obligation d'achat pour un autre véhicule",
      ],
      price: "Estimation gratuite",
    },
    {
      num: "04",
      title: "Financement & Garantie",
      tagline: "Accompagnement & Sécurité",
      desc: "Nous proposons des solutions de financement adaptées à votre budget ainsi que des contrats d'extension de garantie complets pour rouler l'esprit tranquille.",
      bullets: [
        "Solutions de crédit classique et LOA / LLD",
        "Extensions de garantie de 6 à 60 mois",
        "Assistance routière européenne 24h/24",
      ],
      price: "Solutions sur-mesure",
    },
  ];

  return (
    <section id="services" className="section-light">
      <div className="container">
        {/* Section Title */}
        <div className="section-title-container">
          <span className="section-subtitle">Nos Services</span>
          <h2 className="section-title">Des Solutions pour votre Projet</h2>
        </div>

        {/* Services Grid */}
        <div className={styles.servicesGrid}>
          {servicesList.map((service, index) => (
            <div key={index} className={styles.serviceCard}>
              <div className={styles.cardHeader}>
                <span className={styles.cardNum}>{service.num}</span>
                <span className={styles.cardTagline}>{service.tagline}</span>
              </div>
              
              <h3 className={styles.cardTitle}>{service.title}</h3>
              <p className={styles.cardDesc}>{service.desc}</p>
              
              <ul className={styles.bulletList}>
                {service.bullets.map((bullet, idx) => (
                  <li key={idx} className={styles.bulletItem}>
                    <span className={styles.bulletDot}></span>
                    {bullet}
                  </li>
                ))}
              </ul>

              <div className={styles.cardFooter}>
                <span className={styles.cardPrice}>{service.price}</span>
                <Link href="/contact" className={styles.cardBtn}>
                  Nous Contacter
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
