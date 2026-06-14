"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import styles from "./AdminPage.module.css";
import { processCarImage } from "@/lib/imageProcessor";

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

export default function AdminPage() {
  // Authentication states
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [authError, setAuthError] = useState("");

  // Annonces states
  const [annonces, setAnnonces] = useState<Annonce[]>([]);
  const [isListLoading, setIsListLoading] = useState(false);

  // Form states
  const [marque, setMarque] = useState("");
  const [modele, setModele] = useState("");
  const [prix, setPrix] = useState("");
  const [km, setKm] = useState("");
  const [annee, setAnnee] = useState("");
  const [carburant, setCarburant] = useState("Essence");
  const [transmission, setTransmission] = useState("Automatique");
  const [status, setStatus] = useState<"stock" | "sold">("stock");

  // Files upload states
  const [exteriorFiles, setExteriorFiles] = useState<File[]>([]);
  const [interiorFiles, setInteriorFiles] = useState<File[]>([]);
  const [mainImageIndex, setMainImageIndex] = useState("exterior_0"); // default first exterior image

  // Edit states
  const [editCarId, setEditCarId] = useState<string | null>(null);
  const [editImages, setEditImages] = useState<CloudinaryImage[]>([]);
  const [editMainImagePublicId, setEditMainImagePublicId] = useState("");

  // Submission / AI processing states
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [processingStatus, setProcessingStatus] = useState("");
  const [processingPct, setProcessingPct] = useState(0);
  const [submitError, setSubmitError] = useState("");

  // Refs for files inputs
  const exteriorInputRef = useRef<HTMLInputElement>(null);
  const interiorInputRef = useRef<HTMLInputElement>(null);

  // 1. Session verification on mount
  useEffect(() => {
    fetch("/api/admin/login")
      .then((res) => res.json())
      .then((data) => {
        if (data.authenticated) {
          setIsAuthenticated(true);
          loadAnnonces();
        }
        setIsLoading(false);
      })
      .catch(() => {
        setIsLoading(false);
      });
  }, []);

  // Preload AI background removal model in the background once authenticated
  useEffect(() => {
    if (isAuthenticated) {
      import("@imgly/background-removal")
        .then(({ preload }) => {
          console.log("Preloading AI background removal model in the background...");
          preload({
            model: "isnet_quint8",
          })
            .then(() => {
              console.log("AI background removal model preloaded successfully.");
            })
            .catch((err) => {
              console.error("AI preloading failed:", err);
            });
        })
        .catch((err) => {
          console.error("Failed to dynamically import background removal for preloading:", err);
        });
    }
  }, [isAuthenticated]);

  const loadAnnonces = async () => {
    setIsListLoading(true);
    try {
      const res = await fetch("/api/annonces");
      const data = await res.json();
      if (Array.isArray(data)) {
        setAnnonces(data);
      }
    } catch (err) {
      console.error("Failed to load annonces", err);
    } finally {
      setIsListLoading(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setIsAuthenticated(true);
        loadAnnonces();
      } else {
        setAuthError(data.error || "Mot de passe incorrect");
      }
    } catch (err) {
      setAuthError("Erreur de connexion serveur");
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/login", { method: "DELETE" });
    setIsAuthenticated(false);
    setPassword("");
  };

  // 2. Form actions
  const resetForm = () => {
    setMarque("");
    setModele("");
    setPrix("");
    setKm("");
    setAnnee("");
    setCarburant("Essence");
    setTransmission("Automatique");
    setStatus("stock");
    setExteriorFiles([]);
    setInteriorFiles([]);
    setMainImageIndex("exterior_0");
    setEditCarId(null);
    setEditImages([]);
    setEditMainImagePublicId("");
    setSubmitError("");
    setProcessingStatus("");
    setProcessingPct(0);
  };

  const handleEditClick = (annonce: Annonce) => {
    setEditCarId(annonce.carId);
    setMarque(annonce.marque);
    setModele(annonce.modele);
    setPrix(annonce.prix.toString());
    setKm(annonce.km.toString());
    setAnnee(annonce.annee.toString());
    setCarburant(annonce.carburant);
    setTransmission(annonce.transmission);
    setStatus(annonce.status);
    setEditImages(annonce.images);
    
    const mainImg = annonce.images.find((img) => img.isMain);
    setEditMainImagePublicId(mainImg ? mainImg.publicId : "");
    setSubmitError("");
    
    // Smooth scroll to form
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDeleteClick = async (carId: string) => {
    if (!confirm("Êtes-vous sûr de vouloir supprimer définitivement ce véhicule du stock ?")) {
      return;
    }

    try {
      const res = await fetch(`/api/annonces?carId=${carId}`, {
        method: "DELETE",
      });
      if (res.ok) {
        loadAnnonces();
        if (editCarId === carId) {
          resetForm();
        }
      } else {
        alert("Erreur lors de la suppression du véhicule");
      }
    } catch (err) {
      alert("Erreur réseau");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError("");
    setIsSubmitting(true);

    try {
      // MODE 1: EDIT (Met à jour le contexte sur Cloudinary)
      if (editCarId) {
        setProcessingStatus("Mise à jour des métadonnées en cours...");
        setProcessingPct(50);
        
        const res = await fetch("/api/annonces", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            carId: editCarId,
            marque,
            modele,
            prix: Number(prix),
            km: Number(km),
            annee: Number(annee),
            carburant,
            transmission,
            status,
            mainImagePublicId: editMainImagePublicId,
            images: editImages.map((img) => ({
              publicId: img.publicId,
              type: img.type,
            })),
          }),
        });

        if (res.ok) {
          setProcessingPct(100);
          resetForm();
          loadAnnonces();
        } else {
          const data = await res.json();
          setSubmitError(data.error || "Erreur lors de la mise à jour");
        }
        setIsSubmitting(false);
        return;
      }

      // MODE 2: CREATION (Détourage IA local + Upload)
      if (exteriorFiles.length === 0) {
        setSubmitError("Veuillez ajouter au moins une photo extérieure.");
        setIsSubmitting(false);
        return;
      }

      const generatedCarId = `car-${Date.now()}`;
      const formData = new FormData();
      formData.append("carId", generatedCarId);
      formData.append("marque", marque);
      formData.append("modele", modele);
      formData.append("prix", prix);
      formData.append("km", km);
      formData.append("annee", annee);
      formData.append("carburant", carburant);
      formData.append("transmission", transmission);
      formData.append("status", status);
      formData.append("mainImageKey", mainImageIndex);

      // A. Process exterior files sequentially through AI
      for (let i = 0; i < exteriorFiles.length; i++) {
        const file = exteriorFiles[i];
        setProcessingStatus(`[IA] Détourage & Composition de la photo extérieure ${i + 1}/${exteriorFiles.length}...`);
        setProcessingPct(0);

        try {
          const processedBlob = await processCarImage(file, (pct) => {
            setProcessingPct(pct);
          });
          const processedFile = new File([processedBlob], `ext_${i}.jpg`, { type: "image/jpeg" });
          formData.append(`exterior_${i}`, processedFile);
        } catch (err: any) {
          console.error("AI processing error for file " + file.name, err);
          throw new Error(`Erreur lors du détourage de la photo ${file.name} : ${err.message}`);
        }
      }

      // B. Attach raw interior files directly
      for (let i = 0; i < interiorFiles.length; i++) {
        formData.append(`interior_${i}`, interiorFiles[i]);
      }

      // C. Submit to API for Cloudinary Upload
      setProcessingStatus("Téléversement sécurisé vers Cloudinary en cours...");
      setProcessingPct(80);

      const res = await fetch("/api/annonces", {
        method: "POST",
        body: formData,
      });

      if (res.ok) {
        setProcessingPct(100);
        resetForm();
        loadAnnonces();
      } else {
        const data = await res.json();
        setSubmitError(data.error || "Erreur lors de l'enregistrement");
      }
    } catch (err: any) {
      setSubmitError(err.message || "Erreur réseau");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleExteriorFiles = (filesList: FileList | null) => {
    if (!filesList) return;
    const array = Array.from(filesList);
    setExteriorFiles((prev) => [...prev, ...array]);
  };

  const handleInteriorFiles = (filesList: FileList | null) => {
    if (!filesList) return;
    const array = Array.from(filesList);
    setInteriorFiles((prev) => [...prev, ...array]);
  };

  // Rendering Session Loading State
  if (isLoading) {
    return (
      <div className={styles.adminContainer} style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
        <p style={{ fontFamily: "var(--font-outfit)", fontSize: "1.2rem", color: "var(--accent-gold)" }}>Vérification de la session...</p>
      </div>
    );
  }

  // Rendering Auth Form Screen
  if (!isAuthenticated) {
    return (
      <div className={styles.adminContainer}>
        <div className={styles.authWrapper}>
          <h2 className={styles.authTitle}>CarXLab Admin</h2>
          <p className={styles.authSubtitle}>Gestionnaire de Stock</p>
          <form onSubmit={handleLogin} className={styles.authForm}>
            <div className={styles.inputGroup}>
              <label htmlFor="authPassword">Mot de passe Administrateur</label>
              <input
                type="password"
                id="authPassword"
                className={styles.inputField}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="Saisir le mot de passe"
              />
            </div>
            {authError && <p className={styles.errorText}>⚠️ {authError}</p>}
            <button type="submit" className={styles.authBtn}>Se connecter</button>
          </form>
        </div>
      </div>
    );
  }

  // Rendering Dashboard screen
  return (
    <div className={styles.adminContainer}>
      {/* Header */}
      <div className={styles.dashboardHeader}>
        <div className={styles.dashboardTitle}>
          <h1>CarXLab Console</h1>
          <p>Ajoutez, modifiez ou supprimez des véhicules en stock</p>
        </div>
        <button onClick={handleLogout} className={styles.logoutBtn}>Déconnexion</button>
      </div>

      <div className={styles.dashboardGrid}>
        {/* Left Col: Form Panel */}
        <div className={styles.formSection}>
          <h2 className={styles.sectionTitle}>
            {editCarId ? "Modifier le Véhicule" : "Ajouter un Véhicule"}
          </h2>

          <form onSubmit={handleSubmit}>
            <div className={styles.formGrid}>
              <div className={styles.inputGroup}>
                <label>Marque</label>
                <input
                  type="text"
                  className={styles.inputField}
                  value={marque}
                  onChange={(e) => setMarque(e.target.value)}
                  required
                  placeholder="Porsche, Ferrari, Audi..."
                />
              </div>

              <div className={styles.inputGroup}>
                <label>Modèle</label>
                <input
                  type="text"
                  className={styles.inputField}
                  value={modele}
                  onChange={(e) => setModele(e.target.value)}
                  required
                  placeholder="911 GT3, F8 Tributo, RS6..."
                />
              </div>

              <div className={styles.inputGroup}>
                <label>Prix (€)</label>
                <input
                  type="number"
                  className={styles.inputField}
                  value={prix}
                  onChange={(e) => setPrix(e.target.value)}
                  required
                  placeholder="245000"
                />
              </div>

              <div className={styles.inputGroup}>
                <label>Kilométrage (km)</label>
                <input
                  type="number"
                  className={styles.inputField}
                  value={km}
                  onChange={(e) => setKm(e.target.value)}
                  required
                  placeholder="12500"
                />
              </div>

              <div className={styles.inputGroup}>
                <label>Année</label>
                <input
                  type="number"
                  className={styles.inputField}
                  value={annee}
                  onChange={(e) => setAnnee(e.target.value)}
                  required
                  placeholder="2022"
                />
              </div>

              <div className={styles.inputGroup}>
                <label>Boîte de vitesses</label>
                <select
                  className={styles.selectField}
                  value={transmission}
                  onChange={(e) => setTransmission(e.target.value)}
                >
                  <option value="Automatique">Automatique</option>
                  <option value="Manuelle">Manuelle</option>
                </select>
              </div>

              <div className={styles.inputGroup}>
                <label>Carburant</label>
                <select
                  className={styles.selectField}
                  value={carburant}
                  onChange={(e) => setCarburant(e.target.value)}
                >
                  <option value="Essence">Essence</option>
                  <option value="Diesel">Diesel</option>
                  <option value="Hybride">Hybride</option>
                  <option value="Électrique">Électrique</option>
                </select>
              </div>

              <div className={styles.inputGroup}>
                <label>Statut</label>
                <select
                  className={styles.selectField}
                  value={status}
                  onChange={(e) => setStatus(e.target.value as "stock" | "sold")}
                >
                  <option value="stock">En Stock / Disponible</option>
                  <option value="sold">Vendu / Réalisation</option>
                </select>
              </div>

              {/* Photos upload (ONLY when creating new) */}
              {!editCarId && (
                <>
                  <div className={`${styles.inputGroup} ${styles.colSpan2}`}>
                    <label>Photos Extérieures (Détourage IA auto + Incrustation Garage)</label>
                    <div
                      className={styles.fileDropZone}
                      onClick={() => exteriorInputRef.current?.click()}
                    >
                      <svg className={styles.dropZoneIcon} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                      </svg>
                      <p className={styles.dropZoneText}>Glissez vos photos de carrosserie ou <span>Parcourir</span></p>
                    </div>
                    <input
                      type="file"
                      ref={exteriorInputRef}
                      style={{ display: "none" }}
                      multiple
                      accept="image/*"
                      onChange={(e) => handleExteriorFiles(e.target.files)}
                    />

                    {/* Exterior Files Selection Preview */}
                    {exteriorFiles.length > 0 && (
                      <div className={styles.previewGrid}>
                        {exteriorFiles.map((file, idx) => {
                          const isMain = mainImageIndex === `exterior_${idx}`;
                          return (
                            <div key={idx} className={styles.previewCard}>
                              <img
                                src={URL.createObjectURL(file)}
                                className={styles.previewImg}
                                alt="ext"
                              />
                              <button
                                type="button"
                                className={styles.removeImgBtn}
                                onClick={() => setExteriorFiles(exteriorFiles.filter((_, i) => i !== idx))}
                              >
                                ✕
                              </button>
                              {isMain ? (
                                <div className={styles.mainImgBadge}>Principale</div>
                              ) : (
                                <button
                                  type="button"
                                  className={styles.setMainImgBtn}
                                  onClick={() => setMainImageIndex(`exterior_${idx}`)}
                                >
                                  Définir principale
                                </button>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>

                  <div className={`${styles.inputGroup} ${styles.colSpan2}`}>
                    <label>Photos Intérieures (Format brut / Habitacle)</label>
                    <div
                      className={styles.fileDropZone}
                      onClick={() => interiorInputRef.current?.click()}
                    >
                      <svg className={styles.dropZoneIcon} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"></path>
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"></path>
                      </svg>
                      <p className={styles.dropZoneText}>Glissez vos photos d&apos;habitacle ou <span>Parcourir</span></p>
                    </div>
                    <input
                      type="file"
                      ref={interiorInputRef}
                      style={{ display: "none" }}
                      multiple
                      accept="image/*"
                      onChange={(e) => handleInteriorFiles(e.target.files)}
                    />

                    {/* Interior Files Selection Preview */}
                    {interiorFiles.length > 0 && (
                      <div className={styles.previewGrid}>
                        {interiorFiles.map((file, idx) => (
                          <div key={idx} className={styles.previewCard}>
                            <img
                              src={URL.createObjectURL(file)}
                              className={styles.previewImg}
                              alt="int"
                            />
                            <button
                              type="button"
                              className={styles.removeImgBtn}
                              onClick={() => setInteriorFiles(interiorFiles.filter((_, i) => i !== idx))}
                            >
                              ✕
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </>
              )}

              {/* Edit Mode Images (Update main image tag only) */}
              {editCarId && (
                <div className={`${styles.inputGroup} ${styles.colSpan2}`}>
                  <label>Sélection de la photo principale de couverture</label>
                  <div className={styles.previewGrid}>
                    {editImages.map((img, idx) => {
                      const isMain = editMainImagePublicId === img.publicId;
                      return (
                        <div key={idx} className={styles.previewCard}>
                          <img src={img.url} className={styles.previewImg} alt="edit-pic" />
                          {isMain ? (
                            <div className={styles.mainImgBadge}>Principale</div>
                          ) : (
                            <button
                              type="button"
                              className={styles.setMainImgBtn}
                              onClick={() => setEditMainImagePublicId(img.publicId)}
                            >
                              Définir principale
                            </button>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {submitError && <p className={styles.errorText} style={{ marginBottom: "1.5rem" }}>⚠️ {submitError}</p>}

            {/* Submit progress bar */}
            {isSubmitting && (
              <div className={styles.progressContainer}>
                <div className={styles.progressLabel}>
                  <span>{processingStatus}</span>
                  <span>{processingPct}%</span>
                </div>
                <div className={styles.progressBarTrack}>
                  <div className={styles.progressBarFill} style={{ width: `${processingPct}%` }}></div>
                </div>
              </div>
            )}

            <div className={styles.buttonGroup}>
              <button
                type="submit"
                disabled={isSubmitting}
                className={styles.submitBtn}
              >
                {editCarId ? "Mettre à jour" : "Enregistrer le véhicule"}
              </button>
              {(editCarId || exteriorFiles.length > 0 || interiorFiles.length > 0) && (
                <button
                  type="button"
                  onClick={resetForm}
                  className={styles.cancelBtn}
                  disabled={isSubmitting}
                >
                  Annuler
                </button>
              )}
            </div>
          </form>
        </div>

        {/* Right Col: Active Stock Listing */}
        <div className={styles.listSection}>
          <h2 className={styles.listTitle}>Véhicules en Stock ({annonces.length})</h2>
          
          {isListLoading ? (
            <p style={{ color: "#a1a1aa", fontSize: "0.95rem" }}>Mise à jour de la liste...</p>
          ) : annonces.length === 0 ? (
            <div className={styles.emptyStock}>
              <p>Aucun véhicule enregistré dans le stock Cloudinary.</p>
            </div>
          ) : (
            <div className={styles.stockList}>
              {annonces.map((car) => (
                <div key={car.carId} className={styles.stockCard}>
                  <div className={styles.stockCardImg}>
                    {car.mainImage && (
                      <Image
                        src={car.mainImage}
                        alt={car.marque}
                        fill
                        sizes="100px"
                        style={{ objectFit: "cover" }}
                      />
                    )}
                  </div>

                  <div className={styles.stockCardInfo}>
                    <h3 className={styles.stockCardTitle}>
                      {car.marque} {car.modele}
                      {car.status === "sold" && <span className={styles.soldBadge}>Vendu</span>}
                    </h3>
                    <div className={styles.stockCardMeta}>
                      <span>{car.annee}</span>
                      <span>•</span>
                      <span>{car.km.toLocaleString()} km</span>
                      <span>•</span>
                      <span>{car.transmission}</span>
                    </div>
                    <div className={styles.stockCardPrice}>
                      {car.prix.toLocaleString()} €
                    </div>
                  </div>

                  <div className={styles.stockCardActions}>
                    <button
                      onClick={() => handleEditClick(car)}
                      className={`${styles.actionIconBtn} ${styles.editBtn}`}
                      title="Modifier les caractéristiques"
                    >
                      <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"></path>
                      </svg>
                    </button>
                    <button
                      onClick={() => handleDeleteClick(car.carId)}
                      className={`${styles.actionIconBtn} ${styles.deleteBtn}`}
                      title="Supprimer définitivement"
                    >
                      <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
                      </svg>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
