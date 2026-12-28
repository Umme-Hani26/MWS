"use client";

import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import { useState } from "react";
import Image from "next/image";
import ProductInformation from "./ProductInformation";

const QuickViewModal = ({ product, initialColor = 0, onClose }) => {
  const { addToCart } = useCart();
  const router = useRouter();

  const [quickViewColor, setQuickViewColor] = useState(initialColor);
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedCup, setSelectedCup] = useState("");

  if (!product) return null;

  const selectedImage =
    product.colors?.[quickViewColor]?.image || product.image;

  const selectedPrice =
    selectedSize && product.sizePrices
      ? product.sizePrices[selectedSize]
      : product.price;

  const totalPrice = selectedPrice * quantity;

  // VALIDATE PRODUCT OPTIONS
  const validateSelection = () => {
    if (!selectedSize) {
      alert("Please select a size first!");
      return false;
    }

    if (product.hasCupSizes && !selectedCup) {
      alert("Please select a cup size!");
      return false;
    }

    return true;
  };

  // ADD TO CART
  const handleAddToCart = () => {
    if (!validateSelection()) return;

    const added = addToCart(
      product,
      selectedSize,
      quickViewColor,
      quantity,
      selectedCup,
    );

    if (added) {
      onClose();
    }
  };

  // BUY NOW
  const handleBuyNow = () => {
    if (!validateSelection()) return;

    const added = addToCart(
      product,
      selectedSize,
      quickViewColor,
      quantity,
      selectedCup,
    );

    if (added) {
      onClose();
      router.push("/cart");
    }
  };

  return (
    <div
      className="fixed inset-0 z-[9999] bg-black/60 flex items-center justify-center p-4"
      onClick={onClose}
    >
      {/* MODAL */}
      <div
        className="relative w-full max-w-5xl max-h-[90vh] overflow-y-auto bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* CLOSE BUTTON */}
        <button
          onClick={onClose}
          className="absolute right-5 top-4 z-20 text-3xl text-gray-700 hover:text-black"
          aria-label="Close"
        >
          ×
        </button>

        {/* MODAL CONTENT */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-6 md:p-8">
          {/* LEFT SIDE */}
          <div>
            {/* MAIN IMAGE */}
            <div className="relative w-full h-[400px] md:h-[500px] border border-gray-200 bg-white">
              {selectedImage && (
                <Image
                  src={selectedImage}
                  alt={product.name}
                  fill
                  className="object-contain p-6"
                />
              )}
            </div>

            {/* IMAGE THUMBNAILS */}
            {product.colors?.length > 0 && (
              <div className="flex items-center gap-3 mt-4 overflow-x-auto">
                {product.colors.map((item, index) => {
                  const image =
                    typeof item === "string"
                      ? product.image
                      : item.image || product.image;

                  return (
                    <button
                      key={index}
                      onClick={() => setQuickViewColor(index)}
                      className={`relative w-20 h-20 shrink-0 border ${
                        quickViewColor === index
                          ? "border-[#013F8C]"
                          : "border-gray-200"
                      }`}
                    >
                      {image && (
                        <Image
                          src={image}
                          alt={`${product.name} ${index + 1}`}
                          fill
                          className="object-contain p-2"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* RIGHT SIDE */}
          <div className="flex flex-col justify-center">
            {/* PRODUCT NAME */}
            <h2 className="text-2xl md:text-3xl font-medium text-gray-900">
              {product.name}
            </h2>

            {/* PRICE */}
            <p className="text-2xl font-semibold text-[#013F8C] mt-3">
              ৳{totalPrice.toFixed(2)}
            </p>

            {/* PRODUCT INFORMATION */}
            <ProductInformation product={product} />

            {/* STOCK */}
            <div className="mt-5 text-sm">
              <span className="font-medium text-gray-800">
                Available In Stock:
              </span>
              <span className="text-green-600 ml-2">In Stock</span>
            </div>

            {/* SIZE + CUP SIZE + QUANTITY */}
            <div className="mt-6 flex flex-wrap items-end gap-4">
              {/* SIZE */}
              <div>
                <p className="text-sm font-medium text-gray-800 mb-3">Size</p>

                <div className="relative w-20">
                  <select
                    value={selectedSize}
                    onChange={(e) => setSelectedSize(e.target.value)}
                    className="w-full h-9 border border-gray-300 pl-2 pr-6 text-sm outline-none focus:border-[#013F8C] appearance-none"
                  >
                    <option value="">Select</option>

                    {product.hasNumericSizes
                      ? product.sizes?.map((size) => (
                          <option key={size} value={size}>
                            {size}
                          </option>
                        ))
                      : ["S", "M", "L", "XL", "XXL"].map((size) => (
                          <option key={size} value={size}>
                            {size}
                          </option>
                        ))}
                  </select>

                  {/* ARROW */}
                  <span className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none text-gray-600">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="m6 9 6 6 6-6" />
                    </svg>
                  </span>
                </div>
              </div>

              {/* CUP SIZE */}
              {product.hasCupSizes && (
                <div>
                  <p className="text-sm font-medium text-gray-800 mb-3">
                    Cup Size
                  </p>

                  <div className="flex items-center gap-2 h-9">
                    {product.cupSizes.map((cup) => (
                      <button
                        key={cup}
                        onClick={() => setSelectedCup(cup)}
                        className={`w-10 h-9 border text-sm transition ${
                          selectedCup === cup
                            ? "border-[#013F8C] bg-[#013F8C] text-white"
                            : "border-gray-300 text-gray-700 hover:border-[#013F8C]"
                        }`}
                      >
                        {cup}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* QUANTITY */}
              <div>
                <p className="text-sm font-medium text-gray-800 mb-3">
                  Quantity
                </p>

                <div className="flex items-center h-9 border border-gray-300">
                  <button
                    onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
                    className="w-8 h-full text-lg hover:bg-gray-100"
                  >
                    −
                  </button>

                  <span className="w-8 text-center text-sm">{quantity}</span>

                  <button
                    onClick={() => setQuantity((prev) => prev + 1)}
                    className="w-8 h-full text-lg hover:bg-gray-100"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

            {/* ADD TO CART + BUY NOW */}
            <div className="flex flex-wrap items-center gap-3 mt-7">
              <button
                onClick={handleAddToCart}
                className="h-11 px-5 bg-[#013F8C] text-white text-sm font-medium hover:bg-[#012f69] transition"
              >
                Add To Cart
              </button>

              <button
                onClick={handleBuyNow}
                className="h-11 px-5 border border-[#013F8C] text-[#013F8C] text-sm font-semibold hover:bg-[#013F8C] hover:text-white transition"
              >
                Buy Now
              </button>
            </div>

            {/* CATEGORY */}
            <div className="border-t border-gray-200 mt-6 pt-5">
              <p className="text-sm text-gray-500">
                Category:
                <span className="text-gray-800 ml-1">{product.category}</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuickViewModal;
