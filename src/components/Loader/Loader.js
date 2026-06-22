import React from "react";
import { BiLoaderAlt } from "react-icons/bi";

const Loader = () => {
  return (
    <div className="w-screen h-[20vh] flex justify-center items-center">
      <BiLoaderAlt className="animate-spin text-purple-600" size={32} />
    </div>
  );
};

export default Loader;
