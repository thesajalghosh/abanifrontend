"use client";
import React from "react";
import Layout from "../../layout/Layout";

const HelpPage = () => {
  return (
    <Layout headerEle={"Help"}>
      <div className="max-w-[500px] mx-auto p-6 mt-[90px] mb-24 bg-[#1a1028] border border-white/5 rounded-3xl shadow-lg flex flex-col gap-6">
        <form className="flex flex-col gap-4.5">
          <div className="flex flex-col gap-1.5 text-sm">
            <label htmlFor="name" className="px-1 text-xs font-extrabold uppercase tracking-wider text-neutral-300">Name</label>
            <input type="text" id="name" placeholder="Enter your name" className="p-3 w-full bg-[#161320] border border-white/5 rounded-xl text-white placeholder-neutral-500 focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500/10 transition-all font-semibold" />
          </div>
          <div className="flex flex-col gap-1.5 text-sm">
            <label htmlFor="email" className="px-1 text-xs font-extrabold uppercase tracking-wider text-neutral-300">Email</label>
            <input type="email" id="email" placeholder="Enter your email" className="p-3 w-full bg-[#161320] border border-white/5 rounded-xl text-white placeholder-neutral-500 focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500/10 transition-all font-semibold" />
          </div>
          <div className="flex flex-col gap-1.5 text-sm">
            <label htmlFor="message" className="px-1 text-xs font-extrabold uppercase tracking-wider text-neutral-300">Message</label>
            <textarea id="message" placeholder="Enter your message" className="p-3 w-full bg-[#161320] border border-white/5 rounded-xl text-white placeholder-neutral-500 focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500/10 transition-all font-semibold resize-y min-h-[120px]"></textarea>
          </div>
          <button type="submit" className="py-3 px-4 mt-2 flex justify-center items-center bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white text-xs font-bold uppercase tracking-wider w-full transition-all duration-300 text-center shadow-lg shadow-purple-950/40 rounded-xl active:scale-[0.98] cursor-pointer">
            Send Message
          </button>
        </form>
        <div className="border-t border-white/5 pt-5">
          <h2 className="text-white text-sm font-extrabold uppercase tracking-wider px-1">Urgent Support</h2>
          <div className="flex justify-between items-center mt-3 px-1 text-sm">
            <span className="text-neutral-400 font-semibold">Phone</span>
            <span className="font-extrabold text-white text-right hover:text-violet-400 transition-colors select-all">+91 9609238676</span>
          </div>
          <div className="flex justify-between items-center mt-2 px-1 text-sm">
            <span className="text-neutral-400 font-semibold">Email</span>
            <span className="font-extrabold text-white text-right hover:text-violet-400 transition-colors select-all">theabanistore@gmail.com</span>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default HelpPage;
