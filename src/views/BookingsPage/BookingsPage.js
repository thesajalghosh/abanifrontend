"use client";
import axios from "axios";
import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import Layout from "../../layout/Layout";
import { isEmpty } from "../../utils/CommonUtilsFunction";
import { MdCurrencyRupee } from "react-icons/md";

const BookingsPage = () => {
  const [allBookings, setAllBookings] = useState();
  const user_info = useSelector((state) => state.auth.user);

  const getAllBookings = async () => {
    try {
      const get_all_bookings = await axios.get(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/v1/order/get-single-user-order/${user_info._id}`);
      if (get_all_bookings.data.success) {
        setAllBookings(get_all_bookings.data.orders);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getAllBookings();
  }, []);

  return (
    <Layout headerEle={"Bookings"}>
      <div className="min-h-screen bg-[#0f0b1a] pt-16 pb-24 text-neutral-200">
        <div className="max-w-4xl mx-auto px-4 mt-6 flex flex-col gap-5">
          
          {isEmpty(allBookings) && (
            <div className="flex flex-col justify-center items-center py-24 text-neutral-400 font-medium">
              <span className="text-4xl mb-4">📅</span>
              <span>No bookings found. Start booking premium salon services today!</span>
            </div>
          )}

          {!isEmpty(allBookings) && (allBookings ?? [])?.map((ele, i) => (
            <div 
              className="bg-[#1a1028] border border-white/5 rounded-[28px] p-5 shadow-lg flex flex-col gap-4 hover:border-white/10 transition-all duration-300" 
              key={ele?._id}
            >
              {/* Header */}
              <div className="flex justify-between items-center border-b border-white/5 pb-3">
                <span className="font-extrabold text-white text-base">Booking #{i + 1}</span>
                <span className="text-[10px] text-neutral-500 font-mono select-all">ID: {ele?._id?.substring(0, 8)}...</span>
              </div>

              {/* Grid Metadata */}
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-0.5">
                  <span className="text-neutral-500 text-[10px] uppercase font-bold tracking-wider">Service Date</span>
                  <span className="font-semibold text-white text-sm">
                    {new Date(ele?.bookingDate).toLocaleDateString("en-GB", {
                      day: 'numeric',
                      month: 'short',
                      year: 'numeric'
                    })}
                  </span>
                </div>
                <div className="flex flex-col gap-0.5">
                  <span className="text-neutral-500 text-[10px] uppercase font-bold tracking-wider">Time Slot</span>
                  <span className="font-semibold text-white text-sm">{ele?.timeSlot?.value || "N/A"}</span>
                </div>
              </div>

              {/* Items List */}
              <div className="flex flex-col gap-3 py-1">
                {ele?.items.map((item, index) => (
                  <div className="border-b border-dashed border-white/5 pb-3 last:border-none last:pb-0" key={index}>
                    <div className="flex justify-between items-start gap-4">
                      <div className="text-sm font-bold text-neutral-200">
                        {index + 1}. {item?.product?.name}
                      </div>
                      <div className="flex items-center text-sm font-extrabold text-white">
                        <MdCurrencyRupee size={12} className="text-neutral-400" />
                        <span>{item?.price}</span>
                      </div>
                    </div>
                    
                    <div className="flex gap-3 text-[10px] text-neutral-500 font-semibold mt-1">
                      <span>Expected time - 1 hr 35 min</span>
                      <span>•</span>
                      <span>Qty: {item?.quantity}</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Order and Payment Status */}
              <div className="flex justify-between items-center pt-3 border-t border-white/5 mt-1">
                <div className="flex flex-col gap-1">
                  <span className="text-neutral-500 text-[10px] uppercase font-bold tracking-wider">Payment</span>
                  <span className={`text-[10px] font-black uppercase px-2.5 py-0.5 rounded-lg w-max ${
                    ele?.paymentStatus?.toLowerCase() === "paid" || ele?.paymentStatus?.toLowerCase() === "success"
                      ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                      : "bg-amber-500/10 text-amber-400 border border-amber-500/20"
                  }`}>
                    {ele?.paymentStatus || "Pending"}
                  </span>
                </div>

                <div className="flex flex-col gap-1 items-end">
                  <span className="text-neutral-500 text-[10px] uppercase font-bold tracking-wider">Order Status</span>
                  <span className={`text-[10px] font-black uppercase px-2.5 py-0.5 rounded-lg w-max ${
                    ele?.orderStatus?.toLowerCase() === "completed" || ele?.orderStatus?.toLowerCase() === "delivered"
                      ? "bg-violet-500/10 text-violet-400 border border-violet-500/20"
                      : "bg-blue-500/10 text-blue-400 border border-blue-500/20"
                  }`}>
                    {ele?.orderStatus || "Processing"}
                  </span>
                </div>
              </div>

            </div>
          ))}

        </div>
      </div>
    </Layout>
  );
};

export default BookingsPage;
