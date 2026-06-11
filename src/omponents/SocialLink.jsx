export default function SocialLink({ href, icon }) {
  return (
    <a
      href={href}
      className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-[#ff5a2c] text-xl hover:scale-105 transition"
    >
      {icon}
    </a>
  );
}
