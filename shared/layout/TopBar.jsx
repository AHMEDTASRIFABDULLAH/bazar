"use client";

import { useState, useEffect } from "react";
import { FaPhoneAlt, FaWhatsapp } from "react-icons/fa";
import Container from "../Container";
import { motion, useAnimation } from "framer-motion";

export default function TopBar() {
  const [lastScrollY, setLastScrollY] = useState(0);
  const controls = useAnimation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > lastScrollY) {
        controls.start({ y: -50, opacity: 0, transition: { duration: 0.3 } });
      } else {
        controls.start({ y: 0, opacity: 1, transition: { duration: 0.3 } });
      }
      setLastScrollY(window.scrollY);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY, controls]);

  return (
    <motion.div animate={controls} className="bg-[#E74913] text-white py-2 text-sm md:text-base">
      <Container>
        <div className="flex flex-col md:flex-row justify-center items-center gap-2 md:gap-4">
          <div className="flex items-center gap-2">
            <FaWhatsapp className="text-lg" />
            <span>Call or WhatsApp: +8801321208940</span>
          </div>
          <div className="hidden md:flex items-center gap-2">
            <span>|</span>
          </div>
          <div className="flex items-center gap-2">
            <FaPhoneAlt className="text-lg" />
            <span>Hotline: 09642-922922</span>
          </div>
        </div>
      </Container>
    </motion.div>
  );
}
