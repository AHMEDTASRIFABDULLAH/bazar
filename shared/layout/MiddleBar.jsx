"use client";
import { useState, useEffect } from "react";
import { LuSearch } from "react-icons/lu";
import { AiOutlineShopping } from "react-icons/ai";
import { BsShop } from "react-icons/bs";
import { GrMenu } from "react-icons/gr";
import Container from "../Container";
import Link from "next/link";
import { motion, useAnimation } from "framer-motion";
import { useAuth } from "../AuthContext";
export default function MiddleBar() {
  const { setIsOpen, setMenu, setIsShop, addCart } = useAuth();
  const [lastScrollY, setLastScrollY] = useState(0);
  const controls = useAnimation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > lastScrollY) {
        controls.start({ y: -100, opacity: 0, transition: { duration: 0.3 } });
      } else {
        controls.start({ y: 0, opacity: 1, transition: { duration: 0.3 } });
      }
      setLastScrollY(window.scrollY);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY, controls]);

  return (
    <motion.div animate={controls} className="w-full bg-white shadow-md">
      <Container>
        <div className="flex items-center justify-between py-4">
          <LuSearch
            onClick={() => setIsOpen(true)}
            className="xl:block hidden text-[#FC8934] cursor-pointer text-xl"
          />
          <GrMenu
            onClick={() => setMenu(true)}
            className="xl:hidden block font-semibold text-xl text-black cursor-pointer"
          />
          <div className="flex items-center gap-3 md:gap-5">
            <BsShop className="text-[#FC8934] cursor-pointer text-4xl" />
            <Link href={"/"}>
              <h1 className="text-[#FC8934] text-3xl font-semibold">
                Westferry
              </h1>
            </Link>
          </div>
          <div className="flex gap-4 items-center">
            <LuSearch
              onClick={() => setIsOpen(true)}
              className="xl:hidden block text-[#FC8934] cursor-pointer text-xl"
            />
            <div className="relative ">
              <button onClick={() => setIsShop(true)}>
                <AiOutlineShopping className="text-[#FC8934] cursor-pointer text-xl" />
              </button>
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full shadow-lg">
                {addCart.length}
              </span>
            </div>
          </div>
        </div>
      </Container>
    </motion.div>
  );
}
