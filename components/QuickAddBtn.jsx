"use client";
import { useAuth } from "@/shared/AuthContext";
export default function QuickAddBtn({ product }) {
  const { setAddCart, setIsShop } = useAuth();
  const handelAddCart = () => {
    setAddCart((prev) => [...prev, product]);
    setIsShop(true);
  };
  return (
    <button
      onClick={()=>handelAddCart()}
      className="bg-[#FC8934] py-2 w-full rounded-md text-white transform transition-transform duration-300 hover:scale-105"
    >
      Quick add
    </button>
  );
}
