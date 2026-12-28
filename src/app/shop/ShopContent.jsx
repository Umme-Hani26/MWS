
"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";

import products from "@/data/products";
import ProductCard from "@/components/home/ProductCard";
import QuickViewModal from "@/components/home/QuickViewModal";

// BRAND MATCHING
const matchesBrand = (product, brand) => {
  if (!brand) return true;

  const name = product.name.toLowerCase().replace(/[^a-z0-9]/g, "");

  const brandRules = {
    Trylo: (name) => name.includes("trylo"),
    Juliyet: (name) =>
      name.includes("juliyet") || name.includes("juliet"),
    "Riza T-Fit": (name) =>
      name.includes("riza") && name.includes("tfit"),
    "Like Me Chicken": (name) =>
      name.includes("likeme") && name.includes("chicken"),
    "Like Me Solid": (name) =>
      name.includes("likeme") && name.includes("solid"),
    "Riza Super Fit": (name) =>
      name.includes("riza") && name.includes("superfit"),
    Guddi: (name) => name.includes("guddi"),
  };

  return brandRules[brand] ? brandRules[brand](name) : true;
};

export default function ShopContent() {
  const searchParams = useSearchParams();

  const [selectedCategory, setSelectedCategory] =
    useState("All Products");

  const [selectedBrand, setSelectedBrand] = useState("");
  const [selectedColors, setSelectedColors] = useState({});
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  const categories = ["All Products", "Indian Bras", "Panty"];

  // GET CATEGORY AND BRAND FROM URL
  useEffect(() => {
    const category = searchParams.get("category");
    const brand = searchParams.get("brand");

    if (category === "Indian Bras" || category === "Panty") {
      setSelectedCategory(category);
    } else {
      setSelectedCategory("All Products");
    }

    setSelectedBrand(brand || "");
    setQuickViewProduct(null);
  }, [searchParams]);

  // FILTER PRODUCTS
  const filteredProducts = products.filter((product) => {
    if (
      selectedCategory !== "All Products" &&
      product.category !== selectedCategory
    ) {
      return false;
    }

    if (selectedBrand && !matchesBrand(product, selectedBrand)) {
      return false;
    }

    return true;
  });

  // CHANGE CATEGORY
  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    setSelectedBrand("");
    setQuickViewProduct(null);
  };

  return (
    <main className="min-h-screen bg-[#FAF9F6] py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* PAGE HEADER */}
        <div className="text-center mb-10">
          <h1 className="text-3xl md:text-4xl font-serif text-gray-900">
            {selectedBrand
              ? `${selectedBrand} Bra Collection`
              : selectedCategory === "Indian Bras"
                ? "Indian Bra Collection"
                : selectedCategory === "Panty"
                  ? "Panty Collection"
                  : "All Products"}
          </h1>

          {selectedCategory === "All Products" && (
            <p className="text-sm text-gray-500 mt-3">
              Explore our beautiful collection.
            </p>
          )}

          {selectedBrand && (
            <button
              onClick={() => {
                setSelectedBrand("");
                setQuickViewProduct(null);
              }}
              className="text-sm text-[#013F8C] mt-4 underline"
            >
              View All Indian Bras
            </button>
          )}
        </div>

        {/* CATEGORY FILTER */}
        {selectedCategory === "All Products" && (
          <div className="flex flex-wrap justify-center gap-6 border-b border-gray-200 mb-8">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => handleCategoryChange(category)}
                className={`pb-3 text-sm border-b-2 transition ${
                  selectedCategory === category
                    ? "border-[#013F8C] text-[#013F8C]"
                    : "border-transparent text-gray-500 hover:text-[#013F8C]"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        )}

        {/* PRODUCT COUNT */}
        <p className="text-sm text-gray-500 mb-6">
          Showing {filteredProducts.length} products
        </p>

        {/* PRODUCT GRID */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-5 gap-y-10">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                selectedColor={selectedColors[product.id] ?? 0}
                onColorChange={(index) =>
                  setSelectedColors((prev) => ({
                    ...prev,
                    [product.id]: index,
                  }))
                }
                onQuickView={() => setQuickViewProduct(product)}
              />
            ))}
          </div>
        ) : (
          <p className="text-center text-gray-500 py-16">
            No products found.
          </p>
        )}
      </div>

      {/* QUICK VIEW */}
      {quickViewProduct && (
        <QuickViewModal
          product={quickViewProduct}
          initialColor={selectedColors[quickViewProduct.id] ?? 0}
          onClose={() => setQuickViewProduct(null)}
        />
      )}
    </main>
  );
}
