import Image from "next/image";
import Link from "next/link";
import styles from "./Footer.module.css";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.grid}>
          {/* Brand Info */}
          <div className={styles.brandCol}>
            <Link href="/" className={styles.logoContainer}>
              <Image
                src="/logo.png"
                alt="CarXlab Logo"
                width={150}
                height={35}
                className={styles.logo}
                style={{ height: "auto" }}
              />
            </Link>
            <p className={styles.description}>
              Votre partenaire de confiance pour l&apos;achat, la revente et la recherche personnalisée de véhicules
              d&apos;occasion et de prestige à Launaguet, à 15 minutes de Toulouse (Haute-Garonne).
            </p>
            <div className={styles.socials}>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className={styles.socialLink} aria-label="Instagram">
                <svg className={styles.socialIcon} fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                </svg>
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className={styles.socialLink} aria-label="Facebook">
                <svg className={styles.socialIcon} fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className={styles.linksCol}>
            <h3 className={styles.colTitle}>Navigation</h3>
            <ul className={styles.linksList}>
              <li>
                <Link href="/" className={styles.link}>
                  Accueil
                </Link>
              </li>
              <li>
                <Link href="/prestations" className={styles.link}>
                  Prestations
                </Link>
              </li>
              <li>
                <Link href="/realisations" className={styles.link}>
                  Vente
                </Link>
              </li>
              <li>
                <Link href="/apropos" className={styles.link}>
                  À propos
                </Link>
              </li>
              <li>
                <Link href="/contact" className={styles.link}>
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services Quick Links */}
          <div className={styles.linksCol}>
            <h3 className={styles.colTitle}>Services</h3>
            <ul className={styles.linksList}>
              <li>
                <Link href="/prestations" className={styles.link}>
                  Recherche Personnalisée
                </Link>
              </li>
              <li>
                <Link href="/prestations" className={styles.link}>
                  Dépôt-Vente Premium
                </Link>
              </li>
              <li>
                <Link href="/prestations" className={styles.link}>
                  Achat Cash & Reprise
                </Link>
              </li>
              <li>
                <Link href="/prestations" className={styles.link}>
                  Financement & Garantie
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact info column */}
          <div className={styles.linksCol}>
            <h3 className={styles.colTitle}>Contact</h3>
            <ul className={styles.contactDetails}>
              <li>
                <span>Tél : </span> 06 45 78 89 12
              </li>
              <li>
                <span>Email : </span> contact@carxlab.fr
              </li>
              <li>
                <span>Adresse : </span> 125 Route de Toulouse, 31140 Launaguet
              </li>
              <li>
                <span>Horaires : </span> Lun - Ven | 8h30 - 18h30
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Row */}
        <div className={styles.bottomRow}>
          <p className={styles.copyright}>
            &copy; {currentYear} CarXlab. Tous droits réservés. &bull;{" "}
            <Link href="/mentions-legales" className={styles.legalLink}>
              Mentions Légales
            </Link>
          </p>
          <p className={styles.credits}>
            Conçu par <span className="gold-gradient-text" style={{ fontWeight: 600 }}>MWCREA</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
