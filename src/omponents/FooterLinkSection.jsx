import Link from "next/link";

export default function FooterLinkSection({ title, links }) {
  return (
    <div>
      <h3 className="text-[#ff5a2c] text-3xl font-bold uppercase mb-4">
        {title}
      </h3>
      <div className="w-28 h-[1px] bg-white mb-6"></div>
      <ul className="space-y-3 text-xl">
        {links.map((link, i) => (
          <li key={i}>
            <Link href={link.href}>{link.label}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
