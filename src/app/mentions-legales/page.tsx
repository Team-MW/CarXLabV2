import Navbar from "@/components/Navbar/Navbar";
import Footer from "@/components/Footer/Footer";

export default function MentionsLegalesPage() {
  return (
    <>
      <Navbar />
      <div className="subpage-container">
        <div className="container" style={{ maxWidth: "800px", margin: "0 auto" }}>
          {/* Header */}
          <div className="subpage-header" style={{ marginBottom: "3rem" }}>
            <span className="subpage-subtitle">Informations Légales</span>
            <h1 className="subpage-title">Mentions Légales</h1>
          </div>

          {/* Legal Content */}
          <div style={{
            fontFamily: "var(--font-inter), sans-serif",
            fontSize: "0.98rem",
            lineHeight: "1.8",
            color: "#3f3f46",
            display: "flex",
            flexDirection: "column",
            gap: "2.5rem"
          }}>
            <section>
              <h2 style={{ fontFamily: "var(--font-outfit)", color: "#09090b", fontSize: "1.4rem", marginBottom: "0.8rem", fontWeight: 700 }}>
                1. Éditeur du site
              </h2>
              <p>
                Le présent site web, accessible à l&apos;adresse <strong>www.carxlab.fr</strong>, est édité par la société 
                <strong> CarXLab</strong>, SAS au capital de 10 000 €, immatriculée au Registre du Commerce et des Sociétés de Toulouse 
                sous le numéro RCS 987 654 321, ayant son siège social situé au :
                <br />
                <em>125 Route de Toulouse, 31140 Launaguet</em>.
              </p>
              <p style={{ marginTop: "0.5rem" }}>
                <strong>Directeur de la publication :</strong> M. El Amine, en sa qualité de Président de la SAS CarXLab.
                <br />
                <strong>Contact e-mail :</strong> contact@carxlab.fr
                <br />
                <strong>Téléphone :</strong> 06 45 78 89 12
              </p>
            </section>

            <section>
              <h2 style={{ fontFamily: "var(--font-outfit)", color: "#09090b", fontSize: "1.4rem", marginBottom: "0.8rem", fontWeight: 700 }}>
                2. Hébergeur du site
              </h2>
              <p>
                Le site internet est hébergé par la société <strong>Vercel Inc.</strong>, ayant son siège social situé au :
                <br />
                <em>440 N Barranca Ave #4133, Covina, CA 91723, États-Unis</em>.
                <br />
                Site internet : https://vercel.com
              </p>
            </section>

            <section>
              <h2 style={{ fontFamily: "var(--font-outfit)", color: "#09090b", fontSize: "1.4rem", marginBottom: "0.8rem", fontWeight: 700 }}>
                3. Propriété intellectuelle
              </h2>
              <p>
                L&apos;ensemble des contenus de ce site (textes, images, graphismes, logo, icônes, sons, logiciels) est la propriété exclusive 
                de la société <strong>CarXLab</strong> ou de ses partenaires. Toute reproduction, représentation, modification, 
                publication ou adaptation de tout ou partie des éléments du site, quel que soit le moyen ou le procédé utilisé, 
                est interdite, sauf autorisation écrite préalable de CarXLab.
              </p>
              <p>
                Les logos, marques et photos de véhicules présents sur le site appartiennent à leurs propriétaires respectifs.
              </p>
            </section>

            <section>
              <h2 style={{ fontFamily: "var(--font-outfit)", color: "#09090b", fontSize: "1.4rem", marginBottom: "0.8rem", fontWeight: 700 }}>
                4. Protection des données personnelles (RGPD)
              </h2>
              <p>
                CarXLab s&apos;engage à ce que la collecte et le traitement de vos données, effectués à partir du site 
                <strong> carxlab.fr</strong>, soient conformes au règlement général sur la protection des données (RGPD) 
                et à la loi Informatique et Libertés.
              </p>
              <p>
                Les informations recueillies via nos formulaires de contact et d&apos;estimation (Nom, Prénom, E-mail, Téléphone, Modèle de véhicule) 
                sont uniquement destinées à l&apos;établissement de propositions commerciales et à la gestion de notre relation client. 
                Elles ne sont en aucun cas cédées ou vendues à des tiers.
              </p>
              <p>
                Vous disposez d&apos;un droit d&apos;accès, de rectification, de portabilité et de suppression de vos données personnelles. 
                Pour l&apos;exercer, vous pouvez envoyer un e-mail à : <strong>contact@carxlab.fr</strong>.
              </p>
            </section>

            <section>
              <h2 style={{ fontFamily: "var(--font-outfit)", color: "#09090b", fontSize: "1.4rem", marginBottom: "0.8rem", fontWeight: 700 }}>
                5. Gestion des cookies
              </h2>
              <p>
                La navigation sur le site est susceptible de provoquer l&apos;installation de cookies sur l&apos;ordinateur de l&apos;utilisateur. 
                Un cookie est un fichier de petite taille qui enregistre des informations relatives à la navigation d&apos;un ordinateur 
                sur un site. Les données ainsi obtenues visent à faciliter la navigation ultérieure sur le site et ont également 
                vocation à permettre diverses mesures de fréquentation (via Google Analytics, par exemple).
              </p>
              <p>
                Vous pouvez configurer votre logiciel de navigation pour refuser l&apos;installation des cookies.
              </p>
            </section>

            <section>
              <h2 style={{ fontFamily: "var(--font-outfit)", color: "#09090b", fontSize: "1.4rem", marginBottom: "0.8rem", fontWeight: 700 }}>
                6. Droit applicable et attribution de juridiction
              </h2>
              <p>
                Tout litige en relation avec l&apos;utilisation du site <strong>carxlab.fr</strong> est soumis au droit français. 
                Il est fait attribution exclusive de juridiction aux tribunaux compétents de Toulouse.
              </p>
            </section>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
