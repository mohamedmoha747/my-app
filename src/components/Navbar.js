import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Navbar({ cartCount, wishCount }) {
  const [q, setQ] = useState("");
  const navigate = useNavigate();

  const onSearch = (e) => {
    e.preventDefault();
    // navigate to home with search query param
    navigate(`/?q=${encodeURIComponent(q)}`);
  };

  return (
    <div className="navbar">
      <div className="nav-left">
        <div className="logo"><Link to="/" style={{ color: "white", textDecoration: "none" }}>MOHA CART</Link></div>
        <form className="search" onSubmit={onSearch}>
          <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search products..." />
          <button className="icon-btn" type="submit">Search</button>
        </form>
      </div>

      <div className="nav-actions">
        <Link to="/wishlist"><button className="icon-btn">Wishlist <span className="badge">{wishCount}</span></button></Link>
        <Link to="/cart"><button className="icon-btn">Cart <span className="badge">{cartCount}</span></button></Link>
      </div>
    </div>
  );
}
