"use client";

import Image from "next/image";
import Link from "next/link";
import { FiShoppingCart, FiEye } from "react-icons/fi";

const ProductCard = ({
  product,
  selectedColor = 0,
  onColorChange,
  onQuickView,
  brand = "",
  imageOverride,
  showColors = true,
  imageClassName = "",
}) => {
  const selectedImage =
    imageOverride || product.colors?.[selectedColor]?.image || product.image;

  const productDetailsLink = brand
    ? `/product/${product.id}?brand=${encodeURIComponent(brand)}`
    : `/product/${product.id}`;

  return (
    <div className="group">
      <div className="relative aspect-[0.9/1] border border-gray-200 overflow-hidden bg-white">
        <Link href={productDetailsLink} className="block w-full h-full">
          {selectedImage && (
            <Image
              src={selectedImage}
              alt={product.name}
              fill
              sizes="(max-width: 768px) 50vw, 25vw"
              className={`object-contain p-4 transition-transform duration-500 group-hover:scale-105 ${imageClassName}`}
            />
          )}
        </Link>

        {/* Hover Overlay */}
        <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

        {/* Cart and Eye Icons */}
        <div className="absolute inset-0 flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none">
          <button
            onClick={onQuickView}
            className="w-10 h-10 rounded-full bg-white text-gray-700 flex items-center justify-center shadow-md hover:bg-[#013F8C] hover:text-white transition-all duration-300 pointer-events-auto"
            aria-label="Add to cart"
          >
            <FiShoppingCart size={18} />
          </button>

          <button
            onClick={onQuickView}
            className="w-10 h-10 rounded-full bg-white text-gray-700 flex items-center justify-center shadow-md hover:bg-[#013F8C] hover:text-white transition-all duration-300 pointer-events-auto"
            aria-label="Quick view"
          >
            <FiEye size={18} />
          </button>
        </div>
      </div>

      {/* Product Information */}
      <div className="text-center">
        <Link href={productDetailsLink}>
          <h3 className="text-sm text-gray-700 mt-3 hover:text-[#013F8C] transition-colors duration-300">
            {product.name}
          </h3>
        </Link>

        <p className="text-sm text-[#013F8C] font-medium mt-1">
          ৳{product.price.toFixed(2)}
        </p>

        {showColors && product.colors?.length > 0 && (
          <div className="flex items-center justify-center gap-2 mt-3">
            {product.colors.map((item, index) => {
              const color = typeof item === "string" ? item : item.color;

              return (
                <button
                  key={index}
                  onClick={() => onColorChange?.(index)}
                  className={`w-4 h-4 rounded-full border border-gray-300 hover:scale-125 transition-all duration-200 ${
                    selectedColor === index
                      ? "ring-2 ring-[#013F8C] ring-offset-1"
                      : ""
                  }`}
                  style={{ backgroundColor: color }}
                  aria-label={`Select color ${index + 1}`}
                />
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductCard;
