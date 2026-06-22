import React from "react";

const Modal = ({ header, heading, body, footer, setClose }) => {
  return (
    <div 
      className="bg-black/80 backdrop-blur-sm fixed w-screen h-screen left-0 top-0 flex justify-center items-center z-[99999] px-4"
      onClick={() => setClose && setClose()}
    >
      <div 
        className="w-full max-w-md bg-[#1e1e1e] border border-neutral-800 rounded-[28px] p-6 text-neutral-200 shadow-2xl relative animate-in fade-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header/Heading section */}
        {(header || heading) && (
          <div className="mb-3 border-b border-neutral-800 pb-3 flex items-center justify-between w-full">
            {header || heading}
          </div>
        )}
        
        {/* Body section */}
        <div className="text-neutral-400 text-sm font-medium mb-5">
          {body}
        </div>
        
        {/* Footer section */}
        {footer && (
          <div className="flex justify-end items-center gap-3 w-full">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
};

export default Modal;
