import {
  FaWhatsapp,
  FaFacebookF,
  FaFacebookMessenger,
  FaYoutube,
} from "react-icons/fa";
import SocialLink from "@/omponents/SocialLink";
import FooterLinkSection from "@/omponents/FooterLinkSection";

const SOCIAL_LINKS = [
  { href: "#", icon: <FaWhatsapp /> },
  { href: "#", icon: <FaFacebookF /> },
  { href: "#", icon: <FaFacebookMessenger /> },
  { href: "#", icon: <FaYoutube /> },
];

const FOOTER_SECTIONS = [
  {
    title: "About",
    links: [
      { href: "#", label: "About Us" },
      { href: "#", label: "Privacy Policy" },
      { href: "#", label: "Refund Policy" },
      { href: "#", label: "Contact Us" },
    ],
  },
  {
    title: "Support",
    links: [
      { href: "#", label: "Contact Us" },
      { href: "#", label: "WhatsApp" },
      { href: "#", label: "Facebook" },
      { href: "#", label: "YouTube" },
    ],
  },
  {
    title: "Navigation",
    links: [
      { href: "#", label: "Shop" },
      { href: "#", label: "Track Order" },
      { href: "#", label: "Deals & Offers" },
      { href: "#", label: "Deals & Offers" },
    ],
  },
];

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
              {SOCIAL_LINKS.map((social, i) => (
                <SocialLink key={i} href={social.href} icon={social.icon} />
              ))}
            </div>
          </div>

          {FOOTER_SECTIONS.map((section) => (
            <FooterLinkSection
              key={section.title}
              title={section.title}
              links={section.links}
            />
          ))}
        </div>

        {/* Bottom */}
        <div className="border-t border-white/20 mt-16 pt-10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xl">&copy; 2026 BijliMart</p>

          <p className="text-[#ff5a2c] text-xl font-semibold">
            Design by borbila
          </p>
        </div>
      </div>
    </footer>
  );
}
