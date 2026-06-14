import styles from "./Reviews.module.css";

export default function Reviews() {
  const reviewsList = [
    {
      stars: 5,
      text: "J'ai acheté ma Porsche 911 par l'intermédiaire de CarXlab. Le service de recherche personnalisée a été d'une efficacité incroyable. Historique limpide, véhicule expertisé et livré à mon domicile. Un service 5 étoiles !",
      author: "Julien R.",
      vehicle: "Achat d'une Porsche 911 GT3",
      avatar: "JR",
    },
    {
      stars: 5,
      text: "Le service de dépôt-vente de CarXlab est tout simplement parfait. Ma Ferrari s'est vendue en moins de 3 semaines au prix convenu, sans que j'aie à gérer les appels ou les visites. Une transaction en toute sérénité.",
      author: "Marc-Antoine D.",
      vehicle: "Vente d'une Ferrari F8 Tributo",
      avatar: "MD",
    },
    {
      stars: 5,
      text: "Reprise rapide et transparente de mon Audi. L'estimation physique a été honnête et le virement bancaire sécurisé effectué en 24h. Je repasserai par eux sans hésiter pour ma prochaine acquisition.",
      author: "Sébastien L.",
      vehicle: "Reprise d'une Audi RS6 Avant",
      avatar: "SL",
    },
  ];

  return (
    <section id="avis" className="section-light">
      <div className="container">
        {/* Title */}
        <div className="section-title-container">
          <span className="section-subtitle">Témoignages</span>
          <h2 className="section-title">Ce que disent nos clients</h2>
        </div>

        {/* Reviews Grid */}
        <div className={styles.reviewsGrid}>
          {reviewsList.map((review, index) => (
            <div key={index} className={styles.reviewCard}>
              {/* Stars */}
              <div className={styles.starsRow}>
                {[...Array(review.stars)].map((_, i) => (
                  <svg
                    key={i}
                    className={styles.starIcon}
                    fill="currentColor"
                    viewBox="0 0 20 20"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              {/* Review Text */}
              <p className={styles.reviewText}>&ldquo;{review.text}&rdquo;</p>

              {/* Client Info */}
              <div className={styles.clientInfo}>
                <div className={styles.avatar}>{review.avatar}</div>
                <div className={styles.clientDetails}>
                  <h4 className={styles.clientName}>{review.author}</h4>
                  <span className={styles.clientVehicle}>{review.vehicle}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
