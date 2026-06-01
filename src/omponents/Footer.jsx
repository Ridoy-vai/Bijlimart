import Link from "next/link";
import {
  FaWhatsapp,
  FaFacebookF,
  FaFacebookMessenger,
  FaYoutube,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-[#041230] text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Logo & Description */}
          <div>
            <div className="flex items-center gap-2 mb-8">
              <span className="text-[#ff5a2c] text-3xl font-bold">⚡</span>
              <h2 className="text-4xl font-bold">BijliMart</h2>
            </div>

            <p className="text-[18px] leading-relaxed max-w-md">
              premium online destination for the freshest groceries and daily
              essentials in the Bangladesh.
            </p>

            <div className="flex items-center gap-3 mt-10">
              <a
                href="#"
                className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-[#ff5a2c] text-xl hover:scale-105 transition"
              >
                <FaWhatsapp />
              </a>

              <a
                href="#"
                className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-[#ff5a2c] text-xl hover:scale-105 transition"
              >
                <FaFacebookF />
              </a>

              <a
                href="#"
                className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-[#ff5a2c] text-xl hover:scale-105 transition"
              >
                <FaFacebookMessenger />
              </a>

              <a
                href="#"
                className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-[#ff5a2c] text-xl hover:scale-105 transition"
              >
                <FaYoutube />
              </a>
            </div>
          </div>

          {/* About */}
          <div className="lg:ml-10">
            <h3 className="text-[#ff5a2c] text-3xl font-bold uppercase mb-4">
              About
            </h3>

            <div className="w-28 h-[1px] bg-white mb-6"></div>

            <ul className="space-y-3 text-xl">
              <li>
                <Link href="#">About Us</Link>
              </li>
              <li>
                <Link href="#">Privacy Policy</Link>
              </li>
              <li>
                <Link href="#">Refund Policy</Link>
              </li>
              <li>
                <Link href="#">Contact Us</Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-[#ff5a2c] text-3xl font-bold uppercase mb-4">
              Support
            </h3>

            <div className="w-28 h-[1px] bg-white mb-6"></div>

            <ul className="space-y-3 text-xl">
              <li>
                <Link href="#">Contact Us</Link>
              </li>
              <li>
                <Link href="#">WhatsApp</Link>
              </li>
              <li>
                <Link href="#">Facebook</Link>
              </li>
              <li>
                <Link href="#">YouTube</Link>
              </li>
            </ul>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-[#ff5a2c] text-3xl font-bold mb-4">
              Navigation
            </h3>

            <div className="w-28 h-[1px] bg-white mb-6"></div>

            <ul className="space-y-3 text-xl">
              <li>
                <Link href="#">Shop</Link>
              </li>
              <li>
                <Link href="#">Track Order</Link>
              </li>
              <li>
                <Link href="#">Deals & Offers</Link>
              </li>
              <li>
                <Link href="#">Deals & Offers</Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-white/20 mt-16 pt-10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xl">© 2026 BijliMart</p>

          <p className="text-[#ff5a2c] text-xl font-semibold">
            Design by borbila
          </p>
        </div>
      </div>
    </footer>
  );
}