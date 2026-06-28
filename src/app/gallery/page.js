"use client";

import { useState } from "react";
import Image from "next/image";
import styles from "./page.module.css";

const categories = ["All Photos", "Rooms", "Common Areas", "Exterior"];

const photos = [
  { src: "/images/main-entrance-view.jpeg", category: "Exterior", alt: "Main entrance with covered parking" },
  { src: "/images/room-view.jpeg", category: "Rooms", alt: "Guest bedroom with comfortable furnishings" },
  { src: "/images/room-view-2.jpeg", category: "Rooms", alt: "Master Bedroom with double bed and seating area" },
  { src: "/images/room-view-3.jpeg", category: "Rooms", alt: "Family bedroom offering extra space" },
  { src: "/images/room-view-4.jpeg", category: "Rooms", alt: "Well-appointed bedroom interior" },
  { src: "/images/room-view-5.jpeg", category: "Rooms", alt: "Cozy bedroom setting" },
  { src: "/images/room-nonac.jpeg", category: "Rooms", alt: "Standard bedroom providing a peaceful retreat" },
  { src: "/images/living.jpeg", category: "Common Areas", alt: "Spacious living room with comfortable seating" },
  { src: "/images/kitchen.jpeg", category: "Common Areas", alt: "Fully equipped modern kitchen" },
  { src: "/images/toilet-w-bathtub.jpeg", category: "Common Areas", alt: "Clean modern bathroom with bathtub" },
  { src: "/images/information-pallete.jpeg", category: "Common Areas", alt: "Villa information and room views" },
  { src: "/images/house-rules.jpeg", category: "Common Areas", alt: "House rules and guest information" },
];

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState("All Photos");
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const filteredPhotos = activeCategory === "All Photos"
    ? photos
    : photos.filter((p) => p.category === activeCategory);

  const openLightbox = (idx) => {
    setLightboxIndex(idx);
    document.body.style.overflow = "hidden";
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
    document.body.style.overflow = "";
  };

  const navigateLightbox = (dir) => {
    setLightboxIndex((prev) => {
      const next = prev + dir;
      if (next < 0) return filteredPhotos.length - 1;
      if (next >= filteredPhotos.length) return 0;
      return next;
    });
  };

  return (
    <>
      <section className="page-banner">
        <h1>Photo Gallery</h1>
        <p>Take a visual tour of our rooms, facilities, and surroundings.</p>
      </section>

      <section className={`section ${styles.gallery}`}>
        <div className="container">
          {/* Filter tabs */}
          <div className={styles.filters}>
            {categories.map((cat) => (
              <button
                key={cat}
                className={`${styles.filterBtn} ${activeCategory === cat ? styles.filterBtnActive : ""}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Photo grid */}
          <div className={styles.photoGrid}>
            {filteredPhotos.map((photo, i) => (
              <div
                key={`${photo.src}-${i}`}
                className={styles.photoItem}
                onClick={() => openLightbox(i)}
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  style={{ objectFit: "cover" }}
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className={styles.photoOverlay}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round">
                    <circle cx="11" cy="11" r="8"/>
                    <line x1="21" y1="21" x2="16.65" y2="16.65"/>
                    <line x1="11" y1="8" x2="11" y2="14"/>
                    <line x1="8" y1="11" x2="14" y2="11"/>
                  </svg>
                </div>
                <span className={styles.photoCat}>{photo.category}</span>
              </div>
            ))}
          </div>

          {filteredPhotos.length === 0 && (
            <div className={styles.noPhotos}>
              <p>No photos in this category yet.</p>
            </div>
          )}
        </div>
      </section>

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <div className={styles.lightbox} onClick={closeLightbox}>
          <button className={styles.lightboxClose} onClick={closeLightbox} aria-label="Close lightbox">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>

          <button
            className={`${styles.lightboxNav} ${styles.lightboxPrev}`}
            onClick={(e) => { e.stopPropagation(); navigateLightbox(-1); }}
            aria-label="Previous photo"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2"><polyline points="15 18 9 12 15 6"/></svg>
          </button>

          <div className={styles.lightboxContent} onClick={(e) => e.stopPropagation()}>
            <Image
              src={filteredPhotos[lightboxIndex].src}
              alt={filteredPhotos[lightboxIndex].alt}
              fill
              style={{ objectFit: "contain" }}
              sizes="90vw"
              priority
            />
          </div>

          <button
            className={`${styles.lightboxNav} ${styles.lightboxNext}`}
            onClick={(e) => { e.stopPropagation(); navigateLightbox(1); }}
            aria-label="Next photo"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2"><polyline points="9 18 15 12 9 6"/></svg>
          </button>

          <div className={styles.lightboxCaption}>
            {filteredPhotos[lightboxIndex].alt}
            <span className={styles.lightboxCount}>
              {lightboxIndex + 1} / {filteredPhotos.length}
            </span>
          </div>
        </div>
      )}
    </>
  );
}
