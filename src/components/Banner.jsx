"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Container from "./Container";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";

const Banner = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const banners = [
    "/banner/banner1.jpg",
    "/banner/banner2.jpg",
    "/banner/banner3.jpg",
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev === banners.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? banners.length - 1 : prev - 1));
  };
  return (
    <section className="relative w-full h-175 overflow-hidden">
      {/* Slides */}
      <div
        className="flex h-full transition-transform duration-700 ease-in-out"
        style={{
          transform: `translateX(-${currentSlide * 100}%)`,
        }}
      >
        {banners.map((banner, index) => (
          <div key={index} className="relative min-w-full h-full">
            <Image
              src={banner}
              alt={`MWS Banner ${index + 1}`}
              fill
              priority={index === 0}
              className="object-cover"
            />

            {/* Text on Image */}
            <div className="absolute inset-0 flex items-center">
              <div className="max-w-7xl mx-auto w-full px-6">
                <div className="max-w-xl">
                  <p className="text-[#013F8C] font-semibold tracking-wider mb-4">
                    PREMIUM WOMEN'S INNERWEAR
                  </p>

                  <h1 className="text-5xl font-bold text-gray-900 leading-tight">
                    Comfort That
                    <br />
                    Makes You Feel
                    <span className="text-[#013F8C]"> Confident</span>
                  </h1>

                  <p className="mt-5 text-gray-600 text-lg">
                    Discover premium quality bras and panties designed for
                    everyday comfort.
                  </p>

                  <Link
                    href="/shop"
                    className="inline-block mt-7 bg-[#013F8C] text-white px-8 py-3 rounded-md font-semibold"
                  >
                    Shop Now
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      {/* Previous Button */}
      <button
        onClick={prevSlide}
        className="absolute left-5 top-1/2 -translate-y-1/2
  w-12 h-12 rounded-full
  bg-white/90 text-gray-700
  hover:bg-[#013F8C] hover:text-white
  transition-all duration-300
  flex items-center justify-center
  z-10 shadow-sm"
      >
        <IoIosArrowBack size={24} />
      </button>

      {/* Next Button */}
      <button
        onClick={nextSlide}
        className="absolute right-5 top-1/2 -translate-y-1/2
  w-12 h-12 rounded-full
  bg-white/90 text-gray-700
  hover:bg-[#013F8C] hover:text-white
  transition-all duration-300
  flex items-center justify-center
  z-10 shadow-sm"
      >
        <IoIosArrowForward size={24} />
      </button>

      {/* Dots */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-10">
        {banners.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              currentSlide === index ? "bg-[#013F8C] w-6" : "bg-white"
            }`}
          />
        ))}
      </div>
    </section>
  );
};

export default Banner;
