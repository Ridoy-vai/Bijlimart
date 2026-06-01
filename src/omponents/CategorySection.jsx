import React from 'react';
import { FaTabletAlt, FaTv } from 'react-icons/fa';


const categories = [
  { id: 1, name: "TV", icon: <FaTv  size={40} />, count: 1 },
  { id: 2, name: "Tablet", icon: <FaTabletAlt  size={40} />, count: 1 },
  { id: 3, name: "Software", icon: <FaTv size={40} />, count: 1 },
  { id: 4, name: "Server & Storage", icon: <FaTv size={40} />, count: 1 },
  { id: 5, name: "Security", icon: <FaTv size={40} />, count: 1 },
  { id: 6, name: "Power", icon:  <FaTv size={40}/>, count: 1 },
  { id: 7, name: "Phone", icon: <FaTv size={40} />, count: 1 },
  { id: 8, name: "Office Equipment", icon: <FaTv size={40} />, count: 1 },
  { id: 9, name: "Networking", icon: <FaTv size={40} />, count: 1 },
  { id: 10, name: "Monitor", icon: <FaTv size={40} />, count: 1 },
  { id: 11, name: "Laptop", icon: <FaTv size={40} />, count: 4 },
  { id: 12, name: "Gaming", icon: <FaTv size={40} />, count: 1 },
  { id: 13, name: "Gadget", icon: <FaTv size={40} />, count: 1 },
  { id: 14, name: "Desktop", icon: <FaTv size={40} />, count: 5 },
  { id: 15, name: "Component", icon: <FaTv size={40} />, count: 1 },
  { id: 16, name: "Camera", icon: <FaTv size={40} />, count: 1 },
];

const CategorySection = () => {
  return (
    <div className="bg-gray-50 p-4 md:p-10 font-sans">
      <div className="max-w-7xl mx-auto bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        
        {/* Header Section */}
        <div className="flex justify-between items-center p-6 border-b border-gray-100">
          <h2 className="text-[#E95C2E] text-2xl font-bold">Category Section</h2>
          <button className="bg-[#4351B9] text-white px-6 py-2 rounded-md font-medium hover:bg-blue-800 transition shadow-sm">
            See more
          </button>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-5 p-6">
          {categories.map((item) => (
            <div key={item.id} className="flex flex-col items-center group cursor-pointer">
              {/* Icon Box */}
              <div className="relative bg-[#F3F4F6] w-full aspect-square rounded-lg flex items-center justify-center text-[#4B5563] group-hover:bg-gray-200 transition-colors duration-300">
                {item.icon}
                
                {/* Badge/Count */}
                <span className="absolute top-2 right-2 bg-[#3F51B5] text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded">
                  ({item.count})
                </span>
              </div>
              
              {/* Label */}
              <p className="mt-3 text-[14px] font-bold text-gray-800 text-center leading-tight">
                {item.name}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CategorySection;