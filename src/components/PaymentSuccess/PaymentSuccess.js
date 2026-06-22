"use client";
import React from "react";
import { IoArrowBackOutline, IoCheckmarkCircle } from "react-icons/io5";
import { MdCurrencyRupee, MdOutlineCalendarMonth } from "react-icons/md";
import { FaMapMarkerAlt } from "react-icons/fa";
import { useRouter } from "next/navigation";
import { isNotEmpty } from "../../utils/CommonUtilsFunction";

const BookingSuccess = ({ totalBalance, setPaymentSuccessModal, successfulOrderDetails }) => {
  const router = useRouter();

  function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
  }

  const order = successfulOrderDetails?.order;

  return (
    <div className="fixed inset-0 z-[99999999] bg-[#121212] overflow-y-auto">
      {/* Header */}
      <div className="sticky top-0 z-10 flex gap-4 items-center px-5 py-4 bg-[#121212]/95 backdrop-blur-md border-b border-neutral-900">
        <div className="p-1.5 hover:bg-neutral-800 rounded-full transition-colors cursor-pointer">
          <IoArrowBackOutline size={22} onClick={() => setPaymentSuccessModal(false)} className="text-white" />
        </div>
        <span className="text-base font-extrabold text-white tracking-tight">Booking Confirmation</span>
      </div>

      <div className="max-w-xl mx-auto px-5 py-8 flex flex-col gap-6">
        
        {/* Success Hero */}
        <div className="flex flex-col items-center text-center gap-3 py-4">
          <div className="relative">
            <div className="absolute inset-0 bg-emerald-500/20 rounded-full blur-2xl scale-150 animate-pulse" />
            <IoCheckmarkCircle size={64} className="text-emerald-500 relative z-10 drop-shadow-lg" />
          </div>
          <h2 className="text-2xl font-black text-white tracking-tight mt-2">Booking Confirmed!</h2>
          <p className="text-sm text-neutral-400 font-medium max-w-xs leading-relaxed">
            Your service is booked. Our team will reach out to you shortly.
          </p>
          <div className="bg-neutral-800/50 border border-neutral-800 px-4 py-1.5 rounded-full mt-1">
            <span className="text-[11px] text-neutral-400 font-semibold">Order ID: </span>
            <span className="text-[11px] text-violet-400 font-bold font-mono">#{order?._id?.slice(-10)}</span>
          </div>
        </div>

        {/* Appointment Ticket Card */}
        <div className="relative overflow-hidden bg-gradient-to-br from-[#1c1a26] to-[#161618] border border-violet-900/30 rounded-[24px] shadow-lg">
          {/* Decorative notches */}
          <div className="absolute -left-3 top-1/2 -translate-y-1/2 w-6 h-6 bg-[#121212] rounded-full border-r border-violet-900/30 z-10" />
          <div className="absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-6 bg-[#121212] rounded-full border-l border-violet-900/30 z-10" />

          <div className="p-5 flex flex-col gap-4">
            {/* Date & Time */}
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-1">
                <span className="text-neutral-500 text-[9px] uppercase font-black tracking-wider">Booking Date</span>
                <span className="font-extrabold text-white text-sm flex items-center gap-1.5">
                  <MdOutlineCalendarMonth size={15} className="text-[#583ebb]" />
                  {formatDate(order?.bookingDate)}
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-neutral-500 text-[9px] uppercase font-black tracking-wider">Order Date</span>
                <span className="font-extrabold text-white text-sm flex items-center gap-1.5">
                  <MdOutlineCalendarMonth size={15} className="text-[#583ebb]" />
                  {formatDate(order?.createdAt)}
                </span>
              </div>
            </div>

            <div className="border-t border-dashed border-violet-950/40" />

            {/* Slot & Price */}
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-1">
                <span className="text-neutral-500 text-[9px] uppercase font-black tracking-wider">Time Slot</span>
                <span className="font-extrabold text-white text-sm">{order?.timeSlot?.value || "N/A"}</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-neutral-500 text-[9px] uppercase font-black tracking-wider">Total Price</span>
                <span className="font-extrabold text-white text-sm inline-flex items-center gap-0.5">
                  <MdCurrencyRupee size={14} className="text-neutral-400" />
                  {order?.totalPrice}
                </span>
              </div>
            </div>

            <div className="border-t border-dashed border-violet-950/40" />

            {/* Payment */}
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-1">
                <span className="text-neutral-500 text-[9px] uppercase font-black tracking-wider">Payment Method</span>
                <span className="font-bold text-white text-sm capitalize">{order?.paymentMode}</span>
              </div>
              {successfulOrderDetails?.paymentMode !== "online" && (
                <div className="flex flex-col gap-1">
                  <span className="text-neutral-500 text-[9px] uppercase font-black tracking-wider">Payment Status</span>
                  <span className={`font-bold text-sm capitalize inline-flex items-center gap-1.5 ${
                    order?.paymentStatus === "paid" ? "text-emerald-400" : "text-amber-400"
                  }`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${order?.paymentStatus === "paid" ? "bg-emerald-400" : "bg-amber-400"} animate-pulse`} />
                    {order?.paymentStatus}
                  </span>
                </div>
              )}
            </div>

            <div className="border-t border-dashed border-violet-950/40" />

            {/* Address */}
            <div className="flex flex-col gap-1.5">
              <span className="text-neutral-500 text-[9px] uppercase font-black tracking-wider">Service Address</span>
              <span className="font-medium text-neutral-200 text-xs leading-relaxed flex items-start gap-1.5">
                <FaMapMarkerAlt size={12} className="text-violet-400 mt-0.5 flex-shrink-0" />
                <span>
                  {isNotEmpty(order?.address) && isNotEmpty(order?.address?.addressLine1) && order?.address?.addressLine1}{" "}
                  {isNotEmpty(order?.address) && isNotEmpty(order?.address?.addressLine2) && order?.address?.addressLine2}{" "}
                  {isNotEmpty(order?.address) && isNotEmpty(order?.address?.addressLine3) && order?.address?.addressLine3}{" "}
                  {isNotEmpty(order?.address) && isNotEmpty(order?.address?.landmark) && order?.address?.landmark}{" "}
                  {isNotEmpty(order?.address) && isNotEmpty(order?.address?.pincode) && order?.address?.pincode}
                </span>
              </span>
            </div>

            <div className="border-t border-dashed border-violet-950/40" />

            {/* Booked Services */}
            <div className="flex flex-col gap-2">
              <span className="text-neutral-500 text-[9px] uppercase font-black tracking-wider">Booked Services</span>
              <div className="flex flex-col gap-1.5">
                {(successfulOrderDetails?.items ?? [])?.map((item, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <span className="w-5 h-5 rounded-full bg-violet-500/15 border border-violet-500/25 text-violet-400 text-[9px] font-black flex items-center justify-center flex-shrink-0">
                      {index + 1}
                    </span>
                    <span className="font-semibold text-neutral-200 text-xs">{item?.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3 mt-2">
          <button
            className="flex-1 py-3.5 px-5 text-xs font-extrabold text-white bg-[#583ebb] hover:bg-[#4d36a5] rounded-xl shadow-lg shadow-purple-950/20 cursor-pointer transition-all duration-200 hover:scale-[1.02] active:scale-95"
            onClick={() => router.push("/bookings")}
          >
            Track Booking
          </button>
          <button
            className="flex-1 py-3.5 px-5 text-xs font-extrabold text-neutral-300 bg-transparent border border-neutral-800 hover:bg-neutral-800 hover:text-white rounded-xl cursor-pointer transition-all duration-200 hover:scale-[1.01] active:scale-95"
            onClick={() => router.push("/")}
          >
            Back to Home
          </button>
        </div>
      </div>
    </div>
  );
};

export default BookingSuccess;
