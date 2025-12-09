import React from "react";
import { useParams } from "react-router-dom";

export default function ProductDetails({ products, dispatch }) {
  const { id } = useParams();

  // Find product by id
  const product = products.find(p => p.id === Number(id));

  if (!product) {
    return <h2 style={{ padding: 20 }}>Product Not Found</h2>;
  }

  const handleAdd = () => {
    dispatch({ type: "ADD_CART", payload: product });
  };

  const handleWish = () => {
    dispatch({ type: "TOGGLE_WISH", payload: product });
  };

  return (
    <div className="details-container">
      <div className="details-left">
        <img src={product.image} alt={product.name} className="details-img" />
      </div>

      <div className="details-right">
        <h1>{product.name}</h1>
        <p className="price">₹{product.price}</p>

        <div className="rating">⭐ {product.rating}</div>

        <p className="desc">{product.description}</p>

        <div className="btns">
          <button className="add-btn" onClick={handleAdd}>Add to Cart</button>
          <button className="wish-btn" onClick={handleWish}>Wishlist</button>
        </div>
      </div>
    </div>
  );
}
