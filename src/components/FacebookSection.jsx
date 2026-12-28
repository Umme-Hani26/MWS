import Link from "next/link";
import { FaFacebookF, FaInstagram } from "react-icons/fa";

const FacebookSection = () => {
  return (
    <section className="py-10 md:py-14">
      <div className="max-w-7xl mx-auto px-4">
        <div
          className="relative overflow-hidden rounded-lg min-h-80 flex items-center justify-center text-center"
          style={{
            backgroundImage: "url('/follow_banner.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center center",
            backgroundRepeat: "no-repeat",
          }}
        >
          {/* Light Blue Blur Overlay */}
          <div className="absolute inset-0 backdrop-blur-[10px] bg-[#013F8C]/30" />

          {/* Soft Blue Shade */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#013F8C]/40 via-[#013F8C]/20 to-[#013F8C]/40" />

          {/* Content */}
          <div className="relative z-10 px-5 py-12 md:py-16 text-white">
            <div className="w-14 h-14 mx-auto rounded-full bg-white text-[#013F8C] flex items-center justify-center">
              <FaFacebookF size={26} />
            </div>

            <p className="text-xs md:text-sm uppercase tracking-[3px] mt-5 text-white">
              Stay Connected
            </p>

            <h2 className="text-2xl md:text-4xl font-semibold mt-3">
              Follow Us on Social Media
            </h2>

            <p className="text-sm md:text-base text-white max-w-xl mx-auto mt-4 leading-7">
              Stay updated with our latest collections, new arrivals, special
              offers and exclusive updates from MWS.
            </p>

            {/* Social Media Buttons */}
            <div className="flex flex-wrap justify-center gap-3 mt-7">
              <Link
                href="https://www.facebook.com/MirpurWomensStyle"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-7 py-3 bg-white text-[#013F8C] font-semibold text-sm rounded-sm hover:bg-blue-50 transition duration-300"
              >
                <FaFacebookF size={18} />
                Facebook
              </Link>

              <Link
                href="https://www.instagram.com/mirpurwomensstyle/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-7 py-3 bg-white text-[#013F8C] font-semibold text-sm rounded-sm hover:bg-blue-50 transition duration-300"
              >
                <FaInstagram size={19} />
                Instagram
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FacebookSection;
