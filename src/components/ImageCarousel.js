"use client";
import { useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { galleryImages } from "@/lib/products";
import styles from "./ImageCarousel.module.css";

export default function ImageCarousel() {
  // Duplicate array for seamless infinite scroll
  const items = [...galleryImages, ...galleryImages];

  return (
    <section className={styles.section}>
      <div className="container">
        <p className="section-label">Art Gallery</p>
        <h2 className="section-title">Every Bloom is a Masterpiece</h2>
        <p className="section-subtitle">
          Explore our floral art — click any image to discover that arrangement in our shop.
        </p>
      </div>

      <div className={styles.carouselWrapper}>
        <div className={styles.track}>
          {items.map((item, i) => (
            <Link
              key={`${item.productId}-${i}`}
              href={`/product/${item.productId}`}
              className={styles.slide}
              title={item.label}
            >
              <div className={styles.imageWrap}>
                <Image
                  src={item.src}
                  alt={item.label}
                  fill
                  className={styles.image}
                  sizes="280px"
                />
                <div className={styles.caption}>
                  <span>{item.label}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
