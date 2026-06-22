"use client";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useRouter } from "next/navigation";
import { MdCurrencyRupee, MdOutlineCalendarMonth, MdPayment } from "react-icons/md";
import { FaUser, FaEnvelope, FaPhoneAlt, FaMapMarkerAlt, FaMinus, FaPlus, FaCheck } from "react-icons/fa";
import { BiLoaderAlt } from "react-icons/bi";
import { IoSparklesOutline } from "react-icons/io5";
import Loader from "../../components/Loader/Loader";
import axios from "axios";
import Layout from "../../layout/Layout";
import { setStoreCart } from "../../Store/cartSlice";
import { isEmpty, isNotEmpty } from "../../utils/CommonUtilsFunction";
import BookingSuccess from "../../components/PaymentSuccess/PaymentSuccess";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { joiResolver } from "@hookform/resolvers/joi";
import { useForm } from "react-hook-form";
import Joi from "joi";
import LocationMap from "../../components/LocationMap/LocationMap";

const CartPage = () => {
  const cartData = useSelector((state) => state.cart.storeCart);
  const user = useSelector((state) => state.auth.user);
  const token = useSelector((state) => state.auth.token);
  const dispatch = useDispatch();
  const router = useRouter();

  const [currentStep, setCurrentStep] = useState(1);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [price, setPrice] = useState(0);
  const [loader, setLoader] = useState(false);
  const [timeSlotData, setTimeSlotData] = useState(null);
  const [bookingDetails, setBookingDetails] = useState({
    name: "", email: "", contact: "",
    address1: "", address2: "", address3: "",
    landmark: "", pincode: "",
    bookingDate: new Date(), slot: null, paymentMode: "", coordinates: null,
  });

  const [paymentVerifyLoadingModal, setPaymentVerifyLoadingModal] = useState(false);
  const [paymentSuccessModal, setPaymentSuccessModal] = useState(false);
  const [cashBookingConfirmModal, setCashBookingConfirmModal] = useState(false);
  const [cashOrderLoading, setCashOrderLoading] = useState(false);
  const [makePaymentButtonLoading, setMakePaymentButtonLoading] = useState(false);
  const [successfulOrderDetails, setSuccessfulOrderDetails] = useState(null);
  const [captcha, setCaptcha] = useState("");
  const [slotBookingDataFilleAlert, setSlotBookingDataFilleAlert] = useState(null);

  const CAPTCHA_VALUE = "56712";
  const TIME_SLOT_OBJECT = {
    first: "9AM - 10AM", second: "10AM - 11AM", third: "11AM - 12PM",
    fourth: "1PM - 2PM", fifth: "2PM - 3PM", sixth: "3PM - 4PM",
    seventh: "5PM - 6PM", eight: "7PM - 8PM",
  };

  useEffect(() => {
    if (user) {
      setBookingDetails((prev) => ({
        ...prev,
        name: prev.name || user.name || "",
        email: prev.email || user.email || "",
        contact: prev.contact || user.phone || "",
      }));
    }
  }, [user]);

  useEffect(() => {
    if (document.querySelector('script[src="https://checkout.razorpay.com/v1/checkout.js"]')) return;
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    document.body.appendChild(script);
  }, []);

  useEffect(() => {
    let temp = 0;
    for (let i = 0; i < cartData.length; i++) {
      temp += cartData[i].price * cartData[i].buyqun;
    }
    setPrice(temp);
  }, [cartData]);

  const minusHandler = (ele) => {
    let withMinus = { ...ele, buyqun: ele.buyqun - 1 };
    let updated = cartData
      .map((item) => (item._id === withMinus._id ? (withMinus.buyqun === 0 ? null : withMinus) : item))
      .filter(Boolean);
    dispatch(setStoreCart(updated));
  };

  const plusHandeler = (ele) => {
    let withPlus = { ...ele, buyqun: ele.buyqun + 1 };
    dispatch(setStoreCart(cartData.map((item) => (item._id === withPlus._id ? withPlus : item))));
  };

  const backFunction = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
    else router.back();
  };

  const handleLocationSelect = (data) => {
    setValue("address1", data.address1, { shouldValidate: true });
    setValue("address2", data.address2, { shouldValidate: true });
    setValue("landmark", data.landmark, { shouldValidate: true });
    setValue("pincode", data.pincode, { shouldValidate: true });
    setBookingDetails((prev) => ({
      ...prev, address1: data.address1, address2: data.address2,
      landmark: data.landmark, pincode: data.pincode,
      coordinates: { lat: data.lat, lng: data.lng },
    }));
  };

  const handelSlotBook = (key, value) => {
    setTimeSlotData(key);
    setBookingDetails((prev) => ({ ...prev, slot: { key, value } }));
    setSlotBookingDataFilleAlert(null);
  };

  const handleDetailsChange = (e, field) => {
    const val = field === "bookingDate" ? e : e.target.value;
    setBookingDetails((prev) => ({ ...prev, [field]: val }));
    setSlotBookingDataFilleAlert(null);
  };

  function generate20DigitNumber() {
    let n = "";
    for (let i = 0; i < 20; i++) n += Math.floor(Math.random() * 10);
    return n;
  }

  const handelFinalBookingForCash = async () => {
    setCashOrderLoading(true);
    try {
      const order = await axios.post(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/v1/order/create-cash-order`,
        {
          user: user._id, items: cartData,
          address: { address1: bookingDetails.address1, address2: bookingDetails.address2, address3: bookingDetails.address3, landmark: bookingDetails.landmark, pincode: bookingDetails.pincode },
          bookingDate: bookingDetails.bookingDate, timeSlot: bookingDetails.slot, paymentMode: bookingDetails.paymentMode,
        },
        { headers: { authorization: `Bearer ${token}`, "Content-Type": "application/json" } }
      );
      if (order?.data?.success) {
        setSuccessfulOrderDetails(order?.data?.order);
        setPaymentSuccessModal(true);
        setCashBookingConfirmModal(false);
        dispatch(setStoreCart([]));
      }
    } catch (error) {
      console.log(error);
    } finally {
      setCashOrderLoading(false);
    }
  };

  const handelFinalOrder = async () => {
    if (isEmpty(bookingDetails.paymentMode)) {
      setSlotBookingDataFilleAlert({ paymentMode: "Please select a payment mode" });
      return;
    }
    if (bookingDetails.paymentMode === "cash") { setCashBookingConfirmModal(true); return; }

    setMakePaymentButtonLoading(true);
    try {
      const { data } = await axios.get(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/v1/razorpay-key`);
      const final_order = await axios.post(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/v1/order/create-order`,
        { ...bookingDetails, items: cartData, user: user._id, amount: price * 100, currency: "INR", receipt: `receipt#${generate20DigitNumber()}` },
        { headers: { authorization: `Bearer ${token}`, "Content-Type": "application/json" } }
      );
      const options = {
        key: data?.key, amount: final_order?.data?.order?.totalPrice * 100, currency: "INR",
        name: "The Abani", description: "Transaction", image: "https://your_logo_url",
        order_id: final_order?.data?.razorpay_id_for_send,
        handler: async function (response) {
          setPaymentVerifyLoadingModal(true);
          try {
            const verifyRes = await axios.post(
              `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/v1/order/verify-payment`,
              { order_id: response?.razorpay_order_id, payment_id: response?.razorpay_payment_id, signature: response?.razorpay_signature, mongo_order_id: final_order?.data?.order?._id, items: cartData },
              { headers: { authorization: `Bearer ${token}`, "Content-Type": "application/json" } }
            );
            dispatch(setStoreCart([]));
            setPaymentSuccessModal(true);
            setSuccessfulOrderDetails(verifyRes.data);
          } catch (error) { console.error("Error verifying payment:", error); }
          finally { setPaymentVerifyLoadingModal(false); }
        },
        prefill: { name: bookingDetails?.name || "Your Name", email: bookingDetails?.email || "email@example.com", contact: bookingDetails?.contact || "1234567890" },
        theme: { color: "#7c3aed" },
      };
      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (error) { console.log("Error placing final order:", error); }
    finally { setMakePaymentButtonLoading(false); }
  };

  const schema = Joi.object({
    address1: Joi.string().required().messages({ "string.empty": "Address line 1 is required." }),
    address2: Joi.string().required().messages({ "string.empty": "Address line 2 is required." }),
    address3: Joi.string().optional().allow(""),
    landmark: Joi.string().required().messages({ "string.empty": "Landmark is required." }),
    pincode: Joi.string().pattern(/^\d{6}$/).required().messages({ "string.empty": "Pincode is required.", "string.pattern.base": "Pincode must be a valid 6-digit number." }),
  });

  const { register, handleSubmit, setValue, formState: { errors } } = useForm({ resolver: joiResolver(schema) });

  const onAddressSubmit = (data) => {
    const updatedDetails = { ...bookingDetails, ...data };
    setBookingDetails(updatedDetails);

    if (isEmpty(updatedDetails.paymentMode)) {
      setSlotBookingDataFilleAlert({ paymentMode: "Please select a payment mode" });
      return;
    }
    setSlotBookingDataFilleAlert(null);

    if (updatedDetails.paymentMode === "cash") {
      setCashBookingConfirmModal(true);
    } else {
      handelFinalOrder(updatedDetails);
    }
  };

  const handleStep1Submit = () => {
    if (!bookingDetails.bookingDate) { setSlotBookingDataFilleAlert({ bookingtext: "Please select booking date" }); return; }
    if (!bookingDetails.slot) { setSlotBookingDataFilleAlert({ slottext: "Please select a time slot" }); return; }
    if (isEmpty(bookingDetails.name) || isEmpty(bookingDetails.contact)) {
      setSlotBookingDataFilleAlert({ detailsText: "Please fill in name and phone number" }); return;
    }
    setSlotBookingDataFilleAlert(null);
    setCurrentStep(2);
  };

  // ─── Shared input class ───
  const inputCls = "w-full px-3.5 py-2.5 rounded-lg border border-white/5 text-sm font-medium text-white focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500/10 transition-all duration-200 bg-[#161320]";

  return (
    <Layout backFunction={backFunction} headerEle={`Checkout (Step ${currentStep} of 2)`} backButton={true}>
      <style>{`
        /* ── Premium Dark Datepicker Theme ── */
        .react-datepicker-wrapper,
        .react-datepicker__input-container {
          width: 100% !important;
        }
        .react-datepicker {
          background-color: #161618 !important;
          border: none !important;
          border-radius: 16px !important;
          font-family: inherit !important;
          width: 100% !important;
          font-size: 0.85rem !important;
        }
        .react-datepicker__month-container {
          width: 100% !important;
        }
        .react-datepicker__header {
          background-color: #161618 !important;
          border-bottom: 1px solid #262626 !important;
          border-top-left-radius: 16px !important;
          border-top-right-radius: 16px !important;
          padding: 14px 8px 10px !important;
        }
        .react-datepicker__current-month {
          color: #ffffff !important;
          font-weight: 800 !important;
          font-size: 0.95rem !important;
          letter-spacing: -0.025em !important;
          margin-bottom: 6px !important;
        }
        .react-datepicker__day-names {
          display: flex !important;
          justify-content: space-around !important;
          margin-top: 4px !important;
        }
        .react-datepicker__day-name {
          color: #737373 !important;
          font-weight: 700 !important;
          font-size: 0.7rem !important;
          width: 2.2rem !important;
          line-height: 2.2rem !important;
          margin: 0 !important;
          text-transform: uppercase !important;
        }
        .react-datepicker__month {
          margin: 6px 0 !important;
        }
        .react-datepicker__week {
          display: flex !important;
          justify-content: space-around !important;
        }
        .react-datepicker__day {
          color: #e5e5e5 !important;
          font-weight: 600 !important;
          font-size: 0.8rem !important;
          width: 2.2rem !important;
          line-height: 2.2rem !important;
          margin: 2px 0 !important;
          border-radius: 9999px !important;
          transition: all 0.15s ease !important;
        }
        .react-datepicker__day:hover {
          background-color: #27272a !important;
          color: #ffffff !important;
        }
        .react-datepicker__day--today {
          color: #a78bfa !important;
          font-weight: 800 !important;
          background-color: transparent !important;
        }
        .react-datepicker__day--selected,
        .react-datepicker__day--selected:hover {
          background: linear-gradient(135deg, #7c3aed, #583ebb) !important;
          color: #ffffff !important;
          font-weight: 800 !important;
          box-shadow: 0 4px 14px rgba(88, 62, 187, 0.35) !important;
        }
        .react-datepicker__day--keyboard-selected {
          background-color: #4d36a5 !important;
          color: #ffffff !important;
        }
        .react-datepicker__day--disabled {
          color: #333333 !important;
          cursor: not-allowed !important;
        }
        .react-datepicker__day--disabled:hover {
          background-color: transparent !important;
          color: #333333 !important;
        }
        .react-datepicker__day--outside-month {
          color: #404040 !important;
        }
        /* Navigation arrows */
        .react-datepicker__navigation {
          top: 14px !important;
          width: 32px !important;
          height: 32px !important;
          border-radius: 10px !important;
          display: flex !important;
          align-items: center !important;
          justify-content: center !important;
        }
        .react-datepicker__navigation:hover {
          background-color: #27272a !important;
        }
        .react-datepicker__navigation--previous {
          left: 10px !important;
        }
        .react-datepicker__navigation--next {
          right: 10px !important;
        }
        .react-datepicker__navigation-icon {
          position: relative !important;
          top: 0 !important;
          font-size: 16px !important;
        }
        .react-datepicker__navigation-icon::before {
          border-color: #a3a3a3 !important;
          border-width: 2px 2px 0 0 !important;
          width: 8px !important;
          height: 8px !important;
          top: 50% !important;
          transform: translateY(-50%) rotate(45deg) !important;
        }
        .react-datepicker__navigation-icon--previous::before {
          transform: translateY(-50%) rotate(-135deg) !important;
          right: -2px !important;
        }
        .react-datepicker__navigation:hover .react-datepicker__navigation-icon::before {
          border-color: #ffffff !important;
        }
      `}</style>
      {loader && <Loader />}

      <div className="max-w-[1200px] mx-auto mt-[90px] mb-24 px-4 min-h-[80vh] font-[Poppins,Inter,sans-serif] text-neutral-200">
        {cartData.length === 0 ? (
          /* ─── Premium Empty Cart ─── */
          <div className="flex flex-col justify-center items-center h-[70vh] gap-6 bg-[#1a1028] border border-white/5 rounded-[32px] p-8 max-w-lg mx-auto shadow-xl mt-12 relative overflow-hidden">
            <div className="absolute right-0 top-0 w-36 h-36 bg-violet-600/10 rounded-full translate-x-8 -translate-y-8 blur-3xl pointer-events-none" />
            <span className="text-5xl animate-bounce">🛒</span>
            <div className="flex flex-col gap-1 text-center mt-2">
              <span className="text-lg font-black text-white tracking-tight">Your Cart is empty</span>
              <p className="text-xs text-neutral-400 max-w-xs font-semibold leading-relaxed">
                Unlock salon-quality beauty and styling services right at your residence.
              </p>
            </div>
            <button 
              onClick={() => router.push("/")} 
              className="bg-[#583ebb] hover:bg-[#4d36a5] text-white font-extrabold text-xs px-8 py-3.5 rounded-[18px] shadow-lg shadow-purple-950/20 active:scale-95 transition-all w-full max-w-xs mt-2 cursor-pointer"
            >
              Start Booking Services
            </button>
          </div>
        ) : (
          /* ─── Main Grid ─── */
          <div className="grid grid-cols-1 lg:grid-cols-[1.6fr_1fr] gap-6 items-start">

            {/* ─── Left: Checkout Steps ─── */}
            <div className="bg-[#1a1028] rounded-3xl border border-white/5 shadow-lg p-6">

              {/* Premium Progress Bar Stepper */}
              <div className="flex items-center justify-between mb-10 px-2 relative max-w-lg mx-auto">
                {[
                  { n: 1, label: "Choose Time Slot" },
                  { n: 2, label: "Review & Pay" },
                ].map((step, idx) => (
                  <React.Fragment key={step.n}>
                    {idx > 0 && (
                      <div className="flex-grow h-[3px] mx-4 -translate-y-3.5 rounded-full overflow-hidden bg-white/5 relative">
                        <div className={`absolute left-0 top-0 h-full bg-gradient-to-r from-violet-600 to-[#583ebb] transition-all duration-500 ${currentStep >= step.n ? "w-full" : "w-0"}`} />
                      </div>
                    )}
                    <div className={`flex flex-col items-center gap-2.5 z-[2] transition-all duration-300 ${currentStep >= step.n ? "opacity-100" : "opacity-50"}`}>
                      <span className={`w-10 h-10 rounded-full flex items-center justify-center text-xs font-extrabold transition-all duration-300 border-2 ${
                        currentStep === step.n 
                          ? "bg-[#583ebb] border-violet-500 text-white shadow-lg shadow-violet-500/30 scale-110 ring-4 ring-violet-500/15" 
                          : currentStep > step.n 
                            ? "bg-emerald-600 border-emerald-500 text-white shadow-lg shadow-emerald-500/20" 
                            : "bg-[#161320] border-white/5 text-neutral-500"
                      }`}>
                        {currentStep > step.n ? <FaCheck size={10} /> : step.n}
                      </span>
                      <span className={`text-[10px] font-black uppercase tracking-wider ${currentStep >= step.n ? "text-violet-400" : "text-neutral-500"}`}>
                        {step.label}
                      </span>
                    </div>
                  </React.Fragment>
                ))}
              </div>

              {/* ═══ STEP 1: Choose Time Slot ═══ */}
              {currentStep === 1 && (
                <div className="flex flex-col gap-5 animate-[fadeIn_0.4s_ease]">
                  <div className="flex flex-col gap-1">
                    <h2 className="text-xl font-black text-white tracking-tight m-0">Select Date & Time Slot</h2>
                    <p className="text-xs text-neutral-400 m-0 font-semibold">Pick a convenient schedule and review your contact info.</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-[1.1fr_1.3fr] gap-6 items-start mt-2">
                    {/* Calendar */}
                    <div className="bg-[#161320] border border-white/5 p-5 rounded-2xl flex flex-col shadow-sm">
                      <label className="text-[10px] font-black text-neutral-300 uppercase tracking-widest mb-4 flex items-center gap-1.5">
                        <MdOutlineCalendarMonth size={16} className="text-[#583ebb]" /> Select Date
                      </label>
                      <div className="w-full">
                        <DatePicker
                          inline
                          selected={selectedDate}
                          minDate={new Date()}
                          onChange={(date) => {
                            setSelectedDate(date);
                            setBookingDetails((prev) => ({ ...prev, bookingDate: date }));
                          }}
                        />
                      </div>
                      {slotBookingDataFilleAlert?.bookingtext && (
                        <div className="bg-red-500/10 border border-red-500/20 text-red-400 px-3 py-2 rounded-xl text-[11px] font-bold mt-3">
                          {slotBookingDataFilleAlert.bookingtext}
                        </div>
                      )}
                    </div>

                    {/* Slots & Contact */}
                    <div className="flex flex-col gap-5">
                      <div className="flex flex-col gap-3">
                        <label className="text-[10px] font-black text-neutral-300 uppercase tracking-widest">Select Available Time Slot</label>
                        <div className="grid grid-cols-2 gap-2.5">
                          {Object.entries(TIME_SLOT_OBJECT).map(([key, value]) => (
                            <button
                              type="button" key={key}
                              className={`px-4 py-3 rounded-xl text-xs font-bold text-center cursor-pointer transition-all duration-200 border ${
                                timeSlotData === key
                                  ? "bg-[#583ebb] text-white border-violet-600 shadow-md shadow-purple-950/40 scale-[1.02]"
                                  : "bg-[#161320] text-neutral-300 border-white/5 hover:bg-white/5 hover:border-white/10"
                              }`}
                              onClick={() => handelSlotBook(key, value)}
                            >
                              {value}
                            </button>
                          ))}
                        </div>
                        {slotBookingDataFilleAlert?.slottext && (
                          <div className="bg-red-500/10 border border-red-500/20 text-red-400 px-3 py-2 rounded-xl text-[11px] font-bold">
                            {slotBookingDataFilleAlert.slottext}
                          </div>
                        )}
                      </div>

                      {/* Contact Info */}
                      <div className="bg-[#161320] border border-white/5 rounded-2xl p-5 shadow-sm flex flex-col gap-4">
                        <label className="text-[10px] font-black text-neutral-300 uppercase tracking-widest block border-b border-white/5 pb-2">Booking For (Contact Info)</label>
                        <div className="flex flex-col gap-4">
                          <div className="flex flex-col gap-1.5">
                            <label className="text-xs font-bold text-neutral-400">Name</label>
                            <div className="relative flex items-center w-full">
                              <span className="absolute left-3.5 text-neutral-500"><FaUser size={12} /></span>
                              <input className={inputCls + " pl-10"} value={bookingDetails.name} onChange={(e) => handleDetailsChange(e, "name")} placeholder="Your full name" />
                            </div>
                          </div>
                          <div className="flex flex-col gap-1.5">
                            <label className="text-xs font-bold text-neutral-400">Email <span className="text-neutral-600 font-normal">(Optional)</span></label>
                            <div className="relative flex items-center w-full">
                              <span className="absolute left-3.5 text-neutral-500"><FaEnvelope size={12} /></span>
                              <input className={inputCls + " pl-10"} type="email" value={bookingDetails.email} onChange={(e) => handleDetailsChange(e, "email")} placeholder="name@example.com" />
                            </div>
                          </div>
                          <div className="flex flex-col gap-1.5">
                            <label className="text-xs font-bold text-neutral-400">Phone</label>
                            <div className="relative flex items-center w-full">
                              <span className="absolute left-3.5 text-neutral-500"><FaPhoneAlt size={12} /></span>
                              <input className={inputCls + " pl-10"} type="tel" value={bookingDetails.contact} onChange={(e) => handleDetailsChange(e, "contact")} placeholder="10-digit number" />
                            </div>
                          </div>
                        </div>
                        {slotBookingDataFilleAlert?.detailsText && (
                          <div className="bg-red-500/10 border border-red-500/20 text-red-400 px-3 py-2 rounded-xl text-[11px] font-bold mt-1">
                            {slotBookingDataFilleAlert.detailsText}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Sticky Bottom Bar for Step 1 */}
                  <div className="fixed bottom-0 left-0 right-0 z-[9999] bg-[#0f0b1a]/95 border-t border-white/5 shadow-[0_-4px_20px_rgba(0,0,0,0.5)] px-4 py-3.5 transition-all duration-300">
                    <div className="max-w-[1200px] mx-auto w-full flex justify-end items-center gap-3">
                    {isNotEmpty(token) ? (
                      <button 
                        type="button" 
                        className="bg-[#583ebb] hover:bg-[#4d36a5] text-white font-black text-xs px-8 py-3.5 rounded-xl shadow-lg shadow-purple-950/20 transition-all duration-200 cursor-pointer hover:scale-[1.02] active:scale-95" 
                        onClick={handleStep1Submit}
                      >
                        Review & Pay &gt;&gt;
                      </button>
                    ) : (
                      <button 
                        type="button" 
                        className="bg-[#583ebb] hover:bg-[#4d36a5] text-white font-black text-xs px-8 py-3.5 rounded-xl shadow-lg shadow-purple-950/20 transition-all duration-200 cursor-pointer hover:scale-[1.02] active:scale-95" 
                        onClick={() => router.push("/login")}
                      >
                        Please Login to Continue
                      </button>
                    )}
                    </div>
                  </div>
                </div>
              )}

              {/* ═══ STEP 2: Review & Pay (Location & Payment) ═══ */}
              {currentStep === 2 && (
                <div className="flex flex-col gap-5 animate-[fadeIn_0.4s_ease]">
                  
                  {/* Premium Styled Appointment Summary Ticket */}
                  <div className="relative overflow-hidden bg-gradient-to-br from-[#2d1b4e] to-[#1a0f2e] border border-white/5 p-5 rounded-[24px] shadow-lg flex flex-col gap-4">
                    {/* Ticket decorative side notches */}
                    <div className="absolute -left-3 top-1/2 -translate-y-1/2 w-6 h-6 bg-[#1a1028] rounded-full border-r border-white/5 z-10 pointer-events-none" />
                    <div className="absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-6 bg-[#1a1028] rounded-full border-l border-white/5 z-10 pointer-events-none" />
                    
                    <div className="flex justify-between items-center pb-3.5 border-b border-dashed border-violet-950/40">
                      <span className="text-[9px] font-black uppercase tracking-widest text-violet-400 flex items-center gap-1.5">
                        <IoSparklesOutline size={12} className="animate-pulse" /> Scheduled Appointment
                      </span>
                      <span className="bg-violet-500/15 border border-violet-500/25 text-violet-300 text-[8px] font-black uppercase tracking-widest px-2.5 py-0.5 rounded-md">
                        Premium Salon
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="flex flex-col gap-0.5">
                        <span className="text-neutral-500 text-[9px] uppercase font-black tracking-wider">Service Date</span>
                        <span className="font-extrabold text-white text-sm flex items-center gap-1.5">
                          <MdOutlineCalendarMonth size={16} className="text-[#583ebb]" />
                          {new Date(bookingDetails.bookingDate).toLocaleDateString("en-GB", {
                            day: "numeric",
                            month: "short",
                            year: "numeric"
                          })}
                        </span>
                      </div>
                      <div className="flex flex-col gap-0.5">
                        <span className="text-neutral-500 text-[9px] uppercase font-black tracking-wider">Time Slot</span>
                        <span className="font-extrabold text-white text-sm flex items-center gap-1.5">
                          <MdOutlineCalendarMonth size={16} className="text-[#583ebb]" />
                          {bookingDetails.slot?.value || "N/A"}
                        </span>
                      </div>
                    </div>

                    <div className="pt-1.5 flex flex-col gap-0.5 border-t border-white/5">
                      <span className="text-neutral-500 text-[9px] uppercase font-black tracking-wider">Client Details</span>
                      <span className="font-bold text-neutral-200 text-xs flex items-center gap-1.5 mt-0.5">
                        <FaUser size={12} className="text-violet-400" />
                        {bookingDetails.name} • {bookingDetails.contact}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-col gap-1 mt-1">
                    <h2 className="text-xl font-black text-white tracking-tight m-0">Your Service Location</h2>
                    <p className="text-xs text-neutral-400 m-0 font-semibold">Pin your location on the map, add address details, and choose how to pay.</p>
                  </div>

                  {/* Wrapper Form for validating address and submitting checkout */}
                  <form onSubmit={handleSubmit(onAddressSubmit)} className="flex flex-col gap-6">
                    <div className="grid grid-cols-1 md:grid-cols-[1.1fr_1fr] gap-5 items-stretch">
                      {/* Map */}
                      <div className="bg-[#161320] rounded-2xl overflow-hidden border border-white/5 shadow-inner h-[280px] md:h-auto min-h-[220px]">
                        <LocationMap onLocationSelect={handleLocationSelect} />
                      </div>

                      {/* Address Fields */}
                      <div className="flex flex-col gap-4 bg-[#161320] border border-white/5 p-5 rounded-2xl justify-between">
                        <div className="flex flex-col gap-1.5">
                          <label className="text-[10px] font-black text-neutral-400 uppercase tracking-widest">Address line 1</label>
                          <input className={inputCls} placeholder="House/Flat No., Building Name" {...register("address1")} />
                          {errors.address1 && <span className="text-[11px] text-red-400 font-bold px-1">{errors.address1.message}</span>}
                        </div>

                        <div className="flex flex-col gap-1.5">
                          <label className="text-[10px] font-black text-neutral-400 uppercase tracking-widest">Address line 2</label>
                          <input className={inputCls} placeholder="Street Address, Locality" {...register("address2")} />
                          {errors.address2 && <span className="text-[11px] text-red-400 font-bold px-1">{errors.address2.message}</span>}
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                          <div className="flex flex-col gap-1.5">
                            <label className="text-[10px] font-black text-neutral-400 uppercase tracking-widest">Landmark</label>
                            <input className={inputCls} placeholder="e.g. Near Big Temple" {...register("landmark")} />
                            {errors.landmark && <span className="text-[11px] text-red-400 font-bold px-1">{errors.landmark.message}</span>}
                          </div>
                          <div className="flex flex-col gap-1.5">
                            <label className="text-[10px] font-black text-neutral-400 uppercase tracking-widest">Pincode</label>
                            <input className={inputCls} placeholder="6-digit pincode" {...register("pincode")} />
                            {errors.pincode && <span className="text-[11px] text-red-400 font-bold px-1">{errors.pincode.message}</span>}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Payment Mode */}
                    <div className="flex flex-col gap-3.5 mt-2 border-t border-white/5 pt-5">
                      <label className="text-[10px] font-black text-neutral-300 uppercase tracking-widest flex items-center gap-1.5">
                        <MdPayment size={14} className="text-[#583ebb]" /> Choose Payment Mode
                      </label>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {[
                          { mode: "online", title: "Pay Online Now", desc: "Safe Razorpay payment with Card, UPI, NetBanking." },
                          { mode: "cash", title: "Cash After Service", desc: "Pay directly to our stylist after your session is complete." },
                        ].map((opt) => (
                          <button
                            key={opt.mode} type="button"
                            className={`w-full text-left rounded-2xl p-5 flex flex-col gap-1.5 relative transition-all duration-200 border-2 cursor-pointer ${
                              bookingDetails.paymentMode === opt.mode
                                ? "border-violet-600 bg-violet-950/20 shadow-md scale-[1.01]"
                                : "border-white/5 bg-[#161320] hover:border-violet-500/60 hover:bg-white/5"
                            }`}
                            onClick={() => setBookingDetails((prev) => ({ ...prev, paymentMode: opt.mode }))}
                          >
                            <div className={`absolute top-5 right-4 w-[18px] h-[18px] rounded-full border-2 flex items-center justify-center transition-all duration-200 ${
                              bookingDetails.paymentMode === opt.mode
                                ? "bg-[#583ebb] border-violet-600 text-white"
                                : "border-neutral-700 bg-transparent"
                            }`}>
                              {bookingDetails.paymentMode === opt.mode && <FaCheck size={8} />}
                            </div>
                            <span className="text-sm font-extrabold text-white">{opt.title}</span>
                            <span className="text-[11px] text-neutral-400 leading-relaxed font-semibold">{opt.desc}</span>
                          </button>
                        ))}
                      </div>
                      {slotBookingDataFilleAlert?.paymentMode && (
                        <div className="bg-red-500/10 border border-red-500/20 text-red-400 px-3 py-2 rounded-xl text-[11px] font-bold">
                          {slotBookingDataFilleAlert.paymentMode}
                        </div>
                      )}
                    </div>

                    {/* Sticky Bottom Payment Bar */}
                    <div className="fixed bottom-0 left-0 right-0 z-[9999] bg-[#0f0b1a]/95 border-t border-white/5 shadow-[0_-4px_20px_rgba(0,0,0,0.5)] px-4 py-3.5 transition-all duration-300">
                      <div className="max-w-[1200px] mx-auto w-full flex justify-between items-center gap-3">
                        <button 
                          type="button" 
                          className="bg-transparent border border-white/5 text-neutral-300 font-extrabold text-xs px-5 py-3 rounded-xl hover:bg-white/5 transition-all cursor-pointer hover:scale-[1.01] active:scale-95" 
                        onClick={() => setCurrentStep(1)}
                      >
                        &lt;&lt; Edit Slot
                      </button>
                      {isNotEmpty(token) ? (
                        <button type="submit" disabled={makePaymentButtonLoading}
                          className="bg-[#583ebb] hover:bg-[#4d36a5] text-white font-black text-xs px-8 py-3.5 rounded-xl shadow-lg shadow-purple-950/20 transition-all duration-200 inline-flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer hover:scale-[1.01] active:scale-95"
                        >
                          {makePaymentButtonLoading && <BiLoaderAlt className="animate-spin" size={16} />}
                          {bookingDetails.paymentMode === "online" ? "Proceed to Pay" : "Confirm Booking"}
                        </button>
                      ) : (
                        <button type="button" className="bg-[#583ebb] hover:bg-[#4d36a5] text-white font-black text-xs px-8 py-3.5 rounded-xl shadow-lg shadow-purple-950/20 transition-all duration-200 cursor-pointer hover:scale-[1.01] active:scale-95" onClick={() => router.push("/login")}>
                          Login or Signup to Book
                        </button>
                      )}
                      </div>
                    </div>
                  </form>
                </div>
              )}
            </div>

            {/* ─── Right: Cart Summary Sidebar - Always Visible ─── */}
            <div className="bg-[#1a1028] rounded-3xl border border-white/5 shadow-lg p-6 lg:sticky lg:top-24 flex flex-col gap-4 animate-[fadeIn_0.5s_ease]">
              <h3 className="text-base font-black text-white m-0 pb-3.5 border-b border-white/5 tracking-tight flex items-center gap-2">
                <span>Items in Booking</span>
                <span className="bg-violet-500/10 text-violet-400 text-[10px] px-2 py-0.5 rounded-md font-extrabold border border-violet-500/20">
                  {cartData.length}
                </span>
              </h3>

              <div className="flex flex-col gap-3 max-h-60 overflow-y-auto pr-1 no-scrollbar">
                {cartData.map((e) => (
                  <div key={e._id} className="flex flex-col gap-2 p-4 bg-[#161320] rounded-2xl border border-white/5 hover:border-white/10 transition-all">
                    <div className="flex justify-between items-start gap-3">
                      <span className="text-[13px] font-bold text-neutral-200 tracking-tight leading-tight">{e.name}</span>
                      
                      {/* Circular Micro Button Counters */}
                      <div className="inline-flex items-center gap-2 bg-[#0f0b1a] border border-white/5 px-2 py-1 rounded-xl text-[11px] flex-shrink-0">
                        <button 
                          type="button" 
                          className="h-5 w-5 bg-neutral-800 hover:bg-neutral-700 text-violet-400 hover:text-white cursor-pointer rounded-full flex justify-center items-center text-xs transition-all active:scale-90 border-none" 
                          onClick={() => minusHandler(e)}
                        >
                          <FaMinus size={8} />
                        </button>
                        <span className="font-extrabold text-xs text-white px-0.5">{e.buyqun}</span>
                        <button 
                          type="button" 
                          className="h-5 w-5 bg-neutral-800 hover:bg-neutral-700 text-violet-400 hover:text-white cursor-pointer rounded-full flex justify-center items-center text-xs transition-all active:scale-90 border-none" 
                          onClick={() => plusHandeler(e)}
                        >
                          <FaPlus size={8} />
                        </button>
                      </div>
                    </div>
                    
                    <div className="flex justify-end pt-1.5 border-t border-white/5">
                      <span className="text-sm font-extrabold text-white inline-flex items-center gap-0.5">
                        <MdCurrencyRupee size={12} className="text-neutral-400" />
                        {e.price * e.buyqun}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Totals - Premium Boutique Invoice style */}
              <div className="mt-2 border-t border-white/5 pt-4 flex flex-col gap-3">
                <h4 className="text-[9px] font-black text-neutral-500 uppercase tracking-widest m-0 mb-1">Invoice Payment Summary</h4>
                <div className="flex justify-between text-[13px] text-neutral-400 font-bold">
                  <span>Item Subtotal</span>
                  <span className="inline-flex items-center gap-0.5 text-neutral-200"><MdCurrencyRupee size={12} />{price}</span>
                </div>
                <div className="flex justify-between text-[13px] text-neutral-400 font-bold">
                  <span>Platform Service Fee</span>
                  <span className="text-emerald-400 font-extrabold uppercase text-[10px] bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded">FREE</span>
                </div>
                <div className="flex justify-between text-[13px] text-neutral-400 font-bold">
                  <span>Taxes & Cabin Charges</span>
                  <span className="text-emerald-400 font-extrabold uppercase text-[10px] bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded">FREE</span>
                </div>
                
                <div className="flex justify-between border-t border-white/5 pt-4 mt-2 text-base font-black text-white">
                  <span>Grand Total</span>
                  <span className="inline-flex items-center gap-0.5 text-white bg-violet-600/10 text-violet-300 px-3 py-1 rounded-xl border border-violet-500/20">
                    <MdCurrencyRupee size={16} />
                    {price}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* ─── Cash Captcha Modal ─── */}
      {cashBookingConfirmModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100000] flex justify-center items-center">
          <div className="bg-[#1a1028] border border-white/5 w-[90%] max-w-[400px] rounded-3xl overflow-hidden shadow-2xl animate-[modalSlideUp_0.3s_cubic-bezier(0.16,1,0.3,1)] text-neutral-200">
            <div className="flex justify-between items-center px-5 py-4 border-b border-white/5 bg-white/5">
              <span className="text-base font-black text-white tracking-tight">Secure Cash Booking</span>
              <button type="button" className="bg-transparent border-none text-2xl text-neutral-400 cursor-pointer p-0 hover:text-white" onClick={() => setCashBookingConfirmModal(false)}>&times;</button>
            </div>
            <div className="p-5 flex flex-col gap-4">
              <p className="text-xs text-neutral-400 text-center m-0 font-medium">Verify captcha to secure your slot</p>
              <div className="bg-[#0f0b1a] border border-white/5 px-3 py-3.5 text-center rounded-xl font-mono text-2xl font-black tracking-[0.25em] text-neutral-300 select-none">{CAPTCHA_VALUE}</div>
              <input className={inputCls + " text-center"} value={captcha} onChange={(e) => setCaptcha(e.target.value)} placeholder="Enter the 5-digit number" />
              <button type="button" disabled={CAPTCHA_VALUE !== captcha || cashOrderLoading}
                className="w-full bg-violet-600 hover:bg-violet-700 text-white font-extrabold text-xs py-3.5 rounded-[18px] transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center justify-center gap-2"
                onClick={handelFinalBookingForCash}
              >
                {cashOrderLoading && <BiLoaderAlt className="animate-spin" size={16} />}
                Confirm Booking Slot
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ─── Payment Success ─── */}
      {paymentSuccessModal && <BookingSuccess totalBalance={price} setPaymentSuccessModal={setPaymentSuccessModal} successfulOrderDetails={successfulOrderDetails} />}

      {/* ─── Payment Verify Loader ─── */}
      {paymentVerifyLoadingModal && (
        <div className="fixed inset-0 z-[1000000] bg-[#0f0b1a]/95 flex flex-col justify-center items-center text-sm font-semibold text-neutral-300">
          <BiLoaderAlt className="animate-spin text-violet-500 mb-4" size={48} />
          <span>Verifying secure transactions, please wait...</span>
        </div>
      )}
    </Layout>
  );
};

export default CartPage;