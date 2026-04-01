"use client";
import Image from "next/image";
import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { getFeaturedProducts } from "@/lib/products";
import ProductCard from "@/components/ProductCard";
import ImageCarousel from "@/components/ImageCarousel";
import styles from "./page.module.css";

// All hero images to rotate through
const HERO_IMAGES = [
  "/images/bouquet1.webp",
  "/images/bouquet8.webp",
  "/images/dual_bouquets.webp",
  "/images/flowers_top_shot.webp",
  "/images/bouquet3.webp",
  "/images/bouquet5.webp",
  "/images/flowers_side_shot.webp",
  "/images/bouquet2.webp",
  "/images/wreath.webp",
];

// Shuffle array randomly
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Ken Burns animation variants — randomly pick scale + position each slide
const KB_VARIANTS = [
  { initial: { scale: 1.12, x: "3%", y: "2%" },  animate: { scale: 1, x: "0%", y: "0%" } },
  { initial: { scale: 1.08, x: "-4%", y: "0%" }, animate: { scale: 1.02, x: "0%", y: "2%" } },
  { initial: { scale: 1,    x: "0%", y: "3%" },  animate: { scale: 1.1, x: "-2%", y: "0%" } },
  { initial: { scale: 1.1,  x: "2%", y: "-3%" }, animate: { scale: 1, x: "-1%", y: "1%" } },
  { initial: { scale: 1.05, x: "-2%", y: "-2%" },animate: { scale: 1.08, x: "2%", y: "2%" } },
];

function HeroSlideshow() {
  const [queue, setQueue] = useState(() => shuffle(HERO_IMAGES));
  const [index, setIndex] = useState(0);
  const [kbIdx, setKbIdx] = useState(0);
  const timerRef = useRef(null);

  const advance = () => {
    setIndex((prev) => {
      const next = prev + 1;
      // Re-shuffle when we exhaust the queue
      if (next >= queue.length) {
        setQueue(shuffle(HERO_IMAGES));
        return 0;
      }
      return next;
    });
    setKbIdx(Math.floor(Math.random() * KB_VARIANTS.length));
  };

  useEffect(() => {
    timerRef.current = setInterval(advance, 5000);
    return () => clearInterval(timerRef.current);
  }, [queue, index]);

  const currentSrc = queue[index];
  const kb = KB_VARIANTS[kbIdx];

  return (
    <>
    <div className={styles.heroBg}>
      <AnimatePresence mode="sync">
        <motion.div
          key={currentSrc + index}
          className={styles.heroSlide}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.4, ease: "easeInOut" }}
        >
          <motion.div
            className={styles.heroSlideInner}
            initial={kb.initial}
            animate={kb.animate}
            transition={{ duration: 5.5, ease: "easeInOut" }}
          >
            <Image
              src={currentSrc}
              alt="Beautiful flower arrangement"
              fill
              priority={index === 0}
              className={styles.heroImg}
              sizes="100vw"
            />
          </motion.div>
        </motion.div>
      </AnimatePresence>

      <div className={styles.heroOverlay} />
    </div>
    
    {/* Dot indicators moved OUT of heroBg to be above heroContent */}
    <div className={styles.heroDots}>
      {HERO_IMAGES.map((_, i) => (
        <button
          key={i}
          className={`${styles.heroDot} ${i === index % HERO_IMAGES.length ? styles.heroDotActive : ""}`}
          onClick={() => { setIndex(i); setKbIdx(Math.floor(Math.random() * KB_VARIANTS.length)); }}
          aria-label={`Slide ${i + 1}`}
        />
      ))}
    </div>
    </>
  );
}

