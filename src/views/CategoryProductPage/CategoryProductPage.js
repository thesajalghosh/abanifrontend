"use client";
import React, { useEffect, useMemo, useState } from "react";
import Layout from "../../layout/Layout";
import { useRouter, useParams } from "next/navigation";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import Loader from "../../components/Loader/Loader";
import { setStoreCart } from "../../Store/cartSlice";
import { IoIosStar } from "react-icons/io";
import { 
  TbSparkles, 
  TbUsers, 
  TbClock, 
  TbShieldCheck, 
  TbDiamond, 
  TbTag, 
  TbCrown 
} from "react-icons/tb";

const CategoryProductPage = () => {
  const [catProduct, setCatProduct] = useState([]);
  const [categories, setCategories] = useState([]);
  const [currentCategory, setCurrentCategory] = useState(null);
  const [loading, setLoading] = useState(false);
  const { cid } = useParams();
  const dispatch = useDispatch();
  const cartData = useSelector((state) => state.cart.storeCart);

  const cart_data = useMemo(() => {
    return cartData?.map((ele) => ele._id) || [];
  }, [cartData]);

  const getCategoryProduct = async () => {
    setLoading(true);
    try {
      const [productRes, categoryRes] = await Promise.all([
        axios.get(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/v1/product/category-product/${cid}`),
        axios.get(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/v1/category/get-all-category`)
      ]);
      
      setCatProduct(productRes.data?.products || []);
      const allCats = categoryRes.data?.category || [];
      setCategories(allCats);
      
      const foundCat = allCats.find(cat => cat._id === cid);
      if (foundCat) {
        setCurrentCategory(foundCat);
      } else if (productRes.data?.products?.[0]?.category) {
        setCurrentCategory(productRes.data.products[0].category);
      }
    } catch (error) {
      console.error("Error fetching category products:", error);
    }
    setLoading(false);
  };

  useEffect(() => {
    window.scrollTo(0, 0);
    getCategoryProduct();
  }, []);

  const addToCartHandler = (ele) => {
    let updatedCart;
    if (cartData.some((item) => item._id === ele._id)) {
      updatedCart = cartData.filter((item) => item._id !== ele._id);
    } else {
      const update_buy_quantity = { ...ele, buyqun: 1 };
      updatedCart = [...cartData, update_buy_quantity];
    }
    dispatch(setStoreCart(updatedCart));
  };

  const getServiceDetails = (serviceName, categoryName) => {
    const nameLower = serviceName?.toLowerCase() || "";
    const catLower = categoryName?.toLowerCase() || "";
    
    if (nameLower.includes("d-tan")) {
      return {
        type: "PROFESSIONAL SERVICE",
        rating: "4.90",
        ratingsCount: "87K ratings",
        duration: "1hr 25min",
        badgeType: "At home",
        isBridal: false,
        desc: "Instantly brightens and revitalizes skin by removing tan and impurities. Enriched with natural extracts for a smooth, even-toned, radiant complexion."
      };
    }
    if (nameLower.includes("clean up")) {
      return {
        type: "PROFESSIONAL SERVICE",
        rating: "4.90",
        ratingsCount: "87K ratings",
        duration: "45min",
        badgeType: "At home",
        isBridal: false,
        desc: "Deep pore cleansing treatment that removes dirt, excess oil and dead skin cells, leaving your skin refreshed, soft and naturally glowing."
      };
    }
    if (nameLower.includes("bridal") || nameLower.includes("wedding") || catLower.includes("bridal") || nameLower.includes("makeup")) {
      return {
        type: "BRIDAL SPECIAL",
        rating: "4.95",
        ratingsCount: "12K ratings",
        duration: "2hr 30min",
        badgeType: "Premium",
        isBridal: true,
        desc: "Exquisite bridal looks crafted by expert artists using top luxury brands. From classic elegance to bold glam — your perfect wedding look awaits."
      };
    }
    
    const isBridalSpecial = catLower.includes("bridal") || nameLower.includes("wedding") || nameLower.includes("premium");
    return {
      type: isBridalSpecial ? "BRIDAL SPECIAL" : "PROFESSIONAL SERVICE",
      rating: isBridalSpecial ? "4.95" : "4.90",
      ratingsCount: isBridalSpecial ? "15K ratings" : "25K ratings",
      duration: isBridalSpecial ? "2hr" : "1hr",
      badgeType: isBridalSpecial ? "Premium" : "At home",
      isBridal: isBridalSpecial,
      desc: "Deep skin nourishment and customized care to restore essential balance, vitality and an elegant natural glow."
    };
  };

  return (
    <Layout headerEle={currentCategory?.name || "Services"} backButton={true}>
      <div className="min-h-screen bg-[#0f0b1a] pt-12 pb-24 text-neutral-200">
        
        {loading && (
          <div className="w-full max-w-lg mx-auto px-4 mt-6">
            <div className="animate-pulse">
              <div className="h-[200px] bg-gradient-to-br from-[#2d1b4e]/30 to-[#0f0b1a] rounded-[32px] flex items-center justify-center">
                <div className="flex flex-col items-center gap-3">
                  <div className="w-16 h-16 rounded-[20px] bg-purple-500/10 border border-purple-500/20"></div>
                  <div className="h-6 w-32 bg-white/10 rounded-md"></div>
                  <div className="h-4 w-40 bg-white/5 rounded-md"></div>
                </div>
              </div>
              
              <div className="flex gap-2.5 px-4 -mt-4.5 relative z-10 mb-8">
                <div className="flex-1 h-20 bg-[#1c1130] rounded-2xl border border-white/5"></div>
                <div className="flex-1 h-20 bg-[#1c1130] rounded-2xl border border-white/5"></div>
                <div className="flex-1 h-20 bg-[#1c1130] rounded-2xl border border-white/5"></div>
              </div>
            </div>
            
            <div className="flex flex-col gap-4 mt-8">
              <div className="h-4 w-32 bg-white/5 rounded mb-2"></div>
              <div className="bg-[#1c1130] border border-white/5 rounded-3xl p-5 flex flex-col gap-4 animate-pulse">
                <div className="flex justify-between items-start gap-4">
                  <div className="flex-1 flex flex-col gap-2.5">
                    <div className="h-3 w-32 bg-purple-500/10 rounded-md"></div>
                    <div className="h-5 w-48 bg-white/10 rounded-md"></div>
                    <div className="h-3.5 w-24 bg-white/5 rounded-md"></div>
                  </div>
                  <div className="h-8 w-24 bg-white/10 rounded-xl"></div>
                </div>
                <div className="border-t border-white/5 pt-4 flex gap-4 items-center">
                  <div className="h-5 w-16 bg-white/10 rounded-md"></div>
                  <div className="h-5 w-20 bg-white/5 rounded-md"></div>
                  <div className="h-5 w-14 ml-auto bg-white/5 rounded-md"></div>
                </div>
                <div className="space-y-2">
                  <div className="h-3 w-full bg-white/5 rounded-md"></div>
                  <div className="h-3 w-5/6 bg-white/5 rounded-md"></div>
                </div>
              </div>
            </div>
          </div>
        )}

        {!loading && (
          <div className="w-full max-w-lg mx-auto px-4 mt-6">
            
            {/* Hero Header Card */}
            <div className="relative overflow-hidden rounded-[32px] border border-white/5 bg-[#1c1130] shadow-2xl mb-8">
              {currentCategory?.url && (
                <div 
                  className="absolute inset-0 bg-cover bg-center opacity-15"
                  style={{ backgroundImage: `url(${currentCategory.url})` }}
                />
              )}
              <div className="relative h-[200px] bg-gradient-to-br from-[#2d1b4e]/85 via-[#1a0f2e]/95 to-[#0f0b1a] flex flex-col items-center justify-center z-10">
                <div className="w-16 h-16 rounded-[20px] bg-purple-500/15 border border-purple-500/30 flex items-center justify-center mb-3.5 shadow-lg shadow-purple-500/5">
                  <TbSparkles className="text-[#c084fc] text-3xl" />
                </div>
                <p className="text-white text-2xl font-bold tracking-tight mb-1.5">
                  {currentCategory?.name || "Beauty Service"}
                </p>
                <div className="flex items-center gap-2">
                  <div className="flex gap-0.5">
                    <IoIosStar className="text-[#fbbf24] text-xs" />
                    <IoIosStar className="text-[#fbbf24] text-xs" />
                    <IoIosStar className="text-[#fbbf24] text-xs" />
                    <IoIosStar className="text-[#fbbf24] text-xs" />
                    <IoIosStar className="text-[#fbbf24] text-xs" />
                  </div>
                  <span className="text-[#fbbf24] text-xs font-semibold">4.90</span>
                  <span className="text-[#7a6d94] text-xs">· 871K bookings</span>
                </div>
              </div>
            </div>

            {/* Stats Row */}
            <div className="flex gap-2.5 px-2 -mt-[50px] mb-8 relative z-20">
              <div className="flex-1 bg-[#1c1130] rounded-2xl p-3.5 border border-purple-500/15 text-center shadow-xl">
                <TbUsers className="text-[#c084fc] text-xl mx-auto" />
                <p className="text-white text-[13px] font-semibold mt-1">871K+</p>
                <p className="text-[#7a6d94] text-[10px]">Bookings</p>
              </div>
              <div className="flex-1 bg-[#1c1130] rounded-2xl p-3.5 border border-purple-500/15 text-center shadow-xl">
                <TbClock className="text-[#c084fc] text-xl mx-auto" />
                <p className="text-white text-[13px] font-semibold mt-1">30–90</p>
                <p className="text-[#7a6d94] text-[10px]">Min sessions</p>
              </div>
              <div className="flex-1 bg-[#1c1130] rounded-2xl p-3.5 border border-purple-500/15 text-center shadow-xl">
                <TbShieldCheck className="text-[#c084fc] text-xl mx-auto" />
                <p className="text-white text-[13px] font-semibold mt-1">Certified</p>
                <p className="text-[#7a6d94] text-[10px]">Artists</p>
              </div>
            </div>

            {/* Available Services Title */}
            <div className="flex items-center gap-2 mb-4 px-1">
              <div className="w-[3px] h-4 bg-[#c084fc] rounded-full"></div>
              <span className="text-white text-[13px] font-semibold tracking-wide uppercase">Available services</span>
            </div>

            {catProduct?.length === 0 ? (
              <div className="flex flex-col justify-center items-center py-20 text-neutral-400 font-medium bg-[#1c1130]/30 border border-white/5 rounded-3xl">
                <span className="text-4xl mb-4">✨</span>
                <span>Coming soon! We are preparing services for you.</span>
              </div>
            ) : (
              <div className="flex flex-col gap-4">
                {catProduct.map((ele) => {
                  const details = getServiceDetails(ele.name, currentCategory?.name);
                  const isBridal = details.isBridal;
                  const isBooked = cart_data.includes(ele._id);
                  
                  return (
                    <div 
                      className={`group rounded-3xl p-5 border transition-all duration-200 active:scale-[0.98] cursor-pointer shadow-lg hover:shadow-xl ${
                        isBridal 
                          ? "bg-[#1c1130] border-[#e8356d]/20 hover:border-[#e8356d]/40" 
                          : "bg-[#1c1130] border-purple-500/15 hover:border-purple-500/30"
                      }`} 
                      key={ele._id}
                      onClick={() => addToCartHandler(ele)}
                    >
                      <div className="flex justify-between items-start gap-4 mb-3.5">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-1.5 mb-1.5">
                            {isBridal ? (
                              <>
                                <TbCrown className="text-[#e8356d] text-sm" />
                                <span className="text-[9px] text-[#e8356d] font-bold tracking-wider uppercase">BRIDAL SPECIAL</span>
                              </>
                            ) : (
                              <>
                                <TbDiamond className="text-[#c084fc] text-sm" />
                                <span className="text-[9px] text-[#c084fc] font-bold tracking-wider uppercase">PROFESSIONAL SERVICE</span>
                              </>
                            )}
                          </div>
                          
                          <h3 className="text-[16px] font-bold text-white tracking-tight leading-tight truncate">
                            {ele.name}
                          </h3>
                          
                          <div className="flex items-center gap-1 mt-1.5">
                            <IoIosStar className="text-[#fbbf24] text-xs" />
                            <span className="text-[#fbbf24] text-xs font-semibold">{details.rating}</span>
                            <span className="text-[#7a6d94] text-xs">· {details.ratingsCount}</span>
                          </div>
                        </div>

                        {/* Book now button */}
                        <div className="flex-shrink-0">
                          <button
                            className={`text-xs font-semibold px-4 py-2 rounded-xl transition-all duration-150 active:scale-95 shadow-sm ${
                              isBooked
                                ? "bg-red-500/25 text-red-400 border border-red-500/30 hover:bg-red-500/35"
                                : isBridal
                                  ? "bg-[#e8356d] text-white hover:bg-[#d0285a]"
                                  : "bg-[#c084fc] text-[#1c1130] hover:bg-[#b074ec]"
                            }`}
                            onClick={(e) => {
                              e.stopPropagation();
                              addToCartHandler(ele);
                            }}
                          >
                            {isBooked ? "Remove" : "Book now"}
                          </button>
                        </div>
                      </div>

                      {/* Pricing and Details */}
                      <div className="border-t border-white/5 pt-3 flex items-center gap-4 mb-3">
                        <div className="flex items-center gap-1.5">
                          <TbTag className={isBridal ? "text-[#e8356d] text-base" : "text-[#c084fc] text-base"} />
                          <span className="text-white text-base font-bold">₹{ele.price}</span>
                        </div>
                        <div className="flex items-center gap-1.5 text-[#7a6d94]">
                          <TbClock className="text-sm" />
                          <span className="text-xs">{details.duration}</span>
                        </div>
                        <span 
                          className={`text-[9px] font-semibold px-2 py-0.5 rounded-full ml-auto ${
                            isBridal
                              ? "bg-[#e8356d]/10 text-[#e8356d]"
                              : "bg-emerald-500/10 text-emerald-400"
                          }`}
                        >
                          {details.badgeType}
                        </span>
                      </div>

                      {/* Description */}
                      <p className="text-[#7a6d94] text-xs leading-relaxed font-medium">
                        {ele.description || details.desc}
                      </p>

                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>
    </Layout>
  );
};

export default CategoryProductPage;