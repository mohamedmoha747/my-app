import React from "react";
import { Link } from "react-router-dom";

export default function WishlistPage({ wishlist, dispatch }) {
  const remove = (id) => dispatch({ type: "TOGGLE_WISH", payload: { id } });

  if (wishlist.length === 0) return <div className="empty">Your wishlist is empty</div>;

  return (
    <div>
      <h2>Wishlist</h2>
      <div className="product-grid" style={{ marginTop:12 }}>
        {wishlist.map(p => (
          <div className="card" key={p.id}>
            <img src={p.image} alt={p.name} />
            <h3>{p.name}</h3>
            <div className="kicker">{p.category}</div>
            <div className="price">₹ {p.price}</div>
            <div className="actions">
              <Link to={`/product/${p.id}`} className="btn btn-outline">View</Link>
              <button className="btn btn-primary" onClick={() => dispatch({ type: "ADD_CART", payload: p })}>Add to Cart</button>
              <button className="btn btn-outline" onClick={() => remove(p.id)}>Remove</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
