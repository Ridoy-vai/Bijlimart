'use client'
import { AiOutlineSearch } from "react-icons/ai";
import { BsGift } from "react-icons/bs";
import { IoPerson } from "react-icons/io5";
import { PiLightningFill } from "react-icons/pi";
import { HiOutlineShoppingCart } from "react-icons/hi2";
import { HiMenuAlt3 } from "react-icons/hi";
import { useState } from "react";
import Link from "next/link";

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
            <HiMenuAlt3 />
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
          <button className="flex items-center gap-3 group">
            <BsGift className="text-[#F15A24] text-2xl" />
            <div className="text-left leading-tight">
              <h3 className="text-[16px] font-bold text-[#1F2937]">
                Add Product
              </h3>
              <p className="text-[13px] text-gray-500">
                Product Management
              </p>
            </div>
          </button>
          </Link>
l
          {/* Offers */}
          <button className="flex items-center gap-3 group">
            <BsGift className="text-[#F15A24] text-2xl" />

            <div className="text-left leading-tight">
              <h3 className="text-[16px] font-bold text-[#1F2937]">
                Offers
              </h3>

              <p className="text-[13px] text-gray-500">
                Latest Offers
              </p>
            </div>
          </button>

          {/* Ramadan Deal */}
          <button className="flex items-center gap-3 group">
            <PiLightningFill className="text-[#F15A24] text-2xl" />

            <div className="text-left leading-tight">
              <h3 className="text-[16px] font-bold text-[#1F2937]">
                Ramadan Deal
              </h3>

              <p className="text-[13px] text-gray-500">
                Special Deals
              </p>
            </div>
          </button>

          {/* Account */}
          <button className="flex items-center gap-3 group">
            <IoPerson className="text-[#F15A24] text-2xl" />

            <div className="text-left leading-tight">
              <h3 className="text-[16px] font-bold text-[#1F2937]">
                Account
              </h3>

              <p className="text-[13px] text-gray-500">
                Register or{" "}
                <span className="text-[#1B4FD8]">Login</span>
              </p>
            </div>
          </button>

          {/* Cart */}
          <button className="relative w-[42px] h-[42px] rounded-full bg-[#3346C7] flex items-center justify-center">

            <HiOutlineShoppingCart className="text-white text-[24px]" />

            <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-[#F15A24] text-white text-[11px] font-bold flex items-center justify-center">
              0
            </span>

          </button>
        </div>

        {/* MOBILE CART */}
        <div className="flex lg:hidden items-center">
          <button className="relative w-[40px] h-[40px] rounded-full bg-[#3346C7] flex items-center justify-center">

            <HiOutlineShoppingCart className="text-white text-[22px]" />

            <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-[#F15A24] text-white text-[10px] font-bold flex items-center justify-center">
              0
            </span>

          </button>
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

          {/* Offers */}
          <button className="flex items-center gap-3">
            <BsGift className="text-[#F15A24] text-2xl" />

            <div className="text-left">
              <h3 className="font-bold text-gray-800">
                Offers
              </h3>

              <p className="text-sm text-gray-500">
                Latest Offers
              </p>
            </div>
          </button>

          {/* Ramadan */}
          <button className="flex items-center gap-3">
            <PiLightningFill className="text-[#F15A24] text-2xl" />

            <div className="text-left">
              <h3 className="font-bold text-gray-800">
                Ramadan Deal
              </h3>

              <p className="text-sm text-gray-500">
                Special Deals
              </p>
            </div>
          </button>

          {/* Account */}
          <button className="flex items-center gap-3">
            <IoPerson className="text-[#F15A24] text-2xl" />

            <div className="text-left">
              <h3 className="font-bold text-gray-800">
                Account
              </h3>

              <p className="text-sm text-gray-500">
                Register or Login
              </p>
            </div>
          </button>

        </div>
      </div>
    </nav>
  );
};

export default Navbar;