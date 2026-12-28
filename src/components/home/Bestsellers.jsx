"use client";

import { useState } from "react";

import products from "@/data/products";
import ProductCard from "./ProductCard";
import QuickViewModal from "./QuickViewModal";

const Bestsellers = () => {
  const [selectedColors, setSelectedColors] = useState({});
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  // Four selected products with separate model images
  const bestsellerProducts = [
    {
      productId: 1,
      image: "/bestsellers/1.png",
      brand: "Riza",
    },
    {
      productId: 2,
      image: "/bestsellers/2.png",
      brand: "Trylo",
    },
    {
      productId: 7,
      image: "/bestsellers/3.png",
      brand: "Riza",
    },
    {
      productId: 4,
      image: "/bestsellers/4.png",
      brand: "Trylo",
    },
  ]
    .map((item) => ({
      ...item,
      product: products.find((product) => product.id === item.productId),
    }))
    .filter((item) => item.product);

  const openQuickView = (product) => {
    setQuickViewProduct(product);
  };

  return (
    <section className="bg-[#FAF9F6] py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4">
        {/* Title */}
        <h2 className="text-2xl md:text-3xl font-semibold text-[#013F8C] mb-8">
          Our Best Sellers
        </h2>

        {/* Product Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {bestsellerProducts.map(({ product, image, brand }) => (
            <ProductCard
              key={product.id}
              product={product}
              brand={brand}
              imageOverride={image}
              selectedColor={selectedColors[product.id] ?? 0}
              onColorChange={(index) => {
                setSelectedColors((prev) => ({
                  ...prev,
                  [product.id]: index,
                }));
              }}
              showColors={false}
              imageClassName="!p-0"
              onQuickView={() => openQuickView(product)}
            />
          ))}
        </div>
      </div>

      {/* Quick View Modal */}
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

export default Bestsellers;
