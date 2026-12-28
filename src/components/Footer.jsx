import Link from "next/link";
import Image from "next/image";
import { FaFacebookF, FaInstagram } from "react-icons/fa";
import { FiArrowUpRight, FiMail, FiMapPin, FiPhone } from "react-icons/fi";

const Footer = () => {
  return (
    <footer className="bg-[#081B35] text-white">
      <div className="max-w-7xl mx-auto px-4 pt-14 pb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* BRAND */}
          <div>
            <Link href="/" className="inline-block bg-white p-2">
              <Image
                src="/mws.jpg"
                alt="MWS Logo"
                width={85}
                height={55}
                className="object-contain"
              />
            </Link>

            <p className="text-sm text-gray-300 leading-7 mt-5 max-w-xs">
              Welcome to Mirpur Womens Style. Discover comfortable and stylish
              collections made for your everyday needs.
            </p>

            <div className="flex items-center gap-3 mt-6">
              <a
                href="https://www.facebook.com/MirpurWomensStyle"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-9 h-9 flex items-center justify-center border border-gray-500 rounded-full hover:bg-white hover:text-[#013F8C] transition"
              >
                <FaFacebookF size={15} />
              </a>

              <a
                href="https://www.instagram.com/mirpurwomensstyle/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 flex items-center justify-center border border-gray-500 rounded-full hover:bg-white hover:text-[#013F8C] transition"
              >
                <FaInstagram size={16} />
              </a>
            </div>
          </div>

          {/* QUICK LINKS */}
          <div>
            <h3 className="text-base font-semibold mb-6">Quick Links</h3>

            <ul className="space-y-4 text-sm text-gray-300">
              <li>
                <Link href="/" className="hover:text-white transition">
                  Home
                </Link>
              </li>

              <li>
                <Link href="/shop" className="hover:text-white transition">
                  All Products
                </Link>
              </li>

              <li>
                <Link
                  href="/shop?category=Indian%20Bras"
                  className="hover:text-white transition"
                >
                  Indian Bras
                </Link>
              </li>

              <li>
                <Link
                  href="/shop?category=Panty"
                  className="hover:text-white transition"
                >
                  Panty
                </Link>
              </li>

              <li>
                <Link
                  href="/new-arrivals"
                  className="hover:text-white transition"
                >
                  New Arrivals
                </Link>
              </li>
            </ul>
          </div>

          {/* CUSTOMER SUPPORT */}
          <div>
            <h3 className="text-base font-semibold mb-6">Customer Support</h3>

            <ul className="space-y-4 text-sm text-gray-300">
              <li>
                <Link href="/cart" className="hover:text-white transition">
                  Shopping Cart
                </Link>
              </li>

              <li>
                <Link href="/checkout" className="hover:text-white transition">
                  Checkout
                </Link>
              </li>

              <li>
                <Link
                  href="/shop?category=Indian%20Bras"
                  className="hover:text-white transition"
                >
                  Bra Size Guide
                </Link>
              </li>

              <li>
                <Link href="/shop" className="hover:text-white transition">
                  Shop All Products
                </Link>
              </li>
            </ul>
          </div>

          {/* CONTACT */}
          <div>
            <h3 className="text-base font-semibold mb-6">Contact Us</h3>

            <ul className="space-y-5 text-sm text-gray-300">
              <li className="flex items-start gap-3">
                <FiMapPin className="mt-1 shrink-0" size={17} />
                <span>Mirpur, Dhaka, Bangladesh</span>
              </li>

              <li className="flex items-start gap-3">
                <FiPhone className="mt-1 shrink-0" size={17} />
                <a
                  href="tel:01914503180"
                  className="hover:text-white transition"
                >
                  01914-503180
                </a>
              </li>

              <li className="flex items-start gap-3">
                <FiMail className="mt-1 shrink-0" size={17} />
                <span>Email coming soon</span>
              </li>
            </ul>
          </div>
        </div>

        {/* BOTTOM */}
        <div className="border-t border-gray-700 mt-12 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-400 text-center">
            © {new Date().getFullYear()} Mirpur Womens Style. All rights
            reserved.
          </p>

          <Link
            href="/"
            className="flex items-center gap-1 text-xs text-gray-300 hover:text-white transition"
          >
            Back to Home
            <FiArrowUpRight />
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
