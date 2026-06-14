"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "./Portfolio.module.css";

interface PortfolioItem {
  carId?: string;
  title: string;
  category: "stock" | "sold";
  categoryName: string;
  image: string;
  desc: string;
}

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [items, setItems] = useState<PortfolioItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const categories = [
    { id: "all", name: "Tous" },
    { id: "stock", name: "En Stock" },
    { id: "sold", name: "Vendus" },
  ];

  const defaultProjects: PortfolioItem[] = [
    {
      title: "Porsche 911 GT3 (992)",
      category: "sold",
      categoryName: "Vendu",
      image: "/portfolio-ceramic.png",
      desc: "2022 • 12 500 km • Automatique • 194 900 €",
    },
    {
      title: "Ferrari F8 Tributo",
      category: "stock",
      categoryName: "En Stock",
      image: "/portfolio-ppf.png",
      desc: "2021 • 8 900 km • Automatique • 269 000 €",
    },
    {
      title: "Aston Martin Vantage V8",
      category: "stock",
      categoryName: "En Stock",
      image: "/portfolio-correction.png",
      desc: "2020 • 24 200 km • Automatique • 114 900 €",
    },
    {
      title: "Porsche 911 GT3 RS",
      category: "sold",
      categoryName: "Vendu",
      image: "/hero-bg.png",
      desc: "2019 • 15 400 km • Automatique • 215 000 €",
    },
  ];

  useEffect(() => {
    fetch("/api/annonces")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          const mapped: PortfolioItem[] = data.map((car: any) => ({
            carId: car.carId,
            title: `${car.marque} ${car.modele}`,
            category: car.status, // stock / sold
            categoryName: car.status === "stock" ? "En Stock" : "Vendu",
            image: car.mainImage || "/hero-bg.png",
            desc: `${car.annee} • ${car.km.toLocaleString()} km • ${car.transmission} • ${car.prix.toLocaleString()} €`,
          }));
          setItems(mapped);
        } else {
          setItems(defaultProjects);
        }
        setIsLoading(false);
      })
      .catch((err) => {
        console.error("Failed to load home stock list", err);
        setItems(defaultProjects);
        setIsLoading(false);
      });
  }, []);

  const filteredItems =
    activeFilter === "all"
      ? items
      : items.filter((item) => item.category === activeFilter);

  return (
    <section id="realisations" className="section-dark">
      <div className="container">
        {/* Title */}
        <div className="section-title-container">
          <span className="section-subtitle">Notre Stock</span>
          <h2 className="section-title">Vente & Véhicules Récents</h2>
        </div>

        {/* Filter Tabs */}
        <div className={styles.filterContainer}>
          {categories.map((category) => (
            <button
              key={category.id}
              className={`${styles.filterBtn} ${
                activeFilter === category.id ? styles.activeFilterBtn : ""
              }`}
              onClick={() => setActiveFilter(category.id)}
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        {isLoading ? (
          <div style={{ textAlign: "center", padding: "4rem 0" }}>
            <p style={{ fontFamily: "var(--font-outfit)", fontSize: "1.2rem", color: "var(--fg-secondary)" }}>
              Chargement des véhicules...
            </p>
          </div>
        ) : (
          <div className={styles.portfolioGrid}>
            {filteredItems.map((project, index) => {
              const detailLink = project.carId ? `/realisations/${project.carId}` : "/realisations";
              return (
                <Link
                  href={detailLink}
                  key={index}
                  className={styles.projectCard}
                  style={{ display: "flex", flexDirection: "column" }}
                >
                  <div className={styles.imageWrapper}>
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className={styles.projectImage}
                    />
                    <div className={styles.imageOverlay}>
                      <span
                        className={`${styles.projectCategory} ${
                          project.category === "stock" ? styles.inStock : styles.soldOut
                        }`}
                      >
                        {project.categoryName}
                      </span>
                    </div>
                  </div>
                  <div className={styles.projectInfo} style={{ flexGrow: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                    <div>
                      <h3 className={styles.projectTitle}>{project.title}</h3>
                      <p className={styles.projectDesc}>{project.desc}</p>
                    </div>
                    <span
                      style={{
                        display: "inline-block",
                        marginTop: "1rem",
                        fontSize: "0.8rem",
                        fontFamily: "var(--font-outfit)",
                        fontWeight: 600,
                        textTransform: "uppercase",
                        letterSpacing: "0.05em",
                        color: "var(--accent-gold)",
                        transition: "var(--transition-smooth)",
                      }}
                      className={styles.cardCtaText}
                    >
                      Découvrir le véhicule →
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
