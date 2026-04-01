"use client";
import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import products, { categories } from "@/lib/products";
import ProductCard from "@/components/ProductCard";
import styles from "./page.module.css";

export default function ShopPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [sort, setSort] = useState("default");
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    let list = [...products];

    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.tags.some((t) => t.includes(q))
      );
    }

    if (activeCategory !== "All") {
      list = list.filter((p) => p.category === activeCategory);
    }

    if (sort === "price-asc") list.sort((a, b) => a.price - b.price);
    else if (sort === "price-desc") list.sort((a, b) => b.price - a.price);
    else if (sort === "rating") list.sort((a, b) => b.rating - a.rating);

    return list;
  }, [activeCategory, sort, search]);

  return (
    <div className={styles.page}>
      {/* ── Header ── */}
      <div className={styles.pageHeader}>
        <div className="container">
          <p className="section-label">Our Collection</p>
          <h1 className="section-title" style={{ color: "#fff", marginBottom: "0.5rem" }}>
            Shop Fresh Flowers
          </h1>
          <p style={{ color: "rgba(255,255,255,0.75)", fontSize: "1.05rem" }}>
            {products.length} handcrafted arrangements — all available for same-day delivery
          </p>
        </div>
      </div>

      <div className="container">
        {/* ── Controls ── */}
        <div className={styles.controls}>
          {/* Search */}
          <div className={styles.searchWrap}>
            <span className={styles.searchIcon}>🔍</span>
            <input
              type="text"
              placeholder="Search flowers, categories..."
              className={styles.searchInput}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          {/* Sort */}
          <select
            className={styles.sortSelect}
            value={sort}
            onChange={(e) => setSort(e.target.value)}
          >
            <option value="default">Sort: Default</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating">Top Rated</option>
          </select>
        </div>

        {/* ── Category Filters ── */}
        <div className={styles.filters}>
          {categories.map((cat) => (
            <button
              key={cat}
              className={`${styles.filterBtn} ${activeCategory === cat ? styles.filterActive : ""}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
              {cat !== "All" && (
                <span className={styles.filterCount}>
                  {products.filter((p) => p.category === cat).length}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* ── Results count ── */}
        <p className={styles.resultCount}>
          Showing <strong>{filtered.length}</strong> arrangements
          {activeCategory !== "All" && ` in "${activeCategory}"`}
          {search && ` for "${search}"`}
        </p>

        {/* ── Grid ── */}
        <AnimatePresence mode="wait">
          {filtered.length > 0 ? (
            <motion.div
              key={activeCategory + sort + search}
              className={styles.grid}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              {filtered.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </motion.div>
          ) : (
            <motion.div
              className={styles.empty}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <span className={styles.emptyIcon}>🌷</span>
              <p className={styles.emptyTitle}>No flowers found</p>
              <p className={styles.emptyText}>Try a different search or category</p>
              <button
                className="btn btn-outline"
                onClick={() => { setSearch(""); setActiveCategory("All"); }}
              >
                Clear Filters
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
