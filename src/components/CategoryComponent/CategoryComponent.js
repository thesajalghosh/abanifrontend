"use client";
import axios from "axios";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Loader from "../../components/Loader/Loader";

import { IoSparklesOutline, IoCutOutline, IoArrowForward } from "react-icons/io5";

const CategoryComponent = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const getAllCategory = async () => {
    setLoading(true);
    try {
      const { data } = await axios.get(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/v1/category/get-all-category`);
      if (data.success) {
        setCategories(data.category);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getAllCategory();
  }, []);

  const handelCategoryProduct = (id) => {
    router.push(`/category-product/${id}`);
  };

  // Helper mapper to replicate the screenshot icons, images & counts
  const getCategoryMeta = (name) => {
    const normalized = name?.toLowerCase() || "";
    if (normalized.includes("beauty")) {
      return {
        image: "/images/beauty_category.png",
        borderClass: "border-[#c084fc]/20 hover:border-[#c084fc]/50",
        iconColor: "#c084fc",
        iconBg: "rgba(192,132,252,0.15)",
        tagText: "Popular",
        tagClass: "bg-[#c084fc]/15 text-[#c084fc]",
        subcategoriesText: "Makeup · Skincare · Bridal · Facials",
        price: "₹499",
        count: "12 services",
        circleBg: "rgba(192,132,252,0.06)",
        boxBgBorder: "bg-[#c084fc]/12 border-[#c084fc]/20"
      };
    }
    if (normalized.includes("hair")) {
      return {
        image: "/images/hair_category.png",
        borderClass: "border-[#e8356d]/20 hover:border-[#e8356d]/50",
        iconColor: "#e8356d",
        iconBg: "rgba(232,53,109,0.15)",
        tagText: "Trending",
        tagClass: "bg-[#e8356d]/15 text-[#e8356d]",
        subcategoriesText: "Color · Cut · Keratin · Smoothening",
        price: "₹299",
        count: "9 services",
        circleBg: "rgba(232,53,109,0.06)",
        boxBgBorder: "bg-[#e8356d]/12 border-[#e8356d]/20"
      };
    }
    return {
      image: "/images/beauty_category.png",
      borderClass: "border-[#e8356d]/20 hover:border-[#e8356d]/50",
      iconColor: "#e8356d",
      iconBg: "rgba(232,53,109,0.15)",
      tagText: "Featured",
      tagClass: "bg-[#e8356d]/15 text-[#e8356d]",
      subcategoriesText: "Facial · Spa Services · Grooming",
      price: "₹399",
      count: "8 services",
      circleBg: "rgba(232,53,109,0.06)",
      boxBgBorder: "bg-[#e8356d]/12 border-[#e8356d]/20"
    };
  };

  return (
    <div className="my-2 px-1 w-full flex flex-col justify-center items-center">
      {categories?.length === 0 && (
        <div className="w-full flex flex-col gap-3.5 max-w-4xl mx-auto">
          {/* Header row skeleton */}
          <div className="flex justify-between items-center mb-1 w-full px-1">
            <p className="text-white text-[15px] font-medium tracking-[0.3px] m-0">Categories</p>
          </div>
          {[1, 2].map((idx) => (
            <div 
              key={idx}
              className="relative bg-[#1c1130]/65 border border-white/5 rounded-[18px] p-4 flex flex-row items-center gap-3.5 shadow-md overflow-hidden animate-pulse"
            >
              {/* Category Image Box Skeleton */}
              <div className="w-14 h-14 rounded-2xl bg-white/5 shrink-0" />

              {/* Details Block Skeleton */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-2">
                  <div className="h-4 w-28 bg-white/5 rounded" />
                  <div className="h-3 w-12 bg-white/5 rounded-full" />
                </div>

                <div className="h-3.5 w-3/4 bg-white/5 rounded mb-3" />

                <div className="flex items-center justify-between">
                  <div className="h-3 w-1/2 bg-white/5 rounded" />
                  <div className="w-7 h-7 rounded-[9px] bg-white/5 shrink-0" />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
      {categories?.length !== 0 && (
        <div className="w-full flex flex-col">
          {/* Header row without 'See all' button */}
          <div className="flex justify-between items-center mb-3.5 w-full max-w-4xl mx-auto px-1">
            <p className="text-white text-[15px] font-medium tracking-[0.3px] m-0">Categories</p>
          </div>

          {/* List Layout (vertical) matching latest mockup */}
          <div className="w-full flex flex-col gap-3.5 max-w-4xl mx-auto">
            {categories?.map((ele) => {
              const meta = getCategoryMeta(ele.name);
              return (
                <div 
                  className={`group relative bg-[#1c1130] border ${meta.borderClass} rounded-[18px] p-4 flex flex-row items-center gap-3.5 cursor-pointer transition-all duration-200 active:scale-[0.98] hover:translate-x-0.5 shadow-md overflow-hidden`} 
                  key={ele._id} 
                  onClick={() => handelCategoryProduct(ele._id)}
                >
                  {/* Decorative background shape */}
                  <div 
                    className="absolute -right-2.5 -top-2.5 w-[90px] h-[90px] rounded-full pointer-events-none"
                    style={{ backgroundColor: meta.circleBg }}
                  />

                  {/* Category Image Box */}
                  <div className={`w-14 h-14 rounded-2xl overflow-hidden ${meta.boxBgBorder} flex items-center justify-center shrink-0 shadow-md`}>
                    <img src={meta.image} alt={ele.name} className="w-full h-full object-cover" />
                  </div>

                  {/* Details Block */}
                  <div className="flex-1 min-w-0 z-10">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-semibold text-white text-sm tracking-tight leading-none">
                        {ele.name}
                      </span>
                      <span className={`text-[9px] px-2 py-0.5 rounded-full font-medium tracking-[0.4px] whitespace-nowrap ${meta.tagClass}`}>
                        {meta.tagText}
                      </span>
                    </div>

                    <p className="text-[#b4a9d4] text-[11px] m-0 mb-2 truncate leading-relaxed">
                      {meta.subcategoriesText}
                    </p>

                    <div className="flex items-center justify-between">
                      <span className="text-[#b4a9d4] text-[11px] font-normal leading-none">
                        {meta.count} &nbsp;·&nbsp; From <span style={{ color: meta.iconColor }} className="font-medium">{meta.price}</span>
                      </span>
                      
                      <div 
                        className="w-7 h-7 rounded-[9px] flex items-center justify-center transition-all duration-300 shrink-0"
                        style={{ backgroundColor: meta.iconBg }}
                      >
                        <IoArrowForward style={{ color: meta.iconColor }} size={13} />
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

export default CategoryComponent;
