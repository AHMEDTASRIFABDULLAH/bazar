"use client";

import { useEffect, useRef, useState } from "react";
import { useAuth } from "../AuthContext";
import { FiX } from "react-icons/fi";
import { BsShop } from "react-icons/bs";
import { filterData } from "@/lib/filter";
import Link from "next/link";

export default function SearchModal() {
  const modalRef = useRef();
  const { isOpen, setIsOpen } = useAuth();
  const [allProducts, setAllProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState([]);
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (modalRef.current && !modalRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    if (isOpen) document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen, setIsOpen]);

  useEffect(() => {
    if (isOpen) {
      const fetchProducts = async () => {
        try {
          const data = await filterData();
          setAllProducts(data.products || []);
          setFilteredProducts(data.products || []);
          setCategories(data.categories || []);
        } catch (error) {
          console.error(error);
        }
      };
      fetchProducts();
    }
  }, [isOpen]);

  const handleChange = (e) => {
    const value = e.target.value;
    setSearchTerm(value);

    if (!value.trim()) {
      setFilteredProducts(allProducts);
      return;
    }

    const filtered = allProducts.filter((product) =>
      product.product_name.toLowerCase().includes(value.toLowerCase())
    );

    setFilteredProducts(filtered);
  };

  const getSubcategorySlug = (product) => {
    if (!product.subcategory_id) return product.category?.slug || "/";
    const category = categories.find((cat) => cat.id === product.category_id);
    if (!category || !category.sub_category) return "/";
    const sub = category.sub_category.find((s) => s.id === product.subcategory_id);
    return sub?.slug ? `/${sub.slug}` : `/${category.slug}`;
  };

  return (
    <div className="relative z-50">
      <div
        ref={modalRef}
        className={`fixed top-0 left-0 w-full h-full md:h-[20vh] bg-white shadow-lg transform transition-transform duration-500 ease-out z-50 ${
          isOpen ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        <div className="flex items-center justify-between p-4 border-b border-gray-300">
          <div className="flex items-center gap-3">
            <BsShop className="text-[#FC8934] cursor-pointer text-3xl" />
            <h1 className="text-[#FC8934] text-xl font-semibold">Westferry</h1>
          </div>
          <button onClick={() => setIsOpen(false)} className="text-2xl text-gray-700 hover:text-black">
            <FiX className="cursor-pointer" />
          </button>
        </div>

        <div className="max-w-4xl mx-auto h-full md:h-auto p-4 flex flex-col md:flex-row md:items-center md:justify-center gap-4 relative">
          <input
            type="text"
            placeholder="Search for products..."
            className="w-full md:flex-1 border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-[#FC8934]"
            value={searchTerm}
            onChange={handleChange}
          />
          <button className="w-full md:w-auto bg-[#FC8934] text-white py-2 px-6 rounded-md">
            Search
          </button>

          <div className="block md:hidden">
            {isOpen && searchTerm && filteredProducts.length > 0 && (
              <div className="grid grid-cols-2 gap-6 mx-auto bg-white py-8">
                {filteredProducts.map((product) => (
                  <Link onClick={()=> setIsOpen(false)} key={product.id} href={getSubcategorySlug(product)}>
                    <div className="flex flex-col md:flex-row items-center gap-3 p-2 cursor-pointer">
                      <img
                        src={product.featured_image}
                        alt={product.product_name}
                        className="w-12 h-12 object-cover rounded"
                      />
                      <div className="flex flex-col text-center md:text-start">
                        <span className="font-medium text-gray-800">{product.product_name}</span>
                        <span className="text-sm text-gray-500">{product.category?.name}</span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
        <div className="hidden md:block">
          {isOpen && searchTerm && filteredProducts.length > 0 && (
            <div className="grid grid-cols-2 xl:grid-cols-4 gap-6 mx-auto bg-white py-8 px-4">
              {filteredProducts.map((product) => (
                <Link onClick={()=> setIsOpen(false)} key={product.id} href={getSubcategorySlug(product)}>
                  <div className="flex flex-col md:flex-row items-center gap-3 p-2 cursor-pointer">
                    <img
                      src={product.featured_image}
                      alt={product.product_name}
                      className="w-12 h-12 object-cover rounded"
                    />
                    <div className="flex flex-col text-center md:text-start">
                      <span className="font-medium text-gray-800">{product.product_name}</span>
                      <span className="text-sm text-gray-500">{product.category?.name}</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
