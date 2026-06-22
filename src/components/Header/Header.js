"use client";
import React from "react";
import { IoReorderThree, IoStar, IoNotificationsOutline } from "react-icons/io5";
import { IoIosHeartEmpty, IoIosSearch } from "react-icons/io";
import { isEmpty } from "../../utils/CommonUtilsFunction.js";
import { IoIosArrowRoundBack } from "react-icons/io";
import { useRouter } from "next/navigation";
import Logo_image from "../../Assets/abani_logo.jpg";

const Header = ({ backButton, backButtonFunction, headerEle }) => {
  const router = useRouter();

  const backFunction = () => {
    if (isEmpty(backButtonFunction)) {
      router.back();
    } else {
      backButtonFunction();
    }
  };

  return (
    <div>
      <div className="w-full fixed top-0 left-0 z-[9999999] bg-[#0f0b1a]/95 backdrop-blur-lg border-b border-white/5 h-16 transition-all duration-300">
        <div className="flex flex-row justify-between h-full items-center px-4 max-w-4xl mx-auto w-full">
          <div className="flex items-center gap-3 text-lg">
            {backButton && (
              <div className="p-1 hover:bg-neutral-800 rounded-full transition-colors cursor-pointer">
                <IoIosArrowRoundBack size={28} onClick={() => backFunction()} className="text-white" />
              </div>
            )}
            {isEmpty(headerEle) ? (
              <div className="flex justify-center items-center gap-2 cursor-pointer" onClick={() => router.push("/")}>
                <div className="h-9 w-9 bg-gradient-to-br from-[#e8356d] to-[#ff6b9d] rounded-[10px] flex items-center justify-center shadow-lg shadow-pink-500/10">
                  <IoStar className="text-white" size={18} />
                </div>
                <span className="font-medium text-white tracking-[0.3px] text-[17px] ml-2">The Abani</span>
              </div>
            ) : (
              <div className="font-extrabold text-white text-xl">{headerEle}</div>
            )}
          </div>
          <div className="flex gap-4 items-center">
            <div className="p-1.5 hover:bg-white/5 rounded-full transition-colors cursor-pointer text-[#bbb]">
              <IoIosSearch size={20} />
            </div>
            <div className="p-1.5 hover:bg-white/5 rounded-full transition-colors cursor-pointer text-[#bbb]">
              <IoNotificationsOutline size={20} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;
