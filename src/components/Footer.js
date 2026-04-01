import Link from "next/link";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.grid}`}>
        {/* Brand */}
        <div className={styles.brand}>
          <div className={styles.logo}>
            <span>🌸</span>
            <span className={styles.logoText}>
              Bloom<span className={styles.accent}>&amp;Petal</span>
            </span>
          </div>
          <p className={styles.tagline}>
            Handcrafted floral arrangements that speak when words fall short.
          </p>
          <div className={styles.social}>
            {["Instagram", "Facebook", "Pinterest"].map((s) => (
              <a key={s} href="#" className={styles.socialLink} aria-label={s}>
                {s[0]}
              </a>
            ))}
          </div>
        </div>

        {/* Links */}
        <div className={styles.col}>
          <h4 className={styles.colTitle}>Shop</h4>
          <ul className={styles.colLinks}>
            {["Bouquets", "Arrangements", "Seasonal", "Premium", "Gifts"].map((l) => (
              <li key={l}>
                <Link href="/shop" className={styles.colLink}>{l}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.col}>
          <h4 className={styles.colTitle}>Company</h4>
          <ul className={styles.colLinks}>
            {["About Us", "Blog", "Careers", "Press"].map((l) => (
              <li key={l}>
                <a href="#" className={styles.colLink}>{l}</a>
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.col}>
          <h4 className={styles.colTitle}>Support</h4>
          <ul className={styles.colLinks}>
            {["FAQ", "Delivery Info", "Returns", "Track Order"].map((l) => (
              <li key={l}>
                <a href="#" className={styles.colLink}>{l}</a>
              </li>
            ))}
          </ul>
          <div className={styles.contact}>
            <p>📍 12 Rose Lane, Garden City</p>
            <p>📞 +91 98765 43210</p>
            <p>✉️ hello@bloomandpetal.in</p>
          </div>
        </div>
      </div>

      <div className={`container ${styles.bottom}`}>
        <p className={styles.copy}>
          © {new Date().getFullYear()} Bloom &amp; Petal. All rights reserved.
        </p>
        <div className={styles.bottomLinks}>
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}
