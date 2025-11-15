"use client";
import { useState } from "react";
import Image from "next/image";
import { AiOutlineDown, AiOutlineUp } from "react-icons/ai";
import { useAuth } from "@/shared/AuthContext";
export default function Details({ product }) {
  const [openDesc, setOpenDesc] = useState(false);
  const { setIsModal, addCart, setAddCart } = useAuth();

  if (!product) return null;
  const handelOder = (product)=>{
    setAddCart(prev => [...prev, product]);
   setIsModal(true)
  }
    const handelAddCart = (product)=>{
    setAddCart(prev => [...prev, product]);
  }
  return (
    
      <div className="flex px-4 flex-col mt-6 md:flex-row justify-between gap-6">
        <div className="w-full md:w-1/2">
          <Image
            width={900}
            height={400}
            src={product.featured_image}
            alt={product.product_name || "featured_image"}
            className="rounded-md object-cover"
          />
        </div>

        <div className="w-full md:w-1/2 flex flex-col gap-6">
          <div>
            <h1 className="text-3xl pt-4">{product.product_name}</h1>
            <h1 className="text-2xl my-4">
              Tk {product.price}{" "}
              {product.previous_price && (
                <span className="line-through ml-2 text-gray-400">
                  Tk {product.previous_price}
                </span>
              )}
            </h1>
          </div>

          {product.short_description && (
            <p className="text-gray-700 text-sm">{product.short_description}</p>
          )}

          <div className="flex flex-col gap-4">
            <button onClick={()=>handelAddCart(product)} className="py-3 w-full text-white bg-black rounded-sm hover:border-orange-500">
              Add to cart
            </button>
            <button
              onClick={()=>handelOder(product)}
              className="py-3 font-semibold bg-[#F89503] w-full rounded-sm cursor-pointer"
            >
              Cash on delivery
            </button>
          </div>

          <div className="border-t border-gray-300 pt-4">
            <button
              onClick={() => setOpenDesc(!openDesc)}
              className="flex items-center justify-between w-full text-left font-medium"
            >
              <span>Description</span>
              {openDesc ? (
                <AiOutlineUp size={16} />
              ) : (
                <AiOutlineDown size={16} />
              )}
            </button>

            {openDesc && (
              <p className="mt-4 text-gray-700 text-sm leading-relaxed">
                {product.description}
              </p>
            )}

            <h1 className="font-semibold mt-6 text-xl">
              To order any of our products, call or WhatsApp:
            </h1>
            <h1 className="font-medium underline mt-4 text-xl text-gray-700">
              +8801821204799 <br /> hotline: 07642-9229412
            </h1>
          </div>
        </div>
      </div>
   
  );
}
