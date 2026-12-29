"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import hamburgerIcon from "@/public/image/icons/menu.svg";
import logoIcon from "@/public/image/logo/Logo-.refigh 2.png";
import cartIcon from "@/public/image/icons/bag-2.png";
import SideBar from "./SideBar";



export default function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <div className="py-4 flex justify-between items-center">
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        aria-label="باز کردن منو"
        aria-expanded={isOpen}
      >
        <Image src={hamburgerIcon} width={24} height={24} alt="hamburgerIcon" />
      </button>

      <Link href="/">
      <Image src={logoIcon} width={136} height={40} alt="logo" />
      </Link>

      <Image src={cartIcon} width={24} height={24} alt="cartIcon" />

      {/* ------------------------------ open side bar ----------------------------- */}
      <SideBar isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </div>
  );
}
