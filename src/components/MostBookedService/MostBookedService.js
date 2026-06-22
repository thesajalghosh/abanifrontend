import React, { useEffect, useState } from "react";
import axios from "axios";
import { FaStar } from "react-icons/fa";
import { FaIndianRupeeSign } from "react-icons/fa6";
import { useRouter } from "next/navigation";

const MostBookedService = () => {
  const [mostBookedServicedList, setMostBookedServiceList] = useState([]);
  const router = useRouter();

  const getAllMostBookedServiced = async () => {
    try {
      const { data: all_service } = await axios.get(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/v1/product/all-popular-product`);
      if (all_service.success) {
        setMostBookedServiceList(all_service.all_popular_product);
      }
    } catch (error) {
      console.log("error");
    }
  };

  useEffect(() => {
    getAllMostBookedServiced();
  }, []);

  const handleCardClick = (ele) => {
    if (ele?.product?.category) {
      router.push(`/category-product/${ele.product.category}`);
    } else {
      router.push("/");
    }
  };

  return (
    <div className="px-4 mt-8">
      <div className="flex justify-between items-center mb-4 max-w-4xl mx-auto">
        <h2 className="text-lg font-bold tracking-tight text-gray-800 flex items-center gap-1.5">
          <span>Most Popular Services</span>
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-violet-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-violet-600"></span>
          </span>
        </h2>
        <span className="text-xs font-semibold text-violet-600 hover:text-violet-700 cursor-pointer transition-colors">View All</span>
      </div>

      <div className="flex items-center overflow-x-auto gap-4 py-2 px-0.5 no-scrollbar max-w-4xl mx-auto" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
        {mostBookedServicedList && mostBookedServicedList?.map((ele, index) => (
          <div 
            className="group flex-shrink-0 w-[160px] bg-white rounded-2xl border border-gray-100 shadow-[0_4px_18px_rgba(0,0,0,0.015)] overflow-hidden hover:shadow-[0_8px_25px_rgba(0,0,0,0.05)] hover:-translate-y-1 transition-all duration-300 cursor-pointer" 
            key={index}
            onClick={() => handleCardClick(ele)}
          >
            {/* Image Container with tag */}
            <div className="relative h-[120px] w-full bg-gray-50 overflow-hidden">
              <img 
                src={ele?.product?.url} 
                alt={ele?.product?.name} 
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" 
              />
              <span className="absolute top-2 left-2 bg-violet-600/90 backdrop-blur-[2px] text-[8px] font-bold tracking-wider text-white uppercase py-0.5 px-2 rounded-full shadow-sm">
                Popular
              </span>
            </div>

            {/* Content Container */}
            <div className="p-3">
              <h3 className="text-xs font-bold text-gray-800 truncate tracking-tight group-hover:text-violet-600 transition-colors">
                {ele?.product?.name}
              </h3>
              
              {/* Rating */}
              <div className="flex gap-1 items-center text-[10px] text-gray-500 font-medium mt-1">
                <FaStar className="text-amber-400" size={10} />
                <span className="text-gray-700 font-semibold">4.85</span>
                <span>(120)</span>
              </div>

              {/* Price & Action button */}
              <div className="flex justify-between items-center mt-3 pt-2 border-t border-gray-50">
                <div className="flex items-center text-xs font-extrabold text-gray-900">
                  <FaIndianRupeeSign size={10} />
                  <span>{ele?.product?.price}</span>
                </div>
                <button 
                  className="bg-violet-50 hover:bg-violet-600 text-violet-600 hover:text-white text-[10px] font-bold py-1 px-2.5 rounded-lg transition-all duration-300 active:scale-95 shadow-sm"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleCardClick(ele);
                  }}
                >
                  Book
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MostBookedService;
