"use client";

import { useState } from "react";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";

import products from "@/data/products";
import ProductCard from "./ProductCard";
import QuickViewModal from "./QuickViewModal";

const PopularProducts = () => {
  const [activeCategory, setActiveCategory] = useState("Indian Bras");
  const [currentSlide, setCurrentSlide] = useState(0);

  const [selectedColors, setSelectedColors] = useState({});
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  // ==========================================
  // CATEGORY
  // ==========================================

  const categories = ["Indian Bras", "All Products"];

  // ==========================================
  // FILTER PRODUCTS
  // ==========================================

  const filteredProducts = products.filter(
    (product) => product.category === activeCategory,
  );

  // ==========================================
  // PRODUCTS PER SLIDE
  // ==========================================

  const productsPerSlide = 8;

  const totalSlides = Math.ceil(filteredProducts.length / productsPerSlide);

  // ==========================================
  // CATEGORY CHANGE
  // ==========================================

  const changeCategory = (category) => {
    setActiveCategory(category);
    setCurrentSlide(0);
  };

  // ==========================================
  // NEXT SLIDE
  // ==========================================

  const nextSlide = () => {
    if (totalSlides <= 1) return;

    setCurrentSlide((prev) => (prev === totalSlides - 1 ? 0 : prev + 1));
  };

  // ==========================================
  // PREVIOUS SLIDE
  // ==========================================

  const previousSlide = () => {
    if (totalSlides <= 1) return;

    setCurrentSlide((prev) => (prev === 0 ? totalSlides - 1 : prev - 1));
  };

  // ==========================================
  // QUICK VIEW
  // ==========================================

  const openQuickView = (product) => {
    setQuickViewProduct(product);
  };

  return (
    <section className="py-14">
      <div className="max-w-7xl mx-auto px-6">
        {/* =================================
            HEADER
        ================================= */}

        <div className="flex flex-col lg:flex-row lg:items-center justify-between border-b border-gray-200">
          {/* TITLE */}

          <h2 className="text-2xl md:text-3xl font-semibold text-[#013F8C] mb-8">
            Popular Products
          </h2>

          {/* RIGHT SIDE */}

          <div className="flex items-center justify-between lg:justify-end gap-6">
            {/* CATEGORIES */}

            <div className="flex items-center gap-6 sm:gap-8">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => changeCategory(category)}
                  className={`relative pb-4 text-sm whitespace-nowrap transition-colors duration-300 ${
                    activeCategory === category
                      ? "text-[#013F8C]"
                      : "text-gray-500 hover:text-[#013F8C]"
                  }`}
                >
                  {category}

                  {activeCategory === category && (
                    <span className="absolute left-0 bottom-0 w-full h-[2px] bg-[#013F8C]" />
                  )}
                </button>
              ))}
            </div>

            {/* ARROWS */}

            <div className="flex items-center gap-1 pb-2">
              <button
                onClick={previousSlide}
                disabled={totalSlides <= 1}
                className="
                  w-8 h-8
                  flex items-center justify-center
                  bg-gray-100
                  text-gray-700
                  hover:bg-[#013F8C]
                  hover:text-white
                  disabled:opacity-40
                  disabled:cursor-not-allowed
                  transition-all duration-300
                "
                aria-label="Previous products"
              >
                <IoIosArrowBack size={17} />
              </button>

              <button
                onClick={nextSlide}
                disabled={totalSlides <= 1}
                className="
                  w-8 h-8
                  flex items-center justify-center
                  bg-gray-100
                  text-gray-700
                  hover:bg-[#013F8C]
                  hover:text-white
                  disabled:opacity-40
                  disabled:cursor-not-allowed
                  transition-all duration-300
                "
                aria-label="Next products"
              >
                <IoIosArrowForward size={17} />
              </button>
            </div>
          </div>
        </div>

        {/* =================================
            PRODUCT SLIDER
        ================================= */}

        <div className="overflow-hidden mt-5">
          <div
            className="flex transition-transform duration-700 ease-in-out"
            style={{
              transform: `translateX(-${currentSlide * 100}%)`,
            }}
          >
            {Array.from({ length: totalSlides }).map((_, slideIndex) => {
              const slideProducts = filteredProducts.slice(
                slideIndex * productsPerSlide,
                slideIndex * productsPerSlide + productsPerSlide,
              );

              return (
                <div
                  key={slideIndex}
                  className="
                      min-w-full
                      grid
                      grid-cols-2
                      sm:grid-cols-2
                      md:grid-cols-4
                      gap-x-5
                      gap-y-12
                    "
                >
                  {slideProducts.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      selectedColor={selectedColors[product.id] ?? 0}
                      onColorChange={(index) => {
                        setSelectedColors((prev) => ({
                          ...prev,
                          [product.id]: index,
                        }));
                      }}
                      onQuickView={() => openQuickView(product)}
                    />
                  ))}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* ==========================================
          QUICK VIEW MODAL
      ========================================== */}

      {quickViewProduct && (
        <QuickViewModal
          product={quickViewProduct}
          initialColor={selectedColors[quickViewProduct.id] ?? 0}
          onClose={() => setQuickViewProduct(null)}
        />
      )}
    </section>
  );
};

export default PopularProducts;
