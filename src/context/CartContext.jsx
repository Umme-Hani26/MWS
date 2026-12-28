"use client";

import { createContext, useContext, useState } from "react";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [message, setMessage] = useState({
    text: "",
    type: "",
  });

  // ADD TO CART
  const addToCart = (product, size, colorIndex, quantity, cup) => {
    const selectedColor = product.colors?.[colorIndex];

    const color =
      typeof selectedColor === "string" ? selectedColor : selectedColor?.color;

    const image = selectedColor?.image || product.image;

    const price =
      size && product.sizePrices ? product.sizePrices[size] : product.price;

    // CHECK DUPLICATE PRODUCT
    const existingItem = cartItems.find(
      (item) =>
        item.product.id === product.id &&
        item.size === size &&
        item.colorIndex === colorIndex &&
        item.cup === cup,
    );

    // IF ALREADY ADDED
    if (existingItem) {
      setMessage({
        text: "This product is already in your cart. Please update quantity from your cart.",
        type: "duplicate",
      });

      return false;
    }

    // ADD NEW PRODUCT
    setCartItems((prevItems) => [
      ...prevItems,
      {
        product,
        size,
        cup,
        color,
        colorIndex,
        image,
        price,
        quantity,
      },
    ]);

    // SUCCESS MESSAGE
    setMessage({
      text: "Product added to your cart successfully!",
      type: "success",
    });

    return true;
  };

  // REMOVE ITEM
  const removeFromCart = (productId, size, colorIndex, cup) => {
    setCartItems((prevItems) =>
      prevItems.filter(
        (item) =>
          !(
            item.product.id === productId &&
            item.size === size &&
            item.colorIndex === colorIndex &&
            item.cup === cup
          ),
      ),
    );
  };

  // UPDATE QUANTITY
  const updateQuantity = (productId, size, colorIndex, cup, newQuantity) => {
    if (newQuantity < 1) return;

    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.product.id === productId &&
        item.size === size &&
        item.colorIndex === colorIndex &&
        item.cup === cup
          ? { ...item, quantity: newQuantity }
          : item,
      ),
    );
  };

  // TOTAL CART COUNT
  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  // TOTAL PRICE
  const cartTotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  // CLOSE POPUP
  const closeMessage = () => {
    setMessage({
      text: "",
      type: "",
    });
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        cartCount,
        cartTotal,
        addToCart,
        removeFromCart,
        updateQuantity,
        closeMessage,
      }}
    >
      {children}

      {/* POPUP MESSAGE */}
      {message.text && (
        <div className="fixed inset-0 z-[99999] flex items-center justify-center bg-black/50 backdrop-blur-sm px-4">
          <div className="bg-white w-full max-w-sm rounded-2xl shadow-2xl p-7 text-center animate-[fadeIn_0.25s_ease-out]">
            <div
              className={`w-16 h-16 rounded-full mx-auto flex items-center justify-center mb-4 ${
                message.type === "duplicate"
                  ? "bg-orange-100 text-orange-500"
                  : "bg-green-100 text-green-600"
              }`}
            >
              {message.type === "duplicate" ? (
                <span className="text-3xl font-bold">!</span>
              ) : (
                <span className="text-3xl font-bold">✓</span>
              )}
            </div>

            <h3 className="text-xl font-bold text-gray-900 mb-2">
              {message.type === "duplicate"
                ? "Already Added!"
                : "Successfully Added!"}
            </h3>

            <p className="text-sm text-gray-500 leading-6 mb-6">
              {message.text}
            </p>

            <button
              onClick={closeMessage}
              className="w-full bg-[#013F8C] hover:bg-[#012F69] text-white py-3 rounded-lg font-semibold transition"
            >
              Got it
            </button>
          </div>
        </div>
      )}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
