"use client";
import React from "react";
import { useRouter } from "next/navigation";
import { FaIndianRupeeSign } from "react-icons/fa6";

const ProductCard = ({ element, AddToCartHandeler, offerCreateButton, setOfferCreateModal }) => {
  const router = useRouter();
  return (
    <>
      <div className="w-[80vw] rounded-xl flex items-center justify-center flex-col mt-2.5" key={element._id}>
        <div className="border-b border-gray-200/50">
          <img src={element.url} alt={element.slug} className="h-[40vh] w-[80vw] rounded-xl" />
        </div>
        <div className="text-gray-700 no-underline text-base p-2 flex w-full flex-col gap-1.5">
          <div className="flex justify-between">
            <div className="flex flex-col">
              <div className="text-xl text-gray-600">{element.name}</div>
              <div className="text-2xl flex items-center">
                <FaIndianRupeeSign size={21} /> {element.price}
              </div>
            </div>
            <div>
              <div className="text-green-500">{element.quantity} only in Stock</div>
            </div>
          </div>
          <div className="text-sm text-gray-500">{element.description}</div>
          <div>
            {offerCreateButton === true ? (
              <div className="flex justify-center items-center mt-1.5">
                <button
                  className="text-lg w-[60vw] border-none bg-purple-600 text-white rounded py-1"
                  onClick={() => router.push(`/dashboard/admin/create-offer/${element._id}`)}
                >
                  Create Offer
                </button>
              </div>
            ) : (
              <div className="flex gap-2 mt-2">
                <button
                  className="bg-purple-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-purple-700 transition-colors"
                  onClick={() => router.push(`/product/${element._id}`)}
                >
                  More Details
                </button>
                <button
                  className="bg-purple-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-purple-700 transition-colors"
                  onClick={() => AddToCartHandeler(element)}
                >
                  Add to cart
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default ProductCard;