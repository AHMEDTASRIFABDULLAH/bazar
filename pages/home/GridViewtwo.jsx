"use client";

import { useAuth } from "@/shared/AuthContext";
import { IoMdMenu } from "react-icons/io";

export default function GridViewtwo() {
  const { setGridView } = useAuth();
  return (
    <IoMdMenu
      onClick={() => setGridView(true)}
      className="text-2xl bg-gray-50  p-1 hover:text-orange-500 cursor-pointer"
    />
  );
}
