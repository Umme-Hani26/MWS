"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { FiCheckCircle, FiShoppingBag, FiPackage } from "react-icons/fi";

const OrderSuccessPage = () => {
  const [order] = useState(() => {
    try {
      const savedOrder = sessionStorage.getItem("mwsPendingOrder");
      return savedOrder ? JSON.parse(savedOrder) : null;
    } catch {
      return null;
    }
  });

  if (!order) {
    return (
      <div className="min-h-screen bg-[#FAF9F6] flex items-center justify-center px-4">
        <div className="bg-white max-w-md w-full p-8 text-center shadow-sm">
          <FiPackage className="text-5xl text-gray-300 mx-auto mb-5" />

          <h1 className="text-2xl font-serif text-gray-900 mb-3">
            No Order Found
          </h1>

          <p className="text-sm text-gray-500 mb-6">
            We couldn't find your order details. Please visit your cart to
            continue shopping.
          </p>

          <Link
            href="/cart"
            className="inline-block bg-[#013F8C] text-white px-7 py-3 text-xs tracking-widest hover:bg-[#012F69] transition"
          >
            GO TO CART
          </Link>
        </div>
      </div>
    );
  }

  const paymentLabels = {
    bank: "Bank Account",
    bkash: "bKash",
    nagad: "Nagad",
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] py-12 md:py-16 px-4">
      <div className="max-w-3xl mx-auto">
        {/* Success Message */}
        <div className="bg-white p-8 sm:p-12 text-center shadow-sm">
          <FiCheckCircle className="text-6xl text-green-600 mx-auto mb-5" />

          <h1 className="text-3xl md:text-4xl font-serif text-gray-900">
            Thank You!
          </h1>

          <p className="text-gray-500 text-sm mt-3">
            Your demo order has been placed successfully.
          </p>

          <div className="mt-6 inline-block bg-[#FAF9F6] px-6 py-4">
            <p className="text-xs text-gray-500 mb-1">Order ID</p>
            <p className="text-lg font-semibold text-[#013F8C]">
              {order.orderId}
            </p>
          </div>

          <p className="text-xs text-gray-400 mt-5">
            This is a frontend demo. Your order has not been saved to a database
            yet.
          </p>
        </div>

        {/* Order Details */}
        <div className="bg-white p-6 sm:p-8 mt-6 shadow-sm">
          <h2 className="text-lg font-semibold text-gray-900 mb-6">
            Order Details
          </h2>

          <div className="space-y-5">
            {order.items.map((item, index) => (
              <div
                key={`${item.productName}-${index}`}
                className="flex gap-4 border-b border-gray-100 pb-5"
              >
                <div className="relative w-20 h-24 bg-[#FAF9F6] shrink-0">
                  {item.image && (
                    <Image
                      src={item.image}
                      alt={item.productName}
                      fill
                      sizes="80px"
                      className="object-contain"
                      unoptimized
                    />
                  )}
                </div>

                <div className="flex-1">
                  <h3 className="text-sm font-medium text-gray-800">
                    {item.productName}
                  </h3>

                  {item.size && (
                    <p className="text-xs text-gray-500 mt-1">
                      Size: {item.size}
                    </p>
                  )}

                  {item.cup && (
                    <p className="text-xs text-gray-500">Cup: {item.cup}</p>
                  )}

                  <p className="text-xs text-gray-500 mt-1">
                    Quantity: {item.quantity}
                  </p>

                  <p className="text-sm font-semibold text-[#013F8C] mt-2">
                    ৳{(item.price * item.quantity).toLocaleString("en-BD")}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Price Details */}
          <div className="space-y-3 mt-6">
            <div className="flex justify-between text-sm text-gray-600">
              <span>Subtotal</span>
              <span>৳{order.subtotal.toLocaleString("en-BD")}</span>
            </div>

            <div className="flex justify-between text-sm text-gray-600">
              <span>Delivery Charge</span>
              <span className="text-green-600">Free</span>
            </div>

            <div className="border-t border-gray-200 pt-4 flex justify-between">
              <span className="font-semibold text-gray-900">Total</span>
              <span className="text-xl font-bold text-[#013F8C]">
                ৳{order.total.toLocaleString("en-BD")}
              </span>
            </div>
          </div>
        </div>

        {/* Customer Details */}
        <div className="bg-white p-6 sm:p-8 mt-6 shadow-sm">
          <h2 className="text-lg font-semibold text-gray-900 mb-5">
            Delivery Information
          </h2>

          <div className="space-y-3 text-sm">
            <p>
              <span className="text-gray-500">Name:</span>{" "}
              <span className="font-medium text-gray-800">
                {order.customer.fullName}
              </span>
            </p>

            <p>
              <span className="text-gray-500">Phone:</span>{" "}
              <span className="font-medium text-gray-800">
                {order.customer.phone}
              </span>
            </p>

            <p>
              <span className="text-gray-500">Address:</span>{" "}
              <span className="font-medium text-gray-800">
                {[
                  order.customer.address,
                  order.customer.area,
                  order.customer.district,
                  order.customer.division,
                ]
                  .filter(Boolean)
                  .join(", ")}
              </span>
            </p>

            <p>
              <span className="text-gray-500">Payment Method:</span>{" "}
              <span className="font-medium text-gray-800">
                {paymentLabels[order.paymentMethod]}
              </span>
            </p>

            <p>
              <span className="text-gray-500">Order Status:</span>{" "}
              <span className="font-medium text-amber-600">{order.status}</span>
            </p>
          </div>
        </div>

        {/* Continue Shopping */}
        <div className="text-center mt-8">
          <Link
            href="/shop"
            className="inline-flex items-center justify-center gap-2 bg-[#013F8C] text-white px-8 py-4 text-xs tracking-[2px] hover:bg-[#012F69] transition"
          >
            <FiShoppingBag />
            CONTINUE SHOPPING
          </Link>
        </div>
      </div>
    </div>
  );
};

export default OrderSuccessPage;
