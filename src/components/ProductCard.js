import React from "react";
import { Link } from "react-router-dom";

export default function ProductCard({ p, onAdd, onToggleWish }) {
  return (
    <div className="card">
      <img src={p.image} alt={p.name} />
      <div>
        <h3>{p.name}</h3>
        <div className="kicker">{p.category}</div>
        <div className="rating">⭐ {p.rating}</div>
        <div className="price">₹ {p.price}</div>
      </div>

      <div className="actions">
        <Link to={`/product/${p.id}`} className="btn btn-outline">Details</Link>
        <button className="btn btn-primary" onClick={() => onAdd(p)}>Add</button>
        <button className="btn btn-outline" onClick={() => onToggleWish(p)}>♥</button>
      </div>
    </div>
  );
}
