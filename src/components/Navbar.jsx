"use client";

import { useState } from "react";
import Link from "next/link";
import Container from "./Container";
import {
  FiSearch,
  FiUser,
  FiShoppingBag,
  FiChevronDown,
  FiX,
} from "react-icons/fi";
import Image from "next/image";
import { useCart } from "@/context/CartContext";
import products from "@/data/products";

const Navbar = () => {
  const { cartCount } = useCart();

  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const braBrands = [
    "Trylo",
    "Juliyet",
    "Riza T-Fit",
    "Like Me Chicken",
    "Like Me Solid",
    "Riza Super Fit",
    "Guddi",
  ];

  // Search Categories
  const categories = [
    {
      name: "All Products",
      href: "/shop",
    },
    {
      name: "Indian Bras",
      href: "/shop?category=Indian%20Bras",
    },
    {
      name: "Panty",
      href: "/shop?category=Panty",
    },
    {
      name: "New Arrivals",
      href: "/new-arrivals",
    },
  ];

  // Filter Categories
  const matchedCategories = categories.filter((category) =>
    category.name.toLowerCase().includes(searchQuery.trim().toLowerCase()),
  );

  // Filter Products
  const matchedProducts = products.filter((product) => {
    const query = searchQuery.trim().toLowerCase();

    const searchableText = [
      product.name,
      product.title,
      product.brand,
      product.category,
      product.description,
    ]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();

    return searchableText.includes(query);
  });

  const closeSearch = () => {
    setSearchQuery("");
    setIsSearchOpen(false);
  };

  return (
    <nav className="relative z-50 bg-white border-b border-gray-100">
      <Container>
        <div className="h-20 flex items-center justify-between">
          {/* LOGO */}
          <Link href="/" onClick={closeSearch}>
            <Image
              src="/mws.jpg"
              alt="MWS Logo"
              width={70}
              height={46}
              priority
            />
          </Link>

          {/* MENU */}
          <div className="hidden lg:flex items-center gap-8 text-sm text-gray-900 font-semibold">
            <Link href="/" className="hover:text-[#013F8C] transition">
              Home
            </Link>

            <Link href="/shop" className="hover:text-[#013F8C] transition">
              All Products
            </Link>

            {/* INDIAN BRAS DROPDOWN */}
            <div
              className="relative group h-20 flex items-center"
              onMouseEnter={() => setIsDropdownOpen(true)}
              onMouseLeave={() => setIsDropdownOpen(false)}
            >
              <Link
                href="/shop?category=Indian%20Bras"
                className="flex items-center gap-1 hover:text-[#013F8C] transition"
                onClick={() => setIsDropdownOpen(false)}
              >
                Indian Bras
                <FiChevronDown size={15} />
              </Link>

              {/* SUBMENU */}
              <div
                className={`
                  absolute top-full left-0 w-56 bg-white shadow-xl
                  border border-gray-100 py-2 transition-all duration-200
                  ${
                    isDropdownOpen
                      ? "opacity-100 visible translate-y-0"
                      : "opacity-0 invisible translate-y-2"
                  }
                `}
              >
                {braBrands.map((brand) => (
                  <Link
                    key={brand}
                    href={`/shop?category=Indian%20Bras&brand=${encodeURIComponent(brand)}`}
                    onClick={() => setIsDropdownOpen(false)}
                    className="block px-5 py-3 text-sm font-normal text-gray-700 hover:bg-[#FAF9F6] hover:text-[#013F8C] transition"
                  >
                    {brand} Bra
                  </Link>
                ))}
              </div>
            </div>

            <Link
              href="/shop?category=Panty"
              className="hover:text-[#013F8C] transition"
            >
              Panty
            </Link>

            <Link
              href="/new-arrivals"
              className="hover:text-[#013F8C] transition"
            >
              New Arrivals
            </Link>
          </div>

          {/* RIGHT ICONS */}
          <div className="flex items-center gap-5 text-xl text-gray-800">
            {/* SEARCH BUTTON */}
            <button
              type="button"
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className="hover:text-[#013F8C] transition"
              aria-label="Search"
            >
              {isSearchOpen ? <FiX /> : <FiSearch />}
            </button>

            <button
              className="hover:text-[#013F8C] transition"
              aria-label="Account"
            >
              <FiUser />
            </button>

            <Link
              href="/cart"
              className="relative hover:text-[#013F8C] transition"
            >
              <FiShoppingBag />

              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 min-w-4 h-4 px-1 rounded-full bg-[#013F8C] text-white text-[10px] flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>
        </div>
      </Container>

      {/* SEARCH PANEL */}
      {isSearchOpen && (
        <div className="absolute top-full left-0 w-full bg-white shadow-xl border-t border-gray-100 z-50">
          <Container>
            <div className="py-5">
              {/* SEARCH INPUT */}
              <div className="relative">
                <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-lg" />

                <input
                  type="text"
                  autoFocus
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search products, brands or categories..."
                  className="w-full border border-gray-200 rounded-md py-3 pl-12 pr-4 text-sm outline-none focus:border-[#013F8C]"
                />
              </div>

              {/* SEARCH RESULTS */}
              {searchQuery.trim() && (
                <div className="mt-5 max-h-80 overflow-y-auto">
                  {/* CATEGORIES */}
                  {matchedCategories.length > 0 && (
                    <div className="mb-5">
                      <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">
                        Categories
                      </h3>

                      <div className="flex flex-wrap gap-2">
                        {matchedCategories.map((category) => (
                          <Link
                            key={category.name}
                            href={category.href}
                            onClick={closeSearch}
                            className="px-4 py-2 text-sm bg-gray-50 border border-gray-200 rounded-md text-gray-700 hover:bg-[#013F8C] hover:text-white transition"
                          >
                            {category.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* PRODUCTS */}
                  {matchedProducts.length > 0 && (
                    <div>
                      <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">
                        Products
                      </h3>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {matchedProducts.slice(0, 8).map((product) => (
                          <Link
                            key={product.id}
                            href={`/product/${product.id}`}
                            onClick={closeSearch}
                            className="flex items-center gap-3 p-2 rounded-md hover:bg-gray-50 transition"
                          >
                            <div className="relative w-14 h-14 shrink-0 bg-gray-50 rounded overflow-hidden">
                              <Image
                                src={product.image || "/placeholder.png"}
                                alt={product.name || product.title || "Product"}
                                fill
                                sizes="56px"
                                className="object-contain p-1"
                              />
                            </div>

                            <div>
                              <p className="text-sm font-medium text-gray-800">
                                {product.name || product.title}
                              </p>

                              <p className="text-xs text-gray-500 mt-1">
                                {product.category}
                              </p>

                              {product.price && (
                                <p className="text-sm font-semibold text-[#013F8C] mt-1">
                                  ৳{product.price}
                                </p>
                              )}
                            </div>
                          </Link>
                        ))}
                      </div>

                      {matchedProducts.length > 8 && (
                        <p className="text-xs text-gray-400 mt-3">
                          Showing first 8 matching products.
                        </p>
                      )}
                    </div>
                  )}

                  {/* NO RESULTS */}
                  {matchedCategories.length === 0 &&
                    matchedProducts.length === 0 && (
                      <div className="text-center py-8">
                        <p className="text-gray-600 text-sm">
                          No products or categories found.
                        </p>

                        <p className="text-xs text-gray-400 mt-1">
                          Try searching with another name.
                        </p>
                      </div>
                    )}
                </div>
              )}

              {!searchQuery.trim() && (
                <p className="text-xs text-gray-400 mt-3">
                  Search by product name, brand or category.
                </p>
              )}
            </div>
          </Container>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
