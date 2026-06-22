"use client";
import React from "react";
import { IoHomeOutline, IoHome } from "react-icons/io5";
import { MdOutlineManageAccounts, MdManageAccounts } from "react-icons/md";
import { IoBagCheckOutline, IoBagCheck } from "react-icons/io5";
import { useRouter, usePathname } from "next/navigation";
import { IoBookmarksOutline, IoBookmarks } from "react-icons/io5";
import { useSelector } from "react-redux";

const Footer = () => {
  const router = useRouter();
  const pathname = usePathname();
  const cartData = useSelector((state) => state.cart.storeCart);

  if (pathname === "/cart-page") return null;

  const isActive = (path) => {
    if (path === "/" && pathname === "/") return true;
    if (path !== "/" && pathname?.startsWith(path)) return true;
    return false;
  };

  return (
    <div>
      <div className="fixed left-0 bottom-0 w-full z-[999] bg-[#120d20]/95 backdrop-blur-lg border-t border-white/5 pb-safe shadow-[0_-8px_30px_rgba(0,0,0,0.5)]">
        <div className="flex flex-row py-2 px-6 max-w-lg mx-auto justify-between items-center h-16">
          
          {/* Home */}
          <div 
            className={`flex flex-col items-center justify-center cursor-pointer transition-all duration-300 w-12 h-12 rounded-xl ${
              isActive("/") 
                ? "text-[#e8356d] scale-105" 
                : "text-[#6b6080] hover:text-[#e8356d]"
            }`} 
            onClick={() => router.push("/")}
          >
            <div className="transition-transform duration-300">
              {isActive("/") ? <IoHome size={22} /> : <IoHomeOutline size={22} />}
            </div>
            <div className="text-[10px] font-medium mt-0.5">Home</div>
          </div>

          {/* Booking */}
          <div 
            className={`flex flex-col items-center justify-center cursor-pointer transition-all duration-300 w-12 h-12 rounded-xl ${
              isActive("/bookings") 
                ? "text-[#e8356d] scale-105" 
                : "text-[#6b6080] hover:text-[#e8356d]"
            }`} 
            onClick={() => router.push("/bookings")}
          >
            <div className="transition-transform duration-300">
              {isActive("/bookings") ? <IoBookmarks size={22} /> : <IoBookmarksOutline size={22} />}
            </div>
            <div className="text-[10px] font-medium mt-0.5">Booking</div>
          </div>

          {/* Cart */}
          <div 
            className={`flex flex-col items-center justify-center relative cursor-pointer transition-all duration-300 w-12 h-12 rounded-xl ${
              isActive("/cart-page") 
                ? "text-[#e8356d] scale-105" 
                : "text-[#6b6080] hover:text-[#e8356d]"
            }`} 
            onClick={() => router.push("/cart-page")}
          >
            {cartData.length > 0 && (
              <div className="absolute bg-[#e8356d] text-white -right-[2px] -top-[2px] h-4.5 w-4.5 min-w-[18px] px-1 flex justify-center items-center rounded-full text-[9px] font-bold shadow-sm animate-pulse">
                {cartData.length}
              </div>
            )}
            <div className="transition-transform duration-300">
              {isActive("/cart-page") ? <IoBagCheck size={22} /> : <IoBagCheckOutline size={22} />}
            </div>
            <div className="text-[10px] font-medium mt-0.5">Cart</div>
          </div>

          {/* Account */}
          <div 
            className={`flex flex-col items-center justify-center cursor-pointer transition-all duration-300 w-12 h-12 rounded-xl ${
              isActive("/account") 
                ? "text-[#e8356d] scale-105" 
                : "text-[#6b6080] hover:text-[#e8356d]"
            }`} 
            onClick={() => router.push("/account")}
          >
            <div className="transition-transform duration-300">
              {isActive("/account") ? <MdManageAccounts size={24} /> : <MdOutlineManageAccounts size={24} />}
            </div>
            <div className="text-[10px] font-medium mt-0.5">Account</div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Footer;
