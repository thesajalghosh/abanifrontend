"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { joiResolver } from "@hookform/resolvers/joi";
import Joi from "joi";
import axios from "axios";
import Modal from "../../components/Modal/Modal";
import { RxCross2 } from "react-icons/rx";

const schema = Joi.object({
  name: Joi.string().min(3).required().messages({
    "string.empty": "Name is required",
    "string.min": "Name must be at least 3 characters long",
  }),
  email: Joi.string().email({ tlds: { allow: false } }).required().messages({
    "string.empty": "Email is required",
    "string.email": "Enter a valid email address",
  }),
  phone: Joi.string().pattern(/^[0-9]{10}$/).required().messages({
    "string.empty": "Phone number is required",
    "string.pattern.base": "Phone number must be 10 digits",
  }),
  password: Joi.string().min(6).required().messages({
    "string.empty": "Password is required",
    "string.min": "Password must be at least 6 characters long",
  }),
});

const Register = () => {
  const router = useRouter();
  const [loginModal, setLoginModal] = useState(false);
  const [afterRegisterData, setAfterRegisterData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm({ resolver: joiResolver(schema) });

  const onSubmit = async (formData) => {
    setIsLoading(true);
    try {
      const { data } = await axios.post(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/v1/auth/register`, formData);
      if (data && data.success) {
        setAfterRegisterData(data);
        setLoginModal(true);
      }
    } catch (error) {
      console.error("Registration error:", error);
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
      <div className="bg-gradient-to-br from-[#0e021a] via-[#120a1f] to-[#0f0b1a] w-screen h-screen flex flex-col justify-between items-center p-6 text-neutral-200 overflow-y-auto relative" style={{ fontFamily: "'Poppins', sans-serif" }}>
        {/* Glow circles */}
        <div className="absolute top-[-20%] left-[-20%] w-[80vw] h-[80vw] rounded-full bg-purple-900/10 blur-[120px] pointer-events-none" />
        <div className="absolute bottom-[-20%] right-[-20%] w-[80vw] h-[80vw] rounded-full bg-violet-900/10 blur-[120px] pointer-events-none" />
        
        {/* Spacer to push card to center */}
        <div className="flex-1" />

        {loginModal && (
          <Modal
            header={
              <div className="flex justify-between items-center text-white">
                <span className="font-extrabold">Go to Login Page</span>
                <span className="cursor-pointer text-neutral-400 hover:text-white" onClick={() => setLoginModal(false)}><RxCross2 size={22} /></span>
              </div>
            }
            body={
              <div className="text-neutral-300 text-sm font-medium py-2">
                <span>{afterRegisterData?.message},</span>
                <p className="mt-1">Log in now to access your premium salon features.</p>
              </div>
            }
            footer={
              <div className="mt-4 mb-2 flex w-full">
                <button onClick={() => router.push("/login")} className="w-full bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-extrabold text-xs py-3.5 rounded-2xl transition-all shadow-md active:scale-95 border-none">
                  Login Now
                </button>
              </div>
            }
          />
        )}

        <div className="relative bg-[#1a1125]/45 backdrop-blur-md border border-white/5 rounded-[32px] p-8 sm:p-10 shadow-2xl flex flex-col gap-5 w-full max-w-md animate-in fade-in zoom-in-95 duration-300 z-10 my-8">
          <div className="flex flex-col items-center gap-1.5">
            <span className="text-[10px] font-black text-violet-400 tracking-[0.25em] uppercase">Luxury Beauty & Wellness</span>
            <div className="text-3.5xl font-black text-white tracking-tight mt-1">THE ABANI</div>
            <p className="text-neutral-300 text-xs font-semibold text-center mt-2 leading-relaxed max-w-xs">
              Create a new client profile to unlock premium salon-at-home services.
            </p>
          </div>

          <form className="mt-2 flex items-center flex-col w-full gap-4.5" onSubmit={handleSubmit(onSubmit)}>
            {/* Name */}
            <div className="flex flex-col gap-1.5 text-neutral-200 text-sm w-full">
              <label className="font-extrabold px-1 text-xs uppercase tracking-wider text-neutral-300">Name</label>
              <input 
                {...register("name")} 
                placeholder="Your full name"
                className="w-full h-12 bg-[#241733]/60 border border-white/5 focus:border-violet-500 rounded-2xl text-white px-4 text-base focus:outline-none transition-all font-bold focus:ring-1 focus:ring-violet-500/30" 
              />
              {errors.name && <div className="text-xs text-red-400 font-bold px-1 mt-0.5">{errors.name.message}</div>}
            </div>

            {/* Email */}
            <div className="flex flex-col gap-1.5 text-neutral-200 text-sm w-full">
              <label className="font-extrabold px-1 text-xs uppercase tracking-wider text-neutral-300">Email Address</label>
              <input 
                {...register("email")} 
                placeholder="name@example.com"
                className="w-full h-12 bg-[#241733]/60 border border-white/5 focus:border-violet-500 rounded-2xl text-white px-4 text-base focus:outline-none transition-all font-bold focus:ring-1 focus:ring-violet-500/30" 
              />
              {errors.email && <div className="text-xs text-red-400 font-bold px-1 mt-0.5">{errors.email.message}</div>}
            </div>

            {/* Phone */}
            <div className="flex flex-col gap-1.5 text-neutral-200 text-sm w-full">
              <label className="font-extrabold px-1 text-xs uppercase tracking-wider text-neutral-300">Phone Number</label>
              <input 
                {...register("phone")} 
                placeholder="10-digit phone number"
                className="w-full h-12 bg-[#241733]/60 border border-white/5 focus:border-violet-500 rounded-2xl text-white px-4 text-base focus:outline-none transition-all font-bold focus:ring-1 focus:ring-violet-500/30" 
              />
              {errors.phone && <div className="text-xs text-red-400 font-bold px-1 mt-0.5">{errors.phone.message}</div>}
            </div>

            {/* Password */}
            <div className="flex flex-col gap-1.5 text-neutral-200 text-sm w-full">
              <label className="font-extrabold px-1 text-xs uppercase tracking-wider text-neutral-300">Password</label>
              <input 
                type="password"
                {...register("password")} 
                placeholder="Choose a secure password"
                className="w-full h-12 bg-[#241733]/60 border border-white/5 focus:border-violet-500 rounded-2xl text-white px-4 text-base focus:outline-none transition-all font-bold focus:ring-1 focus:ring-violet-500/30" 
              />
              {errors.password && <div className="text-xs text-red-400 font-bold px-1 mt-0.5">{errors.password.message}</div>}
            </div>

            <button
              disabled={isLoading}
              type="submit"
              className="py-3.5 px-4 flex justify-center items-center bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white text-xs font-bold uppercase tracking-wider w-full transition-all duration-300 text-center shadow-lg shadow-purple-950/40 rounded-2xl active:scale-[0.98] mt-2"
            >
              {isLoading && <SpinnerSvg />}
              Create Profile
            </button>
          </form>
        </div>

        <div className="flex-1 flex flex-col justify-end pb-4 w-full items-center z-10">
          <span className="text-neutral-400 text-xs font-semibold mb-3">Already have an account?</span>
          <button 
            className="w-full max-w-[200px] border border-white/5 hover:border-white/10 bg-neutral-900/40 hover:bg-neutral-900/85 text-neutral-300 hover:text-white font-bold text-xs uppercase tracking-wider py-3.5 rounded-2xl transition-all duration-300 active:scale-95 cursor-pointer" 
            onClick={() => router.push("/login")}
          >
            Log In Now
          </button>
        </div>
      </div>
    </>
  );
};

export default Register;