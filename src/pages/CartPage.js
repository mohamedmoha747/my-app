import React from "react";

export default function CartPage({ cart, dispatch }) {
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  const remove = (id) => {
    dispatch({ type: "REMOVE_CART", payload: id });
  };

  const updateQty = (id, qty) => {
    if (qty < 1) return;
    dispatch({ type: "UPDATE_QTY", payload: { id, qty } });
  };

  if (cart.length === 0) {
    return <div className="empty">Your cart is empty</div>;
  }

  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 320px", gap: 18 }}>
      {/* Left Side - Cart Items */}
      <div>
        <h2>My Cart</h2>
        <div className="summary">
          {cart.map((item) => (
            <div className="cart-item" key={item.id}>
              <img src={item.image} alt={item.name} />

              <div style={{ flex: 1 }}>
                <h4>{item.name}</h4>
                <div className="kicker">
                  ₹ {item.price} • Qty
                </div>

                {/* Qty Buttons */}
                <div style={{ marginTop: 8 }}>
                  <button
                    className="btn btn-outline"
                    onClick={() => updateQty(item.id, item.qty - 1)}
                  >
                    -
                  </button>

                  <span
                    style={{
                      padding: "0 12px",
                      fontWeight: 700,
                    }}
                  >
                    {item.qty}
                  </span>

                  <button
                    className="btn btn-outline"
                    onClick={() => updateQty(item.id, item.qty + 1)}
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Price + Remove */}
              <div>
                <div style={{ fontWeight: 700 }}>
                  ₹ {item.price * item.qty}
                </div>

                <button
                  className="btn"
                  style={{
                    marginTop: 8,
                    background: "#ef4444",
                    color: "white",
                  }}
                  onClick={() => remove(item.id)}
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Right Side - Summary */}
      <aside className="summary">
        <h3>Order Summary</h3>

        <div style={{ marginTop: 8 }}>
          <div className="kicker">Items: {cart.length}</div>
          <h2>₹ {total}</h2>

          <button
            className="btn btn-primary"
            style={{ width: "100%", marginTop: 12 }}
          >
            Proceed to Checkout
          </button>
        </div>
      </aside>
    </div>
  );
}
