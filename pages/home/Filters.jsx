"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { IoIosArrowDown } from "react-icons/io";
import { FiX } from "react-icons/fi";
import { useAuth } from "@/shared/AuthContext";
import { categoriesData } from "@/lib/category";

export default function Filters() {
  const [openCollections, setOpenCollections] = useState(true);
  const [openAvailability, setOpenAvailability] = useState(false);
  const [openPrice, setOpenPrice] = useState(false);
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(1000);
  const { isOpenFilter, setIsOpenFilter } = useAuth();

  const [subCategories, setSubCategories] = useState([]);

  // fetch categories and extract sub_category
  useEffect(() => {
    async function loadData() {
      const data = await categoriesData();
      const allSubs = data.categories.flatMap((cat) => cat.sub_category || []);
      setSubCategories(allSubs);
    }
    loadData();
  }, []);

  return (
    <>
      {/* Sidebar */}
      <div
        className={`
          fixed top-0 left-0 h-full md:mt-6 w-[80%] sm:w-[60%] bg-white z-50 md:z-30 shadow-lg transform transition-transform duration-300
          md:static md:w-[30%] md:translate-x-0 md:shadow-none
          ${
            isOpenFilter
              ? "translate-x-0"
              : "-translate-x-full md:translate-x-0"
          }
        `}
      >
        {/* Header for mobile */}
        <div className="flex justify-between items-center pt-4 px-6 mb-6 md:hidden">
          <h1 className="text-2xl font-semibold">Filters</h1>
          <FiX
            className="text-2xl cursor-pointer"
            onClick={() => setIsOpenFilter(false)}
          />
        </div>

        <h1 className="text-3xl px-6 mb-6 hidden md:block">Filters</h1>

        {/* Collections (subcategories) */}
        <div
          className="flex justify-between items-center cursor-pointer px-6"
          onClick={() => setOpenCollections(!openCollections)}
        >
          <h1 className="text-xl font-medium">Collections</h1>
          <IoIosArrowDown
            className={`transition-transform duration-300 ${
              openCollections ? "rotate-180" : "rotate-0"
            }`}
          />
        </div>
        <div
          className={`mt-4 flex flex-col gap-2 px-6 overflow-hidden transition-all duration-300 ${
            openCollections ? "max-h-[1000px]" : "max-h-0"
          }`}
        >
          {subCategories.map((sub) => (
            <Link
              onClick={() => setIsOpenFilter(false)}
              key={sub.id}
              href={`/${sub.slug}`}
              className="w-max border-b-2 border-transparent hover:border-orange-500 hover:text-orange-500 transition-colors duration-300"
            >
              {sub.name}
            </Link>
          ))}
        </div>

        {/* Availability */}
        <div
          className="flex justify-between items-center mt-6 cursor-pointer px-6"
          onClick={() => setOpenAvailability(!openAvailability)}
        >
          <h1 className="text-xl font-medium">Availability</h1>
          <IoIosArrowDown
            className={`transition-transform duration-300 ${
              openAvailability ? "rotate-180" : "rotate-0"
            }`}
          />
        </div>
        <div
          className={`mt-2 px-6 overflow-hidden transition-all duration-300 ${
            openAvailability ? "max-h-[200px]" : "max-h-0"
          }`}
        >
          <label className="flex items-center gap-2">
            <input type="radio" name="availability" /> In Stock
          </label>
          <label className="flex items-center gap-2">
            <input type="radio" name="availability" /> Out of Stock
          </label>
        </div>

        {/* Price */}
        <div
          className="flex justify-between items-center mt-6 cursor-pointer px-6"
          onClick={() => setOpenPrice(!openPrice)}
        >
          <h1 className="text-xl font-medium">Price</h1>
          <IoIosArrowDown
            className={`transition-transform duration-300 ${
              openPrice ? "rotate-180" : "rotate-0"
            }`}
          />
        </div>
        <div
          className={`mt-2 px-6 overflow-hidden transition-all duration-300 ${
            openPrice ? "max-h-[300px]" : "max-h-0"
          }`}
        >
          <div className="flex flex-col gap-4">
            {/* Min / Max Inputs */}
            <div className="flex items-center gap-2">
              <input
                type="number"
                value={minPrice}
                onChange={(e) => setMinPrice(Number(e.target.value))}
                className="w-20 border rounded p-1 text-sm"
              />
              <span>-</span>
              <input
                type="number"
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-20 border rounded p-1 text-sm"
              />
            </div>

            {/* Range sliders */}
            <input
              type="range"
              min="0"
              max="1000"
              step="10"
              value={minPrice}
              onChange={(e) => setMinPrice(Number(e.target.value))}
              className="w-full accent-orange-500"
            />
            <input
              type="range"
              min="0"
              max="1000"
              step="10"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full accent-orange-500"
            />

            <p className="text-sm text-gray-600">
              Tk {minPrice} - Tk {maxPrice}
            </p>
          </div>
        </div>
      </div>

      {/* Mobile overlay */}
      {isOpenFilter && (
        <div
          className="fixed inset-0 bg-black/40 z-40 md:hidden"
          onClick={() => setIsOpenFilter(false)}
        />
      )}
    </>
  );
}