export default function HomePage() {
  const featured = getFeaturedProducts();

  return (
    <>
      {/* ── Hero ───────────────────────────────────────────── */}
      <section className={styles.hero}>
        <HeroSlideshow />

        <div className={`container ${styles.heroContent}`}>
          <motion.p
            className={`section-label ${styles.heroLabel}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Fresh · Handcrafted · Delivered
          </motion.p>
          <motion.h1
            className={styles.heroTitle}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            Where Every Bloom<br />
            <span className={styles.heroAccent}>Tells a Story</span>
          </motion.h1>
          <motion.p
            className={styles.heroSub}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
          >
            Premium floral arrangements handcrafted with love and delivered fresh to your door. For every occasion, every emotion.
          </motion.p>
          <motion.div
            className={styles.heroCtas}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <Link href="/shop" className="btn btn-primary">
              Shop Flowers
            </Link>
            <Link href="/contact" className="btn btn-ghost">
              Contact Us
            </Link>
          </motion.div>

          {/* Stats */}
          <motion.div
            className={styles.stats}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            {[
              { num: "10K+", label: "Happy Customers" },
              { num: "500+", label: "Arrangements" },
              { num: "4.9★", label: "Average Rating" },
              { num: "5hr", label: "Express Delivery" },
            ].map((s) => (
              <div key={s.label} className={styles.stat}>
                <span className={styles.statNum}>{s.num}</span>
                <span className={styles.statLabel}>{s.label}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Categories Strip ───────────────────────────────── */}
      <section className={styles.categories}>
        <div className="container">
          <div className={styles.catGrid}>
            {[
              { icon: "💐", label: "Bouquets", href: "/shop?cat=Bouquets" },
              { icon: "🌿", label: "Arrangements", href: "/shop?cat=Arrangements" },
              { icon: "👑", label: "Premium", href: "/shop?cat=Premium" },
              { icon: "🌸", label: "Seasonal", href: "/shop?cat=Seasonal" },
              { icon: "🎁", label: "Gifts", href: "/shop?cat=Gifts" },
            ].map((cat, i) => (
              <motion.div
                key={cat.label}
                initial={{ opacity: 0, scale: 0.85 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.07, duration: 0.35 }}
                viewport={{ once: true }}
              >
                <Link href={cat.href} className={styles.catCard}>
                  <span className={styles.catIcon}>{cat.icon}</span>
                  <span className={styles.catLabel}>{cat.label}</span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Featured Products ──────────────────────────────── */}
      <section className={styles.featuredSection}>
        <div className="container">
          <div className={styles.sectionHead}>
            <div>
              <p className="section-label">Handpicked for You</p>
              <h2 className="section-title">Featured Arrangements</h2>
              <p className="section-subtitle">
                Our florists' top picks — fresh, beautiful, and ready to make someone's day.
              </p>
            </div>
            <Link href="/shop" className={`btn btn-outline ${styles.viewAll}`}>
              View All →
            </Link>
          </div>

          <div className={styles.productGrid}>
            {featured.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Art Gallery Carousel ───────────────────────────── */}
      <ImageCarousel />

      {/* ── Promise Section ────────────────────────────────── */}
      <section className={styles.promise}>
        <div className="container">
          <div className={styles.promiseFlex}>
            <div className={styles.promiseImageWrap}>
              <Image
                src="/images/flowers_side_shot.webp"
                alt="Fresh flowers"
                fill
                className={styles.promiseImage}
                sizes="500px"
              />
            </div>
            <div className={styles.promiseContent}>
              <p className="section-label">Our Promise</p>
              <h2 className="section-title">Freshness You Can See,<br/>Feel &amp; Smell</h2>
              <p className={styles.promiseText}>
                Every arrangement at Bloom &amp; Petal is made the same day it's delivered. We source directly from local growers to ensure maximum freshness and minimal travel time from farm to vase.
              </p>
              <div className={styles.perks}>
                {[
                  { icon: "🌱", title: "Farm Direct", desc: "Fresh from local growers" },
                  { icon: "🚀", title: "Same Day Delivery", desc: "Order before 2pm" },
                  { icon: "💯", title: "100% Satisfaction", desc: "Or we rearrange — free!" },
                ].map((perk) => (
                  <div key={perk.title} className={styles.perk}>
                    <span className={styles.perkIcon}>{perk.icon}</span>
                    <div>
                      <p className={styles.perkTitle}>{perk.title}</p>
                      <p className={styles.perkDesc}>{perk.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <Link href="/shop" className="btn btn-primary">
                Shop Fresh Flowers
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Testimonials ──────────────────────────────────── */}
      <section className={styles.testimonials}>
        <div className="container">
          <p className="section-label" style={{ textAlign: "center" }}>What People Say</p>
          <h2 className="section-title" style={{ textAlign: "center", margin: "0.5rem auto 3rem" }}>
            Loved by Thousands
          </h2>
          <div className={styles.testimonialsGrid}>
            {[
              {
                name: "Priya S.",
                text: "Ordered for my anniversary and the bouquet was absolutely stunning. Still fresh after 10 days! Will order again.",
                rating: 5,
                tag: "Anniversary Bouquet",
              },
              {
                name: "Rahul M.",
                text: "Same-day delivery is a lifesaver. The arrangement looked exactly like in the photos — actually even better in person!",
                rating: 5,
                tag: "Birthday Surprise",
              },
              {
                name: "Ananya K.",
                text: "The wreath I ordered was so beautifully made. My whole family loved it. Bloom & Petal never disappoints.",
                rating: 5,
                tag: "Festive Wreath",
              },
            ].map((t, i) => (
              <motion.div
                key={t.name}
                className={styles.testimonialCard}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1, duration: 0.4 }}
                viewport={{ once: true }}
              >
                <div className="stars" style={{ fontSize: "1rem", marginBottom: "0.75rem" }}>
                  {"★".repeat(t.rating)}
                </div>
                <p className={styles.testimonialText}>"{t.text}"</p>
                <div className={styles.testimonialMeta}>
                  <p className={styles.testimonialName}>{t.name}</p>
                  <span className={`badge badge-featured`}>{t.tag}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Banner ────────────────────────────────────── */}
      <section className={styles.ctaBanner}>
        <div className={styles.ctaBannerBg}>
          <Image
            src="/images/flowers_top_shot.webp"
            alt="Beautiful flowers"
            fill
            className={styles.ctaBannerImg}
            sizes="100vw"
          />
          <div className={styles.ctaBannerOverlay} />
        </div>
        <div className={`container ${styles.ctaContent}`}>
          <motion.h2
            className={styles.ctaTitle}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            Make Someone's Day Unforgettable
          </motion.h2>
          <p className={styles.ctaSub}>
            Send fresh flowers today — free message card with every order.
          </p>
          <Link href="/shop" className="btn btn-primary" style={{ fontSize: "1rem", padding: "0.9rem 2.2rem" }}>
            Order Now →
          </Link>
        </div>
      </section>
    </>
  );
}
