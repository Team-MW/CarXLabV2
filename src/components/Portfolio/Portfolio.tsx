"use client";

import { useState } from "react";
import Image from "next/image";
import styles from "./Portfolio.module.css";

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState("all");

  const categories = [
    { id: "all", name: "Tous" },
    { id: "stock", name: "En Stock" },
    { id: "sold", name: "Vendus" },
  ];

  const projects = [
    {
      title: "Porsche 911 GT3 (992)",
      category: "sold",
      categoryName: "Vendu",
      image: "/portfolio-ceramic.png",
      desc: "Exemplaire déniché via recherche personnalisée en Allemagne. Historique limpide et livraison clé en main.",
    },
    {
      title: "Ferrari F8 Tributo",
      category: "stock",
      categoryName: "En Stock",
      image: "/portfolio-ppf.png",
      desc: "V8 Biturbo 720ch. Teinte Rosso Corsa, intérieur cuir noir surpiqué de rouge. État concours, garantie constructeur.",
    },
    {
      title: "Aston Martin Vantage V8",
      category: "stock",
      categoryName: "En Stock",
      image: "/portfolio-correction.png",
      desc: "Coloris British Racing Green. Boite automatique 8 rapports, feux matrix LED, entretien exclusif Aston Martin.",
    },
    {
      title: "Porsche 911 GT3 RS",
      category: "sold",
      categoryName: "Vendu",
      image: "/hero-bg.png",
      desc: "Vendue en dépôt-vente physique en moins de 3 semaines. Transaction sécurisée et préparation complète.",
    },
  ];

  const filteredProjects =
    activeFilter === "all"
      ? projects
      : projects.filter((project) => project.category === activeFilter);

  return (
    <section id="realisations" className="section-dark">
      <div className="container">
        {/* Title */}
        <div className="section-title-container">
          <span className="section-subtitle">Notre Stock</span>
          <h2 className="section-title">Showroom & Véhicules Récents</h2>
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
        <div className={styles.portfolioGrid}>
          {filteredProjects.map((project, index) => (
            <div key={index} className={styles.projectCard}>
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
              <div className={styles.projectInfo}>
                <h3 className={styles.projectTitle}>{project.title}</h3>
                <p className={styles.projectDesc}>{project.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
