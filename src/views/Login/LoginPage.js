"use client";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { joiResolver } from "@hookform/resolvers/joi";
import Joi from "joi";
import { useRouter } from "next/navigation";
import axios from "axios";
import { useDispatch } from "react-redux";
import { loginSuccess } from "../../Store/authSlice";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { RxCross2 } from "react-icons/rx";

const Login = () => {
  const router = useRouter();
  const dispatch = useDispatch();
  const [isLoading, setIsLoading] = useState(false);
  const [otpModal, setOtpModal] = useState(false);
  const [otpDigits, setOtpDigits] = useState(["", "", "", ""]);
  const [userDetails, setUserDetails] = useState({});
  const [userDetailsModal, setUserDetailsModal] = useState(false);

  const schema = Joi.object({
    phone: Joi.string()
      .pattern(/^[0-9]{10}$/)
      .required()
      .messages({
        "string.pattern.base": "Phone number must be 10 digits",
        "string.empty": "Phone number is required",
      }),
  });

  const { register, handleSubmit, formState: { errors } } = useForm({ resolver: joiResolver(schema) });

  const handleOtpChange = (e, index) => {
    const value = e.target.value;
    if (/^[0-9]?$/.test(value)) {
      const newOtp = [...otpDigits];
      newOtp[index] = value;
      setOtpDigits(newOtp);
      
      // Auto-focus next input
      if (value && index < 3) {
        const nextInput = document.getElementById(`otp-input-${index + 1}`);
        if (nextInput) nextInput.focus();
      }
    }
  };

  const handleOtpKeyDown = (e, index) => {
    if (e.key === "Backspace") {
      if (!otpDigits[index] && index > 0) {
        const newOtp = [...otpDigits];
        newOtp[index - 1] = "";
        setOtpDigits(newOtp);
        const prevInput = document.getElementById(`otp-input-${index - 1}`);
        if (prevInput) prevInput.focus();
      }
    }
  };

  const handleOtpPaste = (e) => {
    e.preventDefault();
    const pasteData = e.clipboardData.getData("text");
    if (/^[0-9]{4}$/.test(pasteData)) {
      const digits = pasteData.split("");
      setOtpDigits(digits);
      const lastInput = document.getElementById(`otp-input-3`);
      if (lastInput) lastInput.focus();
    }
  };

  const onSubmit = async (formData) => {
    setIsLoading(true);
    try {
      setUserDetails({ ...userDetails, phone: formData.phone });
      const { data } = await axios.post(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/v1/auth/send-otp`, { phone: formData.phone });
      if (data.success) {
        toast.success("OTP request sent!");
        setOtpDigits(["", "", "", ""]);
        if (!data.smsSent && data.otp) {
          toast.info(`Development mode: OTP is ${data.otp}`);
          console.log(`[DEV OTP LOG] Generated OTP is: ${data.otp}`);
        }
        setOtpModal(true);
      } else {
        toast.error(data.message || "Failed to trigger OTP.");
      }
    } catch (error) {
      console.log("error", error);
      toast.error("Failed to request OTP. Please try again later.");
    } finally {
      setIsLoading(false);
    }
  };

  const handelVerifyOtp = async () => {
    const code = otpDigits.join("");
    if (code.length !== 4) {
      toast.error("Please enter a 4-digit code");
      return;
    }
    setIsLoading(true);
    try {
      const verifyResponse = await axios.post(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/v1/auth/verify-otp`, {
        phone: userDetails?.phone,
        code,
      });
      if (!verifyResponse?.data?.success) {
        toast.error("Invalid OTP! Please try again.");
        setIsLoading(false);
        return;
      }
      const { data } = await axios.post(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/v1/auth/check-user`, { phone: userDetails?.phone });
      if (data.success) {
        if (data.userExist) {
          dispatch(loginSuccess(data));
          router.push("/");
          toast.success("Successfully logged in!");
        } else if (!data.userExist) {
          setUserDetailsModal(true);
          setOtpModal(false);
        }
      }
    } catch (error) {
      console.log("error", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handelOnchangeUserDetails = (e, field) => {
    setUserDetails({ ...userDetails, [field]: e.target.value });
  };

  const handelCreateAccount = async () => {
    setIsLoading(true);
    try {
      const { data } = await axios.post(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/v1/auth/create-account`, userDetails);
      if (data.success) {
        dispatch(loginSuccess(data));
        router.push("/");
        toast.success("Successfully logged in!");
      }
    } catch (error) {
      console.log("error", error);
    } finally {
      setIsLoading(false);
    }
  };

  const SpinnerSvg = () => (
    <svg width="20" height="20" fill="currentColor" className="mr-2 animate-spin" viewBox="0 0 1792 1792" xmlns="http://www.w3.org/2000/svg">
      <path d="M526 1394q0 53-37.5 90.5t-90.5 37.5q-52 0-90-38t-38-90q0-53 37.5-90.5t90.5-37.5 90.5 37.5 37.5 90.5zm498 206q0 53-37.5 90.5t-90.5 37.5-90.5-37.5-37.5-90.5 37.5-90.5 90.5-37.5 90.5 37.5 37.5 90.5zm-704-704q0 53-37.5 90.5t-90.5 37.5-90.5-37.5-37.5-90.5 37.5-90.5 90.5-37.5 90.5 37.5 37.5 90.5zm1202 498q0 52-38 90t-90 38q-53 0-90.5-37.5t-37.5-90.5 37.5-90.5 90.5-37.5 90.5 37.5 37.5 90.5zm-964-996q0 66-47 113t-113 47-113-47-47-113 47-113 113-47 113 47 47 113zm1170 498q0 53-37.5 90.5t-90.5 37.5-90.5-37.5-37.5-90.5 37.5-90.5 90.5-37.5 90.5 37.5 37.5 90.5zm-640-704q0 80-56 136t-136 56-136-56-56-136 56-136 136-56 136 56 56 136zm530 206q0 93-66 158.5t-158 65.5q-93 0-158.5-65.5t-65.5-158.5q0-92 65.5-158t158.5-66q92 0 158 66t66 158z" />
    </svg>
  );

  return (
    <>
      <div className="bg-gradient-to-br from-[#0e021a] via-[#120a1f] to-[#0f0b1a] w-screen h-screen flex flex-col justify-between items-center p-6 text-neutral-200 overflow-hidden relative" style={{ fontFamily: "'Poppins', sans-serif" }}>
        {/* Glow circles */}
        <div className="absolute top-[-20%] left-[-20%] w-[80vw] h-[80vw] rounded-full bg-purple-900/10 blur-[120px] pointer-events-none" />
        <div className="absolute bottom-[-20%] right-[-20%] w-[80vw] h-[80vw] rounded-full bg-violet-900/10 blur-[120px] pointer-events-none" />
        
        {/* Spacer to push card to center */}
        <div className="flex-1" />

        <div className="relative bg-[#1a1125]/45 backdrop-blur-md border border-white/5 rounded-[32px] p-8 sm:p-10 shadow-2xl flex flex-col gap-6 w-full max-w-md animate-in fade-in zoom-in-95 duration-300">
          <div className="flex flex-col items-center gap-1.5">
            <span className="text-[10px] font-black text-violet-400 tracking-[0.25em] uppercase">Luxury Beauty & Wellness</span>
            <div className="text-3.5xl font-black text-white tracking-tight mt-1">THE ABANI</div>
            <p className="text-neutral-300 text-xs font-semibold text-center mt-2 leading-relaxed max-w-xs">
              Enter your phone number to request a secure verification code.
            </p>
          </div>

          <form className="mt-2 flex items-center flex-col w-full gap-5" onSubmit={handleSubmit(onSubmit)}>
            <div className="flex flex-col gap-2.5 text-neutral-200 text-sm w-full">
              <label className="font-extrabold px-1 text-xs uppercase tracking-wider text-neutral-300">Phone Number</label>
              <div className="relative flex items-center w-full">
                <span className="absolute left-4 text-neutral-450 font-bold text-base select-none">+91</span>
                <input
                  {...register("phone")}
                  placeholder="Enter 10-digit number"
                  className="w-full h-12 bg-[#241733]/60 border border-white/5 focus:border-violet-500 rounded-2xl text-white pl-14 pr-4 text-base focus:outline-none transition-all font-bold focus:ring-1 focus:ring-violet-500/30"
                />
              </div>
              {errors.phone && <div className="text-xs text-red-400 font-bold px-1 mt-1">{errors.phone.message}</div>}
            </div>

            <button
              disabled={isLoading}
              type="submit"
              className="py-3.5 px-4 flex justify-center items-center bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white text-xs font-bold uppercase tracking-wider w-full transition-all duration-300 text-center shadow-lg shadow-purple-950/40 rounded-2xl active:scale-[0.98]"
            >
              {isLoading && <SpinnerSvg />}
              Generate OTP
            </button>
          </form>
        </div>

        <div className="flex-1 flex flex-col justify-end pb-4 w-full items-center z-10">
          <button 
            className="w-full max-w-[200px] border border-white/5 hover:border-white/10 bg-neutral-900/40 hover:bg-neutral-900/85 text-neutral-300 hover:text-white font-bold text-xs uppercase tracking-wider py-3.5 rounded-2xl transition-all duration-300 active:scale-95 cursor-pointer" 
            onClick={() => router.push("/")}
          >
            Back to Home
          </button>
        </div>
        
        <ToastContainer />
      </div>

      {/* OTP Verification Modal */}
      {otpModal && (
        <div className="fixed z-[999999999] left-0 top-0 bg-black/80 backdrop-blur-md h-screen w-screen flex items-center justify-center p-4" style={{ fontFamily: "'Poppins', sans-serif" }}>
          <div className="bg-[#1a1028]/95 border border-white/5 rounded-[32px] p-8 shadow-2xl w-full max-w-md relative animate-in fade-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between border-b border-white/5 pb-4">
              <span className="text-lg font-extrabold text-white tracking-tight">Phone Verification</span>
              <button className="cursor-pointer text-neutral-400 hover:text-white transition-colors" onClick={() => setOtpModal(false)}>
                <RxCross2 size={24} />
              </button>
            </div>
            <div className="flex flex-col items-center gap-5 mt-6">
              <p className="text-xs text-neutral-300 text-center leading-relaxed">
                We have triggered a secure one-time passcode to your mobile phone.
              </p>
              <div className="w-full flex flex-col gap-2.5">
                <label className="font-extrabold text-xs uppercase tracking-wider text-neutral-300 px-1 text-center">Verification Code</label>
                
                {/* 4 separate OTP input boxes */}
                <div className="flex gap-3 justify-center mt-2">
                  {otpDigits.map((digit, index) => (
                    <input
                      key={index}
                      id={`otp-input-${index}`}
                      type="text"
                      maxLength={1}
                      value={digit}
                      onChange={(e) => handleOtpChange(e, index)}
                      onKeyDown={(e) => handleOtpKeyDown(e, index)}
                      onPaste={handleOtpPaste}
                      className="w-12 h-12 bg-[#241733]/85 border border-white/5 focus:border-violet-500 rounded-2xl text-white text-center text-xl font-bold focus:outline-none transition-all focus:ring-1 focus:ring-violet-500/30 font-sans shadow-inner"
                    />
                  ))}
                </div>
              </div>
              <button
                disabled={otpDigits.join("").length !== 4 || isLoading}
                onClick={() => handelVerifyOtp()}
                type="button"
                className="py-3.5 px-4 mt-3 flex justify-center items-center bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white text-xs font-bold uppercase tracking-wider w-full transition-all duration-300 shadow-lg shadow-purple-950/40 rounded-2xl disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.98]"
              >
                {isLoading && <SpinnerSvg />}
                Submit Verification
              </button>
            </div>
          </div>
        </div>
      )}

      {/* User Details Modal */}
      {userDetailsModal && (
        <div className="fixed z-[999999999] left-0 top-0 bg-black/80 backdrop-blur-md h-screen w-screen flex items-center justify-center p-4" style={{ fontFamily: "'Poppins', sans-serif" }}>
          <div className="bg-[#1a1028]/95 border border-white/5 rounded-[32px] p-8 shadow-2xl w-full max-w-md relative animate-in fade-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between border-b border-white/5 pb-4">
              <span className="text-lg font-extrabold text-white tracking-tight">Complete Profile</span>
              <button className="cursor-pointer text-neutral-400 hover:text-white transition-colors" onClick={() => setUserDetailsModal(false)}>
                <RxCross2 size={24} />
              </button>
            </div>
            <div className="flex flex-col items-center gap-5 mt-6">
              <p className="text-xs text-neutral-300 text-center leading-relaxed">
                Please provide your name to complete your luxury profile.
              </p>
              <div className="w-full flex flex-col gap-2">
                <label className="font-extrabold text-xs uppercase tracking-wider text-neutral-300 px-1">Full Name</label>
                <input
                  type="text"
                  className="w-full h-12 bg-[#241733]/60 border border-white/5 focus:border-violet-500 rounded-2xl text-white px-4 text-base focus:outline-none transition-all font-bold focus:ring-1 focus:ring-violet-500/30"
                  placeholder="Enter your full name"
                  value={userDetails.name || ""}
                  onChange={(e) => handelOnchangeUserDetails(e, "name")}
                />
              </div>
              <button
                disabled={(userDetails?.name?.length || 0) < 3 || isLoading}
                onClick={() => handelCreateAccount()}
                type="button"
                className="py-3.5 px-4 mt-2 flex justify-center items-center bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white text-xs font-bold uppercase tracking-wider w-full transition-all duration-300 shadow-lg shadow-purple-950/40 rounded-2xl disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.98]"
              >
                {isLoading && <SpinnerSvg />}
                Create & Login Profile
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Login;
