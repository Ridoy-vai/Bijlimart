"use client";

import { useState } from "react";

const categories = [
    {
        name: "Laptop",
        children: ["Gaming Laptop", "Business Laptop"],
    },
    {
        name: "Desktop",
        children: ["Gaming PC", "All-in-One"],
    },
    {
        name: "Accessories",
        children: ["Mouse & Keyboard", "Headphones", "Mouse & Keyboard", "Headphones"],
    },
    {
        name: "Gaming",
        children: ["Gaming Chair", "Controllers"],
    },
    {
        name: "Gadget",
        children: ["Smart Watch", "Earbuds"],
    },
    {
        name: "Appliance",
        children: ["Air Conditioner", "Refrigerator"],
    },
    {
        name: "Component",
        children: ["Processor", "Graphics Card"],
    },
    {
        name: "Office Equipment",
        children: ["Printer", "Scanner"],
    },
    {
        name: "Camera",
        children: ["DSLR Camera", "Action Camera"],
    },
    {
        name: "Security",
        children: ["CCTV Camera", "Door Lock"],
    },
    {
        name: "Networking",
        children: ["Router", "Network Switch"],
    },
    {
        name: "Server & Storage",
        children: ["NAS Drive", "Rack Server"],
    },
    {
        name: "Software",
        children: ["Antivirus", "Office Suite"],
    },
    {
        name: "Tablet",
        children: ["Android Tablet", "iPad"],
    },
    {
        name: "TV",
        children: ["Smart TV", "OLED TV"],
    },
    {
        name: "Power",
        children: ["UPS", "Solar Panel"],
    },
];

const CategoryNav = () => {
    const [activeCategory, setActiveCategory] = useState(null);

    return (
        <div className="w-full bg-white border-b border-gray-100 shadow-sm">
            <div className="max-w-[1400px] mx-auto px-">
                <ul className="flex items-center flex-wrap font-bold">
                    {categories.map((cat,index) => (
                        <li
                            key={index}
                            className="relative font-bold"
                            onMouseEnter={() => setActiveCategory(cat.name)}
                            onMouseLeave={() => setActiveCategory(null)}
                        >
                            {/* Category Button */}
                            <button className="px-3 py-3 font-bold text-sm font-medium text-gray-700 hover:text-[#E05C1A] whitespace-nowrap transition-colors cursor-pointer">
                                {cat.name}
                            </button>

                            {/* Dropdown */}
                            {activeCategory === cat.name && (
                                <div className="absolute top-full left-0 z-50 bg-white border border-gray-100 rounded-md shadow-lg min-w-[180px] py-1">
                                    {cat.children.map((child,index) => (
                                        <button
                                            key={index}
                                            className="w-full text-left px-4 py-2 text-sm text-gray-600 hover:bg-orange-50 hover:text-[#E05C1A] transition-colors cursor-pointer"
                                        >
                                            {child}
                                        </button>
                                    ))}
                                </div>
                            )}
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
};

export default CategoryNav;