import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import { useState } from "react";

import Navbar from "./Navbar/Navbar";

import Hero from "./Components/Hero/Hero";
import Features from "./Components/Features/Features";
import Pizzas from "./Components/Pizzas/Pizzas";
import Offers from "./Components/Offers/Offers";
import About from "./Components/About/About";
import Cart from "./Navbar/cart";

function App() {
  const [cart, setCart] = useState([]);

  // Add pizza to cart
  const addToCart = (pizza) => {
    setCart((prevCart) => {
      const existingPizza =
        prevCart.find(
          (item) =>
            item.name === pizza.name
        );

      // If pizza already exists
      if (existingPizza) {
        return prevCart.map((item) =>
          item.name === pizza.name
            ? {
                ...item,
                quantity:
                  item.quantity + 1,
              }
            : item
        );
      }

      // Add new pizza
      return [
        ...prevCart,
        {
          ...pizza,
          quantity: 1,
        },
      ];
    });
  };

  // Increase quantity
  const increaseQuantity = (index) => {
    setCart((prevCart) =>
      prevCart.map((item, i) =>
        i === index
          ? {
              ...item,
              quantity:
                item.quantity + 1,
            }
          : item
      )
    );
  };

  // Decrease quantity
  const decreaseQuantity = (index) => {
    setCart((prevCart) =>
      prevCart
        .map((item, i) =>
          i === index
            ? {
                ...item,
                quantity:
                  item.quantity - 1,
              }
            : item
        )
        .filter(
          (item) =>
            item.quantity > 0
        )
    );
  };

  // Remove item from cart
  const removeFromCart = (
    index
  ) => {
    setCart((prevCart) =>
      prevCart.filter(
        (_, i) => i !== index
      )
    );
  };

  return (
    <BrowserRouter>

      <Navbar
        cartCount={cart.length}
      />

      <Routes>

        <Route
          path="/"
          element={<Hero />}
        />

        <Route
          path="/Features"
          element={<Features />}
        />

        <Route
          path="/Pizzas"
          element={
            <Pizzas
              addToCart={
                addToCart
              }
            />
          }
        />

        <Route
          path="/Offers"
          element={<Offers />}
        />

        <Route
          path="/About"
          element={<About />}
        />

        <Route
          path="/cart"
          element={
            <Cart
              cart={cart}
              removeFromCart={
                removeFromCart
              }
              increaseQuantity={
                increaseQuantity
              }
              decreaseQuantity={
                decreaseQuantity
              }
            />
          }
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;