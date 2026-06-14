"use client";

import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar/Navbar";
import Footer from "@/components/Footer/Footer";
import FAQ from "@/components/FAQ/FAQ";
import styles from "./ContactPage.module.css";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "sourcing",
    vehicle: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const vehicle = params.get("vehicle");
    if (vehicle) {
      setFormData((prev) => ({
        ...prev,
        vehicle,
        service: "info",
      }));
    }
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Contact Page Form Submitted:", formData);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: "",
        email: "",
        phone: "",
        service: "sourcing",
        vehicle: "",
        message: "",
      });
    }, 4000);
  };

  const faqItems = [
    {
      question: "Quel est le délai de réponse moyen à une demande d'estimation ou de recherche ?",
      answer: "Nous nous engageons à traiter et à répondre à toutes les demandes envoyées via ce formulaire sous 24 heures ouvrées. Pour les urgences ou les demandes instantanées, n'hésitez pas à nous appeler directement au numéro indiqué.",
    },
    {
      question: "Quels documents dois-je préparer pour une estimation ou une reprise ?",
      answer: "Pour faciliter et accélérer l'estimation de votre véhicule, nous vous conseillons de vous munir de la copie de la carte grise, du carnet d'entretien numérique ou des factures récentes, ainsi que de la liste des options ou configurations notables.",
    },
    {
      question: "Est-il possible de racheter un véhicule sous contrat de leasing (LOA/LLD) ?",
      answer: "Tout à fait. Nous pouvons racheter votre véhicule même s'il fait l'objet d'un financement en cours (Crédit, LOA, LLD). Nous nous chargeons de faire les démarches administratives directement avec votre organisme de financement pour solder le dossier.",
    },
    {
      question: "Comment planifier un rendez-vous pour voir ou faire estimer un véhicule ?",
      answer: "Vous pouvez utiliser le formulaire ci-contre en décrivant votre projet, ou simplement nous contacter par téléphone. Nous conviendrons rapidement d'un créneau dans notre showroom de Launaguet.",
    },
  ];

  return (
    <>
      <Navbar />
      <div className="subpage-container">
        <div className="container">
          {/* Header */}
          <div className="subpage-header">
            <span className="subpage-subtitle">Estimation & Contact</span>
            <h1 className="subpage-title">Nous Contacter</h1>
            <p style={{ maxWidth: "600px", margin: "1rem auto 0 auto", color: "#52525b", fontSize: "1.1rem", fontFamily: "var(--font-inter)", lineHeight: "1.6" }}>
              Vous souhaitez vendre, acheter ou faire sourcer un véhicule ? Remplissez le formulaire ci-dessous ou contactez-nous directement.
            </p>
          </div>

          <div className={styles.layout}>
            {/* Contact Information */}
            <div className={styles.infoCol}>
              <h3 className={styles.colTitle}>Showroom CarXLab</h3>
              <p className={styles.infoIntro}>
                Notre équipe vous accueille à bras ouverts pour échanger sur vos projets de rachat, d&apos;achat ou de dépôt-vente.
              </p>

              <div className={styles.infoList}>
                <div className={styles.infoItem}>
                  <div className={styles.infoIconContainer}>
                    <svg className={styles.infoIcon} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                    </svg>
                  </div>
                  <div className={styles.infoText}>
                    <h4>Adresse Showroom</h4>
                    <p>125 Route de Toulouse, 31140 Launaguet</p>
                    <p style={{ fontSize: "0.8rem", color: "#71717a", marginTop: "0.2rem" }}>(À 15 minutes de Toulouse)</p>
                  </div>
                </div>

                <div className={styles.infoItem}>
                  <div className={styles.infoIconContainer}>
                    <svg className={styles.infoIcon} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
                    </svg>
                  </div>
                  <div className={styles.infoText}>
                    <h4>Téléphone</h4>
                    <p>06 45 78 89 12</p>
                  </div>
                </div>

                <div className={styles.infoItem}>
                  <div className={styles.infoIconContainer}>
                    <svg className={styles.infoIcon} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                    </svg>
                  </div>
                  <div className={styles.infoText}>
                    <h4>E-mail</h4>
                    <p>contact@carxlab.fr</p>
                  </div>
                </div>

                <div className={styles.infoItem}>
                  <div className={styles.infoIconContainer}>
                    <svg className={styles.infoIcon} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                    </svg>
                  </div>
                  <div className={styles.infoText}>
                    <h4>Heures d&apos;ouverture</h4>
                    <p>Lundi - Vendredi : 08h30 - 18h30</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form Column */}
            <div className={styles.formCol}>
              <form onSubmit={handleSubmit} className={styles.contactForm}>
                <div className={styles.formRow}>
                  <div className={styles.formGroup}>
                    <label htmlFor="name">Nom / Prénom</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder="Dupont Jean"
                    />
                  </div>
                  <div className={styles.formGroup}>
                    <label htmlFor="phone">Téléphone</label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      placeholder="06 12 34 56 78"
                    />
                  </div>
                </div>

                <div className={styles.formRow}>
                  <div className={styles.formGroup}>
                    <label htmlFor="email">Adresse E-mail</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="jean.dupont@email.com"
                    />
                  </div>
                  <div className={styles.formGroup}>
                    <label htmlFor="vehicle">Modèle du Véhicule</label>
                    <input
                      type="text"
                      id="vehicle"
                      name="vehicle"
                      value={formData.vehicle}
                      onChange={handleChange}
                      required
                      placeholder="Porsche 911 (992) Carrera"
                    />
                  </div>
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="service">Votre Demande</label>
                  <select
                    id="service"
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    required
                  >
                    <option value="sourcing">Recherche Personnalisée / Sourcing</option>
                    <option value="depot">Dépôt-Vente de mon véhicule</option>
                    <option value="buy">Rachat Direct / Reprise cash</option>
                    <option value="info">Renseignements sur un véhicule en stock</option>
                    <option value="other">Autre demande</option>
                  </select>
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="message">Description de votre projet</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    placeholder="Précisez votre recherche (budget, options), l'état du véhicule que vous souhaitez vendre, etc..."
                  ></textarea>
                </div>

                <button type="submit" className={styles.submitBtn}>
                  Envoyer ma demande
                </button>

                {submitted && (
                  <div className={styles.successMessage}>
                    ✓ Message envoyé ! Nous reviendrons vers vous sous 24h ouvrées.
                  </div>
                )}
              </form>
            </div>
          </div>

          <hr style={{ border: 0, borderTop: "1px solid rgba(9, 9, 11, 0.08)", margin: "4rem 0" }} />

          {/* Premium Mockup Map Section */}
          <div className={styles.mapSection}>
            <div className={styles.mapHeader}>
              <span className="subpage-subtitle">Accès & Localisation</span>
              <h2 className={styles.mapTitle}>Nous situer à Launaguet</h2>
              <p className={styles.mapDesc}>
                Notre showroom est idéalement implanté au nord de Toulouse, sur la Route de Toulouse, offrant un parking sécurisé pour nos visiteurs.
              </p>
            </div>

            <div className={styles.mapContainer}>
              {/* Simulated Map Styling */}
              <div className={styles.simulatedMap}>
                <div className={styles.mapGridLines}></div>
                <div className={styles.mapRoad1}></div>
                <div className={styles.mapRoad2}></div>
                <div className={styles.mapRiver}></div>
                
                {/* Toulouse Marker */}
                <div className={styles.cityMarker} style={{ bottom: "25%", left: "40%" }}>
                  <span className={styles.cityName}>TOULOUSE</span>
                </div>
                
                {/* Launaguet Showroom Marker */}
                <div className={styles.showroomMarker} style={{ top: "45%", left: "55%" }}>
                  <div className={styles.markerRadar}></div>
                  <div className={styles.markerPin}></div>
                  <div className={styles.markerLabel}>
                    <span className={styles.markerName}>CarXLab Showroom</span>
                    <span className={styles.markerAddress}>125 Route de Toulouse</span>
                  </div>
                </div>

                {/* GPS Coordinates Badge */}
                <div className={styles.gpsBadge}>
                  <span>GPS: 43.6724° N, 1.4589° E</span>
                </div>
              </div>

              <div className={styles.mapInstructions}>
                <h3>Venir par la route :</h3>
                <ul>
                  <li><strong>Depuis le périphérique de Toulouse :</strong> Prendre la sortie 12 (Borderouge) ou la sortie 14 (Croix-Daurade), puis suivre la direction Launaguet Centre.</li>
                  <li><strong>Depuis l&apos;A62 (Bordeaux/Paris) :</strong> Sortie 11 (Moulis / Launaguet).</li>
                  <li><strong>Parking :</strong> Un espace client dédié et sécurisé est disponible à l&apos;entrée de notre parc automobile.</li>
                </ul>
                <a
                  href="https://maps.google.com/?q=125+Route+de+Toulouse,31140+Launaguet"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline"
                  style={{ marginTop: "1.5rem", display: "inline-block" }}
                >
                  Ouvrir dans Google Maps
                </a>
              </div>
            </div>
          </div>

          <hr style={{ border: 0, borderTop: "1px solid rgba(9, 9, 11, 0.08)", margin: "4rem 0" }} />

          {/* Contact Specific FAQ */}
          <FAQ title="FAQ Prise de Contact" subtitle="Vos Questions" items={faqItems} />

        </div>
      </div>
      <Footer />
    </>
  );
}
