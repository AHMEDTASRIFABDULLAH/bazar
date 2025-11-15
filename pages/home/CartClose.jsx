"use client";
import { useAuth } from "@/shared/AuthContext";
import { IoMdClose } from "react-icons/io";
export default function CartClose() {
  const { setIsShop } = useAuth();
  return (
    <button onClick={() => setIsShop(false)}>
      <IoMdClose className="text-xl cursor-pointer" />
    </button>
  );
}
