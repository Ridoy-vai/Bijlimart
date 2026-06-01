import React from 'react';

const latestProducts = [
  {
    id: 1,
    name: "AMD Ryzen 5 2400G Desktop PC",
    image: "https://www.startech.com.bd/image/cache/catalog/desktop-pc/desktop-pc-package/amd-ryzen-5-2400g-desktop-pc-228x228.jpg",
    save: "4,400",
    features: [
      "Model: Ryzen 5 2400G Desktop PC",
      "AMD Ryzen 5 2400G Desktop Processor with Radeon RX Vega 11 Graphics..."
    ],
    currentPrice: "38,000",
    oldPrice: "41,800"
  },
  {
    id: 2,
    name: "AMD Ryzen 3 2200G Desktop PC",
    image: "https://www.startech.com.bd/image/cache/catalog/desktop-pc/desktop-pc-package/ryzen-3-2200g-desktop-pc-228x228.jpg",
    save: "3,300",
    features: [
      "Model: Ryzen 3 2200G Desktop PC",
      "AMD Ryzen 3 2200G Quad-Core Processor With Radeon Vega 8 Graphics..."
    ],
    currentPrice: "29,000",
    oldPrice: "31,900"
  },
  {
    id: 3,
    name: "Gigasonic RB-G19S-300C 19\" HD LED Monitor",
    image: "https://www.startech.com.bd/image/cache/catalog/monitor/gigasonic/rb-g19s-300c/rb-g19s-300c-01-228x228.jpg",
    save: "1,100",
    features: [
      "Model: RB-G19S-300C",
      "Resolution: HD (1600 x 900)",
      "Display: TFT, 60Hz, 5ms",
      "Ports: 1x HDMI, 1x VGA..."
    ],
    currentPrice: "9,000",
    oldPrice: "9,900"
  },
  {
    id: 4,
    name: "Lenovo IdeaCentre 3 07IAB7 Core i7 12th Gen Desktop PC",
    image: "https://www.startech.com.bd/image/cache/catalog/desktop-pc/desktop-pc-package/lenovo-ideacentre-3-07iab7-01-228x228.jpg",
    save: "4,400",
    features: [
      "Model: IdeaCentre 3 07IAB7",
      "Intel Core i7-12700 Processor (25MB Cache, 2.1GHz up to 4.9GHz)",
      "RAM: 8GB, Storage: 512GB SSD..."
    ],
    currentPrice: "68,000",
    oldPrice: "74,800"
  },
  {
    id: 5,
    name: "CHARG DME63 3.5MM Wired Earphone",
    image: "https://www.startech.com.bd/image/cache/catalog/earphone/charg/dme63/dme63-01-228x228.jpg",
    save: "55",
    features: [
      "Model: DME63",
      "Speaker: 14.2mm",
      "Cable length: 1.2m",
      "Material: High-Quality Plastic..."
    ],
    currentPrice: "100",
    oldPrice: "110"
  },
  {
    id: 6,
    name: "CHARG DME63 3.5MM Wired Earphone",
    image: "https://www.startech.com.bd/image/cache/catalog/earphone/charg/dme63/dme63-01-228x228.jpg",
    save: "55",
    features: [
      "Model: DME63",
      "Speaker: 14.2mm",
      "Cable length: 1.2m",
      "Material: High-Quality Plastic..."
    ],
    currentPrice: "100",
    oldPrice: "110"
  },
  {
    id: 7,
    name: "CHARG DME63 3.5MM Wired Earphone",
    image: "https://www.startech.com.bd/image/cache/catalog/earphone/charg/dme63/dme63-01-228x228.jpg",
    save: "55",
    features: [
      "Model: DME63",
      "Speaker: 14.2mm",
      "Cable length: 1.2m",
      "Material: High-Quality Plastic..."
    ],
    currentPrice: "100",
    oldPrice: "110"
  },
  {
    id: 8,
    name: "CHARG DME63 3.5MM Wired Earphone",
    image: "https://www.startech.com.bd/image/cache/catalog/earphone/charg/dme63/dme63-01-228x228.jpg",
    save: "55",
    features: [
      "Model: DME63",
      "Speaker: 14.2mm",
      "Cable length: 1.2m",
      "Material: High-Quality Plastic..."
    ],
    currentPrice: "100",
    oldPrice: "110"
  },
  {
    id: 9,
    name: "CHARG DME63 3.5MM Wired Earphone",
    image: "https://www.startech.com.bd/image/cache/catalog/earphone/charg/dme63/dme63-01-228x228.jpg",
    save: "55",
    features: [
      "Model: DME63",
      "Speaker: 14.2mm",
      "Cable length: 1.2m",
      "Material: High-Quality Plastic..."
    ],
    currentPrice: "100",
    oldPrice: "110"
  }
];

const LatestProducts = () => {
  return (
    <div className="bg-gray-100 py-10 px-4">
      <div className="max-w-[1400px] mx-auto bg-white rounded-lg shadow-sm overflow-hidden">
        
        {/* Header Section */}
        <div className="flex justify-between items-center p-6 border-b border-gray-100">
          <h2 className="text-[#E95C2E] text-2xl font-bold">Latest Products</h2>
          <button className="bg-[#4351B9] text-white px-6 py-2 rounded-md font-semibold hover:bg-blue-800 transition shadow-sm">
            See more
          </button>
        </div>

        {/* Product Grid */}
        <div className="grid gap-2 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-0 border-l border-t border-gray-100">
          {latestProducts.map((product) => (
            <div 
              key={product.id} 
              className="bg-white p-5 flex flex-col border-r border-b border-gray-100 hover:shadow-xl transition-shadow relative group cursor-pointer"
            >
              {/* Save Badge */}
              <div className="absolute top-0 left-0 bg-[#F05A2D] text-white text-[12px] px-3 py-1 rounded-br-2xl font-bold z-10">
                Save: {product.save}৳
              </div>

              {/* Product Image */}
              <div className="h-48 flex items-center justify-center mb-6 overflow-hidden">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              {/* Product Info */}
              <div className="flex flex-col flex-grow">
                <h3 className="text-[15px] font-bold text-gray-900 leading-snug mb-4 group-hover:text-[#3F51B5] transition-colors">
                  {product.name}
                </h3>

                {/* Features List */}
                <ul className="space-y-2 mb-6 flex-grow">
                  {product.features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <span className="text-gray-400 mt-1.5">•</span>
                      <span className="text-[12px] text-gray-500 leading-tight">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* Price Section */}
                <div className="flex items-center justify-center gap-2 pt-4 border-t border-gray-50 mt-auto">
                  <span className="text-[#F05A2D] font-extrabold text-lg">
                    {product.currentPrice}৳
                  </span>
                  <span className="text-gray-400 text-sm line-through decoration-red-500/50">
                    {product.oldPrice}৳
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LatestProducts;