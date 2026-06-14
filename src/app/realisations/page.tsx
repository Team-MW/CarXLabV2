"use client";

import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar/Navbar";
import Footer from "@/components/Footer/Footer";
import FAQ from "@/components/FAQ/FAQ";
import Image from "next/image";
import Link from "next/link";
import styles from "./Showroom.module.css";

interface CloudinaryImage {
  url: string;
  publicId: string;
  type: "exterior" | "interior";
  isMain: boolean;
}

interface Annonce {
  carId: string;
  marque: string;
  modele: string;
  prix: number;
  km: number;
  annee: number;
  carburant: string;
  transmission: string;
  status: "stock" | "sold";
  images: CloudinaryImage[];
  mainImage: string;
}

export default function RealisationsPage() {
  const [annonces, setAnnonces] = useState<Annonce[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Filter states
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState("all"); // all, stock, sold
  const [filterBoite, setFilterBoite] = useState("all"); // all, Automatique, Manuelle
  const [maxPrice, setMaxPrice] = useState("");
  const [maxKm, setMaxKm] = useState("");

  // Default fallback items in case Cloudinary database-less storage is empty
  const defaultVehicles: Annonce[] = [
    {
      carId: "default-1",
      marque: "Porsche",
      modele: "911 GT3 (992)",
      prix: 194900,
      km: 12500,
      annee: 2022,
      carburant: "Essence",
      transmission: "Automatique",
      status: "sold",
      mainImage: "/portfolio-ceramic.png",
      images: [],
    },
    {
      carId: "default-2",
      marque: "Ferrari",
      modele: "F8 Tributo",
      prix: 269000,
      km: 8900,
      annee: 2021,
      carburant: "Essence",
      transmission: "Automatique",
      status: "stock",
      mainImage: "/portfolio-ppf.png",
      images: [],
    },
    {
      carId: "default-3",
      marque: "Aston Martin",
      modele: "Vantage V8",
      prix: 114900,
      km: 24200,
      annee: 2020,
      carburant: "Essence",
      transmission: "Automatique",
      status: "stock",
      mainImage: "/portfolio-correction.png",
      images: [],
    },
    {
      carId: "default-4",
      marque: "Porsche",
      modele: "911 GT3 RS (991.2)",
      prix: 215000,
      km: 15400,
      annee: 2019,
      carburant: "Essence",
      transmission: "Automatique",
      status: "sold",
      mainImage: "/showroom-bg.png",
      images: [],
    },
  ];

  useEffect(() => {
    fetch("/api/annonces")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          setAnnonces(data);
        } else {
          setAnnonces(defaultVehicles);
        }
        setIsLoading(false);
      })
      .catch((err) => {
        console.error("Failed to fetch dynamic announcements, falling back.", err);
        setAnnonces(defaultVehicles);
        setIsLoading(false);
      });
  }, []);

  // Filter listings
  const filteredAnnonces = annonces.filter((car) => {
    const matchesSearch =
      car.marque.toLowerCase().includes(searchQuery.toLowerCase()) ||
      car.modele.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus =
      filterStatus === "all" || car.status === filterStatus;

    const matchesBoite =
      filterBoite === "all" || car.transmission === filterBoite;

    const matchesPrice =
      !maxPrice || car.prix <= Number(maxPrice);

    const matchesKm =
      !maxKm || car.km <= Number(maxKm);

    return matchesSearch && matchesStatus && matchesBoite && matchesPrice && matchesKm;
  });

  const faqItems = [
    {
      question: "Les véhicules présentés sur le site sont-ils tous visibles au showroom de Launaguet ?",
      answer: "Les véhicules indiqués 'En Stock' sont disponibles immédiatement pour une visite dans notre showroom. Nous vous conseillons de prendre rendez-vous au préalable afin de vous assurer de la disponibilité du conseiller.",
    },
    {
      question: "Est-il possible d'essayer un véhicule avant l'achat ?",
      answer: "Oui, les essais routiers sont possibles pour les acheteurs sérieux, après validation de leur dossier de financement ou présentation d'un justificatif de solvabilité.",
    },
    {
      question: "Pouvez-vous livrer un véhicule acheté à distance partout en France ?",
      answer: "Tout à fait. Nous collaborons avec des transporteurs professionnels fermés ou ouverts pour livrer votre véhicule directement devant votre porte, à Toulouse, en Haute-Garonne, ou partout en France.",
    },
    {
      question: "Les prix affichés sont-ils clés en main ?",
      answer: "Nos prix incluent la préparation esthétique et le contrôle technique. Ils n'incluent pas le coût de la carte grise (taxe régionale et éventuel malus écologique), dont nous nous occupons de l'obtention pour vous.",
    },
    {
      question: "Que signifie le statut 'Vendu' sur certains modèles ?",
      answer: "Ces véhicules ont été livrés à leurs nouveaux propriétaires. Nous les laissons visibles pour illustrer la qualité des configurations que nous sourçons régulièrement pour nos clients.",
    },
  ];

  return (
    <>
      <Navbar />
      <div className="subpage-container">
        <div className="container">
          {/* Header */}
          <div className="subpage-header">
            <span className="subpage-subtitle">Notre Showroom</span>
            <h1 className="subpage-title">Notre Parc Automobile</h1>
            <p style={{ maxWidth: "600px", margin: "1rem auto 0 auto", color: "#52525b", fontSize: "1.1rem", fontFamily: "var(--font-inter)", lineHeight: "1.6" }}>
              Découvrez les voitures disponibles immédiatement dans notre showroom à Launaguet et une sélection de nos transactions récentes.
            </p>
          </div>

          {/* Filter Bar using CSS module */}
          <div className={styles.filterBar}>
            <h3 className={styles.filterTitle}>
              Filtres de recherche
            </h3>
            
            <div className={styles.filterGrid}>
              {/* Text Search */}
              <div className={styles.filterGroup}>
                <label className={styles.filterLabel}>Marque / Modèle</label>
                <input
                  type="text"
                  placeholder="Rechercher..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className={styles.filterInput}
                />
              </div>

              {/* Status */}
              <div className={styles.filterGroup}>
                <label className={styles.filterLabel}>Statut</label>
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className={styles.filterSelect}
                >
                  <option value="all">Tous les véhicules</option>
                  <option value="stock">Disponibles (En Stock)</option>
                  <option value="sold">Vendus / Réalisations</option>
                </select>
              </div>

              {/* Transmission */}
              <div className={styles.filterGroup}>
                <label className={styles.filterLabel}>Transmission</label>
                <select
                  value={filterBoite}
                  onChange={(e) => setFilterBoite(e.target.value)}
                  className={styles.filterSelect}
                >
                  <option value="all">Toutes boîtes</option>
                  <option value="Automatique">Automatique</option>
                  <option value="Manuelle">Manuelle</option>
                </select>
              </div>

              {/* Max Price */}
              <div className={styles.filterGroup}>
                <label className={styles.filterLabel}>Budget Max (€)</label>
                <input
                  type="number"
                  placeholder="Ex: 200000"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(e.target.value)}
                  className={styles.filterInput}
                />
              </div>

              {/* Max Km */}
              <div className={styles.filterGroup}>
                <label className={styles.filterLabel}>Km Max</label>
                <input
                  type="number"
                  placeholder="Ex: 20000"
                  value={maxKm}
                  onChange={(e) => setMaxKm(e.target.value)}
                  className={styles.filterInput}
                />
              </div>
            </div>
          </div>

          {/* Showroom Grid */}
          {isLoading ? (
            <div style={{ textAlign: "center", padding: "4rem 0" }}>
              <p style={{ fontFamily: "var(--font-outfit)", fontSize: "1.2rem", color: "#71717a" }}>Chargement du catalogue...</p>
            </div>
          ) : filteredAnnonces.length === 0 ? (
            <div style={{ textAlign: "center", padding: "6rem 2rem", border: "1px dashed rgba(9, 9, 11, 0.1)", borderRadius: "8px" }}>
              <p style={{ fontFamily: "var(--font-inter)", fontSize: "1.1rem", color: "#71717a" }}>Aucun véhicule ne correspond à vos filtres de recherche.</p>
              <button
                onClick={() => {
                  setSearchQuery("");
                  setFilterStatus("all");
                  setFilterBoite("all");
                  setMaxPrice("");
                  setMaxKm("");
                }}
                className="btn-outline"
                style={{ marginTop: "1.5rem" }}
              >
                Réinitialiser les filtres
              </button>
            </div>
          ) : (
            <div className={styles.showroomGrid}>
              {filteredAnnonces.map((car) => {
                const isDefault = car.carId.startsWith("default-");
                const detailLink = isDefault ? "/contact" : `/realisations/${car.carId}`;
                return (
                  <div
                    key={car.carId}
                    style={{
                      border: "1px solid rgba(9, 9, 11, 0.08)",
                      borderRadius: "6px",
                      overflow: "hidden",
                      backgroundColor: "#ffffff",
                      boxShadow: "0 4px 25px rgba(0,0,0,0.01)",
                      display: "flex",
                      flexDirection: "column",
                      transition: "var(--transition-smooth)",
                    }}
                  >
                    {/* Image Wrapper */}
                    <div style={{ position: "relative", width: "100%", aspectRatio: "1.5", overflow: "hidden" }}>
                      {car.mainImage && (
                        <Image
                          src={car.mainImage}
                          alt={`${car.marque} ${car.modele}`}
                          fill
                          sizes="(max-width: 768px) 100vw, 50vw"
                          style={{ objectFit: "cover" }}
                        />
                      )}
                      <div
                        style={{
                          position: "absolute",
                          top: "1.2rem",
                          right: "1.2rem",
                          padding: "0.4rem 0.9rem",
                          borderRadius: "4px",
                          fontSize: "0.75rem",
                          fontWeight: "700",
                          textTransform: "uppercase",
                          letterSpacing: "0.05em",
                          fontFamily: "var(--font-outfit)",
                          color: car.status === "stock" ? "#10b981" : "#ffffff",
                          backgroundColor: car.status === "stock" ? "rgba(16, 185, 129, 0.9)" : "rgba(9, 9, 11, 0.85)",
                          border: car.status === "stock" ? "1px solid #10b981" : "1px solid rgba(255, 255, 255, 0.2)",
                          backdropFilter: "blur(4px)",
                        }}
                      >
                        {car.status === "stock" ? "En Stock" : "Vendu"}
                      </div>
                    </div>

                    {/* Details */}
                    <div style={{ padding: "2rem", display: "flex", flex: 1, flexDirection: "column" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "0.8rem" }}>
                        <h2 style={{ fontFamily: "var(--font-outfit)", color: "#09090b", fontSize: "1.45rem", margin: 0 }}>
                          {car.marque} {car.modele}
                        </h2>
                        <span style={{ fontFamily: "var(--font-outfit)", color: "#09090b", fontSize: "1.25rem", fontWeight: "700" }}>
                          {car.prix.toLocaleString()} €
                        </span>
                      </div>

                      {/* Badges Row */}
                      <div style={{ display: "flex", gap: "1rem", marginBottom: "1.5rem", fontSize: "0.85rem", color: "#71717a", fontFamily: "var(--font-inter)" }}>
                        <span style={{ background: "#f4f4f5", padding: "0.2rem 0.6rem", borderRadius: "4px" }}>Année : {car.annee}</span>
                        <span style={{ background: "#f4f4f5", padding: "0.2rem 0.6rem", borderRadius: "4px" }}>{car.km.toLocaleString()} km</span>
                        <span style={{ background: "#f4f4f5", padding: "0.2rem 0.6rem", borderRadius: "4px" }}>{car.transmission}</span>
                      </div>

                      <div style={{ display: "flex", gap: "1rem", marginTop: "auto" }}>
                        <Link href={detailLink} className="btn-dark-block" style={{ flexGrow: 1 }}>
                          {isDefault ? "Demander des renseignements" : "Voir les détails"}
                        </Link>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          <hr style={{ border: 0, borderTop: "1px solid rgba(9, 9, 11, 0.08)", margin: "5rem 0" }} />

          {/* Charte Qualité Section */}
          <div className={styles.charteSection}>
            <div style={{ textAlign: "center", marginBottom: "4rem" }}>
              <span className="subpage-subtitle">Charte Engagement</span>
              <h2 style={{ fontFamily: "var(--font-outfit)", fontSize: "2.2rem", fontWeight: "800", color: "#09090b" }}>La Garantie Excellence CarXLab</h2>
              <p style={{ maxWidth: "600px", margin: "1rem auto 0 auto", color: "#52525b", fontFamily: "var(--font-inter)", fontSize: "1rem" }}>
                Chaque voiture livrée respecte un cahier des charges rigoureux pour assurer votre tranquillité d&apos;esprit.
              </p>
            </div>

            <div className={styles.charteGrid}>
              <div className={styles.charteCard}>
                <div className={styles.charteIcon}>🧼</div>
                <h3 className={styles.charteTitle}>Detailing Esthétique</h3>
                <p className={styles.charteDesc}>
                  Préparation esthétique complète incluant un nettoyage en profondeur de l&apos;habitacle et une décontamination de la carrosserie.
                </p>
              </div>

              <div className={styles.charteCard}>
                <div className={styles.charteIcon}>⚙️</div>
                <h3 className={styles.charteTitle}>Rigueur Technique</h3>
                <p className={styles.charteDesc}>
                  Contrôle approfondi de tous les éléments mécaniques et électroniques, révision à jour et pneus/freins certifiés conformes.
                </p>
              </div>

              <div className={styles.charteCard}>
                <div className={styles.charteIcon}>📝</div>
                <h3 className={styles.charteTitle}>Clés en Main</h3>
                <p className={styles.charteDesc}>
                  Nous prenons en charge toutes les démarches administratives d&apos;immatriculation, quitus fiscal et carte grise définitive.
                </p>
              </div>
            </div>
          </div>

          <hr style={{ border: 0, borderTop: "1px solid rgba(9, 9, 11, 0.08)", margin: "5rem 0" }} />

          {/* Showroom FAQ */}
          <FAQ title="FAQ Showroom & Visites" subtitle="Vos Questions" items={faqItems} />

        </div>
      </div>
      <Footer />
    </>
  );
}
