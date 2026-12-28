"use client";

import Image from "next/image";
import Link from "next/link";
import {
  FiTrash2,
  FiPlus,
  FiMinus,
  FiArrowLeft,
  FiShoppingBag,
  FiShield,
} from "react-icons/fi";
import { useCart } from "@/context/CartContext";

const CartPage = () => {
  const { cartItems, cartCount, cartTotal, removeFromCart, updateQuantity } =
    useCart();

  const shipping = 0;
  const total = cartTotal + shipping;

  return (
    <section className="min-h-screen bg-[#FAF9F6] py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}

        {cartItems.length === 0 ? (
          <div className="max-w-xl mx-auto bg-white p-10 sm:p-16 text-center">
            <FiShoppingBag size={45} className="mx-auto text-[#013F8C] mb-6" />

            <h2 className="text-2xl font-serif text-gray-800">
              Your bag is empty
            </h2>

            <p className="text-sm text-gray-500 mt-3">
              Discover something beautiful from our collection.
            </p>

            <Link
              href="/shop"
              className="inline-block mt-8 bg-[#013F8C] text-white px-9 py-3 text-sm tracking-wide hover:bg-[#012F69] transition"
            >
              CONTINUE SHOPPING
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
            {/* Product List */}
            <div className="lg:col-span-2">
              <div className="flex justify-between items-center border-b border-gray-200 pb-4 mb-5">
                <h2 className="text-lg font-serif text-gray-900">
                  Shopping Bag
                </h2>

                <span className="text-xs text-gray-500">{cartCount} ITEMS</span>
              </div>

              <div className="space-y-5">
                {cartItems.map((item) => (
                  <div
                    key={`${item.product.id}-${item.size}-${item.cup || "no-cup"}-${item.colorIndex}`}
                    className="bg-white p-4 sm:p-5 flex flex-col sm:flex-row gap-5 border border-gray-100"
                  >
                    {/* Product Image */}
                    <div className="relative w-full sm:w-36 h-40 bg-[#FAF9F6] shrink-0">
                      {item.image && (
                        <Image
                          src={item.image}
                          alt={item.product.name}
                          fill
                          unoptimized
                          className="object-contain p-3"
                        />
                      )}
                    </div>

                    {/* Product Details */}
                    <div className="flex-1 flex flex-col justify-between">
                      <div className="flex justify-between gap-3">
                        <div>
                          <h3 className="text-base font-medium text-gray-900">
                            {item.product.name}
                          </h3>

                          <p className="text-sm text-[#013F8C] font-semibold mt-2">
                            ৳{Number(item.price).toFixed(2)}
                          </p>
                        </div>

                        <button
                          onClick={() =>
                            removeFromCart(
                              item.product.id,
                              item.size,
                              item.colorIndex,
                              item.cup,
                            )
                          }
                          className="text-gray-400 hover:text-red-500 transition h-fit"
                          aria-label="Remove product"
                        >
                          <FiTrash2 size={17} />
                        </button>
                      </div>

                      {/* Selected Options */}
                      <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-gray-500 mt-4">
                        {item.size && (
                          <p>
                            Band:{" "}
                            <span className="text-gray-800">{item.size}</span>
                          </p>
                        )}

                        {item.cup && (
                          <p>
                            Cup:{" "}
                            <span className="text-gray-800">{item.cup}</span>
                          </p>
                        )}

                        {item.color && (
                          <p>
                            Color:{" "}
                            <span className="text-gray-800">{item.color}</span>
                          </p>
                        )}
                      </div>

                      {/* Quantity and Subtotal */}
                      <div className="flex justify-between items-center mt-5">
                        <div className="flex items-center border border-gray-200">
                          <button
                            onClick={() =>
                              updateQuantity(
                                item.product.id,
                                item.size,
                                item.colorIndex,
                                item.cup,
                                item.quantity - 1,
                              )
                            }
                            disabled={item.quantity <= 1}
                            className="w-9 h-9 flex items-center justify-center hover:bg-gray-50 disabled:opacity-30"
                            aria-label="Decrease quantity"
                          >
                            <FiMinus size={13} />
                          </button>

                          <span className="w-9 text-center text-sm">
                            {item.quantity}
                          </span>

                          <button
                            onClick={() =>
                              updateQuantity(
                                item.product.id,
                                item.size,
                                item.colorIndex,
                                item.cup,
                                item.quantity + 1,
                              )
                            }
                            className="w-9 h-9 flex items-center justify-center hover:bg-gray-50"
                            aria-label="Increase quantity"
                          >
                            <FiPlus size={13} />
                          </button>
                        </div>

                        <p className="font-semibold text-gray-900">
                          ৳{(Number(item.price) * item.quantity).toFixed(2)}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <Link
                href="/shop"
                className="inline-flex items-center gap-2 text-sm text-[#013F8C] mt-8 hover:underline"
              >
                <FiArrowLeft size={15} />
                Continue Shopping
              </Link>
            </div>

            {/* Order Summary */}
            <aside>
              <div className="bg-white border border-gray-100 p-6 sm:p-8 lg:sticky lg:top-8">
                <h2 className="text-xl font-serif text-gray-900 mb-7">
                  Order Summary
                </h2>

                <div className="space-y-5 text-sm">
                  <div className="flex justify-between text-gray-600">
                    <span>Subtotal ({cartCount} items)</span>
                    <span>৳{cartTotal.toFixed(2)}</span>
                  </div>

                  <div className="flex justify-between text-gray-600">
                    <span>Shipping</span>
                    <span className="text-green-600">Free</span>
                  </div>
                </div>

                <div className="border-t border-gray-200 my-7 pt-6">
                  <div className="flex justify-between items-center">
                    <span className="font-medium text-gray-900">Total</span>

                    <span className="text-xl font-semibold text-[#013F8C]">
                      ৳{total.toFixed(2)}
                    </span>
                  </div>
                </div>

                <Link
                  href="/checkout"
                  className="block w-full bg-[#013F8C] text-white py-4 text-center text-xs tracking-[2px] font-medium hover:bg-[#012F69] transition cursor-pointer"
                >
                  PROCEED TO CHECKOUT
                </Link>

                <div className="flex items-center justify-center gap-2 text-xs text-gray-500 mt-5">
                  <FiShield size={15} />
                  Secure Shopping Experience
                </div>
              </div>
            </aside>
          </div>
        )}
      </div>
    </section>
  );
};

export default CartPage;
