"use client";
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../../Store/authSlice";
import { useRouter } from "next/navigation";
import { IoPersonCircleOutline } from "react-icons/io5";
import { FiLogOut } from "react-icons/fi";
import { MdUpdate, MdOutlineBookmarkBorder, MdExplore, MdOutlineHelpOutline, MdOutlineStarRate } from "react-icons/md";
import Modal from "../../components/Modal/Modal";
import Layout from "../../layout/Layout";
import { isEmpty } from "../../utils/CommonUtilsFunction";
import { LuBookMarked } from "react-icons/lu";
import { PiAddressBookTabsLight } from "react-icons/pi";
import { FaHouseCrack } from "react-icons/fa6";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const AccountPage = () => {
  const user = useSelector((state) => state.auth.user);
  const dispatch = useDispatch();
  const router = useRouter();
  const [logoutModal, setLogoutModal] = useState(false);

  const logoutHandeler = () => {
    dispatch(logout());
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("isAdmin");
    router.push("/login");
  };

  const MenuItem = ({ icon, label, onClick }) => (
    <div 
      className="flex justify-start items-center py-4 px-5 gap-4 text-neutral-300 text-sm border-b border-white/5 last:border-none cursor-pointer hover:bg-white/5 hover:text-white transition-all duration-300" 
      onClick={onClick}
    >
      <span className="text-violet-400">{icon}</span>
      <div className="font-semibold tracking-tight">{label}</div>
    </div>
  );

  return (
    <>
      <Layout headerEle={"My Account"}>
        <div className="min-h-screen bg-[#0f0b1a] pt-16 pb-24 text-neutral-200">
          
          {logoutModal && (
            <Modal
              heading={<span className="text-white font-extrabold text-lg">Logout</span>}
              body={<div className="text-neutral-400 text-sm font-medium py-2">Are you sure you want to log out of your account?</div>}
              footer={
                <div className="flex justify-between items-center mt-4 gap-4 w-full">
                  <button 
                    className="py-3 px-4 flex-1 border-none text-xs font-bold text-neutral-300 bg-neutral-800 hover:bg-neutral-700 rounded-xl transition-all active:scale-95" 
                    onClick={() => setLogoutModal(false)}
                  >
                    Cancel
                  </button>
                  <button 
                    className="py-3 px-4 flex-1 border-none text-xs font-bold text-white bg-red-600 hover:bg-red-700 rounded-xl transition-all active:scale-95 shadow-md shadow-red-950/20" 
                    onClick={logoutHandeler}
                  >
                    Logout
                  </button>
                </div>
              }
              setClose={() => setLogoutModal(false)}
            />
          )}

          <div className="max-w-4xl mx-auto px-4 mt-6">
            {!isEmpty(user) && (
              <>
                {/* Profile Header Card */}
                <div className="bg-[#1a1028] border border-white/5 rounded-[28px] p-5 shadow-lg mb-6">
                  <div className="flex items-center gap-4">
                    <div className="text-violet-400 bg-violet-950/20 h-16 w-16 rounded-full flex items-center justify-center border border-violet-800/30">
                      <IoPersonCircleOutline size={64} />
                    </div>
                    <div className="flex flex-col gap-0.5">
                      <div className="text-white text-xl font-black tracking-tight">{user.name}</div>
                      <span className="text-neutral-400 text-xs font-semibold">{user.email}</span>
                      <span className="text-neutral-400 text-xs font-semibold">+91 {user.phone}</span>
                    </div>
                  </div>
                </div>

                {/* Settings list container */}
                <div className="bg-[#1a1028] border border-white/5 rounded-[28px] overflow-hidden shadow-md flex flex-col">
                  <MenuItem icon={<MdUpdate size={22} />} label="Update Profile" onClick={() => toast.info("Profile details are managed securely via your phone number OTP.")} />
                  <MenuItem icon={<LuBookMarked size={22} />} label="My bookings" onClick={() => router.push("/bookings")} />
                  <MenuItem icon={<MdExplore size={22} />} label="My plans" />
                  <MenuItem icon={<MdOutlineHelpOutline size={22} />} label="Help center" onClick={() => router.push("/help-page")} />
                  <MenuItem icon={<PiAddressBookTabsLight size={22} />} label="Manage address" />
                  <MenuItem icon={<MdOutlineStarRate size={22} />} label="My ratings" />
                  <MenuItem icon={<FaHouseCrack size={22} />} label="About the abani" />
                </div>

                {/* Logout Button */}
                <div className="w-full flex justify-center items-center mt-10">
                  <button 
                    className="w-full max-w-xs border-2 border-red-500/80 hover:border-red-500 bg-transparent hover:bg-red-500/10 text-red-500 hover:text-red-400 font-extrabold text-xs py-3.5 rounded-[18px] transition-all duration-300 active:scale-95 shadow-sm" 
                    onClick={() => setLogoutModal(true)}
                  >
                    Logout
                  </button>
                </div>
              </>
            )}

            {isEmpty(user) && (
              <div className="bg-[#1a1028] border border-white/5 rounded-[28px] p-6 text-center shadow-lg mt-6 flex flex-col items-center gap-4">
                <span className="text-4xl">✨</span>
                <h3 className="text-white text-lg font-black tracking-tight">Create your account</h3>
                <p className="text-xs text-neutral-400 max-w-xs font-semibold leading-relaxed">
                  Join The Abani to manage bookings, track schedules, and unlock full luxury beauty features.
                </p>
                <button 
                  className="bg-violet-600 hover:bg-violet-700 text-white font-extrabold text-xs py-3.5 px-8 rounded-[18px] shadow-lg shadow-purple-950/20 active:scale-95 transition-all w-full max-w-xs mt-2" 
                  onClick={() => router.push("/login")}
                >
                  Register now
                </button>
              </div>
            )}
          </div>
          <ToastContainer />
        </div>
      </Layout>
    </>
  );
};

export default AccountPage;
