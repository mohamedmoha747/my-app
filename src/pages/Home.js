import React, { useMemo, useState } from "react";
import ProductCard from "../components/ProductCard";
import { useLocation } from "react-router-dom";

function useQuery() {
  return new URLSearchParams(useLocation().search);
}

export default function Home({ products, dispatch }) {
  const query = useQuery();
  const qParam = query.get("q") || "";

  // FIX: All hooks MUST be inside the component function
  const [category, setCategory] = useState("All");
  const [maxPrice, setMaxPrice] = useState(10000);
  const [sort, setSort] = useState("");

  const categories = Array.from(new Set(products.map(p => p.category)));
  categories.unshift("All");

  const filtered = useMemo(() => {
    let res = products.slice();

    const q = (qParam || "").toLowerCase();
    if (q) {
      res = res.filter(
        p =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
      );
    }

    if (category !== "All") {
      res = res.filter(p => p.category === category);
    }

    res = res.filter(p => p.price <= Number(maxPrice));

    if (sort === "price-asc") res.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") res.sort((a, b) => b.price - a.price);
    if (sort === "rating") res.sort((a, b) => b.rating - a.rating);

    return res;
  }, [products, category, maxPrice, sort, qParam]);

  const handleAdd = product =>
    dispatch({ type: "ADD_CART", payload: product });

  const handleWish = product =>
    dispatch({ type: "TOGGLE_WISH", payload: product });

  return (
    <div className="main">
      <aside className="sidebar">
        <h4>Filters</h4>

        {/* Category Filter */}
        <div className="filter-row">
          <div className="kicker">Category</div>
        </div>

        <div className="category-list">
          {categories.map(c => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className="cat-btn"
              style={{
                background: c === category ? "#eef6ff" : "transparent",
                borderColor: c === category ? "#cfe0ff" : "#e6eef9"
              }}
            >
              {c}
            </button>
          ))}
        </div>

        {/* Price Filter */}
        <div style={{ marginTop: 16 }}>
          <div className="kicker">Max Price: ₹{maxPrice}</div>
          <input
            type="range"
            min="500"
            max="15000"
            value={maxPrice}
            onChange={e => setMaxPrice(e.target.value)}
          />
        </div>

        {/* Sort Filter */}
        <div style={{ marginTop: 12 }}>
          <div className="kicker">Sort</div>
          <select
            value={sort}
            onChange={e => setSort(e.target.value)}
            style={{
              marginTop: 8,
              padding: 8,
              width: "100%",
              borderRadius: 8
            }}
          >
            <option value="">Recommended</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating">Top Rated</option>
          </select>
        </div>
      </aside>

      <section>
        <div
          style={{
            marginBottom: 12,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center"
          }}
        >
          <div>
            <h2>Products</h2>
            <div className="kicker">{filtered.length} items found</div>
          </div>
        </div>

        <div className="product-grid">
          {filtered.map(p => (
            <ProductCard
              key={p.id}
              p={p}
              onAdd={handleAdd}
              onToggleWish={handleWish}
            />
          ))}
        </div>

        {filtered.length === 0 && (
          <div style={{ marginTop: 20 }} className="empty">
            No products match your filters.
          </div>
        )}
      </section>
    </div>
  );
}
