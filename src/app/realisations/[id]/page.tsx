"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Navbar from "@/components/Navbar/Navbar";
import Footer from "@/components/Footer/Footer";
import FAQ from "@/components/FAQ/FAQ";
import Image from "next/image";
import Link from "next/link";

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

const Carousel = ({ images, title }: { images: CloudinaryImage[]; title: string }) => {
  const [currentIdx, setCurrentIdx] = useState(0);

  if (images.length === 0) {
    return (
      <div style={{
        padding: "4rem 2rem",
        textAlign: "center",
        color: "#71717a",
        background: "#fafafa",
        border: "1px dashed rgba(9, 9, 11, 0.08)",
        borderRadius: "6px",
        fontFamily: "var(--font-inter)",
        fontSize: "0.95rem"
      }}>
        Aucune photo disponible dans la catégorie {title.toLowerCase()}.
      </div>
    );
  }

  const prevSlide = () => {
    setCurrentIdx((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIdx((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  return (
    <div style={{ position: "relative", width: "100%", aspectRatio: "1.6", overflow: "hidden", borderRadius: "6px", border: "1px solid rgba(9, 9, 11, 0.08)", backgroundColor: "#09090b" }}>
      <Image
        src={images[currentIdx].url}
        alt={`${title} - Photo ${currentIdx + 1}`}
        fill
        sizes="(max-width: 1024px) 100vw, 80vw"
        style={{ objectFit: "cover" }}
      />
      
      {images.length > 1 && (
        <>
          <button
            onClick={prevSlide}
            style={{
              position: "absolute",
              top: "50%",
              left: "1rem",
              transform: "translateY(-50%)",
              backgroundColor: "rgba(9, 9, 11, 0.8)",
              color: "#ffffff",
              border: "1px solid rgba(255, 255, 255, 0.1)",
              borderRadius: "50%",
              width: "44px",
              height: "44px",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "1.4rem",
              transition: "var(--transition-smooth)",
              zIndex: 5,
            }}
          >
            ‹
          </button>
          <button
            onClick={nextSlide}
            style={{
              position: "absolute",
              top: "50%",
              right: "1rem",
              transform: "translateY(-50%)",
              backgroundColor: "rgba(9, 9, 11, 0.8)",
              color: "#ffffff",
              border: "1px solid rgba(255, 255, 255, 0.1)",
              borderRadius: "50%",
              width: "44px",
              height: "44px",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "1.4rem",
              transition: "var(--transition-smooth)",
              zIndex: 5,
            }}
          >
            ›
          </button>
          
          <div style={{
            position: "absolute",
            bottom: "1rem",
            left: "50%",
            transform: "translateX(-50%)",
            backgroundColor: "rgba(9, 9, 11, 0.85)",
            border: "1px solid rgba(255, 255, 255, 0.1)",
            padding: "0.3rem 0.8rem",
            borderRadius: "20px",
            color: "#ffffff",
            fontSize: "0.75rem",
            fontFamily: "var(--font-inter)",
            fontWeight: 500,
            zIndex: 5,
          }}>
            {currentIdx + 1} / {images.length}
          </div>
        </>
      )}
    </div>
  );
};

export default function AnnonceDetailPage() {
  const params = useParams();
  const id = params.id as string;

  const [annonce, setAnnonce] = useState<Annonce | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetch("/api/annonces")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          const found = data.find((item: Annonce) => item.carId === id);
          if (found) {
            setAnnonce(found);
          }
        }
        setIsLoading(false);
      })
      .catch((err) => {
        console.error("Failed to fetch detail", err);
        setIsLoading(false);
      });
  }, [id]);

  if (isLoading) {
    return (
      <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", backgroundColor: "#ffffff" }}>
        <p style={{ fontFamily: "var(--font-outfit)", fontSize: "1.2rem", color: "var(--accent-gold)" }}>Chargement du véhicule...</p>
      </div>
    );
  }

  if (!annonce) {
    return (
      <>
        <Navbar />
        <div className="subpage-container" style={{ textAlign: "center", paddingTop: "12rem" }}>
          <div className="container">
            <h1 className="subpage-title">Véhicule Introuvable</h1>
            <p style={{ color: "#71717a", margin: "1.5rem 0", fontFamily: "var(--font-inter)" }}>Le véhicule demandé n&apos;existe pas ou a été retiré du stock.</p>
            <Link href="/realisations" className="btn-outline">
              Retour au showroom
            </Link>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  // Split images
  const exteriorImages = annonce.images.filter((img) => img.type === "exterior");
  const interiorImages = annonce.images.filter((img) => img.type === "interior");

  const faqItems = [
    {
      question: "Puis-je avoir un descriptif complet des options du véhicule ?",
      answer: "Absolument. En cliquant sur le bouton de contact, nous vous enverrons par e-mail la fiche d'identification constructeur complète listant l'intégralité des codes options présents sur ce modèle.",
    },
    {
      question: "Le prix indiqué comprend-il les frais d'immatriculation ?",
      answer: `Non, le prix affiché de ${annonce.prix.toLocaleString()} € inclut la préparation esthétique et le contrôle technique, mais n'inclut pas le coût légal de la carte grise définitive (taxe régionale et éventuel malus). Nous gérons l'ensemble des démarches pour vous.`,
    },
    {
      question: "Puis-je faire expertiser ce véhicule dans une concession officielle avant achat ?",
      answer: "Oui. Nous prônons la transparence totale. Vous pouvez faire inspecter le véhicule dans la concession de votre choix à Toulouse ou mandater un expert indépendant avant la finalisation de la transaction.",
    },
  ];

  return (
    <>
      <Navbar />
      <div className="subpage-container">
        <div className="container">
          {/* Back Navigation */}
          <div style={{ marginBottom: "2rem" }}>
            <Link href="/realisations" style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", fontFamily: "var(--font-outfit)", fontSize: "0.9rem", fontWeight: 600, textTransform: "uppercase", color: "#71717a", cursor: "pointer" }}>
              ← Retour au Showroom
            </Link>
          </div>

          {/* Header Specs */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: "1.5rem", marginBottom: "3rem" }}>
            <div>
              <span className="subpage-subtitle" style={{ marginBottom: "0.3rem" }}>CarXLab Showroom</span>
              <h1 style={{ fontFamily: "var(--font-outfit)", fontSize: "2.8rem", fontWeight: "800", color: "#09090b", margin: 0, lineHeight: 1.1 }}>
                {annonce.marque} {annonce.modele}
              </h1>
              <p style={{ fontFamily: "var(--font-inter)", color: "#71717a", fontSize: "1rem", marginTop: "0.5rem" }}>
                Réf: {annonce.carId} {annonce.status === "sold" && <span style={{ color: "#ef4444", fontWeight: 700, marginLeft: "0.5rem", border: "1px solid #ef4444", padding: "0.1rem 0.5rem", borderRadius: "3px", fontSize: "0.75rem", textTransform: "uppercase" }}>Vendu</span>}
              </p>
            </div>

            <div style={{ textAlign: "right" }}>
              <div style={{ fontFamily: "var(--font-outfit)", fontSize: "2.5rem", fontWeight: "800", color: "#09090b", lineHeight: 1 }}>
                {annonce.prix.toLocaleString()} €
              </div>
              <p style={{ fontFamily: "var(--font-inter)", color: "#71717a", fontSize: "0.85rem", marginTop: "0.3rem" }}>Prêt à livrer à Launaguet</p>
            </div>
          </div>

          {/* Hero Banner (Composition Background) */}
          <div style={{ position: "relative", width: "100%", aspectRatio: "1.7", overflow: "hidden", borderRadius: "8px", border: "1px solid rgba(9, 9, 11, 0.08)", marginBottom: "4rem", boxShadow: "0 10px 45px rgba(0,0,0,0.02)" }}>
            {annonce.mainImage && (
              <Image
                src={annonce.mainImage}
                alt={`${annonce.marque} ${annonce.modele} de face`}
                fill
                priority
                sizes="100vw"
                style={{ objectFit: "cover" }}
              />
            )}
          </div>

          {/* Specs Grid */}
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(5, 1fr)",
            gap: "1.5rem",
            padding: "2rem",
            background: "#fafafa",
            borderRadius: "8px",
            border: "1px solid rgba(9, 9, 11, 0.05)",
            marginBottom: "4rem"
          }}>
            <div style={{ textAlign: "center" }}>
              <span style={{ display: "block", fontSize: "0.75rem", textTransform: "uppercase", color: "#71717a", fontWeight: 600, fontFamily: "var(--font-outfit)" }}>Année</span>
              <span style={{ display: "block", fontSize: "1.2rem", fontWeight: 700, color: "#09090b", marginTop: "0.2rem", fontFamily: "var(--font-outfit)" }}>{annonce.annee}</span>
            </div>
            <div style={{ textAlign: "center" }}>
              <span style={{ display: "block", fontSize: "0.75rem", textTransform: "uppercase", color: "#71717a", fontWeight: 600, fontFamily: "var(--font-outfit)" }}>Kilométrage</span>
              <span style={{ display: "block", fontSize: "1.2rem", fontWeight: 700, color: "#09090b", marginTop: "0.2rem", fontFamily: "var(--font-outfit)" }}>{annonce.km.toLocaleString()} km</span>
            </div>
            <div style={{ textAlign: "center" }}>
              <span style={{ display: "block", fontSize: "0.75rem", textTransform: "uppercase", color: "#71717a", fontWeight: 600, fontFamily: "var(--font-outfit)" }}>Boîte de vitesses</span>
              <span style={{ display: "block", fontSize: "1.2rem", fontWeight: 700, color: "#09090b", marginTop: "0.2rem", fontFamily: "var(--font-outfit)" }}>{annonce.transmission}</span>
            </div>
            <div style={{ textAlign: "center" }}>
              <span style={{ display: "block", fontSize: "0.75rem", textTransform: "uppercase", color: "#71717a", fontWeight: 600, fontFamily: "var(--font-outfit)" }}>Carburant</span>
              <span style={{ display: "block", fontSize: "1.2rem", fontWeight: 700, color: "#09090b", marginTop: "0.2rem", fontFamily: "var(--font-outfit)" }}>{annonce.carburant}</span>
            </div>
            <div style={{ textAlign: "center" }}>
              <span style={{ display: "block", fontSize: "0.75rem", textTransform: "uppercase", color: "#71717a", fontWeight: 600, fontFamily: "var(--font-outfit)" }}>Statut</span>
              <span style={{ display: "block", fontSize: "1.2rem", fontWeight: 700, color: annonce.status === "stock" ? "#10b981" : "#09090b", marginTop: "0.2rem", fontFamily: "var(--font-outfit)" }}>
                {annonce.status === "stock" ? "Disponible" : "Vendu"}
              </span>
            </div>
          </div>

          {/* Double Carousels (Split Photos) */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "3rem", marginBottom: "4rem" }}>
            <div>
              <h3 style={{ fontFamily: "var(--font-outfit)", fontSize: "1.4rem", color: "#09090b", marginBottom: "1.2rem" }}>
                Photos Extérieures (Studio Garage)
              </h3>
              <Carousel images={exteriorImages} title="Extérieur" />
            </div>

            <div>
              <h3 style={{ fontFamily: "var(--font-outfit)", fontSize: "1.4rem", color: "#09090b", marginBottom: "1.2rem" }}>
                Photos Intérieures (Format Brut Réaliste)
              </h3>
              <Carousel images={interiorImages} title="Intérieur" />
            </div>
          </div>

          {/* CTA & Booking Details */}
          <div style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            padding: "3rem",
            border: "1px solid rgba(229, 193, 66, 0.2)",
            borderRadius: "8px",
            backgroundColor: "#fafafa",
            textAlign: "center",
            marginBottom: "5rem"
          }}>
            <h3 style={{ fontFamily: "var(--font-outfit)", fontSize: "1.6rem", color: "#09090b", marginBottom: "0.8rem" }}>
              Ce modèle vous intéresse ?
            </h3>
            <p style={{ fontFamily: "var(--font-inter)", color: "#52525b", fontSize: "1rem", maxWidth: "600px", marginBottom: "2rem", lineHeight: "1.6" }}>
              Planifiez dès aujourd&apos;hui un rendez-vous individuel au showroom de Launaguet pour découvrir le véhicule ou échanger sur les solutions de financement.
            </p>
            <Link
              href={`/contact?vehicle=${encodeURIComponent(`${annonce.marque} ${annonce.modele}`)}`}
              className="btn-outline"
              style={{ padding: "1rem 2.5rem" }}
            >
              Demander des renseignements / Prendre RDV
            </Link>
          </div>

          <hr style={{ border: 0, borderTop: "1px solid rgba(9, 9, 11, 0.08)", margin: "4rem 0" }} />

          {/* Specific FAQ */}
          <FAQ title="Questions sur l'Achat" subtitle="Vos Questions" items={faqItems} />

        </div>
      </div>
      <Footer />
    </>
  );
}
