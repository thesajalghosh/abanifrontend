"use client";
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, A11y, Autoplay } from "swiper/modules";
import { IoArrowForward } from "react-icons/io5";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const BookCrousel = () => {
  const slidesData = [
    {
      bgImage: "/images/carousel_hair.png",
      tag: "Luxury Hair Styling",
      title: "Elegant Hair Design ✦",
      desc: "Expert salon-quality styling and haircuts right in your living room.",
      btnText: "Book Hair Care",
    },
    {
      bgImage: "/images/carousel_makeup.png",
      tag: "Bridal & Party Glam",
      title: "Exquisite Makeovers ✦",
      desc: "Stunning makeup and customized glamour for your most cherished events.",
      btnText: "Book Makeover",
    },
    {
      bgImage: "/images/carousel_skincare.png",
      tag: "Skincare & Facials",
      title: "Luminous Glow ✦",
      desc: "Reinvigorate your skin with premium, organic facial treatments.",
      btnText: "Book Skincare",
    },
    {
      bgImage: "/images/carousel_massage.png",
      tag: "Wellness Massage",
      title: "Therapeutic Relaxation ✦",
      desc: "Deeply relaxing home massages to restore balance, harmony and calm.",
      btnText: "Book Massage",
    },
  ];

  const handleScrollToServices = () => {
    const element = document.getElementById("categories-section");
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="w-full max-w-4xl mx-auto px-4 pt-4">
      <div className="rounded-[24px] overflow-hidden shadow-xl shadow-purple-950/10">
        <Swiper
          modules={[Navigation, Pagination, A11y, Autoplay]}
          spaceBetween={0}
          slidesPerView={1}
          pagination={{ clickable: true }}
          autoplay={{ delay: 4000, disableOnInteraction: false }}
          loop={true}
          className="h-[245px] w-full"
        >
          {slidesData.map((slide, index) => (
            <SwiperSlide key={index} className="relative h-full w-full">
              {/* Sleek Gradient Background */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#2d1b4e] to-[#1a0f2e] pointer-events-none" />
              
              {/* Slide Background Image with premium blend/opacity */}
              <img
                src={slide.bgImage}
                alt={slide.title}
                className="absolute inset-0 w-full h-full object-cover filter brightness-[0.55] opacity-40 pointer-events-none"
              />
              
              {/* Sleek Gradient Overlays to blend image and ensure text readability */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#1a0f2e] via-[#1a0f2e]/60 to-transparent pointer-events-none" />
              <div className="absolute inset-0 bg-gradient-to-r from-[#2d1b4e]/95 via-[#1a0f2e]/80 to-transparent pointer-events-none" />
              
              {/* Overlapping glowing radial circles */}
              <div className="absolute -top-5 -right-5 w-32 h-32 bg-[radial-gradient(circle,_rgba(232,53,109,0.22)_0%,_transparent_70%)] rounded-full pointer-events-none" />
              <div className="absolute -bottom-5 right-8 w-24 h-24 bg-[radial-gradient(circle,_rgba(147,51,234,0.18)_0%,_transparent_70%)] rounded-full pointer-events-none" />
              
              {/* Premium Content Overlay */}
              <div className="absolute inset-0 z-10 p-6 flex flex-col justify-between text-white">
                <div className="flex flex-col gap-1.5 mt-1">
                  <span className="bg-gradient-to-r from-[#e8356d] to-[#ff6b9d] text-white text-[9px] font-bold uppercase tracking-wider px-3 py-1 rounded-full w-max shadow-sm">
                    {slide.tag}
                  </span>
                  
                  <p className="text-[10px] text-neutral-400 font-semibold mt-2.5 mb-0.5 opacity-90">
                    Beauty Package
                  </p>
                  
                  <h2 className="text-xl sm:text-2xl font-semibold tracking-tight m-0 text-white drop-shadow-md leading-tight">
                    {slide.title}
                  </h2>
                  
                  <p className="text-xs text-[#a89fc2] max-w-[280px] sm:max-w-[340px] font-normal leading-relaxed drop-shadow-sm mt-1">
                    {slide.desc}
                  </p>
                </div>

                {/* Pink Action Button */}
                <div className="mb-2">
                  <button
                    onClick={handleScrollToServices}
                    className="bg-[#e8356d] hover:bg-[#d82a5c] text-white font-semibold text-xs py-2.5 px-5 rounded-xl transition-all duration-300 active:scale-95 shadow-md shadow-pink-500/10 flex items-center gap-1.5"
                  >
                    {slide.btnText}
                    <IoArrowForward size={14} />
                  </button>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

export default BookCrousel;

