"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./Navbar.module.css";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const closeMenu = () => {
    setIsOpen(false);
  };

  return (
    <header className={`${styles.header} ${(isScrolled || !isHome) ? styles.scrolled : ""}`}>
      <div className={styles.container}>
        {/* Logo */}
        <Link href="/" className={styles.logoContainer} onClick={closeMenu}>
          <Image
            src="/logo.png"
            alt="CarXlab Logo"
            width={180}
            height={40}
            className={styles.logo}
            style={{ height: "auto" }}
            priority
          />
        </Link>

        {/* Desktop Navigation */}
        <nav className={styles.desktopNav}>
          <Link href="/" className={styles.navLink}>
            Accueil
          </Link>
          <Link href="/prestations" className={styles.navLink}>
            Prestations
          </Link>
          <Link href="/realisations" className={styles.navLink}>
            Showroom
          </Link>
          <Link href="/apropos" className={styles.navLink}>
            À propos
          </Link>
          <Link href="/contact" className={styles.navLink}>
            Contact
          </Link>
        </nav>

        {/* Desktop CTA */}
        <div className={styles.desktopCta}>
          <Link href="/contact" className={styles.ctaButton}>
            Nous contacter
          </Link>
        </div>

        {/* Mobile Menu Button (Hamburger) */}
        <button
          className={`${styles.menuButton} ${isOpen ? styles.menuButtonActive : ""}`}
          onClick={toggleMenu}
          aria-label="Menu de navigation"
          aria-expanded={isOpen}
        >
          <span className={styles.hamburgerLine}></span>
          <span className={styles.hamburgerLine}></span>
          <span className={styles.hamburgerLine}></span>
        </button>
      </div>

      {/* Mobile Navigation Dropdown */}
      <div className={`${styles.mobileMenu} ${isOpen ? styles.mobileMenuActive : ""}`}>
        <nav className={styles.mobileNav}>
          <Link href="/" className={styles.mobileNavLink} onClick={closeMenu}>
            Accueil
          </Link>
          <Link href="/prestations" className={styles.mobileNavLink} onClick={closeMenu}>
            Prestations
          </Link>
          <Link href="/realisations" className={styles.mobileNavLink} onClick={closeMenu}>
            Showroom
          </Link>
          <Link href="/apropos" className={styles.mobileNavLink} onClick={closeMenu}>
            À propos
          </Link>
          <Link href="/contact" className={styles.mobileNavLink} onClick={closeMenu}>
            Contact
          </Link>
          <Link href="/contact" className={`${styles.ctaButton} ${styles.mobileCta}`} onClick={closeMenu}>
            Nous contacter
          </Link>
        </nav>
      </div>
    </header>
  );
}
