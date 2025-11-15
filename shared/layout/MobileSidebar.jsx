"use client";
import { useAuth } from "../AuthContext";
import { useRef, useEffect, useState } from "react";
import { FiX } from "react-icons/fi";
import Items from "./Items";
import axios from "axios";
import Link from "next/link";

export default function MobileSidebar() {
  const { isMenu, setMenu } = useAuth();
  const sidebarRef = useRef();
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    async function fetchCategories() {
      try {
        const res = await axios.get(
          `${process.env.NEXT_PUBLIC_API_BASE_URL}/home`
        );
        setCategories(res.data.categories || []);
      } catch (err) {
        console.error(err);
        setCategories([]);
      }
    }
    fetchCategories();
  }, []);

  useEffect(() => {
    function handleClickOutside(event) {
      if (sidebarRef.current && !sidebarRef.current.contains(event.target)) {
        setMenu(false);
      }
    }
    if (isMenu) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isMenu, setMenu]);

  return (
    <>
      {isMenu && (
        <div
          className="fixed inset-0 bg-black/40 z-40"
          onClick={() => setMenu(false)}
        ></div>
      )}
      <div
        ref={sidebarRef}
        className={`
          fixed top-0 left-0 h-full w-full sm:w-64 bg-white shadow-lg z-50 transform transition-transform duration-500 ease-in-out
          ${isMenu ? "translate-x-0" : "-translate-x-full"}
        `}
      >
        <button
          onClick={() => setMenu(false)}
          className="absolute top-4 right-4 text-gray-600 hover:text-gray-900 text-2xl"
        >
          <FiX />
        </button>
        <ul className="mt-16 space-y-2 p-4">
          {categories.map((categorie) => (
            <Link  onClick={() => setMenu(false)} key={categorie.id} href={categorie.slug}>
              <Items>{categorie.name}</Items>
            </Link>
          ))}
        </ul>
      </div>
    </>
  );
}
