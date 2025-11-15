"use client";

import { useAuth } from "@/shared/AuthContext";

export default function FilterBtn() {
    const { setIsOpenFilter} = useAuth()
  return (
    <button
      className="md:hidden my-6"
      onClick={() => setIsOpenFilter(true)}
    >
      Filters
    </button>
  );
}
