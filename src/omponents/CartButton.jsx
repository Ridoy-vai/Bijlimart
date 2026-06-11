import { HiOutlineShoppingCart } from "react-icons/hi2";

export default function CartButton({ size = "desktop" }) {
  const isDesktop = size === "desktop";

  return (
    <button
      className={`relative ${
        isDesktop ? "w-[42px] h-[42px]" : "w-[40px] h-[40px]"
      } rounded-full bg-[#3346C7] flex items-center justify-center`}
    >
      <HiOutlineShoppingCart
        className={`text-white ${isDesktop ? "text-[24px]" : "text-[22px]"}`}
      />
      <span
        className={`absolute -top-1 -right-1 w-5 h-5 rounded-full bg-[#F15A24] text-white ${
          isDesktop ? "text-[11px]" : "text-[10px]"
        } font-bold flex items-center justify-center`}
      >
        0
      </span>
    </button>
  );
}
