"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  FiArrowLeft,
  FiCheckCircle,
  FiLock,
  FiShoppingBag,
} from "react-icons/fi";
import bd from "bangladesh-geojson";
import { useCart } from "@/context/CartContext";

const CheckoutPage = () => {
  const router = useRouter();

  const { cartItems, cartCount, cartTotal } = useCart();

  const shipping = 0;
  const total = cartTotal + shipping;

  // Bangladesh location data
  const divisions = bd.getDivisions();
  console.log("Total Divisions:", divisions.length);
  console.log("Total Districts:", bd.getDistricts().length);
  console.log("Total Upazilas:", bd.getUpazilas().length);

  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    division: "",
    district: "",
    area: "",
    address: "",
    paymentMethod: "bank",
  });

  const [error, setError] = useState("");

  // Get districts based on selected division
  const districts = formData.division
    ? bd.getDistrictsByDivision(formData.division)
    : [];

  // Get upazilas based on selected district
  const upazilas = formData.district
    ? bd.getUpazilasByDistrict(formData.district)
    : [];

  // Find selected location names
  const selectedDivision = divisions.find(
    (item) => String(item.id) === formData.division,
  );

  const selectedDistrict = districts.find(
    (item) => String(item.id) === formData.district,
  );

  const selectedArea = upazilas.find(
    (item) => String(item.id) === formData.area,
  );

  // Handle normal inputs
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Handle division selection
  const handleDivisionChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      division: e.target.value,
      district: "",
      area: "",
    }));
  };

  // Handle district selection
  const handleDistrictChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      district: e.target.value,
      area: "",
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (cartItems.length === 0) {
      setError("Your cart is empty.");
      return;
    }

    if (!/^01[0-9]{9}$/.test(formData.phone)) {
      setError("Please enter a valid 11-digit Bangladeshi phone number.");
      return;
    }

    if (!selectedDivision || !selectedDistrict || !selectedArea) {
      setError("Please select your complete delivery location.");
      return;
    }

    const order = {
      orderId: `MWS-${Date.now()}`,

      customer: {
        fullName: formData.fullName,
        phone: formData.phone,
        email: formData.email,

        division: selectedDivision.name,
        divisionBn: selectedDivision.bn_name,
        divisionId: formData.division,

        district: selectedDistrict.name,
        districtBn: selectedDistrict.bn_name,
        districtId: formData.district,

        area: selectedArea.name,
        areaBn: selectedArea.bn_name,
        areaId: formData.area,

        address: formData.address,
      },

      items: cartItems.map((item) => ({
        productName: item.product?.name || item.product?.title || "Product",
        image: item.image || item.product?.image || "",
        price: item.price,
        quantity: item.quantity,
        size: item.size || "",
        cup: item.cup || "",
        color: item.color || "",
      })),

      itemCount: cartCount,
      subtotal: cartTotal,
      shipping,
      total,
      paymentMethod: formData.paymentMethod,
      status: "Pending",
      createdAt: new Date().toISOString(),
    };

    // Frontend demo only: this does not save the order to a database.
    sessionStorage.setItem("mwsPendingOrder", JSON.stringify(order));

    router.push("/order-success");
  };

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-[#FAF9F6] flex items-center justify-center px-4">
        <div className="bg-white max-w-md w-full p-8 text-center shadow-sm">
          <FiShoppingBag className="text-5xl text-gray-300 mx-auto mb-5" />

          <h2 className="text-2xl font-serif text-gray-900 mb-3">
            Your cart is empty
          </h2>

          <p className="text-sm text-gray-500 mb-6">
            Please add some products to your cart before checkout.
          </p>

          <Link
            href="/shop"
            className="inline-block bg-[#013F8C] text-white px-7 py-3 text-xs tracking-widest hover:bg-[#012F69] transition"
          >
            CONTINUE SHOPPING
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF9F6] py-10 md:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Heading */}
        <div className="mb-8">
          <Link
            href="/cart"
            className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-[#013F8C] transition mb-5"
          >
            <FiArrowLeft />
            Back to Cart
          </Link>

          <h1 className="text-3xl md:text-4xl font-serif text-gray-900">
            Checkout
          </h1>

          <p className="text-sm text-gray-500 mt-2">
            Complete your information to place your order.
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Side: Checkout Form */}
            <div className="lg:col-span-2 space-y-6">
              {/* Customer Information */}
              <div className="bg-white p-5 sm:p-7 shadow-sm">
                <div className="flex items-center gap-3 mb-6">
                  <span className="w-8 h-8 flex items-center justify-center bg-[#013F8C] text-white text-sm">
                    1
                  </span>

                  <h2 className="text-lg font-semibold text-gray-900">
                    Customer Information
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="sm:col-span-2">
                    <label className="block text-sm text-gray-700 mb-2">
                      Full Name <span className="text-red-500">*</span>
                    </label>

                    <input
                      type="text"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleChange}
                      placeholder="Enter your full name"
                      required
                      className="w-full border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#013F8C] transition"
                    />
                  </div>

                  <div>
                    <label className="block text-sm text-gray-700 mb-2">
                      Phone Number <span className="text-red-500">*</span>
                    </label>

                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="01XXXXXXXXX"
                      maxLength={11}
                      required
                      className="w-full border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#013F8C] transition"
                    />
                  </div>

                  <div>
                    <label className="block text-sm text-gray-700 mb-2">
                      Email Address
                    </label>

                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Enter your email (optional)"
                      className="w-full border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#013F8C] transition"
                    />
                  </div>
                </div>

                <p className="text-xs text-gray-400 mt-5">
                  You can place your order without creating an account.
                </p>
              </div>

              {/* Delivery Address */}
              <div className="bg-white p-5 sm:p-7 shadow-sm">
                <div className="flex items-center gap-3 mb-6">
                  <span className="w-8 h-8 flex items-center justify-center bg-[#013F8C] text-white text-sm">
                    2
                  </span>

                  <h2 className="text-lg font-semibold text-gray-900">
                    Delivery Address
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Division */}
                  <div>
                    <label className="block text-sm text-gray-700 mb-2">
                      Division <span className="text-red-500">*</span>
                    </label>

                    <select
                      name="division"
                      value={formData.division}
                      onChange={handleDivisionChange}
                      required
                      className="w-full border border-gray-200 px-4 py-3 text-sm bg-white outline-none focus:border-[#013F8C]"
                    >
                      <option value="">Select Division</option>

                      {divisions.map((division) => (
                        <option key={division.id} value={String(division.id)}>
                          {division.name} ({division.bn_name})
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* District */}
                  <div>
                    <label className="block text-sm text-gray-700 mb-2">
                      District <span className="text-red-500">*</span>
                    </label>

                    <select
                      name="district"
                      value={formData.district}
                      onChange={handleDistrictChange}
                      required
                      disabled={!formData.division}
                      className="w-full border border-gray-200 px-4 py-3 text-sm bg-white outline-none focus:border-[#013F8C] disabled:bg-gray-100 disabled:cursor-not-allowed"
                    >
                      <option value="">Select District</option>

                      {districts.map((district) => (
                        <option key={district.id} value={String(district.id)}>
                          {district.name} ({district.bn_name})
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Thana / Upazila */}
                  <div className="sm:col-span-2">
                    <label className="block text-sm text-gray-700 mb-2">
                      Thana / Upazila <span className="text-red-500">*</span>
                    </label>

                    <select
                      name="area"
                      value={formData.area}
                      onChange={handleChange}
                      required
                      disabled={!formData.district}
                      className="w-full border border-gray-200 px-4 py-3 text-sm bg-white outline-none focus:border-[#013F8C] disabled:bg-gray-100 disabled:cursor-not-allowed"
                    >
                      <option value="">Select Thana / Upazila</option>

                      {upazilas.map((upazila) => (
                        <option key={upazila.id} value={String(upazila.id)}>
                          {upazila.name} ({upazila.bn_name})
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Full Address */}
                  <div className="sm:col-span-2">
                    <label className="block text-sm text-gray-700 mb-2">
                      Full Address <span className="text-red-500">*</span>
                    </label>

                    <textarea
                      name="address"
                      value={formData.address}
                      onChange={handleChange}
                      placeholder="House number, road number, apartment, landmark..."
                      rows={4}
                      required
                      className="w-full border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#013F8C] resize-none"
                    />
                  </div>
                </div>
              </div>

              {/* Payment Method */}
              <div className="bg-white p-5 sm:p-7 shadow-sm">
                <div className="flex items-center gap-3 mb-6">
                  <span className="w-8 h-8 flex items-center justify-center bg-[#013F8C] text-white text-sm">
                    3
                  </span>

                  <h2 className="text-lg font-semibold text-gray-900">
                    Payment Method
                  </h2>
                </div>

                {/* Horizontal Tabs */}
                <div className="grid grid-cols-4 border-b border-gray-200">
                  <button
                    type="button"
                    onClick={() =>
                      setFormData((prev) => ({ ...prev, paymentMethod: "cod" }))
                    }
                    className={`py-3 text-xs sm:text-sm font-semibold border-b-2 transition ${
                      formData.paymentMethod === "cod"
                        ? "border-[#013F8C] text-[#013F8C] bg-blue-50"
                        : "border-transparent text-gray-500 hover:text-[#013F8C]"
                    }`}
                  >
                   Cash on Delivery
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setFormData((prev) => ({
                        ...prev,
                        paymentMethod: "bkash",
                      }))
                    }
                    className={`py-3 text-xs sm:text-sm font-semibold border-b-2 transition ${
                      formData.paymentMethod === "bkash"
                        ? "border-[#D12053] text-[#D12053] bg-pink-50"
                        : "border-transparent text-gray-500 hover:text-[#D12053]"
                    }`}
                  >
                    bKash
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setFormData((prev) => ({
                        ...prev,
                        paymentMethod: "nagad",
                      }))
                    }
                    className={`py-3 text-xs sm:text-sm font-semibold border-b-2 transition ${
                      formData.paymentMethod === "nagad"
                        ? "border-[#F28C00] text-[#F28C00] bg-orange-50"
                        : "border-transparent text-gray-500 hover:text-[#F28C00]"
                    }`}
                  >
                    Nagad
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setFormData((prev) => ({
                        ...prev,
                        paymentMethod: "bank",
                      }))
                    }
                    className={`py-3 text-xs sm:text-sm font-semibold border-b-2 transition ${
                      formData.paymentMethod === "bank"
                        ? "border-[#013F8C] text-[#013F8C] bg-blue-50"
                        : "border-transparent text-gray-500 hover:text-[#013F8C]"
                    }`}
                  >
                    Bank
                  </button>
                </div>

                {/* Active Tab Content */}
                <div className="border border-gray-200 border-t-0 p-4 sm:p-5 min-h-[160px]">
                  {/* COD */}
                  {formData.paymentMethod === "cod" && (
                    <div>
                      <h3 className="text-sm font-semibold text-gray-800 mb-2">
                        Cash on Delivery
                      </h3>

                      <p className="text-sm text-gray-500 leading-6 mb-4">
                        Pay cash when your order is delivered to your doorstep.
                      </p>

                      <button
                        type="submit"
                        className="bg-[#013F8C] hover:bg-[#012F69] text-white px-6 py-3 text-xs font-semibold tracking-wider transition"
                      >
                        CONFIRM ORDER
                      </button>
                    </div>
                  )}

                  {/* bKash */}
                  {formData.paymentMethod === "bkash" && (
                    <div>
                      <h3 className="text-sm font-semibold text-[#D12053] mb-2">
                        Pay with bKash
                      </h3>

                      <p className="text-sm text-gray-500 leading-6 mb-4">
                        Complete your payment using bKash.
                      </p>

                      <button
                        type="submit"
                        className="bg-[#D12053] hover:bg-[#B51B46] text-white px-6 py-3 text-xs font-semibold tracking-wider transition"
                      >
                        PAY NOW
                      </button>
                    </div>
                  )}

                  {/* Nagad */}
                  {formData.paymentMethod === "nagad" && (
                    <div>
                      <h3 className="text-sm font-semibold text-[#F28C00] mb-2">
                        Pay with Nagad
                      </h3>

                      <p className="text-sm text-gray-500 leading-6 mb-4">
                        Complete your payment using Nagad.
                      </p>

                      <button
                        type="submit"
                        className="bg-[#F28C00] hover:bg-[#D97900] text-white px-6 py-3 text-xs font-semibold tracking-wider transition"
                      >
                        PAY NOW
                      </button>
                    </div>
                  )}

                  {/* Bank */}
                  {formData.paymentMethod === "bank" && (
                    <div>
                      <h3 className="text-sm font-semibold text-[#013F8C] mb-2">
                        Bank Transfer
                      </h3>

                      <p className="text-sm text-gray-500 leading-6 mb-4">
                        Pay directly through bank transfer.
                      </p>

                      <button
                        type="submit"
                        className="bg-[#013F8C] hover:bg-[#012F69] text-white px-6 py-3 text-xs font-semibold tracking-wider transition"
                      >
                        PAY NOW
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Right Side: Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white p-5 sm:p-6 shadow-sm lg:sticky lg:top-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-6">
                  Order Summary
                </h2>

                <div className="space-y-5 max-h-[400px] overflow-y-auto pr-1">
                  {cartItems.map((item, index) => (
                    <div
                      key={`${item.product?.id}-${item.size}-${item.colorIndex}-${index}`}
                      className="flex gap-4"
                    >
                      <div className="relative w-20 h-24 bg-[#FAF9F6] shrink-0">
                        {item.image && (
                          <Image
                            src={item.image}
                            alt={
                              item.product?.name ||
                              item.product?.title ||
                              "Product"
                            }
                            fill
                            sizes="80px"
                            className="object-contain"
                            unoptimized
                          />
                        )}

                        <span className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-[#013F8C] text-white text-[10px] flex items-center justify-center">
                          {item.quantity}
                        </span>
                      </div>

                      <div className="flex-1 min-w-0">
                        <h3 className="text-sm font-medium text-gray-800 line-clamp-2">
                          {item.product?.name ||
                            item.product?.title ||
                            "Product"}
                        </h3>

                        {item.size && (
                          <p className="text-xs text-gray-500 mt-1">
                            Size: {item.size}
                          </p>
                        )}

                        {item.cup && (
                          <p className="text-xs text-gray-500">
                            Cup: {item.cup}
                          </p>
                        )}

                        <p className="text-sm font-semibold text-[#013F8C] mt-2">
                          ৳
                          {(item.price * item.quantity).toLocaleString("en-BD")}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="border-t border-gray-200 mt-6 pt-5 space-y-3">
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>Subtotal ({cartCount} items)</span>
                    <span>৳{cartTotal.toLocaleString("en-BD")}</span>
                  </div>

                  <div className="flex justify-between text-sm text-gray-600">
                    <span>Delivery Charge</span>
                    <span className="text-green-600 font-medium">Free</span>
                  </div>

                  <div className="border-t border-gray-200 pt-4 flex justify-between items-center">
                    <span className="font-semibold text-gray-900">Total</span>

                    <span className="text-xl font-bold text-[#013F8C]">
                      ৳{total.toLocaleString("en-BD")}
                    </span>
                  </div>
                </div>

                {error && (
                  <p className="mt-5 text-sm text-red-600 bg-red-50 p-3">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full mt-6 bg-[#013F8C] text-white py-4 text-xs tracking-[2px] font-semibold hover:bg-[#012F69] transition"
                >
                  PLACE ORDER
                </button>

                <div className="flex items-center justify-center gap-2 mt-4 text-xs text-gray-400">
                  <FiLock />
                  <span>Secure checkout experience</span>
                </div>

                <div className="flex items-center gap-2 mt-5 text-xs text-gray-500 leading-5">
                  <FiCheckCircle className="text-green-600 shrink-0" />
                  <span>Free delivery is applied to this demo order.</span>
                </div>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CheckoutPage;
