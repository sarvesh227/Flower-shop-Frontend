"use client";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { use } from "react";
import { getProductById } from "@/lib/products";
import products from "@/lib/products";
import ProductCard from "@/components/ProductCard";
import styles from "./page.module.css";

export default function ProductPage({ params }) {
  const { id } = use(params);
  const product = getProductById(id);

  if (!product) return notFound();

  const discount = Math.round(
    ((product.originalPrice - product.price) / product.originalPrice) * 100
  );

  // Related products (same category, excluding this one)
  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 3);

  return (
    <div className={styles.page}>
      {/* Breadcrumb */}
      <div className={`container ${styles.breadcrumb}`}>
        <Link href="/">Home</Link>
        <span>/</span>
        <Link href="/shop">Shop</Link>
        <span>/</span>
        <span>{product.name}</span>
      </div>

      {/* Main Product Section */}
      <div className="container">
        <div className={styles.productLayout}>
          {/* Image Panel */}
          <motion.div
            className={styles.imagePanel}
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className={styles.mainImageWrap}>
              <Image
                src={product.image}
                alt={product.name}
                fill
                priority
                className={styles.mainImage}
                sizes="(max-width: 900px) 100vw, 550px"
              />
              {discount > 0 && (
                <div className={styles.discountBadge}>
                  -{discount}% OFF
                </div>
              )}
            </div>

            {/* Thumbnail strip */}
            <div className={styles.thumbStrip}>
              <div className={`${styles.thumbWrap} ${styles.thumbActive}`}>
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className={styles.thumbImg}
                  sizes="80px"
                />
              </div>
              {/* Show bouquet images as additional views */}
              {["/images/flowers_side_shot.webp", "/images/flowers_top_shot.webp"].map((src, i) => (
                <div key={i} className={styles.thumbWrap}>
                  <Image src={src} alt={`View ${i + 2}`} fill className={styles.thumbImg} sizes="80px" />
                </div>
              ))}
            </div>
          </motion.div>

          {/* Info Panel */}
          <motion.div
            className={styles.infoPanel}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            {/* Category & Tags */}
            <div className={styles.topMeta}>
              <span className={`badge badge-featured`}>{product.category}</span>
              {product.featured && <span className={`badge badge-sale`}>⭐ Featured</span>}
            </div>

            <h1 className={styles.productName}>{product.name}</h1>
            <p className={styles.tagline}>{product.tagline}</p>

            {/* Rating */}
            <div className={styles.ratingRow}>
              <span className="stars" style={{ fontSize: "1.1rem" }}>
                {"★".repeat(Math.floor(product.rating))}{"☆".repeat(5 - Math.floor(product.rating))}
              </span>
              <span className={styles.ratingNum}>{product.rating}</span>
              <span className={styles.ratingCount}>({product.reviews} reviews)</span>
            </div>

            <div className={styles.divider} />

            {/* Price */}
            <div className={styles.priceBlock}>
              <span className={styles.priceMain}>₹{product.price.toLocaleString()}</span>
              {product.originalPrice > product.price && (
                <>
                  <span className={styles.priceCrossed}>₹{product.originalPrice.toLocaleString()}</span>
                  <span className={styles.priceSave}>Save ₹{(product.originalPrice - product.price).toLocaleString()}</span>
                </>
              )}
            </div>

            {/* Availability */}
            <p className={styles.availability}>
              {product.inStock ? (
                <><span className={styles.dot} />In Stock — Ready to Dispatch</>
              ) : (
                <><span className={styles.dotOut} />Out of Stock</>
              )}
            </p>

            {/* Description */}
            <p className={styles.description}>{product.description}</p>

            {/* CTA Buttons */}
            <div className={styles.ctaRow}>
              <button className={`btn btn-primary ${styles.addBtn}`} disabled={!product.inStock}>
                🛒 Add to Cart
              </button>
              <button className={`btn btn-outline ${styles.wishBtn}`}>
                ♡ Wishlist
              </button>
            </div>

            {/* Delivery note */}
            <div className={styles.deliveryNote}>
              <span>🚀</span>
              <span>Order before 2pm for <strong>same-day delivery</strong>. Free message card included.</span>
            </div>

            <div className={styles.divider} />

            {/* Details */}
            <div className={styles.details}>
              <h3 className={styles.detailTitle}>What's Included</h3>
              <ul className={styles.detailList}>
                {product.details.map((d) => (
                  <li key={d} className={styles.detailItem}>
                    <span className={styles.check}>✓</span> {d}
                  </li>
                ))}
              </ul>
            </div>

            {/* Care */}
            <div className={styles.careSection}>
              <h3 className={styles.detailTitle}>🌿 Flower Care</h3>
              <p className={styles.careText}>{product.care}</p>
            </div>

            {/* Tags */}
            <div className={styles.tagsRow}>
              {product.tags.map((tag) => (
                <span key={tag} className={styles.tag}>#{tag}</span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Related Products */}
      {related.length > 0 && (
        <section className={styles.related}>
          <div className="container">
            <p className="section-label">You Might Also Love</p>
            <h2 className="section-title" style={{ marginBottom: "2rem" }}>Related Arrangements</h2>
            <div className={styles.relatedGrid}>
              {related.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </div>
            <div style={{ textAlign: "center", marginTop: "2rem" }}>
              <Link href="/shop" className="btn btn-outline">Browse All Flowers →</Link>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
