"use client";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import styles from "./ProductCard.module.css";

export default function ProductCard({ product, index = 0 }) {
  const discount = Math.round(
    ((product.originalPrice - product.price) / product.originalPrice) * 100
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      viewport={{ once: true }}
    >
      <Link href={`/product/${product.id}`} className={`card ${styles.card}`}>
        {/* Image */}
        <div className={styles.imageWrap}>
          <Image
            src={product.image}
            alt={product.name}
            fill
            className={styles.image}
            sizes="(max-width: 768px) 100vw, 33vw"
          />
          {/* Badges */}
          <div className={styles.badges}>
            {discount > 0 && (
              <span className={`badge badge-sale ${styles.badge}`}>
                -{discount}%
              </span>
            )}
            {product.featured && (
              <span className={`badge badge-featured ${styles.badge}`}>
                ⭐ Featured
              </span>
            )}
          </div>
          {/* Hover overlay */}
          <div className={styles.overlay}>
            <span className={styles.overlayText}>View Details →</span>
          </div>
        </div>

        {/* Info */}
        <div className={styles.info}>
          <p className={styles.category}>{product.category}</p>
          <h3 className={styles.name}>{product.name}</h3>
          <p className={styles.tagline}>{product.tagline}</p>

          {/* Rating */}
          <div className={styles.rating}>
            <span className="stars">{"★".repeat(Math.floor(product.rating))}{"☆".repeat(5 - Math.floor(product.rating))}</span>
            <span className={styles.ratingNum}>{product.rating}</span>
            <span className={styles.reviews}>({product.reviews})</span>
          </div>

          {/* Price */}
          <div className={styles.priceRow}>
            <span className="price-current">₹{product.price.toLocaleString()}</span>
            {product.originalPrice > product.price && (
              <span className="price-original">₹{product.originalPrice.toLocaleString()}</span>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
