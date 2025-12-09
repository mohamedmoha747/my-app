import React, { useEffect, useReducer } from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import ProductDetails from "./pages/productDetails";
import CartPage from "./pages/CartPage";
import WishlistPage from "./pages/Wishlistpage";
import Navbar from "./components/Navbar";
import productsData from "./data/products.json";

/* ----------------- Simple global state with reducer ----------------- */

const initialState = {
  products: [],
  cart: JSON.parse(localStorage.getItem("cart_v1") || "[]"),
  wishlist: JSON.parse(localStorage.getItem("wish_v1") || "[]")
};

function reducer(state, action) {
  switch (action.type) {
    case "LOAD_PRODUCTS":
      return { ...state, products: action.payload };

    case "ADD_CART":
      const exists = state.cart.find(i => i.id === action.payload.id);
      let newCart;

      if (exists) {
        newCart = state.cart.map(i =>
          i.id === action.payload.id ? { ...i, qty: i.qty + 1 } : i
        );
      } else {
        newCart = [...state.cart, { ...action.payload, qty: 1 }];
      }

      localStorage.setItem("cart_v1", JSON.stringify(newCart));
      return { ...state, cart: newCart };

    case "REMOVE_CART":
      const filtered = state.cart.filter(i => i.id !== action.payload);
      localStorage.setItem("cart_v1", JSON.stringify(filtered));
      return { ...state, cart: filtered };

    case "UPDATE_QTY":
      const updated = state.cart.map(i =>
        i.id === action.payload.id ? { ...i, qty: action.payload.qty } : i
      );
      localStorage.setItem("cart_v1", JSON.stringify(updated));
      return { ...state, cart: updated };

    case "TOGGLE_WISH":
      const inWish = state.wishlist.find(i => i.id === action.payload.id);
      let newWish;

      if (inWish) {
        newWish = state.wishlist.filter(i => i.id !== action.payload.id);
      } else {
        newWish = [...state.wishlist, action.payload];
      }

      localStorage.setItem("wish_v1", JSON.stringify(newWish));
      return { ...state, wishlist: newWish };

    default:
      return state;
  }
}

export default function App() {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    dispatch({ type: "LOAD_PRODUCTS", payload: productsData });
  }, []);

  return (
    <>
      <Navbar
        cartCount={state.cart.reduce((s, i) => s + i.qty, 0)}
        wishCount={state.wishlist.length}
      />

      <div className="container">
        <Routes>
          <Route
            path="/"
            element={<Home products={state.products} dispatch={dispatch} />}
          />
          <Route
            path="/product/:id"
            element={
              <ProductDetails products={state.products} dispatch={dispatch} />
            }
          />
          <Route
            path="/cart"
            element={<CartPage cart={state.cart} dispatch={dispatch} />}
          />
          <Route
            path="/wishlist"
            element={<WishlistPage wishlist={state.wishlist} dispatch={dispatch} />}
          />
        </Routes>
      </div>
    </>
  );
}
