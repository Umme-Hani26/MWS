"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import products from "@/data/products";
import ProductInformation from "@/components/home/ProductInformation";

const ProductDetailsPage = () => {
  const params = useParams();
  const router = useRouter();

  const { addToCart } = useCart();

  const sliderRef = useRef(null);

  // FIND CURRENT PRODUCT
  const product = products.find(
    (item) => String(item.id) === String(params.id),
  );

  // ALL PRODUCTS EXCEPT CURRENT PRODUCT
  const relatedProducts = products.filter(
    (item) => String(item.id) !== String(product?.id),
  );

  // SLOW AUTO SLIDER
  useEffect(() => {
    if (relatedProducts.length <= 1) return;

    const slider = sliderRef.current;

    if (!slider) return;

    const interval = setInterval(() => {
      const isAtEnd =
        slider.scrollLeft + slider.clientWidth >= slider.scrollWidth - 10;

      if (isAtEnd) {
        slider.scrollTo({
          left: 0,
          behavior: "smooth",
        });
      } else {
        slider.scrollBy({
          left: slider.clientWidth,
          behavior: "smooth",
        });
      }
    }, 6000);

    return () => clearInterval(interval);
  }, [relatedProducts.length]);

  // SLIDER ARROW FUNCTIONS
  const handleSlideLeft = () => {
    sliderRef.current?.scrollBy({
      left: -sliderRef.current.clientWidth,
      behavior: "smooth",
    });
  };

  const handleSlideRight = () => {
    sliderRef.current?.scrollBy({
      left: sliderRef.current.clientWidth,
      behavior: "smooth",
    });
  };

  // PRODUCT STATES
  const [selectedColor, setSelectedColor] = useState(0);
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedCup, setSelectedCup] = useState("");
  const [quantity, setQuantity] = useState(1);

  // REVIEW STATES
  const [isReviewOpen, setIsReviewOpen] = useState(false);
  const [selectedRating, setSelectedRating] = useState(0);

  if (!product) {
    return (
      <main className="min-h-screen flex flex-col items-center justify-center bg-white">
        <h1 className="text-2xl font-semibold text-gray-800">
          Product Not Found
        </h1>

        <button
          onClick={() => router.push("/shop")}
          className="mt-5 bg-[#013F8C] text-white px-6 py-3"
        >
          Back to Shop
        </button>
      </main>
    );
  }

  const isPanty = product.category === "Panty";
  const hasSizes = product.sizes?.length > 0;
  const hasCupSizes = product.hasCupSizes === true;

  const selectedColorItem = product.colors?.[selectedColor];

  const selectedImage =
    (typeof selectedColorItem === "object" ? selectedColorItem?.image : null) ||
    product.image;

  const selectedPrice =
    selectedSize && product.sizePrices
      ? (product.sizePrices[selectedSize] ?? product.price)
      : product.price;

  const totalPrice = selectedPrice * quantity;

  // VALIDATE PRODUCT SELECTION
  const validateSelection = () => {
    if (!isPanty && !selectedSize) {
      alert("Please select a size first!");
      return false;
    }

    if (hasCupSizes && !selectedCup) {
      alert("Please select a cup size!");
      return false;
    }

    return true;
  };

  // ADD TO CART
  const handleAddToCart = () => {
    if (!validateSelection()) return;

    const cartSize = isPanty ? "Free Size" : selectedSize;

    const added = addToCart(
      product,
      cartSize,
      selectedColor,
      quantity,
      selectedCup,
    );

    if (added) {
      alert("Product added to cart successfully!");
    }
  };

  // BUY NOW
  const handleBuyNow = () => {
    if (!validateSelection()) return;

    const cartSize = isPanty ? "Free Size" : selectedSize;

    const added = addToCart(
      product,
      cartSize,
      selectedColor,
      quantity,
      selectedCup,
    );

    if (added) {
      router.push("/cart");
    }
  };

  // SUBMIT REVIEW
  const handleReviewSubmit = (e) => {
    e.preventDefault();

    if (selectedRating === 0) {
      alert("Please select a star rating!");
      return;
    }

    alert("Thank you for your rating!");

    setIsReviewOpen(false);
    setSelectedRating(0);
  };

  return (
    <main className="min-h-screen bg-white py-8 md:py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* PRODUCT DETAILS */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-8">
          {/* LEFT SIDE - PRODUCT IMAGES */}
          <div>
            {/* MAIN IMAGE */}
            <div className="relative w-full h-[400px] md:h-[500px] border border-gray-200 bg-white overflow-hidden group">
              {selectedImage && (
                <Image
                  src={selectedImage}
                  alt={product.name}
                  fill
                  priority
                  className="object-contain p-6 transition-transform duration-700 ease-in-out group-hover:scale-125 cursor-zoom-in"
                />
              )}
            </div>

            {/* IMAGE THUMBNAILS */}
            {product.colors?.length > 0 && (
              <div className="flex items-center gap-3 mt-4 overflow-x-auto pb-2">
                {product.colors.map((item, index) => {
                  const image =
                    typeof item === "string"
                      ? product.image
                      : item.image || product.image;

                  return (
                    <button
                      key={index}
                      onClick={() => setSelectedColor(index)}
                      className={`relative w-20 h-20 shrink-0 border ${
                        selectedColor === index
                          ? "border-[#013F8C] border-2"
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

          {/* RIGHT SIDE - PRODUCT INFORMATION */}
          <div className="flex flex-col justify-center">
            {/* PRODUCT NAME */}
            <h1 className="text-2xl md:text-3xl font-medium text-gray-900">
              {product.name}
            </h1>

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
              {!isPanty && (
                <div>
                  <p className="text-sm font-medium text-gray-800 mb-3">Size</p>

                  <div className="relative w-20">
                    <select
                      value={selectedSize}
                      onChange={(e) => setSelectedSize(e.target.value)}
                      className="w-full h-9 border border-gray-300 pl-2 pr-6 text-sm outline-none focus:border-[#013F8C] appearance-none"
                    >
                      <option value="">Select</option>

                      {hasSizes
                        ? product.sizes.map((size) => (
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

                    <span className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none text-gray-600">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path d="m6 9 6 6 6-6" />
                      </svg>
                    </span>
                  </div>
                </div>
              )}

              {/* FREE SIZE */}
              {isPanty && (
                <div>
                  <p className="text-sm font-medium text-gray-800 mb-3">Size</p>

                  <div className="h-9 border border-gray-300 px-3 flex items-center text-sm">
                    Free Size
                  </div>
                </div>
              )}

              {/* CUP SIZE */}
              {hasCupSizes && (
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

        {/* CUSTOMER REVIEWS */}
        <section className="mt-16 border-t border-gray-200 pt-10 pb-12">
          <div className="text-center">
            <h2 className="text-xl md:text-2xl font-medium text-gray-900">
              Customer Reviews
            </h2>

            <p className="text-gray-600 mt-5">Be the first to write a review</p>

            <button
              onClick={() => {
                setSelectedRating(0);
                setIsReviewOpen(true);
              }}
              className="mt-4 px-6 py-2.5 bg-[#013F8C] text-white text-sm tracking-[3px] rounded-lg hover:bg-[#012f69] transition"
            >
              WRITE A REVIEW
            </button>
          </div>
        </section>

        {/* WRITE A REVIEW POPUP */}
        {isReviewOpen && (
          <div
            className="fixed inset-0 z-[100] bg-black/50 flex items-center justify-center p-4"
            onClick={() => setIsReviewOpen(false)}
          >
            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby="review-modal-title"
              className="relative w-full max-w-lg bg-white rounded-lg shadow-xl p-6 md:p-8"
              onClick={(e) => e.stopPropagation()}
            >
              {/* CLOSE BUTTON */}
              <button
                type="button"
                onClick={() => setIsReviewOpen(false)}
                className="absolute top-4 right-4 text-2xl text-gray-500 hover:text-[#013F8C]"
                aria-label="Close review popup"
              >
                &times;
              </button>

              {/* POPUP TITLE */}
              <h2
                id="review-modal-title"
                className="text-xl md:text-2xl font-medium text-gray-900 pr-6"
              >
                How would you rate this product?
              </h2>

              <p className="text-sm text-gray-600 mt-2">
                We would love it if you would share a bit about your experience.
              </p>

              {/* PRODUCT IMAGE + NAME */}
              <div className="flex items-center gap-4 mt-6 pb-5 border-b border-gray-200">
                <div className="relative w-24 h-28 shrink-0 bg-gray-50">
                  {selectedImage && (
                    <Image
                      src={selectedImage}
                      alt={product.name}
                      fill
                      className="object-contain p-2"
                    />
                  )}
                </div>

                <div>
                  <h3 className="font-medium text-gray-900">{product.name}</h3>
                </div>
              </div>

              {/* STAR RATING FORM */}
              <form onSubmit={handleReviewSubmit} className="mt-6">
                <p className="text-sm font-medium text-gray-800 mb-3">
                  Your rating
                </p>

                <div className="flex items-center justify-center gap-3 mb-7">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setSelectedRating(star)}
                      aria-label={`Rate ${star} out of 5 stars`}
                      aria-pressed={selectedRating === star}
                      className={`text-4xl transition ${
                        star <= selectedRating
                          ? "text-[#013F8C]"
                          : "text-gray-300"
                      } hover:text-[#013F8C]`}
                    >
                      ★
                    </button>
                  ))}
                </div>

                {/* SUBMIT BUTTON */}
                <button
                  type="submit"
                  className="w-full py-3 bg-[#013F8C] text-white text-sm font-medium hover:bg-[#012f69] transition"
                >
                  SUBMIT RATING
                </button>
              </form>
            </div>
          </div>
        )}

        {/* YOU MAY ALSO LIKE - ALL CATEGORIES */}
        {relatedProducts.length > 0 && (
          <section className="mt-10 border-t border-gray-200 pt-10">
            {/* HEADING + ARROWS */}
            <div className="flex items-center justify-between mb-7">
              <div>
                <h2 className="text-2xl md:text-3xl font-serif text-gray-900">
                  You May Also Like
                </h2>

                <p className="text-sm text-gray-500 mt-2">
                  Explore more products you might like
                </p>
              </div>

              {/* SLIDER ARROWS */}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleSlideLeft}
                  aria-label="Previous products"
                  className="w-10 h-10 flex items-center justify-center border border-gray-300 text-gray-700 hover:bg-[#013F8C] hover:text-white hover:border-[#013F8C] transition"
                >
                  &#8592;
                </button>

                <button
                  type="button"
                  onClick={handleSlideRight}
                  aria-label="Next products"
                  className="w-10 h-10 flex items-center justify-center border border-gray-300 text-gray-700 hover:bg-[#013F8C] hover:text-white hover:border-[#013F8C] transition"
                >
                  &#8594;
                </button>
              </div>
            </div>

            {/* AUTO SLIDER */}
            <div
              ref={sliderRef}
              className="flex gap-4 md:gap-6 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-4"
              style={{
                scrollbarWidth: "none",
                msOverflowStyle: "none",
              }}
            >
              {relatedProducts.map((item) => {
                const firstColor = item.colors?.[0];

                const image =
                  (typeof firstColor === "object" ? firstColor?.image : null) ||
                  item.image;

                return (
                  <div
                    key={item.id}
                    className="min-w-[48%] md:min-w-[23%] snap-start"
                  >
                    <Link href={`/product/${item.id}`} className="block group">
                      <div className="relative aspect-[0.9/1] border border-gray-200 bg-white overflow-hidden">
                        {image && (
                          <Image
                            src={image}
                            alt={item.name}
                            fill
                            className="object-contain p-4 transition-transform duration-500 group-hover:scale-105"
                          />
                        )}
                      </div>

                      <div className="text-center">
                        <h3 className="text-sm text-gray-700 mt-3 group-hover:text-[#013F8C] transition-colors">
                          {item.name}
                        </h3>

                        <p className="text-sm text-[#013F8C] font-medium mt-1">
                          ৳{Number(item.price).toFixed(2)}
                        </p>
                      </div>
                    </Link>
                  </div>
                );
              })}
            </div>
          </section>
        )}
      </div>
    </main>
  );
};

export default ProductDetailsPage;
