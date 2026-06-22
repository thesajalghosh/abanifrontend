"use client";
import React from "react";
import CategoryComponent from "../../components/CategoryComponent/CategoryComponent";
import { useRouter } from "next/navigation";
import { useSelector } from "react-redux";
import BookCrousel from "../../components/BookCrousel/BookCrousel";
import { FaFacebook } from "react-icons/fa6";
import { FaLinkedinIn, FaInstagram } from "react-icons/fa";
import { IoLogoYoutube } from "react-icons/io5";
import { IoShieldCheckmarkOutline, IoSparklesOutline, IoRibbonOutline, IoSparkles, IoStar } from "react-icons/io5";

const HomePage = () => {
  const router = useRouter();
  const user = useSelector((state) => state.auth.user);
  const isLoggedIn = user && user.name;
  const firstName = isLoggedIn ? user.name.trim().split(/\s+/)[0] : "";

  const handleNavigation = (url, isExternal = false) => {
    if (isExternal) {
      window.open(url, "_blank", "noopener,noreferrer");
    } else {
      router.push(url);
    }
  };

  const getGreeting = () => {
    const hr = new Date().getHours();
    if (hr < 12) return "Good morning ✨";
    if (hr < 17) return "Good afternoon ✨";
    return "Good evening ✨";
  };

  return (
    <div className="mt-16 pb-24 overflow-y-auto bg-[#0f0b1a] min-h-screen">
      
      {/* Greeting Section */}
      <div className="px-5 pt-6 pb-2 max-w-4xl mx-auto">
        <p className="text-[#8b7ea8] text-xs sm:text-sm font-medium m-0 mb-0.5">{getGreeting()}</p>
        <p className="text-white text-lg sm:text-xl font-semibold m-0">
          {isLoggedIn ? `Ready for your glow-up, ${firstName}?` : "Ready for your glow-up?"}
        </p>
      </div>

      {/* 1. Premium Welcome Hero Card (Logged In) OR Premium Carousel (Guest) */}
      {isLoggedIn ? (
        <div className="px-4 pt-2">
          <div className="relative overflow-hidden bg-gradient-to-br from-[#2d1b4e] to-[#1a0f2e] border border-pink-500/10 text-white rounded-[24px] p-6 shadow-xl shadow-black/30 max-w-4xl mx-auto h-[235px] flex flex-col justify-between">
            {/* Overlapping glowing radial circles */}
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-[radial-gradient(circle,_rgba(232,53,109,0.22)_0%,_transparent_70%)] rounded-full pointer-events-none" />
            <div className="absolute -bottom-6 right-6 w-24 h-24 bg-[radial-gradient(circle,_rgba(147,51,234,0.18)_0%,_transparent_70%)] rounded-full pointer-events-none" />
            
            <div className="relative z-10 flex flex-col gap-1 mt-1">
              <span className="text-[#e8356d] text-[10px] font-extrabold uppercase tracking-widest">
                Premium Home Salon
              </span>
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight mt-1">
                Hello, {firstName} <span className="text-[#ff6b9d]">✦</span>
              </h1>
              <p className="text-xs text-[#a89fc2] max-w-[280px] font-medium leading-relaxed mt-1">
                Professional luxury hair & beauty, delivered straight to your door.
              </p>
            </div>

            {/* Action buttons matching screenshot */}
            <div className="relative z-10 flex gap-3.5 mb-1.5">
              <button 
                onClick={() => handleNavigation("/bookings")} 
                className="flex-1 max-w-[170px] border border-pink-500/30 hover:border-pink-500 bg-pink-500/10 hover:bg-[#e8356d] text-white font-bold text-xs py-2.5 rounded-[18px] transition-all duration-300 active:scale-95"
              >
                My Bookings
              </button>
              <button 
                onClick={() => {
                  const element = document.getElementById("categories-section");
                  element?.scrollIntoView({ behavior: "smooth" });
                }} 
                className="flex-1 max-w-[170px] border border-white/20 hover:border-white/50 bg-white/5 hover:bg-white/10 text-white font-bold text-xs py-2.5 rounded-[18px] transition-all duration-300 active:scale-95"
              >
                Browse Services
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="pt-2">
          <BookCrousel />
        </div>
      )}

      {/* 2. Category Section */}
      <div id="categories-section" className="mt-6 px-4 bg-transparent">
        <CategoryComponent />
      </div>

      {/* 3. Trust Badges Section matching mockup */}
      <div className="px-4 mt-6 max-w-4xl mx-auto">
        <div className="bg-[#1a1028] border border-white/5 rounded-2xl p-4 flex justify-around items-center">
          {/* Badge 1 */}
          <div className="text-center flex-1">
            <div className="w-11 h-11 bg-[#e8356d]/12 rounded-full flex items-center justify-center mx-auto mb-2 text-[#e8356d]">
              <IoShieldCheckmarkOutline size={20} />
            </div>
            <p className="text-[#ccc] text-[11px] font-medium m-0 leading-tight">
              Hygiene<br />First
            </p>
          </div>
          
          <div className="w-[0.5px] h-10 bg-white/10" />

          {/* Badge 2 */}
          <div className="text-center flex-1">
            <div className="w-11 h-11 bg-[#9333ea]/12 rounded-full flex items-center justify-center mx-auto mb-2 text-[#9333ea]">
              <IoStar size={18} />
            </div>
            <p className="text-[#ccc] text-[11px] font-medium m-0 leading-tight">
              Expert<br />Artists
            </p>
          </div>

          <div className="w-[0.5px] h-10 bg-white/10" />

          {/* Badge 3 */}
          <div className="text-center flex-1">
            <div className="w-11 h-11 bg-[#ffa726]/12 rounded-full flex items-center justify-center mx-auto mb-2 text-[#ffa726]">
              <IoRibbonOutline size={20} />
            </div>
            <p className="text-[#ccc] text-[11px] font-medium m-0 leading-tight">
              Top<br />Brands
            </p>
          </div>
        </div>
      </div>

      {/* 4. Limited Offer Card matching mockup */}
      <div className="px-4 mt-6 mb-8 max-w-4xl mx-auto">
        <div className="relative overflow-hidden bg-gradient-to-br from-[#1a0f2e] to-[#2d1b4e] border border-[#e8356d]/30 rounded-[18px] p-5 flex flex-row justify-between items-center shadow-md">
          <div className="flex flex-col z-10">
            <span className="bg-gradient-to-r from-[#e8b800] to-[#ffdd57] text-[#1a1000] text-[9px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full w-max">
              LIMITED OFFER
            </span>
            <p className="text-white text-lg font-semibold mt-2.5 mb-1 leading-tight">
              20% off your first booking
            </p>
            <p className="text-[#8b7ea8] text-xs font-normal">
              Use code <span className="text-[#c084fc] font-bold">ABANI20</span> at checkout
            </p>
          </div>

          <div className="w-11 h-11 bg-gradient-to-br from-[#e8356d] to-[#9333ea] rounded-xl flex items-center justify-center shrink-0 text-white shadow-lg shadow-pink-500/10 ml-2">
            <IoSparkles size={20} />
          </div>
        </div>
      </div>

      {/* Dark Slate Social Footer */}
      <div className="bg-[#0c0c0d] text-neutral-400 pt-12 pb-24 px-6 border-t border-neutral-900">
        <div className="max-w-4xl mx-auto flex flex-col gap-8">
          
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            <div className="flex flex-col gap-3">
              <span className="text-lg font-bold text-white tracking-tight">The Abani</span>
              <p className="text-xs text-neutral-500 leading-relaxed">
                Bringing premium, luxury hair care and salon services directly to your residence. Expert styling with maximum convenience.
              </p>
            </div>
            
            <div className="flex flex-col gap-3">
              <span className="text-xs font-bold uppercase tracking-wider text-white">Company</span>
              <div className="flex flex-col gap-2 text-xs text-neutral-500">
                <span className="hover:text-violet-400 transition-colors cursor-pointer">About us</span>
                <span className="hover:text-violet-400 transition-colors cursor-pointer" onClick={() => router.push("/terms-condition")}>Terms & Conditions</span>
                <span className="hover:text-violet-400 transition-colors cursor-pointer">Privacy policy</span>
                <span className="hover:text-violet-400 transition-colors cursor-pointer">Anti-discrimination policy</span>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <span className="text-xs font-bold uppercase tracking-wider text-white">For Customers</span>
              <div className="flex flex-col gap-2 text-xs text-neutral-500">
                <span className="hover:text-violet-400 transition-colors cursor-pointer">Client Reviews</span>
                <span className="hover:text-violet-400 transition-colors cursor-pointer">Categories near you</span>
                <span className="hover:text-violet-400 transition-colors cursor-pointer" onClick={() => router.push("/help-page")}>Contact & Support</span>
              </div>
            </div>
          </div>

          <hr className="border-neutral-900 my-2" />

          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-neutral-600">
            <span>© {new Date().getFullYear()} The Abani. All rights reserved.</span>
            
            <div className="flex gap-3 justify-center items-center">
              <div className="w-8 h-8 bg-neutral-900 hover:bg-[#583ebb] rounded-lg flex justify-center items-center cursor-pointer text-neutral-400 hover:text-white transition-all duration-300 hover:scale-105" onClick={() => handleNavigation("https://www.facebook.com/share/QqzPBPnw2hD5RJaa/", true)}>
                <FaFacebook size={18} />
              </div>
              <div className="w-8 h-8 bg-neutral-900 hover:bg-[#583ebb] rounded-lg flex justify-center items-center cursor-pointer text-neutral-400 hover:text-white transition-all duration-300 hover:scale-105" onClick={() => handleNavigation("https://www.linkedin.com/", true)}>
                <FaLinkedinIn size={18} />
              </div>
              <div className="w-8 h-8 bg-neutral-900 hover:bg-[#583ebb] rounded-lg flex justify-center items-center cursor-pointer text-neutral-400 hover:text-white transition-all duration-300 hover:scale-105" onClick={() => handleNavigation("https://www.instagram.com/theabani58/", true)}>
                <FaInstagram size={18} />
              </div>
              <div className="w-8 h-8 bg-neutral-900 hover:bg-[#583ebb] rounded-lg flex justify-center items-center cursor-pointer text-neutral-400 hover:text-white transition-all duration-300 hover:scale-105" onClick={() => handleNavigation("https://youtube.com/@theabani9891?si=O_CqYk-M69imQLif", true)}>
                <IoLogoYoutube size={18} />
              </div>
            </div>
          </div>
          
        </div>
      </div>
      
    </div>
  );
};

export default HomePage;
