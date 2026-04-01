"use client";
import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import styles from "./page.module.css";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className={styles.page}>
      {/* Header */}
      <div className={styles.header}>
        <div className={styles.headerBg}>
          <Image
            src="/images/flowers_with_card.webp"
            alt="Contact Bloom and Petal"
            fill
            className={styles.headerImg}
            sizes="100vw"
          />
          <div className={styles.headerOverlay} />
        </div>
        <div className={`container ${styles.headerContent}`}>
          <motion.p
            className="section-label"
            style={{ color: "var(--color-primary-light)" }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            We'd Love to Hear From You
          </motion.p>
          <motion.h1
            className={styles.headerTitle}
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            Get in Touch
          </motion.h1>
          <motion.p
            className={styles.headerSub}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            Questions about an order? Custom arrangements? We're here to help monday through saturday.
          </motion.p>
        </div>
      </div>

      <div className="container">
        <div className={styles.layout}>
          {/* Info Column */}
          <motion.div
            className={styles.infoCol}
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className={styles.infoTitle}>Contact Details</h2>

            {[
              {
                icon: "📍",
                label: "Visit Us",
                lines: ["12 Rose Lane, Garden City", "New Delhi, 110001"],
              },
              {
                icon: "📞",
                label: "Call Us",
                lines: ["+91 98765 43210", "Mon–Sat, 9am – 7pm"],
              },
              {
                icon: "✉️",
                label: "Email Us",
                lines: ["hello@bloomandpetal.in", "We reply within 2 hours"],
              },
              {
                icon: "🚀",
                label: "Delivery",
                lines: ["Same-day delivery available", "Order before 2pm"],
              },
            ].map((item, i) => (
              <motion.div
                key={item.label}
                className={styles.infoCard}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + i * 0.08 }}
              >
                <span className={styles.infoIcon}>{item.icon}</span>
                <div>
                  <p className={styles.infoLabel}>{item.label}</p>
                  {item.lines.map((line) => (
                    <p key={line} className={styles.infoLine}>{line}</p>
                  ))}
                </div>
              </motion.div>
            ))}

            {/* Social */}
            <div className={styles.socialWrap}>
              <p className={styles.socialTitle}>Follow Us</p>
              <div className={styles.socials}>
                {["Instagram", "Facebook", "Pinterest"].map((s) => (
                  <a key={s} href="#" className={styles.social}>{s}</a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Form Column */}
          <motion.div
            className={styles.formCol}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            {submitted ? (
              <motion.div
                className={styles.successBox}
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
              >
                <span className={styles.successIcon}>🌸</span>
                <h3>Message Sent!</h3>
                <p>Thank you, {form.name}! We'll get back to you within 2 hours.</p>
                <button className="btn btn-primary" onClick={() => setSubmitted(false)}>
                  Send Another
                </button>
              </motion.div>
            ) : (
              <>
                <h2 className={styles.formTitle}>Send a Message</h2>
                <p className={styles.formSub}>We read every message and respond personally.</p>
                <form className={styles.form} onSubmit={handleSubmit}>
                  <div className={styles.formRow}>
                    <div className={styles.formGroup}>
                      <label className={styles.label} htmlFor="name">Full Name *</label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        placeholder="e.g. Priya Sharma"
                        className={styles.input}
                        value={form.name}
                        onChange={handleChange}
                      />
                    </div>
                    <div className={styles.formGroup}>
                      <label className={styles.label} htmlFor="phone">Phone Number</label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        placeholder="+91 98765 43210"
                        className={styles.input}
                        value={form.phone}
                        onChange={handleChange}
                      />
                    </div>
                  </div>
                  <div className={styles.formGroup}>
                    <label className={styles.label} htmlFor="email">Email Address *</label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      placeholder="you@example.com"
                      className={styles.input}
                      value={form.email}
                      onChange={handleChange}
                    />
                  </div>
                  <div className={styles.formGroup}>
                    <label className={styles.label} htmlFor="message">Your Message *</label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={5}
                      placeholder="Tell us about your order, custom request, or question..."
                      className={`${styles.input} ${styles.textarea}`}
                      value={form.message}
                      onChange={handleChange}
                    />
                  </div>
                  <button type="submit" className={`btn btn-primary ${styles.submitBtn}`}>
                    Send Message 🌸
                  </button>
                </form>
              </>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
