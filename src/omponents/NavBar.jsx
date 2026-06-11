'use client'
import { AiOutlineSearch } from "react-icons/ai";
import { BsGift } from "react-icons/bs";
import { IoPerson } from "react-icons/io5";
import { PiLightningFill } from "react-icons/pi";
import { useState } from "react";
import Link from "next/link";
import NavActionButton from "@/omponents/NavActionButton";
import CartButton from "@/omponents/CartButton";

const NAV_ACTIONS = [
  {
    key: "offers",
    icon: <BsGift className="text-[#F15A24] text-2xl" />,
    title: "Offers",
    subtitle: "Latest Offers",
  },
  {
    key: "ramadan",
    icon: <PiLightningFill className="text-[#F15A24] text-2xl" />,
    title: "Ramadan Deal",
    subtitle: "Special Deals",
  },
  {
    key: "account",
    icon: <IoPerson className="text-[#F15A24] text-2xl" />,
    title: "Account",
    subtitle: <>Register or{" "}<span className="text-[#1B4FD8]">Login</span></>,
    mobileSubtitle: "Register or Login",
  },
];

const Navbar = () => {
  const [openMenu, setOpenMenu] = useState(false);

  return (
    <nav className="w-full bg-white border-b border-gray-200 relative">
      <div className="max-w-[1400px] mx-auto h-20 px-4 lg:px-6 flex items-center justify-between">

        {/* LEFT SIDE */}
        <div className="flex items-center gap-4 lg:gap-8 w-full lg:w-1/2">

          {/* Mobile Menu Button */}
          <button
            onClick={() => setOpenMenu(!openMenu)}
            className="lg:hidden text-3xl text-gray-700"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>

          {/* Logo */}
          <div className="shrink-0">
            <Link href="/">
            <img
              src="https://bijlimart.borbila.net/wp-content/uploads/2026/02/logo.png"
              alt="BijliMart"
              className="w-[140px] sm:w-[160px] lg:w-[180px] object-contain"
            />
            </Link>
          </div>

          {/* Search */}
          <div className="hidden md:flex flex-1">
            <div className="h-[48px] w-full border rounded-sm border-gray-300 bg-[#F5F5F5] flex items-center px-4">

              <AiOutlineSearch className="text-gray-400 text-2xl mr-3 shrink-0" />

              <input
                type="text"
                placeholder="Type to start searching...."
                className="w-full bg-transparent outline-none text-[15px] lg:text-[17px] text-gray-700 placeholder:text-gray-500 font-medium"
              />
            </div>
          </div>
        </div>

        {/* DESKTOP RIGHT SIDE */}
        <div className="hidden lg:flex items-center gap-8">
          <Link href="/addProduct">
            <NavActionButton
              icon={<BsGift className="text-[#F15A24] text-2xl" />}
              title="Add Product"
              subtitle="Product Management"
            />
          </Link>

          {NAV_ACTIONS.map((action) => (
            <NavActionButton
              key={action.key}
              icon={action.icon}
              title={action.title}
              subtitle={action.subtitle}
            />
          ))}

          <CartButton size="desktop" />
        </div>

        {/* MOBILE CART */}
        <div className="flex lg:hidden items-center">
          <CartButton size="mobile" />
        </div>
      </div>

      {/* MOBILE SEARCH */}
      <div className="md:hidden px-4 pb-4">
        <div className="h-[46px] border rounded-sm border-gray-300 bg-[#F5F5F5] flex items-center px-4">

          <AiOutlineSearch className="text-gray-400 text-xl mr-3" />

          <input
            type="text"
            placeholder="Type to start searching...."
            className="w-full bg-transparent outline-none text-[14px] text-gray-700 placeholder:text-gray-500"
          />
        </div>
      </div>

      {/* MOBILE MENU */}
      <div
        className={`lg:hidden absolute top-full left-0 w-full bg-white border-t border-gray-200 shadow-md transition-all duration-300 overflow-hidden ${
          openMenu ? "max-h-[300px] py-4" : "max-h-0"
        }`}
      >
        <div className="px-4 flex flex-col gap-5">
          {NAV_ACTIONS.map((action) => (
            <NavActionButton
              key={action.key}
              icon={action.icon}
              title={action.title}
              subtitle={action.mobileSubtitle || action.subtitle}
              compact
            />
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
