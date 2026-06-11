export default function NavActionButton({ icon, title, subtitle, compact = false }) {
  return (
    <button className="flex items-center gap-3 group">
      {icon}
      <div className={compact ? "text-left" : "text-left leading-tight"}>
        <h3 className={compact ? "font-bold text-gray-800" : "text-[16px] font-bold text-[#1F2937]"}>
          {title}
        </h3>
        <p className={compact ? "text-sm text-gray-500" : "text-[13px] text-gray-500"}>
          {subtitle}
        </p>
      </div>
    </button>
  );
}
