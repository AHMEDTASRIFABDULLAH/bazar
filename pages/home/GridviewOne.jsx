"use client";

import { useAuth } from "@/shared/AuthContext";
import { TbMenu } from "react-icons/tb";

export default function GridviewOne() {
  const { setGridView } = useAuth();
  return (
    <TbMenu
      onClick={() => setGridView(false)}
      className="text-2xl bg-gray-50  p-1 hover:text-orange-500 cursor-pointer"
    />
  );
}
