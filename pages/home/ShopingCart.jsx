"use client";
import { useState, useEffect } from "react";
import { useAuth } from "@/shared/AuthContext";
import CartClose from "./CartClose";
import { AiOutlineMinus, AiOutlinePlus } from "react-icons/ai";
import Image from "next/image";
import { FaCreditCard, FaPencilAlt } from "react-icons/fa";
import { CiDiscount1 } from "react-icons/ci";
import { FiShoppingCart } from "react-icons/fi";

export default function ShoppingCart() {
  const { isShop, setIsModal, addCart, setAddCart, setTotalPrice } =
    useAuth();
  const [quantities, setQuantities] = useState([]);
  useEffect(() => {
    setQuantities(addCart.map(() => 1));
  }, [addCart]);
  const subtotal = addCart.reduce((acc, item, i) => {
    const price = Number(String(item.price).replace(/,/g, "")) || 0;
    return acc + price * (quantities[i] || 1);
  }, 0);
  useEffect(() => {
    setTotalPrice(subtotal);
  }, [subtotal, setTotalPrice]);

  const decreaseQty = (index) => {
    setQuantities((prev) =>
      prev.map((q, i) => (i === index ? (q > 1 ? q - 1 : 1) : q))
    );
  };

  const increaseQty = (index) => {
    setQuantities((prev) => prev.map((q, i) => (i === index ? q + 1 : q)));
  };

  const removeItem = (index) => {
    setAddCart(addCart.filter((_, i) => i !== index));
    setQuantities(quantities.filter((_, i) => i !== index));
  };

  return (
    <div
      className={`fixed top-0 right-0 h-full w-[80%] md:w-[30%] bg-white shadow-lg z-50 transform transition-transform duration-300 ease-in-out
      ${isShop ? "translate-x-0" : "translate-x-full"}`}
    >
      <div className="flex flex-col h-full">
        <div className="flex justify-between items-center pt-4 px-4 pb-3 ">
          <h1 className="text-xl font-bold">Shopping Cart</h1>
          <CartClose />
        </div>
        <div className="flex-1 overflow-y-auto hide-scrollbar px-4 mt-6 flex flex-col gap-4">
          {addCart.length === 0 && <p>Your cart is empty.</p>}
          {addCart.map((product, index) => (
            <div key={index} className="flex items-center justify-between">
              <Image
                className="border border-gray-400 rounded"
                width={80}
                height={80}
                src={product.featured_image}
                alt={product.product_name}
              />
              <div className="flex-1 ml-4">
                <div className="flex flex-col gap-2">
                  <h1 className="md:font-medium">{product.product_name}</h1>
                  <p className="text-gray-700">Tk {product.price}</p>
                </div>
                <div className="flex items-center gap-2 mt-3">
                  <button
                    onClick={() => decreaseQty(index)}
                    className="p-1 bg-gray-200 rounded hover:bg-gray-300"
                  >
                    <AiOutlineMinus />
                  </button>

                  <span className="min-w-[30px] text-center">
                    {quantities[index]}
                  </span>

                  <button
                    onClick={() => increaseQty(index)}
                    className="p-1 bg-gray-200 rounded hover:bg-gray-300"
                  >
                    <AiOutlinePlus />
                  </button>

                  <p
                    onClick={() => removeItem(index)}
                    className="underline cursor-pointer text-sm"
                  >
                    Remove
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="bg-gray-50">
          <div className="flex justify-between px-16 pt-6 items-center">
            <h1 className="flex items-center flex-col gap-1 ">
              <FaPencilAlt />
              Note
            </h1>
            <h1 className="flex flex-col gap-1 items-center">
              <CiDiscount1 />
              Coupon
            </h1>
          </div>
          <div className="flex justify-between items-center mt-6 px-4">
            <h1 className="text-[17px]">Subtotal :</h1>
            <h1 className="text-[17px] font-semibold">
              Tk {subtotal.toLocaleString()}
            </h1>
          </div>
          <div className="mt-6 px-4 pb-6">
            <button className="bg-yellow-400 py-3 rounded-sm text-xl w-full font-semibold flex gap-4 items-center justify-center">
              <FaCreditCard /> Pay online
            </button>
            <button
              onClick={() => setIsModal(true)}
              className="bg-orange-400 py-3 rounded-sm text-xl w-full mt-4 font-semibold flex items-center justify-center gap-4"
            >
              <FiShoppingCart /> Cash on delivery
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
